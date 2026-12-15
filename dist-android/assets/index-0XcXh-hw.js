(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const ft={versionName:"1.3.1",versionCode:6},as="https://rehandominatorsmahuawan.github.io/metadata.json",gl="https://rehandominatorsmahuawan.github.io/version.json",vl="https://rehandominatorsmahuawan.github.io/ota/manifest.json",wl=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],oi={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function is(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(oi,n)?oi[n]:e}function Tr(t="0.0.0",e="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),a=n(e),i=Math.max(r.length,a.length,3);for(let s=0;s<i;s++){const o=r[s]||0,l=a[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const V={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:ft.versionName,metadataUrl:as,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Ft={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Nr={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},re=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=Nr[t[0]])==null?void 0:n.nick)||"",bio:((r=Nr[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),vn=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],wn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function x(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(i,s,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,i=>i.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function f(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Tt(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function Ce(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function la(t,e=""){const n=String(t||"").trim();return Ce(n)?e&&!Ce(e)?e:V.logoPath:n}const ca=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],ss=new Map(ca.map(t=>[t.id,t]));function da(t){return t==="copper"||t==="leather"||t==="turf"||t==="azure"||t==="alabaster"||t==="daylight"?"crimson":t==="carbon"||t==="night"?"floodlight":ss.has(t)?t:"crimson"}function os(t){return ss.get(da(t))||ca[0]}async function Sl(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var De;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(De||(De={}));class vr extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const $l=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},kl=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>e!==null?e.name:$l(t),i=()=>a()!=="web",s=u=>{const h=c.get(u);return!!(h!=null&&h.platforms.has(a())||o(u))},o=u=>{var h;return(h=n.PluginHeaders)===null||h===void 0?void 0:h.find(p=>p.name===u)},l=u=>t.console.error(u),c=new Map,d=(u,h={})=>{const p=c.get(u);if(p)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),p.proxy;const y=a(),$=o(u);let g;const w=async()=>(!g&&y in h?g=typeof h[y]=="function"?g=await h[y]():g=h[y]:e!==null&&!g&&"web"in h&&(g=typeof h.web=="function"?g=await h.web():g=h.web),g),k=(M,C)=>{var D,H;if($){const _=$==null?void 0:$.methods.find(q=>C===q.name);if(_)return _.rtype==="promise"?q=>n.nativePromise(u,C.toString(),q):(q,rt)=>n.nativeCallback(u,C.toString(),q,rt);if(M)return(D=M[C])===null||D===void 0?void 0:D.bind(M)}else{if(M)return(H=M[C])===null||H===void 0?void 0:H.bind(M);throw new vr(`"${u}" plugin is not implemented on ${y}`,De.Unimplemented)}},v=M=>{let C;const D=(...H)=>{const _=w().then(q=>{const rt=k(q,M);if(rt){const E=rt(...H);return C=E==null?void 0:E.remove,E}else throw new vr(`"${u}.${M}()" is not implemented on ${y}`,De.Unimplemented)});return M==="addListener"&&(_.remove=async()=>C()),_};return D.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(D,"name",{value:M,writable:!1,configurable:!1}),D},A=v("addListener"),P=v("removeListener"),N=(M,C)=>{const D=A({eventName:M},C).then(q=>q),H=async()=>{const q=await D;await P({eventName:M,callbackId:q})},_=new Promise(q=>D.then(()=>q({remove:H})));return _.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},_},j=new Proxy({},{get(M,C){switch(C){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return $?N:A;case"removeListener":return P;default:return v(C)}}});return r[u]=j,c.set(u,{name:u,proxy:j,platforms:new Set([...Object.keys(h),...$?[y]:[]])}),j};return n.convertFileSrc||(n.convertFileSrc=u=>u),n.getPlatform=a,n.handleError=l,n.isNativePlatform=i,n.isPluginAvailable=s,n.registerPlugin=d,n.Exception=vr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},xl=t=>t.Capacitor=kl(t),At=xl(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Zt=At.registerPlugin;class ua{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const i=this.windowListeners[e];i&&!i.registered&&this.addWindowListener(i),r&&this.sendRetainedArgumentsForEvent(e);const s=async()=>this.removeListener(e,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const a=this.listeners[e];if(!a){if(r){let i=this.retainedEventArguments[e];i||(i=[]),i.push(n),this.retainedEventArguments[e]=i}return}a.forEach(i=>i(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new At.Exception(e,De.Unimplemented)}unavailable(e="not available"){return new At.Exception(e,De.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[e].splice(a,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const li=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ci=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class _l extends ua{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[a,i]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=ci(a).trim(),i=ci(i).trim(),n[a]=i}),n}async setCookie(e){try{const n=li(e.key),r=li(e.value),a=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",i=(e.path||"/").replace("path=",""),s=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${i}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Zt("CapacitorCookies",{web:()=>new _l});const Pl=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;e(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(t)}),Al=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(a=>a.toLocaleLowerCase()).reduce((a,i,s)=>(a[i]=t[e[s]],a),{})},Ml=(t,e=!0)=>t?Object.entries(t).reduce((r,a)=>{const[i,s]=a;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(s):s,l=`${i}=${o}`),`${r}&${l}`},"").substr(1):null,El=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),a=Al(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(a.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[s,o]of Object.entries(t.data||{}))i.set(s,o);n.body=i.toString()}else if(a.includes("multipart/form-data")||t.data instanceof FormData){const i=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(t.data))i.append(o,t.data[o]);n.body=i;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(a.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Rl extends ua{async request(e){const n=El(e,e.webFetchExtra),r=Ml(e.params,e.shouldEncodeUrlParams),a=r?`${e.url}?${r}`:e.url,i=await fetch(a,n),s=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?e:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await i.blob(),l=await Pl(c);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const d={};return i.headers.forEach((u,h)=>{d[h]=u}),{data:l,headers:d,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Zt("CapacitorHttp",{web:()=>new Rl});var di;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(di||(di={}));var ui;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(ui||(ui={}));class Cl extends ua{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Zt("SystemBars",{web:()=>new Cl});const Tl="modulepreload",Nl=function(t,e){return new URL(t,e).href},pi={},pa=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=s(n.map(d=>{if(d=Nl(d,r),d in pi)return;pi[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!r)for(let $=o.length-1;$>=0;$--){const g=o[$];if(g.href===d&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const y=document.createElement("link");if(y.rel=u?"stylesheet":Tl,u||(y.as="script"),y.crossOrigin="",y.href=d,c&&y.setAttribute("nonce",c),document.head.appendChild(y),u)return new Promise(($,g)=>{y.addEventListener("load",$),y.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})},ha=Zt("App",{web:()=>pa(()=>import("./web-CCUUDhNP.js"),[],import.meta.url).then(t=>new t.AppWeb)});var Fn;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Fn||(Fn={}));var hi;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(hi||(hi={}));const wr=Zt("StatusBar"),Ll=Zt("SplashScreen",{web:()=>pa(()=>import("./web-DxxoODZQ.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var fi;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(fi||(fi={}));var mi;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(mi||(mi={}));const bi=Zt("Keyboard"),ls=Zt("Browser",{web:()=>pa(()=>import("./web-BhASb6TH.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),ut=At.isNativePlatform()?Zt("RdmUpdater"):null;let yi=!1,Me=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),Me=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function yt(){return At.isNativePlatform()&&At.getPlatform()==="android"}function ie(){return At.isNativePlatform()}function cs(){return!At.isNativePlatform()&&!!Me}async function Bl(){if(!Me)return!1;try{await Me.prompt();const t=await Me.userChoice;if((t==null?void 0:t.outcome)==="accepted")return Me=null,!0}catch{}return!1}async function ds(t="crimson"){const e=os(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!At.isNativePlatform())try{await wr.setOverlaysWebView({overlay:!1}),await wr.setBackgroundColor({color:n}),await wr.setStyle({style:e.dark?Fn.Dark:Fn.Light})}catch{}}async function Dl(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await ds(e),At.isNativePlatform()){try{bi.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),bi.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!yi&&typeof t=="function"){yi=!0;try{ha.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function En(){if(At.isNativePlatform())try{await Ll.hide({fadeOutDuration:220})}catch{}}async function Il(){if(At.isNativePlatform())try{await ha.exitApp()}catch{}}async function us(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(At.isNativePlatform())try{return await ls.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function ps(){if(!yt()||!ut)return null;try{return await ut.getVersionInfo()}catch{return null}}async function Ol(){if(!yt()||!ut)return!1;try{const t=await ut.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function fa(){if(!yt()||!ut)return!1;try{const t=await ut.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Fl(t){if(!yt()||!ut)return{updated:!1};try{return await ut.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Ul(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!yt()||!ut)throw new Error("Native APK updater is only available inside the Android app.");return await ut.downloadAndInstallApk({url:e})}function ql(t){if(!yt()||!ut||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=ut.addListener("apkDownloadProgress",a=>{n||t(a||{})});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function Hl(t){if(!At.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=ha.addListener("appStateChange",({isActive:a})=>{a&&!n&&t()});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function hs(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(yt()&&ut)return await ut.downloadAndInstallApk({url:e});if(At.isNativePlatform())try{return await ls.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Wl({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png"}){const r=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_");if(yt()&&ut&&t)try{const s=await ut.saveImageToGallery({dataUrl:t,fileName:r});if(s!=null&&s.saved)return{ok:!0,method:s.shared?"share":"gallery",fileName:s.fileName||r}}catch{}let a=t||"",i=!1;if(e&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(a=URL.createObjectURL(e),i=!0),a){const s=document.createElement("a");s.href=a,s.download=r,s.rel="noopener noreferrer",document.body.appendChild(s),s.click(),s.remove()}return i&&setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},5e3),{ok:!0,method:"download",fileName:r}}async function sn(){if(yt()&&ut)try{const e=await ut.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function Lr(){if(yt()&&ut)try{return await ut.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await sn()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await sn()}async function fs(){if(yt()&&ut)try{const t=await ut.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function Vl({title:t,body:e,tag:n="updates",id:r}){var s;const a=String(t||"Rehan Dominators Mahuawan"),i=String(e||"New update available in RDM Official.");if(yt()&&ut)try{const o=await ut.showNotification({title:a,body:i,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((s=navigator.serviceWorker)!=null&&s.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(a,{body:i,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(a,{body:i,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function ms(){if(!yt()||!ut)return!1;try{const t=await ut.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}const on=as;function Br(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function ln(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function jl(t,e){const n=String(t||"").trim()||"0.0.0",r=ln(e);return`rdm-dismiss-update-${n}-${r}`}function Gl(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=ln(n),a=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),i=String(a||"").trim();if(!r&&!i)return null;const s=String(e.versionName||ft.versionName).trim(),o=ln(e.versionCode)||ft.versionCode;return{versionCode:r||o,versionName:i||s,apkDownloadUrl:Br(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||V.apkDownloadUrl),apkReleasesUrl:Br(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||V.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function zl({metadataUrl:t=on,isNative:e=ie(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const i=Br(t,on),s=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(i)),[...new Set(o)]}async function bs({metadataUrl:t=on,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=ie(),fallback:a=ft}={}){if(typeof e!="function")return null;const i=zl({metadataUrl:t,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of i)try{const c=await e(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const d=await c.json(),u=Gl(d,a);if(u)return{...u,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function ys({installedVersionCode:t=ft.versionCode,installedVersionName:e=ft.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(t)||0,i=Number(n)||0;if(i>0&&a>0){if(i>a)return!0;if(i<a)return!1}return r&&e?Tr(e,r)<0:!1}async function Kl({metadataUrl:t=on,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=ps,installedFallback:a=ft,isNative:i=ie()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=ln(s==null?void 0:s.versionCode)||ln(a==null?void 0:a.versionCode)||ft.versionCode,l=String((s==null?void 0:s.versionName)||(a==null?void 0:a.versionName)||ft.versionName).trim(),c=await bs({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:i,fallback:{versionCode:o,versionName:l,apkDownloadUrl:V.apkDownloadUrl,apkReleasesUrl:V.apkReleasesUrl}});return c?{ok:!0,hasUpdate:ys({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||on}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:V.apkDownloadUrl,releasesUrl:V.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Yl(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=jl(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function Xl({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const i=t||await Kl(a);return!i||!i.hasUpdate?{prompted:!1,result:i}:!e&&!i.forceUpdate&&Yl(i,r)?{prompted:!1,dismissed:!0,result:i}:typeof n=="function"?(await n(i),{prompted:!0,result:i}):{prompted:!1,result:i}}const Jl="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",Dr="rdm_apk_admin_unlocked_v1",Ir="rdm_apk_player_unlocked_v1",gs={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function Ql(t){function e(u,h){return u>>>h|u<<32-h}const n=Math.pow,r=n(2,32);let a="";const i=[],s=t.length*8,o=[],l=[];let c=0;const d={};for(let u=2;c<64;u++)if(!d[u]){for(let h=0;h<313;h+=u)d[h]=u;o[c]=n(u,.5)*r|0,l[c++]=n(u,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let u=0;u<t.length;u++){const h=t.charCodeAt(u);i[u>>2]|=h<<(3-u)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let u=0;u<i.length;){const h=i.slice(u,u+=16),p=o.slice(0);for(let y=0;y<64;y++){const $=h[y-15],g=h[y-2],w=o[0],k=o[4],v=o[7]+(e(k,6)^e(k,11)^e(k,25))+(k&o[5]^~k&o[6])+l[y]+(h[y]=y<16?h[y]:h[y-16]+(e($,7)^e($,18)^$>>>3)+h[y-7]+(e(g,17)^e(g,19)^g>>>10)|0),A=(e(w,2)^e(w,13)^e(w,22))+(w&o[1]^w&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+v|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=v+A|0}for(let y=0;y<8;y++)o[y]=o[y]+p[y]|0}for(let u=0;u<8;u++)for(let h=3;h+1;h--){const p=o[u]>>h*8&255;a+=(p<16?0:"")+p.toString(16)}return a}async function Or(t){var r,a;const e=String(t??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return Ql(n)}function Zl(){try{return localStorage.getItem(Dr)==="1"}catch{return!1}}function ma(t){try{t?localStorage.setItem(Dr,"1"):localStorage.removeItem(Dr)}catch{}}function tc(){try{const t=String(localStorage.getItem(Ir)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(gs,t)?t:null}catch{return null}}function Sn(t){try{t?localStorage.setItem(Ir,String(t).trim().toUpperCase()):localStorage.removeItem(Ir)}catch{}}function oe(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function Dt(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function ba(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const ec=/\s*\[\[RDM_BEST\]\]\s*/g,nc={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function ya(t){return String(t??"").replace(ec," ").replace(/[ \t]+\n/g,`
`).trim()}function vs(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function Ct(t,e,{includeTimestamp:n=!0}={}){const r=vs(e);if(t==="Matches"){const s=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES";if("isBestMatch"in r||"bestMatch"in r||typeof r.note=="string"&&/\[\[RDM_BEST\]\]/.test(r.note)){const l=ya(r.note||"");r.note=s?`${l}${l?" ":""}[[RDM_BEST]]`.slice(0,4e3):l.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const s=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(s)?s:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const a=nc[t],i={};if(Array.isArray(a))for(const s of a)s in r&&r[s]!==void 0&&r[s]!==null&&(i[s]=r[s]);else Object.assign(i,r);return n&&!("updatedAt"in i)&&(i.updatedAt=ba()),i}function Ie(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function te(t){if(Ie(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const _t=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0,n.note=ya(n.note)),n},m={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Zl(),apkPlayerId:tc(),user:null,account:null,role:"guest",playerId:null,brandLogo:V.logoPath,apkDownloadUrl:V.apkDownloadUrl,apkReleasesUrl:V.apkReleasesUrl,appVersion:ft.versionName,appVersionCode:ft.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:re.map(t=>({...t})),matches:[],news:[],updates:[],honours:vn.map(t=>({...t})),gallery:[],socials:wn.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function be(){return!!(m.user&&m.account&&m.account.active===!0&&m.account.role==="admin"&&m.role==="admin")}function mt(){return!!(be()||m.apkAdminUnlocked)}function ga(t=""){return!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId)?!1:t?m.playerId===t:!0}function le(){return ga()?m.playerId:m.apkPlayerId?m.apkPlayerId:null}function je(t=""){const e=le();return e?t?e===t:!0:!1}function ws(){const t=le();return t&&m.players.find(e=>e.id===t)||null}function rc(t,e,n){const r=new Map(re.map((l,c)=>[l.id,c+1])),a=new Map(re.map(l=>[l.id,l])),i=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let s;return t.length>0?(s=t.map(l=>{const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Ce(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:i(l),_docId:l._docId||l.id}}),re.forEach(l=>{s.some(c=>c.id===l.id)||s.push({...l,_teamUpdatedMs:0})})):s=re.map(l=>({...l,_teamUpdatedMs:0})),s.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const d=i(l)-i(c);if(d!==0)return d;const u=n&&l._docId===n?1:0,h=n&&c._docId===n?1:0;return u-h}).forEach(l=>{const c=s.find(p=>p.id===l.playerId);if(!c)return;const d=i(l),u=Number(c._teamUpdatedMs||0);d===0||u===0||d>=u?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Ce(l.image)?"":String(l.image))):!c.image&&l.image&&!Ce(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),s.forEach(l=>{const c=Nr[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),s.filter(l=>l.active!==!1)}let va=[],wa=[],Ae=[];function Fr(){var e,n;const t=((n=(e=oe())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";m.players=rc(va,wa,t)}function ac(t){const e=Dt();if(!e)return()=>{};Ae.forEach(i=>{try{i()}catch{}}),Ae=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{m.ready=!0,t()},50))},a=(i,s)=>{try{const o=e.collection(i).onSnapshot(l=>{s(l.docs.map(_t)),r()},()=>{});Ae.push(o)}catch{}};a("TeamPlayers",i=>{va=i,Fr()}),a("PlayerProfiles",i=>{wa=i,Fr()}),a("Matches",i=>{if(m.matches=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",i=>{m.news=i.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),a("Honours",i=>{m.honours=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):vn.map(s=>({...s}))}),a("Gallery",i=>{m.gallery=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Socials",i=>{m.socials=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):wn.map(s=>({...s}))}),a("PlayerStats",i=>{m.stats=i}),a("Achievements",i=>{m.achievements=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Availability",i=>{m.availability=i}),a("PlayingXI",i=>{m.lineups=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("TeamRecords",i=>{m.records=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Tournaments",i=>{m.tournaments=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Opponents",i=>{m.opponents=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Updates",i=>{m.updates=i.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const i=e.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(xs(s.data()||{}),r())},()=>{});Ae.push(i)}catch{}return()=>{clearTimeout(n),Ae.forEach(i=>{try{i()}catch{}}),Ae=[]}}async function Pt(){const t=Dt();if(!t)return m.loadError="Firebase is unavailable. Check your internet connection and retry.",m.ready=!0,!1;m.loadingData=!0,m.loadError="";try{const[e,n,r,a,i,s,o,l,c,d,u,h,p,y,$]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);va=e.docs.map(_t),wa=o.docs.map(_t),Fr(),m.matches=n.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.news=r.docs.map(_t).sort((g,w)=>(w.pinned?1:0)-(g.pinned?1:0)||(w.createdMs||0)-(g.createdMs||0)),m.honours=a.empty?vn.map(g=>({...g})):a.docs.map(_t).sort((g,w)=>(g.order||999)-(w.order||999)),m.gallery=i.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.socials=s.empty?wn.map(g=>({...g})):s.docs.map(_t).sort((g,w)=>(g.order||999)-(w.order||999)),m.stats=l.docs.map(_t),m.achievements=c.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.availability=d.docs.map(_t),m.lineups=u.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.records=h.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.tournaments=p.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.opponents=y.docs.map(_t).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.updates=$.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(_t).sort((g,w)=>(w.pinned?1:0)-(g.pinned?1:0)||(w.createdMs||0)-(g.createdMs||0));try{const g=await t.collection("BrandSettings").doc("main").get();g.exists&&xs(g.data()||{})}catch{m.brandLogo=V.logoPath}return m.ready=!0,!0}catch(e){return console.error("Club data load failed",e),m.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",m.ready=!0,!1}finally{m.loadingData=!1}}async function Sa(t){var r,a,i,s;const e=oe(),n=Dt();if(!t||!n)return m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return m.user=t,m.account=l,m.role="admin",m.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(m.players.some(u=>u.id===c)||re.some(u=>u.id===c))?(m.user=t,m.account=l,m.role="player",m.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function $a(t,e){const n=oe();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=is(t),a=String(e||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const i=await n.signInWithEmailAndPassword(r,a),s=await Sa(i.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await Pt(),s}async function ic(t){const e=String(t||"");if(!e){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await Or(e);if(!(n?n===Jl:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}m.apkAdminUnlocked=!0,m.role="admin",ma(!0);let a=be();const i=oe();if(i&&!a)for(const s of wl)try{const o=await i.signInWithEmailAndPassword(s,e),l=await Sa(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await Pt()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function sc(t,e){const n=String(t).trim().toUpperCase(),r=gs[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(e||""),i=a.trim();if(!i){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await Or(a),o=i!==a?await Or(i):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}m.apkPlayerId=n,Sn(n),mt()||(m.role="player",m.playerId=n);try{await Pt()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:ga(n)}}async function oc(t,e){const n=await $a(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return m.apkPlayerId=n.playerId,Sn(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function lc(t,e){const n=await $a(t,e);if(n.role!=="admin"){await $s();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return m.apkAdminUnlocked=!0,m.role="admin",ma(!0),n}async function cc(t){const e=oe();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=is(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function Ss(){if(m.apkPlayerId=null,Sn(null),m.role==="player"||m.account&&m.account.role==="player"){const t=oe();if(t)try{await t.signOut()}catch{}m.user=null,m.account=null}m.apkAdminUnlocked?(m.role="admin",m.playerId=null):(m.role="guest",m.playerId=null)}async function $s(){m.apkAdminUnlocked=!1,m.apkPlayerId=null,ma(!1),Sn(null);const t=oe();if(t)try{await t.signOut()}catch{}m.user=null,m.account=null,m.role="guest",m.playerId=null}function dc(t){const e=oe();return e?e.onAuthStateChanged(async n=>{if(!n){if(m.user=null,m.account=null,m.apkAdminUnlocked){m.role="admin",m.playerId=null,m.authChecked=!0,t({role:"admin",verified:!0});return}if(m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,m.authChecked=!0,t({role:"player",playerId:m.apkPlayerId,verified:!0});return}m.role="guest",m.playerId=null,m.authChecked=!0,t({role:"guest",verified:!1});return}const r=await Sa(n);if(m.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(m.apkPlayerId=r.playerId,Sn(r.playerId)),!r.ok&&m.apkAdminUnlocked){m.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,t({role:"player",playerId:m.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(m.authChecked=!0,m.apkAdminUnlocked?(m.role="admin",t({role:"admin",verified:!0})):m.apkPlayerId?(m.role="player",m.playerId=m.apkPlayerId,t({role:"player",playerId:m.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function ka(t){return t?mt()||le()===t?!0:!!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId===t):!1}async function Ye(t,e){const n=Dt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!ka(t))throw new Error("NOT_ALLOWED");const r=m.players.find(o=>o.id===t)||re.find(o=>o.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${t}`,i=Array.isArray(e.socials)?e.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:i,updatedMs:Date.now(),updatedAt:ba()};"image"in e&&(s.image=String(e.image||""));try{if(await n.collection("PlayerProfiles").doc(a).set(Ct("PlayerProfiles",s),{merge:!0}),"jersey"in e||"image"in e){const o=Ct("TeamPlayers",{id:t,jersey:s.jersey,updatedMs:s.updatedMs,..."image"in e?{image:s.image}:{}});try{await n.collection("TeamPlayers").doc(t).set(o,{merge:!0})}catch{}}await Pt()}catch(o){throw te(o)}}async function ks(t,e){const n=Dt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!ka(t))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(t).set(Ct("Availability",{playerId:t,status:r}),{merge:!0}),await Pt()}catch(a){throw te(a)}}async function wt(t,e,n){const r=Dt();if(!r||!mt())throw new Error("ADMIN_REQUIRED");const a=Ct(t,n),i=e&&!String(e).startsWith("loc_")?String(e):"";try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?vn:wn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==i){const{_docId:d,...u}=c;l.set(r.collection(t).doc(d),Ct(t,u),{merge:!0})}}),await l.commit()}i?await r.collection(t).doc(i).set(a,{merge:!0}):await r.collection(t).add(Ct(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Pt()}catch(s){throw te(s)}}async function gi(t,e){const n=Dt();if(!n||!mt())throw new Error("ADMIN_REQUIRED");const r=Ct("Matches",e),a=t&&!String(t).startsWith("loc_")?String(t):"";try{let i=a;a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add(Ct("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id;const s={...e};typeof s.note=="string"&&/\[\[RDM_BEST\]\]/.test(s.note)&&(s.isBestMatch=!0,s.bestMatch=!0,s.note=ya(s.note));const o=m.matches.findIndex(l=>l._docId===i||t&&l._docId===t);if(o>=0?m.matches[o]={...m.matches[o],...s,_docId:i}:m.matches.unshift({...s,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return i}catch(i){throw te(i)}}async function uc(t,e){const n=Dt();if(!n||!mt())throw new Error("ADMIN_REQUIRED");const r=Date.now(),a=m.players.find(c=>c.id===t),i=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(a==null?void 0:a.socials)?a.socials.slice(0,3):[],s=Ct("TeamPlayers",{id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}}),o=(a==null?void 0:a._profileUid)||`profile_${t}`,l=Ct("PlayerProfiles",{playerId:t,name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:String(e.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(e.bio??(a==null?void 0:a.bio)??"").trim(),socials:i,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}});try{await n.collection("TeamPlayers").doc(t).set(s,{merge:!0}),await n.collection("PlayerProfiles").doc(o).set(l,{merge:!0}),await Pt()}catch(c){throw te(c)}}async function pc(t){const e=Dt();if(!e||!mt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=Ct("BrandSettings",{appVersion:String(t.appVersion||V.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:m.appVersionCode||ft.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||V.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||V.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Pt()}catch(a){throw te(a)}}function xs(t){t&&(t.logo&&!Ce(t.logo)&&(m.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(m.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(m.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(m.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(m.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(m.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(m.forceUpdate=!!t.forceUpdate))}async function hc(){const t=await ps();return t&&(t.versionName||t.versionCode)&&(m.nativeVersionName=String(t.versionName||ft.versionName).trim(),m.nativeVersionCode=Number(t.versionCode)||ft.versionCode,m.otaBuild=Number(t.otaBuild)||0,m.otaVersion=String(t.otaVersion||""),m.canInstallPackages=!!t.canInstallPackages),t}function cn(){var i;const t=m.nativeVersionName||ft.versionName,e=Number(m.nativeVersionCode)||ft.versionCode,n=[];(m.appVersion||m.appVersionCode)&&n.push({versionName:m.appVersion||t,versionCode:Number(m.appVersionCode)||e,apkDownloadUrl:m.apkDownloadUrl||V.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||V.apkReleasesUrl,notes:m.updateNotes||"",forceUpdate:!!m.forceUpdate}),m.remoteVersionInfo&&n.push(m.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:m.apkDownloadUrl||V.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||V.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Tr(r.versionName,o)<0,d=Tr(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:ys({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(m.otaBuild)||0,otaVersion:m.otaVersion||"",canInstallPackages:!!m.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((i=m.remoteVersionInfo)==null?void 0:i.source)||"metadata.json"}}async function fc(){await hc().catch(()=>null);const t=await bs({isNative:ie()}).catch(()=>null);if(t)return m.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},cn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!ie()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${gl}?t=${Date.now()}`);for(const a of r)try{const i=await fetch(a,{cache:"no-store",signal:e==null?void 0:e.signal});if(!i.ok)continue;const s=await i.json();if(s&&(s.versionName||s.versionCode)){m.remoteVersionInfo={versionName:String(s.versionName||ft.versionName).trim(),versionCode:Number(s.versionCode)||ft.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||V.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||V.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),cn()}async function Ur(){const t=await Fl(vl).catch(()=>({updated:!1})),e=await fc();return{otaResult:t,apkUpdate:e}}async function mc(t,e){const n=Dt();if(!n||!mt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const a=t==="Honours"?vn:wn,i=n.batch();a.forEach(s=>{if(s._docId&&s._docId!==String(e)){const{_docId:o,...l}=s;i.set(n.collection(t).doc(o),vs({...l,updatedAt:ba()}),{merge:!0})}}),await i.commit(),await Pt();return}await n.collection(t).doc(String(e)).delete(),await Pt()}catch(r){throw te(r)}}async function bc(t){const e=Dt();if(!e||!mt()||!t)throw new Error("ADMIN_REQUIRED");const n=re.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(Ct("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Pt()}catch(r){throw te(r)}}async function yc(t,e,n){const r=Dt();if(!r||!mt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const a=await r.collection(t).where("pinned","==",!0).get();if(!a.empty){const i=r.batch();a.docs.forEach(s=>{s.id!==e&&i.set(s.ref,Ct(t,{pinned:!1}),{merge:!0})}),await i.commit()}}await r.collection(t).doc(e).set(Ct(t,{pinned:!!n}),{merge:!0}),await Pt()}catch(a){throw te(a)}}function ye(t,e=960,n=.74){return new Promise((r,a)=>{if(!t)return r("");const i=new FileReader;i.onerror=()=>a(new Error("READ_FAILED")),i.onload=()=>{const s=new Image;s.onerror=()=>a(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,e/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=i.result},i.readAsDataURL(t)})}const Sr="rdm-notify-baseline-v1",sr="rdm-alerts-history-v1",_s="rdm-perm-prompted-v1",gc=40;function Ps(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function dn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function vc(){try{return localStorage.getItem(_s)!=="1"}catch{return!1}}function Je(){try{localStorage.setItem(_s,"1")}catch{}}function $n(){const t=Ps(sr,[]);return Array.isArray(t)?t:[]}function As(){return $n().filter(t=>!t.read).length}function Ms(){const t=$n().map(e=>({...e,read:!0}));dn(sr,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Es(){dn(sr,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function wc(t){if(!t.length)return;const e=$n(),n=[...t,...e].slice(0,gc);dn(sr,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Sc(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const a=String(n.matchStatus||n.status||n.result||"").trim(),i=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${a}|${i}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||i||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official club notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"subpage",morePage:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function Rn(t){var o,l,c;if(!t||!((o=t.players)!=null&&o.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=Sc(t),n=Ps(Sr,null);if(!n||!n.initialized){const d={};Object.keys(e).forEach(u=>{d[u]=e[u].sig}),dn(Sr,{initialized:!0,signatures:d,updatedAt:Date.now()});return}const r=n.signatures||{},a=[],i=Date.now();Object.entries(e).forEach(([d,u])=>{const h=r[d];h!==u.sig&&(h===void 0||!d.startsWith("player:"))&&a.push({id:`${d}:${i}`,title:u.title,body:u.body,tag:u.tag,target:u.target,timeMs:i,read:!1})});const s={};if(Object.keys(e).forEach(d=>{s[d]=e[d].sig}),dn(Sr,{initialized:!0,signatures:s,updatedAt:i}),a.length){wc(a);const d=a.slice(0,3);for(let u=0;u<d.length;u++){const h=d[u];await Vl({title:h.title,body:h.body,tag:h.tag,id:Math.floor(i%1e5+u)})}}}let rn=[];function I(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function fe(){return rn.length>0}function Rs(){const t=rn.pop();return t&&t.isConnected?(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function ce(t){return rn.push(t),()=>{rn=rn.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function Cs(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function Oe({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${f(t)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${f(e)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${f(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(s);const o=ce(s);s.querySelector("[data-cancel]").onclick=o,s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(d){if(Cs(d)&&typeof i=="function"){o(),i(d);return}c.disabled=!1,I((d==null?void 0:d.message)||"Action failed")}}}function Fe({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",u=f(c.value??"");if(c.type==="textarea")return`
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
          <h3>${f(t)}</h3>
          ${e?`<p class="sheetSub">${f(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${f(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(s);const l=ce(s);s.querySelector("[data-cancel]").onclick=l,s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,u=d.querySelector('[type="submit"]');u.disabled=!0;try{const h={};n.forEach(p=>{var $;const y=d.elements[p.name];y&&(p.type==="checkbox"?h[p.name]=y.checked:p.type==="file"?h[p.name]=(($=y.files)==null?void 0:$[0])||null:p.type==="textarea"?h[p.name]=String(y.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):h[p.name]=String(y.value??"").trim())}),await a(h),l()}catch(h){if(Cs(h)&&typeof i=="function"){l(),i(h);return}u.disabled=!1,I((h==null?void 0:h.message)||"Save failed")}}}function $r({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
          <button type="button" class="themeChoiceRow ${t===a.id?"active":""}" data-pick-theme="${a.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${a.swatches.map(i=>`<span style="background:${i}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${f(a.label)}</strong>
              <span>${f(a.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===a.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=ce(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",a=>{a.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{e(a.dataset.pickTheme),r()})})}function vi(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${f(e||"Team Gallery")}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${f(t)}" alt="${f(e||"Gallery image")}" referrerPolicy="no-referrer">
    </div>
  `,document.body.appendChild(n);const r=ce(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function $c({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var a;const n=(a=e.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=ce(s);s.querySelector("[data-close-sheet]").onclick=o;const l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),d=l.getContext("2d"),u={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},h=()=>{d.clearRect(0,0,300,300);const y=Math.max(300/i.width,300/i.height)*u.scale,$=i.width*y,g=i.height*y,w=(300-$)/2+u.x,k=(300-g)/2+u.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(i,w,k,$,g),d.restore()};h(),c.oninput=p=>{u.scale=Number(p.target.value)||1,h()},l.onpointerdown=p=>{u.drag=!0,u.lx=p.clientX,u.ly=p.clientY,l.setPointerCapture(p.pointerId)},l.onpointermove=p=>{u.drag&&(u.x+=p.clientX-u.lx,u.y+=p.clientY-u.ly,u.lx=p.clientX,u.ly=p.clientY,h())},l.onpointerup=()=>{u.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",p=>{p.target===s&&o()}),s.querySelector("[data-save]").onclick=async p=>{const y=p.currentTarget;y.disabled=!0;try{const $=document.createElement("canvas");$.width=320,$.height=320,$.getContext("2d").drawImage(l,0,0,320,320);const g=$.toDataURL("image/jpeg",.72);await t(g),o()}catch($){y.disabled=!1,I(($==null?void 0:$.message)||"Photo save failed")}}},i.src=r.result},r.readAsDataURL(n)},e.click()}async function Ts({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:a}){var X;try{(X=document.fonts)!=null&&X.ready&&await Promise.race([document.fonts.ready,new Promise(Y=>setTimeout(Y,400))])}catch{}const i=1080,o=document.createElement("canvas").getContext("2d"),l=(Y,J,U,tt)=>{Y.font=tt;const K=String(J||"").replace(/\r/g,"").split(`
`),R=[];for(const T of K){const W=T.trim();if(!W){R.length&&R[R.length-1]!==""&&R.push("");continue}const Q=W.split(/\s+/);let Z="";for(const at of Q){const Mt=Z?`${Z} ${at}`:at;if(Y.measureText(Mt).width<=U)Z=Mt;else if(Z&&R.push(Z),Y.measureText(at).width<=U)Z=at;else{let pt="";for(const kt of at)Y.measureText(pt+kt).width<=U?pt+=kt:(pt&&R.push(pt),pt=kt);Z=pt}}Z&&R.push(Z)}for(;R.length&&R[R.length-1]==="";)R.pop();return R},c=Ft[t.id]||t.id,d=x(t.name||"RDM Player"),u=x(t.role||"Squad Member"),h=x(t.detail||""),p=x(t.nick||""),y=x(n||"Squad Member"),$=x(t.bio||""),g=(Array.isArray(t.socials)?t.socials:[]).filter(Y=>Y&&(typeof Y=="string"||Y.url||Y.name)),w=l(o,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),k=h?l(o,h,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],v=$?l(o,$,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],A=Math.max(1,w.length)*56,P=k.length?k.length*32+12:0,N=p?34:0,j=r>0?44:0,M=440+A+P+N+j,C=114,D=386,H=v.length?96+v.length*32:120,_=g.length?Math.ceil(g.length/2):0,q=_?88+_*80:0,rt=110,E=68,B=24;let L=24+M+B+C+B+D+B+H;q&&(L+=B+q),L+=B+rt;const nt=Math.max(1520,L+88),it=document.createElement("canvas");it.width=i,it.height=nt;const b=it.getContext("2d"),F=async Y=>{const J=String(Y||"").trim();if(!J)throw new Error("empty image");const U=tt=>new Promise((K,R)=>{const T=new Image;!tt.startsWith("data:")&&!tt.startsWith("blob:")&&(T.crossOrigin="anonymous");const W=setTimeout(()=>R(new Error("image timeout")),6500);T.onload=()=>{clearTimeout(W),K(T)},T.onerror=()=>{clearTimeout(W),R(new Error("image load failed"))},T.src=tt});if(/^https?:\/\//i.test(J)&&typeof fetch=="function"){const tt=typeof AbortController<"u"?new AbortController:null,K=tt?setTimeout(()=>{try{tt.abort()}catch{}},6e3):null;try{const R=await fetch(J,{mode:"cors",credentials:"omit",cache:"no-store",signal:tt==null?void 0:tt.signal});if(R.ok){const T=await R.blob(),W=URL.createObjectURL(T);return O.push(W),await U(W)}}catch{}finally{K&&clearTimeout(K)}}return await U(J)},O=[];try{const Y=(et,st,ht,vt,pe)=>{const xt=Math.min(pe,ht/2,vt/2);b.beginPath(),b.moveTo(et+xt,st),b.arcTo(et+ht,st,et+ht,st+vt,xt),b.arcTo(et+ht,st+vt,et,st+vt,xt),b.arcTo(et,st+vt,et,st,xt),b.arcTo(et,st,et+ht,st,xt),b.closePath()},J=(et,st,ht,vt,pe,xt,Wt,gr=1.5)=>{Y(et,st,ht,vt,pe),xt&&(b.fillStyle=xt,b.fill()),Wt&&(b.strokeStyle=Wt,b.lineWidth=gr,b.stroke())},U=b.createLinearGradient(0,0,0,nt);U.addColorStop(0,"#E9EAF0"),U.addColorStop(.45,"#F5F5F7"),U.addColorStop(1,"#E6E7ED"),b.fillStyle=U,b.fillRect(0,0,i,nt);const tt=b.createRadialGradient(i/2,160,40,i/2,160,560);tt.addColorStop(0,"rgba(200, 30, 37, 0.10)"),tt.addColorStop(1,"rgba(200, 30, 37, 0)"),b.fillStyle=tt,b.fillRect(0,0,i,720),b.save(),b.shadowColor="rgba(15, 23, 42, 0.14)",b.shadowBlur=42,b.shadowOffsetY=16,J(44,44,i-88,nt-88,44,"#FFFFFF",null),b.restore(),J(44,44,i-88,nt-88,44,null,"#DCDCE3",2);const K=68,R=E,T=i-136;b.save(),Y(K,R,T,M,34),b.clip();const W=b.createLinearGradient(K,R,K+T,R+M);W.addColorStop(0,"#101217"),W.addColorStop(.55,"#1D0A10"),W.addColorStop(1,"#2D0D16"),b.fillStyle=W,b.fillRect(K,R,T,M);const Q=b.createRadialGradient(i/2,R+250,20,i/2,R+250,340);Q.addColorStop(0,"rgba(225, 29, 72, 0.28)"),Q.addColorStop(1,"rgba(225, 29, 72, 0)"),b.fillStyle=Q,b.fillRect(K,R,T,M);let Z=null;try{Z=await F(a||V.logoPath)}catch{try{Z=await F(V.logoPath)}catch{}}Z?(b.save(),b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.fillStyle="#9E9E9E",b.fill(),b.clip(),b.drawImage(Z,K+32,R+28,56,56),b.restore()):(b.save(),b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.fillStyle="#C81E25",b.fill(),b.fillStyle="#FFFFFF",b.font='700 18px "Outfit", sans-serif',b.textAlign="center",b.fillText("RDM",K+60,R+62),b.restore()),b.strokeStyle="rgba(255,255,255,0.28)",b.lineWidth=2,b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.stroke(),b.textAlign="left",b.fillStyle="#FFFFFF",b.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Rehan Dominators Mahuawan",K+102,R+52),b.fillStyle="rgba(255, 255, 255, 0.68)",b.font='600 15px "Plus Jakarta Sans", sans-serif',b.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",K+102,R+75);const at=`${c} · ${t.id}`;b.font='700 16px "JetBrains Mono", monospace';const Mt=Math.max(150,b.measureText(at).width+36);J(K+T-Mt-30,R+34,Mt,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),b.textAlign="center",b.fillStyle="#F8FAFC",b.fillText(at,K+T-Mt/2-30,R+60);let pt=null;try{pt=await F(la(t.image,a))}catch{pt=Z}const kt=R+236,Et=118;if(b.save(),b.beginPath(),b.arc(i/2,kt,Et,0,Math.PI*2),b.fillStyle="#18181B",b.fill(),b.clip(),pt){const et=Math.max(Et*2/pt.width,Et*2/pt.height);b.drawImage(pt,i/2-pt.width*et/2,kt-pt.height*et/2,pt.width*et,pt.height*et)}else{const et=d.split(/\s+/).filter(Boolean).slice(0,2).map(st=>st[0].toUpperCase()).join("")||"RD";b.fillStyle="#E11D48",b.fillRect(i/2-Et,kt-Et,Et*2,Et*2),b.fillStyle="#FFFFFF",b.font='700 72px "Outfit", sans-serif',b.textAlign="center",b.fillText(et,i/2,kt+24)}b.restore(),b.strokeStyle="#E11D48",b.lineWidth=6,b.beginPath(),b.arc(i/2,kt,Et+5,0,Math.PI*2),b.stroke(),b.strokeStyle="rgba(255,255,255,0.22)",b.lineWidth=2,b.beginPath(),b.arc(i/2,kt,Et+13,0,Math.PI*2),b.stroke(),b.font='700 18px "Plus Jakarta Sans", sans-serif';const ue=Math.min(T-80,Math.max(200,b.measureText(u).width+48));J(i/2-ue/2,R+372,ue,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),b.fillStyle="#FECDD3",b.textAlign="center",b.fillText(u,i/2,R+397);let Rt=R+462;b.fillStyle="#FFFFFF",b.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const et of w)b.fillText(et,i/2,Rt),Rt+=56;if(r>0){const et=`★ ${r}× Player of the Match`;b.font='700 17px "Plus Jakarta Sans", sans-serif';const st=Math.max(210,b.measureText(et).width+40);J(i/2-st/2,Rt-22,st,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),b.fillStyle="#FDE68A",b.fillText(et,i/2,Rt+2),Rt+=44}if(p&&(b.fillStyle="rgba(255, 255, 255, 0.78)",b.font='600 19px "Plus Jakarta Sans", sans-serif',b.fillText(`Nickname: "${p}"`,i/2,Rt),Rt+=34),k.length){b.fillStyle="rgba(255, 255, 255, 0.86)",b.font='500 22px "Plus Jakarta Sans", sans-serif';for(const et of k)b.fillText(et,i/2,Rt+6),Rt+=32}b.restore(),J(K,R,T,M,34,null,"rgba(255,255,255,0.12)",1.5);let lt=R+M+B;const _e=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",y]],Ht=(T-36)/4;_e.forEach(([et,st],ht)=>{const vt=K+ht*(Ht+12);J(vt,lt,Ht,C,22,"#F5F5F7","#E4E4EA",1.5),b.textAlign="center",b.fillStyle="#C81E25",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(et,vt+Ht/2,lt+38),b.fillStyle="#0F172A",b.font=st.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',b.fillText(st,vt+Ht/2,lt+78,Ht-20)}),lt+=C+B,J(K,lt,T,D,28,"#F5F5F7","#E4E4EA",1.5),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("PERFORMANCE RECORD",K+28,lt+38),b.fillStyle="#0F172A",b.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Verified Career Statistics",K+28,lt+70),b.textAlign="right",b.fillStyle="#64748B",b.font='600 15px "JetBrains Mono", monospace',b.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",K+T-28,lt+56);const hl=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],Pn=(T-56-36)/4,An=lt+94;hl.forEach(([et,st],ht)=>{const vt=K+28+ht*(Pn+12);J(vt,An,Pn,118,20,"#FFFFFF","#E4E4EA",1.5),b.textAlign="center",b.fillStyle="#0F172A",b.font='700 42px "Outfit", sans-serif',b.fillText(st,vt+Pn/2,An+62),b.fillStyle="#64748B",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(et,vt+Pn/2,An+94)});const fl=[["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["POTM AWARDS",String(r)]],br=(T-56-24)/3,ml=An+134;if(fl.forEach(([et,st],ht)=>{const vt=ht%3,pe=Math.floor(ht/3),xt=K+28+vt*(br+12),Wt=ml+pe*68;J(xt,Wt,br,58,16,"#FFFFFF","#E4E4EA",1.2),b.textAlign="left",b.fillStyle="#64748B",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(et,xt+16,Wt+34),b.textAlign="right",b.fillStyle="#0F172A",b.font='700 18px "JetBrains Mono", monospace',b.fillText(st,xt+br-16,Wt+35)}),lt+=D+B,J(K,lt,T,H,28,"#F5F5F7","#E4E4EA",1.5),J(K+24,lt+26,6,H-52,3,"#C81E25",null),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("ABOUT PLAYER",K+44,lt+42),b.fillStyle="#0F172A",b.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Player Biography & Squad Profile",K+44,lt+70),v.length){b.fillStyle="#334155",b.font='500 22px "Plus Jakarta Sans", sans-serif';let et=lt+104;for(const st of v)st&&b.fillText(st,K+44,et),et+=32}else b.fillStyle="#475569",b.font='500 21px "Plus Jakarta Sans", sans-serif',b.fillText(`Official squad member of Rehan Dominators Mahuawan (${u}).`,K+44,lt+102);if(lt+=H+B,q){J(K,lt,T,q,28,"#F5F5F7","#E4E4EA",1.5),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("OFFICIAL CONNECTIONS",K+28,lt+38),b.fillStyle="#0F172A",b.font='700 22px "Outfit", sans-serif',b.fillText("Verified Social Profiles",K+28,lt+66);const et=(T-56-14)/2;g.forEach((st,ht)=>{const vt=ht%2,pe=Math.floor(ht/2),xt=K+28+vt*(et+14),Wt=lt+84+pe*74,gr=x(typeof st=="string"?`Social ${ht+1}`:st.name||`Social ${ht+1}`),yl=String(typeof st=="string"?st:st.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");J(xt,Wt,et,64,18,"#FFFFFF","#E4E4EA",1.2),b.textAlign="left",b.fillStyle="#0F172A",b.font='700 17px "Plus Jakarta Sans", sans-serif',b.fillText(gr,xt+18,Wt+27,et-36),b.fillStyle="#64748B",b.font='500 14px "JetBrains Mono", monospace',b.fillText(yl||"Verified RDM Link",xt+18,Wt+49,et-36)}),lt+=q+B}b.strokeStyle="#E4E4EA",b.lineWidth=1.5,b.beginPath(),b.moveTo(K,lt+4),b.lineTo(K+T,lt+4),b.stroke(),b.textAlign="center",b.fillStyle="#B45309",b.font='700 18px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",i/2,lt+44),b.fillStyle="#64748B",b.font='600 14px "JetBrains Mono", monospace',b.fillText("REHAN DOMINATORS MAHUWAN · OFFICIAL PLAYER IDENTITY CARD · EST. 2024",i/2,lt+74);const bl=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let Mn=null;try{Mn=await new Promise(et=>{try{it.toBlob(et,"image/png")}catch{et(null)}})}catch{}let yr="";try{yr=it.toDataURL("image/png")}catch{Mn&&typeof FileReader<"u"&&(yr=await new Promise(st=>{const ht=new FileReader;ht.onload=()=>st(String(ht.result||"")),ht.onerror=()=>st(""),ht.readAsDataURL(Mn)}))}const Pe=await Wl({dataUrl:yr,blob:Mn,fileName:bl});(Pe==null?void 0:Pe.method)==="gallery"?I("Player card saved to Gallery"):(Pe==null?void 0:Pe.method)==="share"?I("Select Save / Photos to store card"):I("Player card saved to Gallery / Downloads")}finally{O.forEach(Y=>{try{URL.revokeObjectURL(Y)}catch{}})}}function Ns({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:a,onOpenInstallSettings:i,onMarkAllRead:s,onClearAlerts:o,onOpenAlertTarget:l}){var p,y,$,g,w;const c=document.createElement("div");c.className="sheetOverlay show";const d=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],u=k=>k.length?`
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
        ${n&&!t.installUpdates?'<button type="button" class="btnSecondary btnSm" data-install-perm>Allow App Updates</button>':""}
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
      <div id="rdmAlertsInboxWrap">${u(e)}</div>
    </div>
  `,document.body.appendChild(c);const h=ce(c);c.querySelector("[data-close-sheet]").onclick=h,c.addEventListener("click",k=>{k.target===c&&h()}),(p=c.querySelector("[data-allow-all]"))==null||p.addEventListener("click",async k=>{const v=k.currentTarget;v.disabled=!0;try{const A=await(r==null?void 0:r());I(A!=null&&A.notifications?"All permissions updated":"Please allow permissions when prompted"),h()}catch{v.disabled=!1}}),(y=c.querySelector("[data-open-settings]"))==null||y.addEventListener("click",()=>{a==null||a()}),($=c.querySelector("[data-install-perm]"))==null||$.addEventListener("click",()=>{i==null||i()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{s==null||s(),c.querySelectorAll(".alertRow.is-unread").forEach(k=>k.classList.remove("is-unread")),I("All alerts marked read")}),(w=c.querySelector("[data-clear-alerts]"))==null||w.addEventListener("click",()=>{o==null||o();const k=c.querySelector("#rdmAlertsInboxWrap");k&&(k.innerHTML=u([])),I("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(k=>{k.addEventListener("click",()=>{const v=e[Number(k.dataset.alertIdx)];s==null||s(),h(),v!=null&&v.target&&typeof l=="function"&&l(v.target)})})}function kc({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:i=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const u=document.createElement("div");u.id="rdmUpdateSheetOverlay",u.className="sheetOverlay show";let h=!!(s&&o);const p=s?h?"Allow App Updates Setting":`Update App In-Place (v${f(n)})`:`Download APK v${f(n)}`,y=Number(e)>0?` (Code ${Number(e)})`:"",$=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};u.innerHTML=`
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
        <span class="metaCode">Installed: v${f(t)}${f(y)}</span>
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
  `,document.body.appendChild(u);const w=ce(u),k=u.querySelector("#rdmUpdatePermBox"),v=u.querySelector("#rdmUpdateProgressWrap"),A=u.querySelector("#rdmUpdateStatusText"),P=u.querySelector("#rdmUpdatePercentText"),N=u.querySelector("#rdmUpdateProgressFill"),j=u.querySelector("#rdmUpdateErrorBox"),M=u.querySelector("[data-download]"),C=u.querySelector("[data-later]");let D=()=>{};const H=()=>{D(),w()};typeof d=="function"&&(D=d(({percent:q=0,downloadedBytes:rt=0,totalBytes:E=0})=>{v.style.display="block",j.style.display="none";const B=Math.max(0,Math.min(100,Number(q)||0));N.style.width=`${B}%`,P.textContent=`${B}%`;const L=(rt/(1024*1024)).toFixed(1);if(E>0){const nt=(E/1048576).toFixed(1);A.textContent=B>=100?"Verifying & opening Android updater...":`Downloading ${L} / ${nt} MB...`}else A.textContent=`Downloading ${L} MB...`}));const _=u.querySelector("[data-close-sheet]");_&&!i&&(_.onclick=()=>{g(),H()}),C&&(C.onclick=()=>{g(),H()}),i||u.addEventListener("click",q=>{q.target===u&&(g(),H())}),M.onclick=async()=>{if(j.style.display="none",s&&h){h=!1,k.style.display="none",M.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),i||H();return}M.disabled=!0,M.textContent="Downloading Update...",v.style.display="block",A.textContent="Starting secure download...";try{const q=await(l==null?void 0:l());if(q&&q.needsPermission){h=!0,k.style.display="flex",v.style.display="none",M.disabled=!1,M.textContent="Allow App Updates Setting";return}A.textContent="Installer ready. Confirm Update on Android prompt.",P.textContent="100%",N.style.width="100%",M.disabled=!1,M.textContent=`Install Update v${n}`,i||setTimeout(()=>H(),900)}catch(q){M.disabled=!1,M.textContent=`Retry Update (v${n})`,j.textContent=(q==null?void 0:q.message)||"Unable to download update. Please check your connection and try again.",j.style.display="block"}}}function xa({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${f(t)}</h3>
          ${e?`<p class="sheetSub">${f(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(i);const s=ce(i);return i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",o=>{o.target===i&&s()}),typeof a=="function"&&a(i,s),s}function an(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Ls(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function _a(t){let e,n,r;t.length!==2?(e=an,n=(o,l)=>an(t(o),l),r=(o,l)=>t(o)-l):(e=t===an||t===Ls?t:xc,n=t,r=t);function a(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;n(o[u],l)<0?c=u+1:d=u}while(c<d)}return c}function i(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;n(o[u],l)<=0?c=u+1:d=u}while(c<d)}return c}function s(o,l,c=0,d=o.length){const u=a(o,l,c,d-1);return u>c&&r(o[u-1],l)>-r(o[u],l)?u-1:u}return{left:a,center:s,right:i}}function xc(){return 0}function _c(t){return t===null?NaN:+t}const Pc=_a(an),qr=Pc.right;_a(_c).center;class Hr extends Map{constructor(e,n=Ec){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,a]of e)this.set(r,a)}get(e){return super.get(wi(this,e))}has(e){return super.has(wi(this,e))}set(e,n){return super.set(Ac(this,e),n)}delete(e){return super.delete(Mc(this,e))}}function wi({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function Ac({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function Mc({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function Ec(t){return t!==null&&typeof t=="object"?t.valueOf():t}const Rc=Math.sqrt(50),Cc=Math.sqrt(10),Tc=Math.sqrt(2);function Un(t,e,n){const r=(e-t)/Math.max(0,n),a=Math.floor(Math.log10(r)),i=r/Math.pow(10,a),s=i>=Rc?10:i>=Cc?5:i>=Tc?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/s,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,a)*s,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?Un(t,e,n*2):[o,l,c]}function Bs(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[a,i,s]=r?Un(e,t,n):Un(t,e,n);if(!(i>=a))return[];const o=i-a+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(i-c)/-s;else for(let c=0;c<o;++c)l[c]=(i-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(a+c)/-s;else for(let c=0;c<o;++c)l[c]=(a+c)*s;return l}function qn(t,e,n){return e=+e,t=+t,n=+n,Un(t,e,n)[2]}function Ds(t,e,n){e=+e,t=+t,n=+n;const r=e<t,a=r?qn(e,t,n):qn(t,e,n);return(r?-1:1)*(a<0?1/-a:a)}function Is(t,e,n){t=+t,e=+e,n=(a=arguments.length)<2?(e=t,t=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((e-t)/n))|0,i=new Array(a);++r<a;)i[r]=t+r*n;return i}function Nc(t){return t}var Lc=4,Si=1e-6;function Bc(t){return"translate(0,"+t+")"}function Dc(t){return e=>+t(e)}function Ic(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function Oc(){return!this.__axis}function Fc(t,e){var n=[],r=null,a=null,i=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",u=Bc;function h(p){var y=r??(e.ticks?e.ticks.apply(e,n):e.domain()),$=a??(e.tickFormat?e.tickFormat.apply(e,n):Nc),g=Math.max(i,0)+o,w=e.range(),k=+w[0]+l,v=+w[w.length-1]+l,A=(e.bandwidth?Ic:Dc)(e.copy(),l),P=p.selection?p.selection():p,N=P.selectAll(".domain").data([null]),j=P.selectAll(".tick").data(y,e).order(),M=j.exit(),C=j.enter().append("g").attr("class","tick"),D=j.select("line"),H=j.select("text");N=N.merge(N.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),j=j.merge(C),D=D.merge(C.append("line").attr("stroke","currentColor").attr(d+"2",c*i)),H=H.merge(C.append("text").attr("fill","currentColor").attr(d,c*g).attr("dy","0.32em")),p!==P&&(N=N.transition(p),j=j.transition(p),D=D.transition(p),H=H.transition(p),M=M.transition(p).attr("opacity",Si).attr("transform",function(_){return isFinite(_=A(_))?u(_+l):this.getAttribute("transform")}),C.attr("opacity",Si).attr("transform",function(_){var q=this.parentNode.__axis;return u((q&&isFinite(q=q(_))?q:A(_))+l)})),M.remove(),N.attr("d",s?"M"+c*s+","+k+"H"+l+"V"+v+"H"+c*s:"M"+l+","+k+"V"+v),j.attr("opacity",1).attr("transform",function(_){return u(A(_)+l)}),D.attr(d+"2",c*i),H.attr(d,c*g).text($),P.filter(Oc).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),P.each(function(){this.__axis=A})}return h.scale=function(p){return arguments.length?(e=p,h):e},h.ticks=function(){return n=Array.from(arguments),h},h.tickArguments=function(p){return arguments.length?(n=p==null?[]:Array.from(p),h):n.slice()},h.tickValues=function(p){return arguments.length?(r=p==null?null:Array.from(p),h):r&&r.slice()},h.tickFormat=function(p){return arguments.length?(a=p,h):a},h.tickSize=function(p){return arguments.length?(i=s=+p,h):i},h.tickSizeInner=function(p){return arguments.length?(i=+p,h):i},h.tickSizeOuter=function(p){return arguments.length?(s=+p,h):s},h.tickPadding=function(p){return arguments.length?(o=+p,h):o},h.offset=function(p){return arguments.length?(l=+p,h):l},h}function Os(t){return Fc(Lc,t)}var Uc={value:()=>{}};function Pa(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Dn(n)}function Dn(t){this._=t}function qc(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Dn.prototype=Pa.prototype={constructor:Dn,on:function(t,e){var n=this._,r=qc(t+"",n),a,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((a=(t=r[i]).type)&&(a=Hc(n[a],t.name)))return a;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++i<s;)if(a=(t=r[i]).type)n[a]=$i(n[a],t.name,e);else if(e==null)for(a in n)n[a]=$i(n[a],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new Dn(t)},call:function(t,e){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,i;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(i=this._[t],r=0,a=i.length;r<a;++r)i[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],a=0,i=r.length;a<i;++a)r[a].value.apply(e,n)}};function Hc(t,e){for(var n=0,r=t.length,a;n<r;++n)if((a=t[n]).name===e)return a.value}function $i(t,e,n){for(var r=0,a=t.length;r<a;++r)if(t[r].name===e){t[r]=Uc,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var Wr="http://www.w3.org/1999/xhtml",Vr={svg:"http://www.w3.org/2000/svg",xhtml:Wr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function kn(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),Vr.hasOwnProperty(e)?{space:Vr[e],local:t}:t}function Wc(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===Wr&&e.documentElement.namespaceURI===Wr?e.createElement(t):e.createElementNS(n,t)}}function Vc(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function Aa(t){var e=kn(t);return(e.local?Vc:Wc)(e)}function jc(){}function or(t){return t==null?jc:function(){return this.querySelector(t)}}function Gc(t){typeof t!="function"&&(t=or(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=t.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new Nt(r,this._parents)}function zc(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Kc(){return[]}function Ma(t){return t==null?Kc:function(){return this.querySelectorAll(t)}}function Yc(t){return function(){return zc(t.apply(this,arguments))}}function Xc(t){typeof t=="function"?t=Yc(t):t=Ma(t);for(var e=this._groups,n=e.length,r=[],a=[],i=0;i<n;++i)for(var s=e[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(t.call(l,l.__data__,c,s)),a.push(l));return new Nt(r,a)}function Ea(t){return function(){return this.matches(t)}}function Fs(t){return function(e){return e.matches(t)}}var Jc=Array.prototype.find;function Qc(t){return function(){return Jc.call(this.children,t)}}function Zc(){return this.firstElementChild}function td(t){return this.select(t==null?Zc:Qc(typeof t=="function"?t:Fs(t)))}var ed=Array.prototype.filter;function nd(){return Array.from(this.children)}function rd(t){return function(){return ed.call(this.children,t)}}function ad(t){return this.selectAll(t==null?nd:rd(typeof t=="function"?t:Fs(t)))}function id(t){typeof t!="function"&&(t=Ea(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&t.call(l,l.__data__,c,i)&&o.push(l);return new Nt(r,this._parents)}function Us(t){return new Array(t.length)}function sd(){return new Nt(this._enter||this._groups.map(Us),this._parents)}function Hn(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Hn.prototype={constructor:Hn,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function od(t){return function(){return t}}function ld(t,e,n,r,a,i){for(var s=0,o,l=e.length,c=i.length;s<c;++s)(o=e[s])?(o.__data__=i[s],r[s]=o):n[s]=new Hn(t,i[s]);for(;s<l;++s)(o=e[s])&&(a[s]=o)}function cd(t,e,n,r,a,i,s){var o,l,c=new Map,d=e.length,u=i.length,h=new Array(d),p;for(o=0;o<d;++o)(l=e[o])&&(h[o]=p=s.call(l,l.__data__,o,e)+"",c.has(p)?a[o]=l:c.set(p,l));for(o=0;o<u;++o)p=s.call(t,i[o],o,i)+"",(l=c.get(p))?(r[o]=l,l.__data__=i[o],c.delete(p)):n[o]=new Hn(t,i[o]);for(o=0;o<d;++o)(l=e[o])&&c.get(h[o])===l&&(a[o]=l)}function dd(t){return t.__data__}function ud(t,e){if(!arguments.length)return Array.from(this,dd);var n=e?cd:ld,r=this._parents,a=this._groups;typeof t!="function"&&(t=od(t));for(var i=a.length,s=new Array(i),o=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],u=a[c],h=u.length,p=pd(t.call(d,d&&d.__data__,c,r)),y=p.length,$=o[c]=new Array(y),g=s[c]=new Array(y),w=l[c]=new Array(h);n(d,u,$,g,w,p,e);for(var k=0,v=0,A,P;k<y;++k)if(A=$[k]){for(k>=v&&(v=k+1);!(P=g[v])&&++v<y;);A._next=P||null}}return s=new Nt(s,r),s._enter=o,s._exit=l,s}function pd(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function hd(){return new Nt(this._exit||this._groups.map(Us),this._parents)}function fd(t,e,n){var r=this.enter(),a=this,i=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(a=e(a),a&&(a=a.selection())),n==null?i.remove():n(i),r&&a?r.merge(a).order():a}function md(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,a=n.length,i=r.length,s=Math.min(a,i),o=new Array(a),l=0;l<s;++l)for(var c=n[l],d=r[l],u=c.length,h=o[l]=new Array(u),p,y=0;y<u;++y)(p=c[y]||d[y])&&(h[y]=p);for(;l<a;++l)o[l]=n[l];return new Nt(o,this._parents)}function bd(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],a=r.length-1,i=r[a],s;--a>=0;)(s=r[a])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function yd(t){t||(t=gd);function e(u,h){return u&&h?t(u.__data__,h.__data__):!u-!h}for(var n=this._groups,r=n.length,a=new Array(r),i=0;i<r;++i){for(var s=n[i],o=s.length,l=a[i]=new Array(o),c,d=0;d<o;++d)(c=s[d])&&(l[d]=c);l.sort(e)}return new Nt(a,this._parents).order()}function gd(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function vd(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function wd(){return Array.from(this)}function Sd(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,i=r.length;a<i;++a){var s=r[a];if(s)return s}return null}function $d(){let t=0;for(const e of this)++t;return t}function kd(){return!this.node()}function xd(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var a=e[n],i=0,s=a.length,o;i<s;++i)(o=a[i])&&t.call(o,o.__data__,i,a);return this}function _d(t){return function(){this.removeAttribute(t)}}function Pd(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Ad(t,e){return function(){this.setAttribute(t,e)}}function Md(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Ed(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function Rd(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function Cd(t,e){var n=kn(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?Pd:_d:typeof e=="function"?n.local?Rd:Ed:n.local?Md:Ad)(n,e))}function Ra(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Td(t){return function(){this.style.removeProperty(t)}}function Nd(t,e,n){return function(){this.style.setProperty(t,e,n)}}function Ld(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function Bd(t,e,n){return arguments.length>1?this.each((e==null?Td:typeof e=="function"?Ld:Nd)(t,e,n??"")):Se(this.node(),t)}function Se(t,e){return t.style.getPropertyValue(e)||Ra(t).getComputedStyle(t,null).getPropertyValue(e)}function Dd(t){return function(){delete this[t]}}function Id(t,e){return function(){this[t]=e}}function Od(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function Fd(t,e){return arguments.length>1?this.each((e==null?Dd:typeof e=="function"?Od:Id)(t,e)):this.node()[t]}function qs(t){return t.trim().split(/^|\s+/)}function Ca(t){return t.classList||new Hs(t)}function Hs(t){this._node=t,this._names=qs(t.getAttribute("class")||"")}Hs.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function Ws(t,e){for(var n=Ca(t),r=-1,a=e.length;++r<a;)n.add(e[r])}function Vs(t,e){for(var n=Ca(t),r=-1,a=e.length;++r<a;)n.remove(e[r])}function Ud(t){return function(){Ws(this,t)}}function qd(t){return function(){Vs(this,t)}}function Hd(t,e){return function(){(e.apply(this,arguments)?Ws:Vs)(this,t)}}function Wd(t,e){var n=qs(t+"");if(arguments.length<2){for(var r=Ca(this.node()),a=-1,i=n.length;++a<i;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof e=="function"?Hd:e?Ud:qd)(n,e))}function Vd(){this.textContent=""}function jd(t){return function(){this.textContent=t}}function Gd(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function zd(t){return arguments.length?this.each(t==null?Vd:(typeof t=="function"?Gd:jd)(t)):this.node().textContent}function Kd(){this.innerHTML=""}function Yd(t){return function(){this.innerHTML=t}}function Xd(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function Jd(t){return arguments.length?this.each(t==null?Kd:(typeof t=="function"?Xd:Yd)(t)):this.node().innerHTML}function Qd(){this.nextSibling&&this.parentNode.appendChild(this)}function Zd(){return this.each(Qd)}function tu(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function eu(){return this.each(tu)}function nu(t){var e=typeof t=="function"?t:Aa(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function ru(){return null}function au(t,e){var n=typeof t=="function"?t:Aa(t),r=e==null?ru:typeof e=="function"?e:or(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function iu(){var t=this.parentNode;t&&t.removeChild(this)}function su(){return this.each(iu)}function ou(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function lu(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function cu(t){return this.select(t?lu:ou)}function du(t){return arguments.length?this.property("__data__",t):this.node().__data__}function uu(t){return function(e){t.call(this,e,this.__data__)}}function pu(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function hu(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,a=e.length,i;n<a;++n)i=e[n],(!t.type||i.type===t.type)&&i.name===t.name?this.removeEventListener(i.type,i.listener,i.options):e[++r]=i;++r?e.length=r:delete this.__on}}}function fu(t,e,n){return function(){var r=this.__on,a,i=uu(e);if(r){for(var s=0,o=r.length;s<o;++s)if((a=r[s]).type===t.type&&a.name===t.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=i,a.options=n),a.value=e;return}}this.addEventListener(t.type,i,n),a={type:t.type,name:t.name,value:e,listener:i,options:n},r?r.push(a):this.__on=[a]}}function mu(t,e,n){var r=pu(t+""),a,i=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(a=0,d=o[l];a<i;++a)if((s=r[a]).type===d.type&&s.name===d.name)return d.value}return}for(o=e?fu:hu,a=0;a<i;++a)this.each(o(r[a],e,n));return this}function js(t,e,n){var r=Ra(t),a=r.CustomEvent;typeof a=="function"?a=new a(e,n):(a=r.document.createEvent("Event"),n?(a.initEvent(e,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(e,!1,!1)),t.dispatchEvent(a)}function bu(t,e){return function(){return js(this,t,e)}}function yu(t,e){return function(){return js(this,t,e.apply(this,arguments))}}function gu(t,e){return this.each((typeof e=="function"?yu:bu)(t,e))}function*vu(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,i=r.length,s;a<i;++a)(s=r[a])&&(yield s)}var Gs=[null];function Nt(t,e){this._groups=t,this._parents=e}function Ge(){return new Nt([[document.documentElement]],Gs)}function wu(){return this}Nt.prototype=Ge.prototype={constructor:Nt,select:Gc,selectAll:Xc,selectChild:td,selectChildren:ad,filter:id,data:ud,enter:sd,exit:hd,join:fd,merge:md,selection:wu,order:bd,sort:yd,call:vd,nodes:wd,node:Sd,size:$d,empty:kd,each:xd,attr:Cd,style:Bd,property:Fd,classed:Wd,text:zd,html:Jd,raise:Zd,lower:eu,append:nu,insert:au,remove:su,clone:cu,datum:du,on:mu,dispatch:gu,[Symbol.iterator]:vu};function zs(t){return typeof t=="string"?new Nt([[document.querySelector(t)]],[document.documentElement]):new Nt([[t]],Gs)}var Su=0;function ki(){this._="@"+(++Su).toString(36)}ki.prototype={constructor:ki,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function ze(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function xn(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function de(){}var $e=.7,Ue=1/$e,Te="\\s*([+-]?\\d+)\\s*",un="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Vt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",$u=/^#([0-9a-f]{3,8})$/,ku=new RegExp(`^rgb\\(${Te},${Te},${Te}\\)$`),xu=new RegExp(`^rgb\\(${Vt},${Vt},${Vt}\\)$`),_u=new RegExp(`^rgba\\(${Te},${Te},${Te},${un}\\)$`),Pu=new RegExp(`^rgba\\(${Vt},${Vt},${Vt},${un}\\)$`),Au=new RegExp(`^hsl\\(${un},${Vt},${Vt}\\)$`),Mu=new RegExp(`^hsla\\(${un},${Vt},${Vt},${un}\\)$`),xi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};ze(de,se,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:_i,formatHex:_i,formatHex8:Eu,formatHsl:Ru,formatRgb:Pi,toString:Pi});function _i(){return this.rgb().formatHex()}function Eu(){return this.rgb().formatHex8()}function Ru(){return Ks(this).formatHsl()}function Pi(){return this.rgb().formatRgb()}function se(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=$u.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?Ai(e):n===3?new $t(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?Cn(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?Cn(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=ku.exec(t))?new $t(e[1],e[2],e[3],1):(e=xu.exec(t))?new $t(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=_u.exec(t))?Cn(e[1],e[2],e[3],e[4]):(e=Pu.exec(t))?Cn(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Au.exec(t))?Ri(e[1],e[2]/100,e[3]/100,1):(e=Mu.exec(t))?Ri(e[1],e[2]/100,e[3]/100,e[4]):xi.hasOwnProperty(t)?Ai(xi[t]):t==="transparent"?new $t(NaN,NaN,NaN,0):null}function Ai(t){return new $t(t>>16&255,t>>8&255,t&255,1)}function Cn(t,e,n,r){return r<=0&&(t=e=n=NaN),new $t(t,e,n,r)}function Ta(t){return t instanceof de||(t=se(t)),t?(t=t.rgb(),new $t(t.r,t.g,t.b,t.opacity)):new $t}function Wn(t,e,n,r){return arguments.length===1?Ta(t):new $t(t,e,n,r??1)}function $t(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}ze($t,Wn,xn(de,{brighter(t){return t=t==null?Ue:Math.pow(Ue,t),new $t(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?$e:Math.pow($e,t),new $t(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new $t(ve(this.r),ve(this.g),ve(this.b),Vn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Mi,formatHex:Mi,formatHex8:Cu,formatRgb:Ei,toString:Ei}));function Mi(){return`#${ge(this.r)}${ge(this.g)}${ge(this.b)}`}function Cu(){return`#${ge(this.r)}${ge(this.g)}${ge(this.b)}${ge((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ei(){const t=Vn(this.opacity);return`${t===1?"rgb(":"rgba("}${ve(this.r)}, ${ve(this.g)}, ${ve(this.b)}${t===1?")":`, ${t})`}`}function Vn(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function ve(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function ge(t){return t=ve(t),(t<16?"0":"")+t.toString(16)}function Ri(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new It(t,e,n,r)}function Ks(t){if(t instanceof It)return new It(t.h,t.s,t.l,t.opacity);if(t instanceof de||(t=se(t)),!t)return new It;if(t instanceof It)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,a=Math.min(e,n,r),i=Math.max(e,n,r),s=NaN,o=i-a,l=(i+a)/2;return o?(e===i?s=(n-r)/o+(n<r)*6:n===i?s=(r-e)/o+2:s=(e-n)/o+4,o/=l<.5?i+a:2-i-a,s*=60):o=l>0&&l<1?0:s,new It(s,o,l,t.opacity)}function Ys(t,e,n,r){return arguments.length===1?Ks(t):new It(t,e,n,r??1)}function It(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}ze(It,Ys,xn(de,{brighter(t){return t=t==null?Ue:Math.pow(Ue,t),new It(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?$e:Math.pow($e,t),new It(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,a=2*n-r;return new $t(kr(t>=240?t-240:t+120,a,r),kr(t,a,r),kr(t<120?t+240:t-120,a,r),this.opacity)},clamp(){return new It(Ci(this.h),Tn(this.s),Tn(this.l),Vn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=Vn(this.opacity);return`${t===1?"hsl(":"hsla("}${Ci(this.h)}, ${Tn(this.s)*100}%, ${Tn(this.l)*100}%${t===1?")":`, ${t})`}`}}));function Ci(t){return t=(t||0)%360,t<0?t+360:t}function Tn(t){return Math.max(0,Math.min(1,t||0))}function kr(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const Xs=Math.PI/180,Js=180/Math.PI,jn=18,Qs=.96422,Zs=1,to=.82521,eo=4/29,Ne=6/29,no=3*Ne*Ne,Tu=Ne*Ne*Ne;function ro(t){if(t instanceof jt)return new jt(t.l,t.a,t.b,t.opacity);if(t instanceof Xt)return so(t);t instanceof $t||(t=Ta(t));var e=Ar(t.r),n=Ar(t.g),r=Ar(t.b),a=xr((.2225045*e+.7168786*n+.0606169*r)/Zs),i,s;return e===n&&n===r?i=s=a:(i=xr((.4360747*e+.3850649*n+.1430804*r)/Qs),s=xr((.0139322*e+.0971045*n+.7141733*r)/to)),new jt(116*a-16,500*(i-a),200*(a-s),t.opacity)}function ao(t,e,n,r){return arguments.length===1?ro(t):new jt(t,e,n,r??1)}function jt(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}ze(jt,ao,xn(de,{brighter(t){return new jt(this.l+jn*(t??1),this.a,this.b,this.opacity)},darker(t){return new jt(this.l-jn*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=Qs*_r(e),t=Zs*_r(t),n=to*_r(n),new $t(Pr(3.1338561*e-1.6168667*t-.4906146*n),Pr(-.9787684*e+1.9161415*t+.033454*n),Pr(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function xr(t){return t>Tu?Math.pow(t,1/3):t/no+eo}function _r(t){return t>Ne?t*t*t:no*(t-eo)}function Pr(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function Ar(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Nu(t){if(t instanceof Xt)return new Xt(t.h,t.c,t.l,t.opacity);if(t instanceof jt||(t=ro(t)),t.a===0&&t.b===0)return new Xt(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Js;return new Xt(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function io(t,e,n,r){return arguments.length===1?Nu(t):new Xt(t,e,n,r??1)}function Xt(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function so(t){if(isNaN(t.h))return new jt(t.l,0,0,t.opacity);var e=t.h*Xs;return new jt(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}ze(Xt,io,xn(de,{brighter(t){return new Xt(this.h,this.c,this.l+jn*(t??1),this.opacity)},darker(t){return new Xt(this.h,this.c,this.l-jn*(t??1),this.opacity)},rgb(){return so(this).rgb()}}));var oo=-.14861,Na=1.78277,La=-.29227,lr=-.90649,pn=1.97294,Ti=pn*lr,Ni=pn*Na,Li=Na*La-lr*oo;function Lu(t){if(t instanceof we)return new we(t.h,t.s,t.l,t.opacity);t instanceof $t||(t=Ta(t));var e=t.r/255,n=t.g/255,r=t.b/255,a=(Li*r+Ti*e-Ni*n)/(Li+Ti-Ni),i=r-a,s=(pn*(n-a)-La*i)/lr,o=Math.sqrt(s*s+i*i)/(pn*a*(1-a)),l=o?Math.atan2(s,i)*Js-120:NaN;return new we(l<0?l+360:l,o,a,t.opacity)}function Gn(t,e,n,r){return arguments.length===1?Lu(t):new we(t,e,n,r??1)}function we(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}ze(we,Gn,xn(de,{brighter(t){return t=t==null?Ue:Math.pow(Ue,t),new we(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?$e:Math.pow($e,t),new we(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*Xs,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),a=Math.sin(t);return new $t(255*(e+n*(oo*r+Na*a)),255*(e+n*(La*r+lr*a)),255*(e+n*(pn*r)),this.opacity)}}));var cr=t=>()=>t;function lo(t,e){return function(n){return t+n*e}}function Bu(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Du(t,e){var n=e-t;return n?lo(t,n>180||n<-180?n-360*Math.round(n/360):n):cr(isNaN(t)?e:t)}function Iu(t){return(t=+t)==1?Le:function(e,n){return n-e?Bu(e,n,t):cr(isNaN(e)?n:e)}}function Le(t,e){var n=e-t;return n?lo(t,n):cr(isNaN(t)?e:t)}var hn=(function t(e){var n=Iu(e);function r(a,i){var s=n((a=Wn(a)).r,(i=Wn(i)).r),o=n(a.g,i.g),l=n(a.b,i.b),c=Le(a.opacity,i.opacity);return function(d){return a.r=s(d),a.g=o(d),a.b=l(d),a.opacity=c(d),a+""}}return r.gamma=t,r})(1);function co(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),a;return function(i){for(a=0;a<n;++a)r[a]=t[a]*(1-i)+e[a]*i;return r}}function Ou(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Fu(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,a=new Array(r),i=new Array(n),s;for(s=0;s<r;++s)a[s]=dr(t[s],e[s]);for(;s<n;++s)i[s]=e[s];return function(o){for(s=0;s<r;++s)i[s]=a[s](o);return i}}function uo(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function Lt(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function po(t,e){var n={},r={},a;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(a in e)a in t?n[a]=dr(t[a],e[a]):r[a]=e[a];return function(i){for(a in n)r[a]=n[a](i);return r}}var jr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Mr=new RegExp(jr.source,"g");function Uu(t){return function(){return t}}function qu(t){return function(e){return t(e)+""}}function Ba(t,e){var n=jr.lastIndex=Mr.lastIndex=0,r,a,i,s=-1,o=[],l=[];for(t=t+"",e=e+"";(r=jr.exec(t))&&(a=Mr.exec(e));)(i=a.index)>n&&(i=e.slice(n,i),o[s]?o[s]+=i:o[++s]=i),(r=r[0])===(a=a[0])?o[s]?o[s]+=a:o[++s]=a:(o[++s]=null,l.push({i:s,x:Lt(r,a)})),n=Mr.lastIndex;return n<e.length&&(i=e.slice(n),o[s]?o[s]+=i:o[++s]=i),o.length<2?l[0]?qu(l[0].x):Uu(e):(e=l.length,function(c){for(var d=0,u;d<e;++d)o[(u=l[d]).i]=u.x(c);return o.join("")})}function dr(t,e){var n=typeof e,r;return e==null||n==="boolean"?cr(e):(n==="number"?Lt:n==="string"?(r=se(e))?(e=r,hn):Ba:e instanceof se?hn:e instanceof Date?uo:Ou(e)?co:Array.isArray(e)?Fu:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?po:Lt)(t,e)}function ho(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var Bi=180/Math.PI,Gr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function fo(t,e,n,r,a,i){var s,o,l;return(s=Math.sqrt(t*t+e*e))&&(t/=s,e/=s),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,s=-s),{translateX:a,translateY:i,rotate:Math.atan2(e,t)*Bi,skewX:Math.atan(l)*Bi,scaleX:s,scaleY:o}}var Nn;function Hu(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?Gr:fo(e.a,e.b,e.c,e.d,e.e,e.f)}function Wu(t){return t==null||(Nn||(Nn=document.createElementNS("http://www.w3.org/2000/svg","g")),Nn.setAttribute("transform",t),!(t=Nn.transform.baseVal.consolidate()))?Gr:(t=t.matrix,fo(t.a,t.b,t.c,t.d,t.e,t.f))}function mo(t,e,n,r){function a(c){return c.length?c.pop()+" ":""}function i(c,d,u,h,p,y){if(c!==u||d!==h){var $=p.push("translate(",null,e,null,n);y.push({i:$-4,x:Lt(c,u)},{i:$-2,x:Lt(d,h)})}else(u||h)&&p.push("translate("+u+e+h+n)}function s(c,d,u,h){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),h.push({i:u.push(a(u)+"rotate(",null,r)-2,x:Lt(c,d)})):d&&u.push(a(u)+"rotate("+d+r)}function o(c,d,u,h){c!==d?h.push({i:u.push(a(u)+"skewX(",null,r)-2,x:Lt(c,d)}):d&&u.push(a(u)+"skewX("+d+r)}function l(c,d,u,h,p,y){if(c!==u||d!==h){var $=p.push(a(p)+"scale(",null,",",null,")");y.push({i:$-4,x:Lt(c,u)},{i:$-2,x:Lt(d,h)})}else(u!==1||h!==1)&&p.push(a(p)+"scale("+u+","+h+")")}return function(c,d){var u=[],h=[];return c=t(c),d=t(d),i(c.translateX,c.translateY,d.translateX,d.translateY,u,h),s(c.rotate,d.rotate,u,h),o(c.skewX,d.skewX,u,h),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,u,h),c=d=null,function(p){for(var y=-1,$=h.length,g;++y<$;)u[(g=h[y]).i]=g.x(p);return u.join("")}}}var bo=mo(Hu,"px, ","px)","deg)"),yo=mo(Wu,", ",")",")"),Vu=1e-12;function Di(t){return((t=Math.exp(t))+1/t)/2}function ju(t){return((t=Math.exp(t))-1/t)/2}function Gu(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function a(i,s){var o=i[0],l=i[1],c=i[2],d=s[0],u=s[1],h=s[2],p=d-o,y=u-l,$=p*p+y*y,g,w;if($<Vu)w=Math.log(h/c)/e,g=function(j){return[o+j*p,l+j*y,c*Math.exp(e*j*w)]};else{var k=Math.sqrt($),v=(h*h-c*c+r*$)/(2*c*n*k),A=(h*h-c*c-r*$)/(2*h*n*k),P=Math.log(Math.sqrt(v*v+1)-v),N=Math.log(Math.sqrt(A*A+1)-A);w=(N-P)/e,g=function(j){var M=j*w,C=Di(P),D=c/(n*k)*(C*Gu(e*M+P)-ju(P));return[o+D*p,l+D*y,c*C/Di(e*M+P)]}}return g.duration=Math.abs(w)*1e3*e/Math.SQRT2,g}return a.rho=function(i){var s=Math.max(.001,+i),o=s*s,l=o*o;return t(s,o,l)},a})(Math.SQRT2,2,4);function go(t){return(function e(n){n=+n;function r(a,i){var s=t((a=Gn(a)).h,(i=Gn(i)).h),o=Le(a.s,i.s),l=Le(a.l,i.l),c=Le(a.opacity,i.opacity);return function(d){return a.h=s(d),a.s=o(d),a.l=l(Math.pow(d,n)),a.opacity=c(d),a+""}}return r.gamma=e,r})(1)}go(Du);go(Le);var qe=0,Qe=0,Xe=0,vo=1e3,zn,Ze,Kn=0,ke=0,ur=0,fn=typeof performance=="object"&&performance.now?performance:Date,wo=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function pr(){return ke||(wo(zu),ke=fn.now()+ur)}function zu(){ke=0}function Yn(){this._call=this._time=this._next=null}Yn.prototype=Da.prototype={constructor:Yn,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?pr():+n)+(e==null?0:+e),!this._next&&Ze!==this&&(Ze?Ze._next=this:zn=this,Ze=this),this._call=t,this._time=n,zr()},stop:function(){this._call&&(this._call=null,this._time=1/0,zr())}};function Da(t,e,n){var r=new Yn;return r.restart(t,e,n),r}function So(){pr(),++qe;for(var t=zn,e;t;)(e=ke-t._time)>=0&&t._call.call(void 0,e),t=t._next;--qe}function Ii(){ke=(Kn=fn.now())+ur,qe=Qe=0;try{So()}finally{qe=0,Yu(),ke=0}}function Ku(){var t=fn.now(),e=t-Kn;e>vo&&(ur-=e,Kn=t)}function Yu(){for(var t,e=zn,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:zn=n);Ze=t,zr(r)}function zr(t){if(!qe){Qe&&(Qe=clearTimeout(Qe));var e=t-ke;e>24?(t<1/0&&(Qe=setTimeout(Ii,Math.ceil(t-fn.now()-ur)+1)),Xe&&(Xe=clearInterval(Xe))):(Xe||(Kn=fn.now(),Xe=setInterval(Ku,vo)),qe=1,wo(Ii))}}function Kr(t,e,n){var r=new Yn;return e=e==null?0:+e,r.restart(a=>{r.stop(),t(a+e)},e,n),r}function Yr(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var Ia=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(Ia);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(Ia);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(Ia);function Xn(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var Oa=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(Oa);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(Oa);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(Oa);var He=2*Math.PI,Fa=1,Ua=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=He);function a(i){return e*Xn(- --i)*Math.sin((r-i)/n)}return a.amplitude=function(i){return t(i,n*He)},a.period=function(i){return t(e,i)},a})(Fa,Ua);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=He);function a(i){return 1-e*Xn(i=+i)*Math.sin((i+r)/n)}return a.amplitude=function(i){return t(i,n*He)},a.period=function(i){return t(e,i)},a})(Fa,Ua);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=He);function a(i){return((i=i*2-1)<0?e*Xn(-i)*Math.sin((r-i)/n):2-e*Xn(i)*Math.sin((r+i)/n))/2}return a.amplitude=function(i){return t(i,n*He)},a.period=function(i){return t(e,i)},a})(Fa,Ua);var Xu=Pa("start","end","cancel","interrupt"),Ju=[],$o=0,Oi=1,Xr=2,In=3,Fi=4,Jr=5,On=6;function hr(t,e,n,r,a,i){var s=t.__transition;if(!s)t.__transition={};else if(n in s)return;Qu(t,n,{name:e,index:r,group:a,on:Xu,tween:Ju,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:$o})}function qa(t,e){var n=qt(t,e);if(n.state>$o)throw new Error("too late; already scheduled");return n}function Gt(t,e){var n=qt(t,e);if(n.state>In)throw new Error("too late; already running");return n}function qt(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function Qu(t,e,n){var r=t.__transition,a;r[e]=n,n.timer=Da(i,0,n.time);function i(c){n.state=Oi,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,u,h,p;if(n.state!==Oi)return l();for(d in r)if(p=r[d],p.name===n.name){if(p.state===In)return Kr(s);p.state===Fi?(p.state=On,p.timer.stop(),p.on.call("interrupt",t,t.__data__,p.index,p.group),delete r[d]):+d<e&&(p.state=On,p.timer.stop(),p.on.call("cancel",t,t.__data__,p.index,p.group),delete r[d])}if(Kr(function(){n.state===In&&(n.state=Fi,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Xr,n.on.call("start",t,t.__data__,n.index,n.group),n.state===Xr){for(n.state=In,a=new Array(h=n.tween.length),d=0,u=-1;d<h;++d)(p=n.tween[d].value.call(t,t.__data__,n.index,n.group))&&(a[++u]=p);a.length=u+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Jr,1),u=-1,h=a.length;++u<h;)a[u].call(t,d);n.state===Jr&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=On,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function ko(t,e){var n=t.__transition,r,a,i=!0,s;if(n){e=e==null?null:e+"";for(s in n){if((r=n[s]).name!==e){i=!1;continue}a=r.state>Xr&&r.state<Jr,r.state=On,r.timer.stop(),r.on.call(a?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[s]}i&&delete t.__transition}}function Zu(t){return this.each(function(){ko(this,t)})}function tp(t,e){var n,r;return function(){var a=Gt(this,t),i=a.tween;if(i!==n){r=n=i;for(var s=0,o=r.length;s<o;++s)if(r[s].name===e){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function ep(t,e,n){var r,a;if(typeof n!="function")throw new Error;return function(){var i=Gt(this,t),s=i.tween;if(s!==r){a=(r=s).slice();for(var o={name:e,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===e){a[l]=o;break}l===c&&a.push(o)}i.tween=a}}function np(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=qt(this.node(),n).tween,a=0,i=r.length,s;a<i;++a)if((s=r[a]).name===t)return s.value;return null}return this.each((e==null?tp:ep)(n,t,e))}function Ha(t,e,n){var r=t._id;return t.each(function(){var a=Gt(this,r);(a.value||(a.value={}))[e]=n.apply(this,arguments)}),function(a){return qt(a,r).value[e]}}function xo(t,e){var n;return(typeof e=="number"?Lt:e instanceof se?hn:(n=se(e))?(e=n,hn):Ba)(t,e)}function rp(t){return function(){this.removeAttribute(t)}}function ap(t){return function(){this.removeAttributeNS(t.space,t.local)}}function ip(t,e,n){var r,a=n+"",i;return function(){var s=this.getAttribute(t);return s===a?null:s===r?i:i=e(r=s,n)}}function sp(t,e,n){var r,a=n+"",i;return function(){var s=this.getAttributeNS(t.space,t.local);return s===a?null:s===r?i:i=e(r=s,n)}}function op(t,e,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(t):(s=this.getAttribute(t),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o)))}}function lp(t,e,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(s=this.getAttributeNS(t.space,t.local),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o)))}}function cp(t,e){var n=kn(t),r=n==="transform"?yo:xo;return this.attrTween(t,typeof e=="function"?(n.local?lp:op)(n,r,Ha(this,"attr."+t,e)):e==null?(n.local?ap:rp)(n):(n.local?sp:ip)(n,r,e))}function dp(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function up(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function pp(t,e){var n,r;function a(){var i=e.apply(this,arguments);return i!==r&&(n=(r=i)&&up(t,i)),n}return a._value=e,a}function hp(t,e){var n,r;function a(){var i=e.apply(this,arguments);return i!==r&&(n=(r=i)&&dp(t,i)),n}return a._value=e,a}function fp(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=kn(t);return this.tween(n,(r.local?pp:hp)(r,e))}function mp(t,e){return function(){qa(this,t).delay=+e.apply(this,arguments)}}function bp(t,e){return e=+e,function(){qa(this,t).delay=e}}function yp(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?mp:bp)(e,t)):qt(this.node(),e).delay}function gp(t,e){return function(){Gt(this,t).duration=+e.apply(this,arguments)}}function vp(t,e){return e=+e,function(){Gt(this,t).duration=e}}function wp(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?gp:vp)(e,t)):qt(this.node(),e).duration}function Sp(t,e){if(typeof e!="function")throw new Error;return function(){Gt(this,t).ease=e}}function $p(t){var e=this._id;return arguments.length?this.each(Sp(e,t)):qt(this.node(),e).ease}function kp(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;Gt(this,t).ease=n}}function xp(t){if(typeof t!="function")throw new Error;return this.each(kp(this._id,t))}function _p(t){typeof t!="function"&&(t=Ea(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&t.call(l,l.__data__,c,i)&&o.push(l);return new Jt(r,this._parents,this._name,this._id)}function Pp(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,a=n.length,i=Math.min(r,a),s=new Array(r),o=0;o<i;++o)for(var l=e[o],c=n[o],d=l.length,u=s[o]=new Array(d),h,p=0;p<d;++p)(h=l[p]||c[p])&&(u[p]=h);for(;o<r;++o)s[o]=e[o];return new Jt(s,this._parents,this._name,this._id)}function Ap(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function Mp(t,e,n){var r,a,i=Ap(e)?qa:Gt;return function(){var s=i(this,t),o=s.on;o!==r&&(a=(r=o).copy()).on(e,n),s.on=a}}function Ep(t,e){var n=this._id;return arguments.length<2?qt(this.node(),n).on.on(t):this.each(Mp(n,t,e))}function Rp(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function Cp(){return this.on("end.remove",Rp(this._id))}function Tp(t){var e=this._name,n=this._id;typeof t!="function"&&(t=or(t));for(var r=this._groups,a=r.length,i=new Array(a),s=0;s<a;++s)for(var o=r[s],l=o.length,c=i[s]=new Array(l),d,u,h=0;h<l;++h)(d=o[h])&&(u=t.call(d,d.__data__,h,o))&&("__data__"in d&&(u.__data__=d.__data__),c[h]=u,hr(c[h],e,n,h,c,qt(d,n)));return new Jt(i,this._parents,e,n)}function Np(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Ma(t));for(var r=this._groups,a=r.length,i=[],s=[],o=0;o<a;++o)for(var l=r[o],c=l.length,d,u=0;u<c;++u)if(d=l[u]){for(var h=t.call(d,d.__data__,u,l),p,y=qt(d,n),$=0,g=h.length;$<g;++$)(p=h[$])&&hr(p,e,n,$,h,y);i.push(h),s.push(d)}return new Jt(i,s,e,n)}var Lp=Ge.prototype.constructor;function Bp(){return new Lp(this._groups,this._parents)}function Dp(t,e){var n,r,a;return function(){var i=Se(this,t),s=(this.style.removeProperty(t),Se(this,t));return i===s?null:i===n&&s===r?a:a=e(n=i,r=s)}}function _o(t){return function(){this.style.removeProperty(t)}}function Ip(t,e,n){var r,a=n+"",i;return function(){var s=Se(this,t);return s===a?null:s===r?i:i=e(r=s,n)}}function Op(t,e,n){var r,a,i;return function(){var s=Se(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),Se(this,t))),s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o))}}function Fp(t,e){var n,r,a,i="style."+e,s="end."+i,o;return function(){var l=Gt(this,t),c=l.on,d=l.value[i]==null?o||(o=_o(e)):void 0;(c!==n||a!==d)&&(r=(n=c).copy()).on(s,a=d),l.on=r}}function Up(t,e,n){var r=(t+="")=="transform"?bo:xo;return e==null?this.styleTween(t,Dp(t,r)).on("end.style."+t,_o(t)):typeof e=="function"?this.styleTween(t,Op(t,r,Ha(this,"style."+t,e))).each(Fp(this._id,t)):this.styleTween(t,Ip(t,r,e),n).on("end.style."+t,null)}function qp(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function Hp(t,e,n){var r,a;function i(){var s=e.apply(this,arguments);return s!==a&&(r=(a=s)&&qp(t,s,n)),r}return i._value=e,i}function Wp(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,Hp(t,e,n??""))}function Vp(t){return function(){this.textContent=t}}function jp(t){return function(){var e=t(this);this.textContent=e??""}}function Gp(t){return this.tween("text",typeof t=="function"?jp(Ha(this,"text",t)):Vp(t==null?"":t+""))}function zp(t){return function(e){this.textContent=t.call(this,e)}}function Kp(t){var e,n;function r(){var a=t.apply(this,arguments);return a!==n&&(e=(n=a)&&zp(a)),e}return r._value=t,r}function Yp(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,Kp(t))}function Xp(){for(var t=this._name,e=this._id,n=Po(),r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var d=qt(l,e);hr(l,t,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Jt(r,this._parents,t,n)}function Jp(){var t,e,n=this,r=n._id,a=n.size();return new Promise(function(i,s){var o={value:s},l={value:function(){--a===0&&i()}};n.each(function(){var c=Gt(this,r),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),a===0&&i()})}var Qp=0;function Jt(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function Po(){return++Qp}var zt=Ge.prototype;Jt.prototype={constructor:Jt,select:Tp,selectAll:Np,selectChild:zt.selectChild,selectChildren:zt.selectChildren,filter:_p,merge:Pp,selection:Bp,transition:Xp,call:zt.call,nodes:zt.nodes,node:zt.node,size:zt.size,empty:zt.empty,each:zt.each,on:Ep,attr:cp,attrTween:fp,style:Up,styleTween:Wp,text:Gp,textTween:Yp,remove:Cp,tween:np,delay:yp,duration:wp,ease:$p,easeVarying:xp,end:Jp,[Symbol.iterator]:zt[Symbol.iterator]};var Zp={time:null,delay:0,duration:250,ease:Yr};function th(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function eh(t){var e,n;t instanceof Jt?(e=t._id,t=t._name):(e=Po(),(n=Zp).time=pr(),t=t==null?null:t+"");for(var r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&hr(l,t,e,c,s,n||th(l,e));return new Jt(r,this._parents,t,e)}Ge.prototype.interrupt=Zu;Ge.prototype.transition=eh;const tn=Math.PI,Qr=2*tn,me=1e-6,nh=Qr-me;function Ao(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function rh(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return Ao;const n=10**e;return function(r){this._+=r[0];for(let a=1,i=r.length;a<i;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function Mo(t,e,n,r){return t===n&&e===r}function ah(t){const e=Math.floor(t);if(!(e<=15))return Mo;const n=10**e,r=function(a){return Math.round(a*n)};return function(a,i,s,o){return r(a)===r(s)&&r(i)===r(o)}}class Eo{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?Ao:rh(e),this._equal=e==null?Mo:ah(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,a){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(e,n,r,a,i,s){this._append`C${+e},${+n},${+r},${+a},${this._x1=+i},${this._y1=+s}`}arcTo(e,n,r,a,i){if(e=+e,n=+n,r=+r,a=+a,i=+i,i<0)throw new Error(`negative radius: ${i}`);let s=this._x1,o=this._y1,l=r-e,c=a-n,d=s-e,u=o-n,h=d*d+u*u;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(h>me)if(!(Math.abs(u*l-c*d)>me)||!i)this._append`L${this._x1=e},${this._y1=n}`;else{let p=r-s,y=a-o,$=l*l+c*c,g=p*p+y*y,w=Math.sqrt($),k=Math.sqrt(h),v=i*Math.tan((tn-Math.acos(($+h-g)/(2*w*k)))/2),A=v/k,P=v/w;Math.abs(A-1)>me&&this._append`L${e+A*d},${n+A*u}`,this._append`A${i},${i},0,0,${+(u*p>d*y)},${this._x1=e+P*l},${this._y1=n+P*c}`}}arc(e,n,r,a,i,s){if(e=+e,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=e+o,d=n+l,u=1^s,h=s?a-i:i-a;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>me||Math.abs(this._y1-d)>me)&&this._append`L${c},${d}`,!!r){if(h<0&&(h=h%Qr+Qr),h>nh)this._append`A${r},${r},0,1,${u},${e-o},${n-l}A${r},${r},0,1,${u},${this._x1=c},${this._y1=d}`;else if(h>me){const p=e+r*Math.cos(i),y=n+r*Math.sin(i);if(h>=tn&&this._equal(c,d,p,y)){h/=2;let $=a+h;this._append`A${r},${r},0,${+(h>=tn)},${u},${e+r*Math.cos($)},${n+r*Math.sin($)}`}this._append`A${r},${r},0,${+(h>=tn)},${u},${this._x1=p},${this._y1=y}`}}}rect(e,n,r,a){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function ih(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Jn(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function We(t){return t=Jn(Math.abs(t)),t?t[1]:NaN}function sh(t,e){return function(n,r){for(var a=n.length,i=[],s=0,o=t[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),i.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=t[s=(s+1)%t.length];return i.reverse().join(e)}}function oh(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var lh=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function mn(t){if(!(e=lh.exec(t)))throw new Error("invalid format: "+t);var e;return new fr({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}mn.prototype=fr.prototype;function fr(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}fr.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function ch(t){t:for(var e=t.length,n=1,r=-1,a;n<e;++n)switch(t[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(a+1):t}var Qn;function dh(t,e){var n=Jn(t,e);if(!n)return Qn=void 0,t.toPrecision(e);var r=n[0],a=n[1],i=a-(Qn=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,s=r.length;return i===s?r:i>s?r+new Array(i-s+1).join("0"):i>0?r.slice(0,i)+"."+r.slice(i):"0."+new Array(1-i).join("0")+Jn(t,Math.max(0,e+i-1))[0]}function Ui(t,e){var n=Jn(t,e);if(!n)return t+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var qi={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:ih,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>Ui(t*100,e),r:Ui,s:dh,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function Hi(t){return t}var Wi=Array.prototype.map,Vi=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Ro(t){var e=t.grouping===void 0||t.thousands===void 0?Hi:sh(Wi.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",a=t.decimal===void 0?".":t.decimal+"",i=t.numerals===void 0?Hi:oh(Wi.call(t.numerals,String)),s=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(u,h){u=mn(u);var p=u.fill,y=u.align,$=u.sign,g=u.symbol,w=u.zero,k=u.width,v=u.comma,A=u.precision,P=u.trim,N=u.type;N==="n"?(v=!0,N="g"):qi[N]||(A===void 0&&(A=12),P=!0,N="g"),(w||p==="0"&&y==="=")&&(w=!0,p="0",y="=");var j=(h&&h.prefix!==void 0?h.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(N)?"0"+N.toLowerCase():""),M=(g==="$"?r:/[%p]/.test(N)?s:"")+(h&&h.suffix!==void 0?h.suffix:""),C=qi[N],D=/[defgprs%]/.test(N);A=A===void 0?6:/[gprs]/.test(N)?Math.max(1,Math.min(21,A)):Math.max(0,Math.min(20,A));function H(_){var q=j,rt=M,E,B,L;if(N==="c")rt=C(_)+rt,_="";else{_=+_;var nt=_<0||1/_<0;if(_=isNaN(_)?l:C(Math.abs(_),A),P&&(_=ch(_)),nt&&+_==0&&$!=="+"&&(nt=!1),q=(nt?$==="("?$:o:$==="-"||$==="("?"":$)+q,rt=(N==="s"&&!isNaN(_)&&Qn!==void 0?Vi[8+Qn/3]:"")+rt+(nt&&$==="("?")":""),D){for(E=-1,B=_.length;++E<B;)if(L=_.charCodeAt(E),48>L||L>57){rt=(L===46?a+_.slice(E+1):_.slice(E))+rt,_=_.slice(0,E);break}}}v&&!w&&(_=e(_,1/0));var it=q.length+_.length+rt.length,b=it<k?new Array(k-it+1).join(p):"";switch(v&&w&&(_=e(b+_,b.length?k-rt.length:1/0),b=""),y){case"<":_=q+_+rt+b;break;case"=":_=q+b+_+rt;break;case"^":_=b.slice(0,it=b.length>>1)+q+_+rt+b.slice(it);break;default:_=b+q+_+rt;break}return i(_)}return H.toString=function(){return u+""},H}function d(u,h){var p=Math.max(-8,Math.min(8,Math.floor(We(h)/3)))*3,y=Math.pow(10,-p),$=c((u=mn(u),u.type="f",u),{suffix:Vi[8+p/3]});return function(g){return $(y*g)}}return{format:c,formatPrefix:d}}var Ln,Wa,Va;Co({thousands:",",grouping:[3],currency:["$",""]});function Co(t){return Ln=Ro(t),Wa=Ln.format,Va=Ln.formatPrefix,Ln}function To(t){return Math.max(0,-We(Math.abs(t)))}function No(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(We(e)/3)))*3-We(Math.abs(t)))}function Lo(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,We(e)-We(t))+1}function ja(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const Zr=Symbol("implicit");function Ga(){var t=new Hr,e=[],n=[],r=Zr;function a(i){let s=t.get(i);if(s===void 0){if(r!==Zr)return r;t.set(i,s=e.push(i)-1)}return n[s%n.length]}return a.domain=function(i){if(!arguments.length)return e.slice();e=[],t=new Hr;for(const s of i)t.has(s)||t.set(s,e.push(s)-1);return a},a.range=function(i){return arguments.length?(n=Array.from(i),a):n.slice()},a.unknown=function(i){return arguments.length?(r=i,a):r},a.copy=function(){return Ga(e,n).unknown(r)},ja.apply(a,arguments),a}function za(){var t=Ga().unknown(void 0),e=t.domain,n=t.range,r=0,a=1,i,s,o=!1,l=0,c=0,d=.5;delete t.unknown;function u(){var h=e().length,p=a<r,y=p?a:r,$=p?r:a;i=($-y)/Math.max(1,h-l+c*2),o&&(i=Math.floor(i)),y+=($-y-i*(h-l))*d,s=i*(1-l),o&&(y=Math.round(y),s=Math.round(s));var g=Is(h).map(function(w){return y+i*w});return n(p?g.reverse():g)}return t.domain=function(h){return arguments.length?(e(h),u()):e()},t.range=function(h){return arguments.length?([r,a]=h,r=+r,a=+a,u()):[r,a]},t.rangeRound=function(h){return[r,a]=h,r=+r,a=+a,o=!0,u()},t.bandwidth=function(){return s},t.step=function(){return i},t.round=function(h){return arguments.length?(o=!!h,u()):o},t.padding=function(h){return arguments.length?(l=Math.min(1,c=+h),u()):l},t.paddingInner=function(h){return arguments.length?(l=Math.min(1,h),u()):l},t.paddingOuter=function(h){return arguments.length?(c=+h,u()):c},t.align=function(h){return arguments.length?(d=Math.max(0,Math.min(1,h)),u()):d},t.copy=function(){return za(e(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(d)},ja.apply(u(),arguments)}function Bo(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return Bo(e())},t}function ta(){return Bo(za.apply(null,arguments).paddingInner(1))}function uh(t){return function(){return t}}function ph(t){return+t}var ji=[0,1];function Ee(t){return t}function ea(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:uh(isNaN(e)?NaN:.5)}function hh(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function fh(t,e,n){var r=t[0],a=t[1],i=e[0],s=e[1];return a<r?(r=ea(a,r),i=n(s,i)):(r=ea(r,a),i=n(i,s)),function(o){return i(r(o))}}function mh(t,e,n){var r=Math.min(t.length,e.length)-1,a=new Array(r),i=new Array(r),s=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++s<r;)a[s]=ea(t[s],t[s+1]),i[s]=n(e[s],e[s+1]);return function(o){var l=qr(t,o,1,r)-1;return i[l](a[l](o))}}function bh(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function yh(){var t=ji,e=ji,n=dr,r,a,i,s=Ee,o,l,c;function d(){var h=Math.min(t.length,e.length);return s!==Ee&&(s=hh(t[0],t[h-1])),o=h>2?mh:fh,l=c=null,u}function u(h){return h==null||isNaN(h=+h)?i:(l||(l=o(t.map(r),e,n)))(r(s(h)))}return u.invert=function(h){return s(a((c||(c=o(e,t.map(r),Lt)))(h)))},u.domain=function(h){return arguments.length?(t=Array.from(h,ph),d()):t.slice()},u.range=function(h){return arguments.length?(e=Array.from(h),d()):e.slice()},u.rangeRound=function(h){return e=Array.from(h),n=ho,d()},u.clamp=function(h){return arguments.length?(s=h?!0:Ee,d()):s!==Ee},u.interpolate=function(h){return arguments.length?(n=h,d()):n},u.unknown=function(h){return arguments.length?(i=h,u):i},function(h,p){return r=h,a=p,d()}}function gh(){return yh()(Ee,Ee)}function Do(t,e,n,r){var a=Ds(t,e,n),i;switch(r=mn(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(i=No(a,s))&&(r.precision=i),Va(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(i=Lo(a,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=i-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(i=To(a))&&(r.precision=i-(r.type==="%")*2);break}}return Wa(r)}function vh(t){var e=t.domain;return t.ticks=function(n){var r=e();return Bs(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var a=e();return Do(a[0],a[a.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),a=0,i=r.length-1,s=r[a],o=r[i],l,c,d=10;for(o<s&&(c=s,s=o,o=c,c=a,a=i,i=c);d-- >0;){if(c=qn(s,o,n),c===l)return r[a]=s,r[i]=o,e(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function Ka(){var t=gh();return t.copy=function(){return bh(t,Ka())},ja.apply(t,arguments),vh(t)}function St(t){return function(){return t}}const Gi=1e-12;function Io(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new Eo(e)}function Oo(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Fo(t){this._context=t}Fo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function Ya(t){return new Fo(t)}function Uo(t){return t[0]}function qo(t){return t[1]}function Xa(t,e){var n=St(!0),r=null,a=Ya,i=null,s=Io(o);t=typeof t=="function"?t:t===void 0?Uo:St(t),e=typeof e=="function"?e:e===void 0?qo:St(e);function o(l){var c,d=(l=Oo(l)).length,u,h=!1,p;for(r==null&&(i=a(p=s())),c=0;c<=d;++c)!(c<d&&n(u=l[c],c,l))===h&&((h=!h)?i.lineStart():i.lineEnd()),h&&i.point(+t(u,c,l),+e(u,c,l));if(p)return i=null,p+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:St(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:St(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:St(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(i=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=i=null:i=a(r=l),o):r},o}function Ho(t,e,n){var r=null,a=St(!0),i=null,s=Ya,o=null,l=Io(c);t=typeof t=="function"?t:t===void 0?Uo:St(+t),e=typeof e=="function"?e:St(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?qo:St(+n);function c(u){var h,p,y,$=(u=Oo(u)).length,g,w=!1,k,v=new Array($),A=new Array($);for(i==null&&(o=s(k=l())),h=0;h<=$;++h){if(!(h<$&&a(g=u[h],h,u))===w)if(w=!w)p=h,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),y=h-1;y>=p;--y)o.point(v[y],A[y]);o.lineEnd(),o.areaEnd()}w&&(v[h]=+t(g,h,u),A[h]=+e(g,h,u),o.point(r?+r(g,h,u):v[h],n?+n(g,h,u):A[h]))}if(k)return o=null,k+""||null}function d(){return Xa().defined(a).curve(s).context(i)}return c.x=function(u){return arguments.length?(t=typeof u=="function"?u:St(+u),r=null,c):t},c.x0=function(u){return arguments.length?(t=typeof u=="function"?u:St(+u),c):t},c.x1=function(u){return arguments.length?(r=u==null?null:typeof u=="function"?u:St(+u),c):r},c.y=function(u){return arguments.length?(e=typeof u=="function"?u:St(+u),n=null,c):e},c.y0=function(u){return arguments.length?(e=typeof u=="function"?u:St(+u),c):e},c.y1=function(u){return arguments.length?(n=u==null?null:typeof u=="function"?u:St(+u),c):n},c.lineX0=c.lineY0=function(){return d().x(t).y(e)},c.lineY1=function(){return d().x(t).y(n)},c.lineX1=function(){return d().x(r).y(e)},c.defined=function(u){return arguments.length?(a=typeof u=="function"?u:St(!!u),c):a},c.curve=function(u){return arguments.length?(s=u,i!=null&&(o=s(i)),c):s},c.context=function(u){return arguments.length?(u==null?i=o=null:o=s(i=u),c):i},c}function Zn(){}function zi(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function Ja(t){this._context=t}Ja.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:zi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:zi(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Wo(t,e){this._basis=new Ja(t),this._beta=e}Wo.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],a=e[0],i=t[n]-r,s=e[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*i),this._beta*e[o]+(1-this._beta)*(a+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new Ja(r):new Wo(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function tr(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function Qa(t,e){this._context=t,this._k=(1-e)/6}Qa.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:tr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:tr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Qa(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Za(t,e){this._context=t,this._k=(1-e)/6}Za.prototype={areaStart:Zn,areaEnd:Zn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:tr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Za(r,e)}return n.tension=function(r){return t(+r)},n})(0);function ti(t,e){this._context=t,this._k=(1-e)/6}ti.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:tr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new ti(r,e)}return n.tension=function(r){return t(+r)},n})(0);function ei(t,e,n){var r=t._x1,a=t._y1,i=t._x2,s=t._y2;if(t._l01_a>Gi){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,a=(a*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Gi){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,d=3*t._l23_a*(t._l23_a+t._l12_a);i=(i*c+t._x1*t._l23_2a-e*t._l12_2a)/d,s=(s*c+t._y1*t._l23_2a-n*t._l12_2a)/d}t._context.bezierCurveTo(r,a,i,s,t._x2,t._y2)}function Vo(t,e){this._context=t,this._alpha=e}Vo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:ei(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Vo(r,e):new Qa(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function jo(t,e){this._context=t,this._alpha=e}jo.prototype={areaStart:Zn,areaEnd:Zn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:ei(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new jo(r,e):new Za(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Go(t,e){this._context=t,this._alpha=e}Go.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:ei(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Go(r,e):new ti(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Ki(t){return t<0?-1:1}function Yi(t,e,n){var r=t._x1-t._x0,a=e-t._x1,i=(t._y1-t._y0)/(r||a<0&&-0),s=(n-t._y1)/(a||r<0&&-0),o=(i*a+s*r)/(r+a);return(Ki(i)+Ki(s))*Math.min(Math.abs(i),Math.abs(s),.5*Math.abs(o))||0}function Xi(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function Er(t,e,n){var r=t._x0,a=t._y0,i=t._x1,s=t._y1,o=(i-r)/3;t._context.bezierCurveTo(r+o,a+o*e,i-o,s-o*n,i,s)}function er(t){this._context=t}er.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Er(this,this._t0,Xi(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,Er(this,Xi(this,n=Yi(this,t,e)),n);break;default:Er(this,this._t0,n=Yi(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(er.prototype).point=function(t,e){er.prototype.point.call(this,e,t)};function na(t){return new er(t)}function Re(t,e,n){this.k=t,this.x=e,this.y=n}Re.prototype={constructor:Re,scale:function(t){return t===1?this:new Re(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new Re(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Re.prototype;const wh=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:fr,InternMap:Hr,Path:Eo,ZoomTransform:Re,area:Ho,ascending:an,axisLeft:Os,bisect:qr,bisectRight:qr,bisector:_a,color:se,creator:Aa,cubehelix:Gn,curveLinear:Ya,curveMonotoneX:na,descending:Ls,dispatch:Pa,easeCubic:Yr,easeCubicInOut:Yr,get format(){return Wa},formatDefaultLocale:Co,formatLocale:Ro,get formatPrefix(){return Va},formatSpecifier:mn,hcl:io,hsl:Ys,interpolate:dr,interpolateDate:uo,interpolateNumber:Lt,interpolateNumberArray:co,interpolateObject:po,interpolateRgb:hn,interpolateRound:ho,interpolateString:Ba,interpolateTransformCss:bo,interpolateTransformSvg:yo,interrupt:ko,lab:ao,line:Xa,matcher:Ea,namespace:kn,namespaces:Vr,now:pr,precisionFixed:To,precisionPrefix:No,precisionRound:Lo,range:Is,rgb:Wn,scaleBand:za,scaleImplicit:Zr,scaleLinear:Ka,scaleOrdinal:Ga,scalePoint:ta,select:zs,selection:Ge,selector:or,selectorAll:Ma,style:Se,tickFormat:Do,tickIncrement:qn,tickStep:Ds,ticks:Bs,timeout:Kr,timer:Da,timerFlush:So,window:Ra},Symbol.toStringTag,{value:"Module"}));function he(t){const e=Number(t);return Number.isFinite(e)?e:0}function Ji(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),a=Number(e[3]||0),i=(e[4]||"").toUpperCase();return i==="PM"&&n<12&&(n+=12),i==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function Sh(t){var u;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const h=e.toDate();return isNaN((u=h==null?void 0:h.getTime)==null?void 0:u.call(h))?null:h}if(typeof e.seconds=="number"){const h=new Date(e.seconds*1e3);return isNaN(h.getTime())?null:h}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),a=Ji(r),i=Ji(n),s=a||i||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const h=new Date(n);if(!isNaN(h.getTime()))return h}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(a.hh,a.mm,a.ss,0):!a&&!i&&d.setHours(9,0,0,0),d)}function Ot(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function bn(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function zo(t){if(!t)return null;const e=Ot(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=d=>{const u=String(d||"").trim().toUpperCase();if(!u)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(u))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(u))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(u)||n&&u.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(u)&&!/\bRDM\b/.test(u))return"LOSS";const h=u.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(h){const p=h[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!p||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(p)?"WIN":"LOSS"}return null},a=r(t.result);if(a)return a;const i=r(t.status||t.matchStatus);if(i)return i;const s=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=bn(t.ourScore),c=bn(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Ko(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,i=0,s=0,o=null;const l=[];e.forEach((v,A)=>{var j;const P=Ot(v);P==="LIVE"?n.LIVE++:P==="COMPLETED"?n.COMPLETED++:P==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const N=zo(v);if(N==="WIN"?r++:N==="LOSS"?a++:N==="TIE"?i++:N==="NO_RESULT"&&s++,N==="WIN"||N==="LOSS"||N==="TIE"||N==="NO_RESULT"){const M=Sh(v),C=(M==null?void 0:M.getTime())||Number(v.createdMs||0)||e.length-A,D=String(v.date||v.matchDate||"").trim();let H="";if(M&&!isNaN(M.getTime()))H=M.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(D)H=D;else if(v.updatedAt&&typeof v.updatedAt.toDate=="function"){const q=v.updatedAt.toDate();isNaN((j=q==null?void 0:q.getTime)==null?void 0:j.call(q))||(H=q.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(v.createdMs||0)>0&&(H=new Date(Number(v.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const _=N==="WIN"?"W":N==="LOSS"?"L":N==="TIE"?"T":"NR";l.push({code:_,outcome:N,ts:C,date:D,dateLabel:H||"Result logged",opponent:String(v.opponent||"Opponent").trim()||"Opponent",venue:String(v.venueName||v.venue||"").trim(),potm:String(v.potm||"").trim(),ourScore:String(v.ourScore||"").trim(),oppScore:String(v.oppScore||"").trim(),result:String(v.result||v.margin||v.note||"").trim()})}if(P==="COMPLETED"||P==="LIVE"){const M=bn(v.ourScore);M&&M.runs>=0&&String(v.ourScore||"").trim()&&(!o||M.runs>o.runs||M.runs===o.runs&&(M.wickets??99)<(o.wickets??99))&&(o={runs:M.runs,wickets:M.wickets,display:String(v.ourScore).trim(),opponent:v.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+a+i,u=d>0?d:c>s?c-s:0,h=u>0?Math.round(r/u*1e3)/10:null,p=h===null?"—":Number.isInteger(h)?`${h}%`:`${h.toFixed(1)}%`;l.sort((v,A)=>A.ts-v.ts);let y=0;for(const v of l)if(v.outcome!=="NO_RESULT")if(v.outcome==="WIN")y++;else break;const $=l.slice(0,5);let g=0,w=0;const k=[...l.slice(0,8)].reverse().map((v,A)=>{v.outcome==="WIN"?(g++,w++):(v.outcome==="LOSS"||v.outcome==="TIE")&&w++;const P=w>0?Math.round(g/w*1e3)/10:g>0?100:50;return{...v,index:A+1,runningWinPct:P}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:i,noResult:s,decided:d,winStreak:y,winPctNum:h,winPctText:p,highestScore:o,recentForm:$,recentTrend:k}}function Yo(t){const e=(t||[]).filter(i=>{const s=Ot(i);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(i.result||i.ourScore||i.oppScore||i.potm)});if(!e.length)return null;const n=e.find(i=>i.isBestMatch===!0||i.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(i.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const a=e.map((i,s)=>{const o=bn(i.ourScore),l=bn(i.oppScore),d=zo(i)==="WIN",u=(o==null?void 0:o.runs)||0,h=(l==null?void 0:l.runs)||0,p=u+h,y=o&&l?Math.abs(u-h):null,$=y!==null&&y<=15,g=d&&y!==null&&y>=40;let w=0;d&&(w+=1e3),w+=p,$&&(w+=120),g&&(w+=80),i.potm&&(w+=60),i.batting&&(w+=40),i.bowling&&(w+=40);let k="Top Logged Match Result";return d&&$?k="Thriller Victory · Narrow Margin Contest":d&&g?k="Commanding RDM Victory":d&&u>0?k=`RDM Victory · ${u} Runs Scored`:i.potm?k=`Standout Performance · POTM ${x(i.potm)}`:p>0&&(k=`High-Scoring Match · ${p} Combined Runs`),{match:i,pts:w,reason:k,idx:s}}).sort((i,s)=>s.pts-i.pts||i.idx-s.idx)[0];return{match:a.match,reason:a.reason,completedCount:e.length}}function ni(t,e,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(t||[]).map(l=>{const c=(e||[]).filter(w=>w.playerId===l.id).reduce((w,k)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(A=>{w[A]=he(w[A])+he(k[A])}),w.highScore=Math.max(he(w.highScore),he(k.highScore)),w.strikeRate=Math.max(he(w.strikeRate),he(k.strikeRate));const v=he(k.economy);return v>0&&(w.economy=w.economy>0?Math.min(w.economy,v):v),k.bestBowling&&(w.bestBowling=k.bestBowling),w},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=a(l.name),u=a(l.id),h=(n||[]).filter(w=>{const k=a(w.potm);return k&&(d&&k.includes(d)||u&&k.includes(u))}).length,p=(r||[]).filter(w=>{if(!/player of the match|potm/i.test(`${w.title||""} ${w.detail||""}`))return!1;const k=a(w.playerName);return k&&(d&&k.includes(d)||u&&k.includes(u))}).length,y=Math.max(h,p),$=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+y*30,g=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||y>0;return{p:l,s:c,potmCount:y,mvpPoints:$,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Xo(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const i=e.find(o=>r(o.id)===a||r(o.name)===a);if(i)return i;const s=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function yn(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${f(e)}" aria-label="${f(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${f(String(t))}×</span>`:""}</span>`}function ri(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${f(t)}</span>`}function gn(t,e=""){const n=la(t,e),r=n===e||n===V.logoPath;return{src:n,isCrest:r}}function $h(t,e){if(!t||!wh)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=zs(t);r.selectAll("svg.matchTrendSvg").remove();const a=680,i=168,s={top:20,right:24,bottom:32,left:42},o=a-s.left-s.right,l=i-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${i}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),u="rdmTrendAreaGrad",h=d.append("linearGradient").attr("id",u).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");h.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),h.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),h.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const p=c.append("g").attr("transform",`translate(${s.left},${s.top})`),y=Ka().domain([0,100]).range([l,0]);p.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",E=>E===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",E=>y(E)).attr("y2",E=>y(E));const $=Os(y).tickValues([0,50,100]).tickFormat(E=>`${E}%`).tickSize(0).tickPadding(8);if(p.append("g").attr("class","rdmD3Axis").call($).select(".domain").remove(),!n.length){const E=["M1","M2","M3","M4","M5"],B=ta().domain(E).range([28,o-28]);p.selectAll("text.rdmD3XLabel").data(E).join("text").attr("class","rdmD3XLabel").attr("x",L=>B(L)).attr("y",l+20).attr("text-anchor","middle").text(L=>L),p.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",y(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const w=n.map((E,B)=>B),k=ta().domain(w).range(n.length===1?[o/2,o/2]:[30,o-30]),v=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),A=E=>E.code==="W"?l*.86:E.code==="T"?l*.52:E.code==="NR"?l*.36:l*.24,P=E=>E.code==="W"?"is-win":E.code==="L"?"is-loss":E.code==="T"?"is-tie":"is-nr";if(p.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",E=>`rdmD3Stem ${P(E)}`).attr("x",(E,B)=>k(B)-v/2).attr("y",E=>l-A(E)).attr("width",v).attr("height",E=>A(E)).attr("rx",5),n.length>1){const E=Ho().x((L,nt)=>k(nt)).y0(l).y1(L=>y(L.runningWinPct)).curve(na);p.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${u})`).attr("d",E);const B=Xa().x((L,nt)=>k(nt)).y(L=>y(L.runningWinPct)).curve(na);p.append("path").datum(n).attr("class","rdmD3Line").attr("d",B)}const N=E=>{const B=x(E||"Opp");return B.length>10?B.slice(0,9)+"…":B};p.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(E,B)=>`rdmD3XLabel${B===n.length-1?" is-latest":""}`).attr("x",(E,B)=>k(B)).attr("y",l+20).attr("text-anchor","middle").text((E,B)=>`M${B+1} · ${N(E.opponent)}`);const j=p.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),M=t.querySelector(".matchTrendTooltip"),C=E=>{if(p.selectAll("rect.rdmD3Stem").classed("is-hovered",(B,L)=>L===E),p.selectAll("g.rdmD3Node").classed("is-hovered",(B,L)=>L===E),E>=0&&E<n.length){const B=k(E);j.attr("x1",B).attr("x2",B).style("opacity",1)}else j.style("opacity",0)},D=(E,B)=>{if(!M)return;C(B);const L=x(E.opponent||"Opponent"),nt=E.dateLabel||E.date||"Result logged",it=E.venue?x(E.venue):"",b=E.ourScore||E.oppScore?`RDM ${E.ourScore||"—"} vs ${E.oppScore||"—"}`:"",F=E.code==="W"?"WIN":E.code==="L"?"LOSS":E.code==="T"?"TIE":"NR",O=E.result?x(E.result):E.code==="W"?"RDM Won":E.code==="L"?"RDM Lost":E.code==="T"?"Match Tied":"No Result",X=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${f(L)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${f(nt)}</strong></div>`];it&&X.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${f(it)}</strong></div>`),b&&X.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${f(b)}</strong></div>`);const Y=E.potm?`<span>POTM: <b>${f(x(E.potm))}</b></span>`:"";M.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${P(E)}">${f(F)}</b><span class="matchTrendTipMatchNum">Match ${B+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${X.join("")}</div><div class="matchTrendTipMeta">${f(O)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${f(String(E.runningWinPct))}%</b></span>${Y}</div>`,M.hidden=!1;const J=(s.left+k(B))/a*100,U=(s.top+y(E.runningWinPct))/i*100,tt=U<50;M.classList.toggle("is-below",tt),M.style.left=`${Math.min(78,Math.max(22,J))}%`,M.style.top=tt?`${Math.min(84,U+11)}%`:`${Math.max(14,U-9)}%`},H=()=>{C(-1),M&&(M.hidden=!0,M.classList.remove("is-below"))},_=n.length>1?(o-60)/(n.length-1):o,q=n.length>1?Math.max(44,_):o;p.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(E,B)=>k(B)-q/2).attr("y",0).attr("width",q).attr("height",l).on("mouseenter",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const L=n.indexOf(B);M&&!M.hidden&&M.dataset.activeIdx===String(L)?(H(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(L)),D(B,L))});const rt=p.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(E,B)=>`rdmD3Node ${P(E)}${B===n.length-1?" is-latest":""}`).attr("transform",(E,B)=>`translate(${k(B)},${y(E.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(E,B)=>`Match ${B+1}, Opponent ${x(E.opponent)}, Date ${E.dateLabel||"logged date"}, Result ${E.code}, running win rate ${E.runningWinPct}%`);rt.append("circle").attr("class","rdmD3Hit").attr("r",16),rt.append("circle").attr("class","rdmD3Dot").attr("r",(E,B)=>B===n.length-1?7:5.5),rt.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(E=>E.code),rt.on("mouseenter focus",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const L=n.indexOf(B);M&&!M.hidden&&M.dataset.activeIdx===String(L)?(H(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(L)),D(B,L))}).on("blur",()=>{M&&delete M.dataset.activeIdx,H()}),c.on("mouseleave",()=>{M&&delete M.dataset.activeIdx,H()})}const Jo=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function ot(t,e=""){return String(t??e).trim()}function G(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function kh(t=""){return String(t||"").replace(Jo,"").trim()}function Bt(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function ra(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function aa(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function Ut(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function _n(t){return t==="R"?"O":"R"}function xe(t){return JSON.parse(JSON.stringify(t))}function Qi(t="",e="",n=0,r=0){const a=aa(t,n),i=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:ra(e),x:{wd:i,nb:0,b:0,lb:0,p:0}}}function Zi(t){return!t||!t.n?null:{n:ot(t.n),r:G(t.r),b:G(t.b),f4:G(t.f4),f6:G(t.f6),out:ot(t.out,"not out")}}function ts(t){return!t||!t.n?null:{n:ot(t.n),b:G(t.b),m:G(t.m),r:G(t.r),w:G(t.w)}}function xh(t){return!t||typeof t!="object"?null:{i:G(t.i,1)===2?2:1,k:Ut(t.k||"R"),w:Math.max(1,G(t.w,1)),b1:ot(t.b1,"Batter 1"),b2:ot(t.b2,"Batter 2"),r:Math.max(0,G(t.r)),b:Math.max(0,G(t.b))}}function _h(t){return!t||typeof t!="object"?null:{i:G(t.i,1)===2?2:1,k:Ut(t.k||"R"),o:Math.max(1,G(t.o,1)),b:ot(t.b,"Bowler"),r:Math.max(0,G(t.r)),w:Math.max(0,G(t.w)),m:t.m?1:0,t:Math.max(0,G(t.t)),wt:Math.max(0,G(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function ia(t={},e={}){const n=Math.max(1,Math.min(50,G(e.oversLimit??t.overs,20)||20)),r=ot(t.opponent,"Opponent");let a=ot(e.battingSide);const i=ot(e.tossWinner??t.tossWinner).toUpperCase(),s=ot(e.tossDecision??t.tossDecision).toUpperCase();a||(i==="RDM"&&(s==="BOWL"||s==="BOWLING")||(i==="OPPONENT"||i==="OPP")&&(s==="BAT"||s==="BATTING")?a="OPP":a="RDM");const o=Ut(a),l=Qi(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=Qi(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),d=G(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,u=G(e.target,d===2?o==="R"?c.r+1:l.r+1:0),h=ot(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),p=ot(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),y=ot(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),$={R:[],O:[]},g={R:[],O:[]};h&&$[o].push({n:h,r:0,b:0,f4:0,f6:0,out:"not out"}),p&&p.toLowerCase()!==h.toLowerCase()&&$[o].push({n:p,r:0,b:0,f4:0,f6:0,out:"not out"});const w=_n(o);return y&&g[w].push({n:y,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:u,tw:i==="OPPONENT"?"OPP":i==="RDM"||i==="OPP"?i:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:h,nstr:p,bwl:y,s:{R:l,O:c},pt:{r:0,b:0,b1:h,b2:p},co:[],cor:0,cow:0,rb:[],bt:$,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:ot(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Qo(t={}){var r,a,i,s,o,l,c,d,u,h,p,y,$,g,w,k,v,A,P,N,j,M;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(Jo);if(!n)return null;try{const C=JSON.parse(n[1]);if(!C||typeof C!="object")return null;const D=ia(t,{innings:C.inn,battingSide:C.bat,oversLimit:C.ov??t.overs,target:C.tgt,tossWinner:C.tw,tossDecision:C.td,striker:C.str,nonStriker:C.nstr,bowler:C.bwl,lastEvent:C.ev}),H=((r=C.s)==null?void 0:r.R)||{},_=((a=C.s)==null?void 0:a.O)||{};return D.s={R:{r:G(H.r,D.s.R.r),w:G(H.w,D.s.R.w),b:G(H.b,D.s.R.b),x:{wd:G((i=H.x)==null?void 0:i.wd),nb:G((s=H.x)==null?void 0:s.nb),b:G((o=H.x)==null?void 0:o.b),lb:G((l=H.x)==null?void 0:l.lb),p:G((c=H.x)==null?void 0:c.p)}},O:{r:G(_.r,D.s.O.r),w:G(_.w,D.s.O.w),b:G(_.b,D.s.O.b),x:{wd:G((d=_.x)==null?void 0:d.wd),nb:G((u=_.x)==null?void 0:u.nb),b:G((h=_.x)==null?void 0:h.b),lb:G((p=_.x)==null?void 0:p.lb),p:G((y=_.x)==null?void 0:y.p)}}},D.pt={r:G(($=C.pt)==null?void 0:$.r),b:G((g=C.pt)==null?void 0:g.b),b1:ot((w=C.pt)==null?void 0:w.b1,D.str),b2:ot((k=C.pt)==null?void 0:k.b2,D.nstr)},D.co=Array.isArray(C.co)?C.co.map(String).slice(-14):[],D.cor=G(C.cor),D.cow=G(C.cow),D.rb=Array.isArray(C.rb)?C.rb.map(String).slice(-30):[],D.bt={R:Array.isArray((v=C.bt)==null?void 0:v.R)?C.bt.R.map(Zi).filter(Boolean).slice(0,12):D.bt.R,O:Array.isArray((A=C.bt)==null?void 0:A.O)?C.bt.O.map(Zi).filter(Boolean).slice(0,12):D.bt.O},D.bw={R:Array.isArray((P=C.bw)==null?void 0:P.R)?C.bw.R.map(ts).filter(Boolean).slice(0,10):D.bw.R,O:Array.isArray((N=C.bw)==null?void 0:N.O)?C.bw.O.map(ts).filter(Boolean).slice(0,10):D.bw.O},D.fw={R:Array.isArray((j=C.fw)==null?void 0:j.R)?C.fw.R.map(String).slice(0,10):[],O:Array.isArray((M=C.fw)==null?void 0:M.O)?C.fw.O.map(String).slice(0,10):[]},D.ph=Array.isArray(C.ph)?C.ph.map(xh).filter(Boolean).slice(0,20):[],D.oh=Array.isArray(C.oh)?C.oh.map(_h).filter(Boolean).slice(0,100):[],D.oc=C.oc?1:0,D.ts=G(C.ts,Date.now()),D}catch{return null}}function ae(t,e,n){const r=ot(n);if(!r)return null;const a=t.bt[e];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i?i.out==="retired hurt"&&(i.out="not out"):(i={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(i)),i}function ai(t,e,n){const r=ot(n);if(!r)return null;const a=t.bw[e];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i||(i={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(i)),i}function Ph(t){const e=xe(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function Rr(t,e,n,r="RENAME"){var c,d;const a=ot(n);if(!a)return xe(t);const i=xe(t),s=Ut(i.bat),o=_n(s),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const u=l==="STR"?i.str:i.nstr;if(r==="RENAME"&&u){const h=i.bt[s].find(p=>p.n.toLowerCase()===u.toLowerCase());h&&(h.n=a),(c=i.pt)!=null&&c.b1&&i.pt.b1.toLowerCase()===u.toLowerCase()&&(i.pt.b1=a),(d=i.pt)!=null&&d.b2&&i.pt.b2.toLowerCase()===u.toLowerCase()&&(i.pt.b2=a),(i.ph||[]).forEach(p=>{p.k===s&&p.b1.toLowerCase()===u.toLowerCase()&&(p.b1=a),p.k===s&&p.b2.toLowerCase()===u.toLowerCase()&&(p.b2=a)})}l==="STR"?i.str=a:i.nstr=a,ae(i,s,a),r!=="RENAME"&&(l==="STR"?i.pt.b1=a:i.pt.b2=a)}else if(l==="BWL"){const u=i.bwl;if(r==="RENAME"&&u){const h=i.bw[o].find(p=>p.n.toLowerCase()===u.toLowerCase());h&&(h.n=a),(i.oh||[]).forEach(p=>{p.k===s&&p.b.toLowerCase()===u.toLowerCase()&&(p.b=a)})}i.bwl=a,ai(i,o,a),i.oc=0}return i.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,i.ts=Date.now(),i}function Ah(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=xe(t),i=Ut(a.bat),s=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?a.str:a.nstr;if(o){const c=a.bt[i].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=ot(r,"retired hurt"))}const l=ot(n);return l&&ae(a,i,l),s==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function Mh(t,e,n){const r=Math.max(0,G(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Bn(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:i="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:u="",commentary:h=""}={}){const p=xe(t),y=Ut(p.bat),$=_n(y);d&&(p.str=ot(d)),u&&(p.nstr=ot(u)),c&&(p.bwl=ot(c));const g=p.s[y],w=ae(p,y,p.str),k=ae(p,y,p.nstr),v=ai(p,$,p.bwl),A=String(n||"NONE").toUpperCase(),P=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),N=A==="WD",j=A==="NB",M=A==="B",C=A==="LB",D=A==="PEN",H=!N&&!j&&!D;let _=P,q=0,rt=0,E=0,B=0;if(D){const U=Math.max(1,P||5);_=U,g.x.p=G(g.x.p)+U}else if(N)B=1+P,_=B,E=B,g.x.wd+=B;else if(j)B=1,_=1+P,q=r?0:P,rt=1,E=1+(r?0:P),g.x.nb+=1,r&&P>0&&(g.x.b+=P);else if(M){const U=Math.max(1,P);_=U,rt=1,g.x.b+=U}else if(C){const U=Math.max(1,P);_=U,rt=1,g.x.lb+=U}else _=P,q=P,rt=1,E=P;g.r+=_,H&&(g.b+=1),p.pt.r+=_,H&&(p.pt.b+=1),p.pt.b1||(p.pt.b1=p.str),p.pt.b2||(p.pt.b2=p.nstr),w&&(w.r+=q,w.b+=rt,q===4&&(w.f4+=1),q===6&&(w.f6+=1)),v&&(v.r+=E,H&&(v.b+=1));const L=M||C?Math.max(1,P):D?Math.max(1,P||5):P,nt=Mh(L,A,a);p.co.push(nt),p.cor=G(p.cor)+_,a&&(p.cow=G(p.cow)+1),p.oc=0;const it=Bt(g.b),b=p.str||"Batter",F=p.nstr||"Batter 2",O=p.bwl||"Bowler",X=ot(s);let Y=b;if(a){g.w=Math.min(10,g.w+1);const U=ot(i,"b").toLowerCase(),tt=/run\s*out/i.test(U),K=/retire/i.test(U),R=tt&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";Y=R==="NSTR"?F:b;const T=R==="NSTR"?k:w;v&&!tt&&!K&&(v.w+=1),T&&(K?T.out="retired out":tt?T.out=X?`run out (${X})`:"run out":U==="c&b"||/c\s*&\s*b/i.test(U)?T.out=`c & b ${O}`:/caught|^c$/i.test(U)?T.out=X?`c ${X} b ${O}`:`c sub b ${O}`:/lbw/i.test(U)?T.out=`lbw b ${O}`:/stump|^st$/i.test(U)?T.out=X?`st ${X} b ${O}`:`st b ${O}`:/hit/i.test(U)?T.out=`hit wicket b ${O}`:T.out=`b ${O}`),p.fw[y].push(`${g.r}-${g.w} (${Y}, ${it} ov)`),p.ph=p.ph||[],p.ph.push({i:p.inn,k:y,w:g.w,b1:p.pt.b1||b,b2:p.pt.b2||F,r:p.pt.r,b:p.pt.b});const W=ot(l);if(R==="NSTR"?(p.nstr=W,W&&ae(p,y,W)):(p.str=W,W&&ae(p,y,W)),P%2===1&&p.str&&p.nstr){const Q=p.str;p.str=p.nstr,p.nstr=Q}p.pt={r:0,b:0,b1:p.str||"Batter 1",b2:p.nstr||"Batter 2"}}else if(P%2===1&&p.str&&p.nstr){const U=p.str;p.str=p.nstr,p.nstr=U}const J=h?ot(h):a?`WICKET! ${Y} out (${it} ov)`:D?`Penalty +${_} runs`:N?`Wide ball${P>0?` + ${P}`:""} (${B} extra${B>1?"s":""})`:j?`No ball + ${P} run${P===1?"":"s"}`:M?`${L} Bye${L>1?"s":""}`:C?`${L} Leg Bye${L>1?"s":""}`:P===6?`SIX! ${b} hits 6 off ${O}`:P===4?`FOUR! ${b} hits 4 off ${O}`:P===0?`Dot ball · ${O} to ${b}`:`${P} run${P===1?"":"s"} · ${b}`;if(p.rb.push(`${it}|${nt}|${b}|${O}|${J.slice(0,60)}`),p.rb.length>30&&(p.rb=p.rb.slice(-30)),p.ev=`${it} · ${J}`,H&&g.b>0&&g.b%6===0){const U=Math.floor(g.b/6),tt=p.co.slice(),K=tt.length>=6&&G(p.cor)===0;if(K&&v&&(v.m+=1),p.oh=p.oh||[],p.oh.push({i:p.inn,k:y,o:U,b:O,r:G(p.cor),w:G(p.cow),m:K?1:0,t:g.r,wt:g.w,c:tt.slice(0,14)}),p.str&&p.nstr){const R=p.str;p.str=p.nstr,p.nstr=R}p.co=[],p.cor=0,p.cow=0,p.oc=1}return p.ts=Date.now(),p}function Eh(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const a=xe(t),i=Ut(a.bat),s=a.s[i];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:i,w:s.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:G(a.cor),w:G(a.cow),m:0,t:s.r,wt:s.w,c:a.co.slice(0,14)}));const o=_n(i),l=s.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=ot(e),a.nstr=ot(n),a.bwl=ot(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&ae(a,o,a.str),a.nstr&&ae(a,o,a.nstr),a.bwl&&ai(a,i,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function sa(t){return G(t==null?void 0:t.wd)+G(t==null?void 0:t.nb)+G(t==null?void 0:t.b)+G(t==null?void 0:t.lb)+G(t==null?void 0:t.p)}function Rh(t,e="Opponent"){const n=[],r=(a,i)=>{const s=t.bt[a]||[],o=t.s[a];if(!(s.length>0||o.r>0||o.b>0))return;const c=Ut(t.bat),d=s.map(p=>{const y=p.b>0?(p.r/p.b*100).toFixed(1):"0.0",$=c===a&&t.str&&p.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${p.n}${$} — ${p.r} (${p.b}b, ${p.f4}×4, ${p.f6}×6, SR ${y}) [${p.out}]`}),u=sa(o.x),h=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${u} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${h})`),n.push(`[${i} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function Ch(t,e="Opponent"){const n=[],r=(a,i)=>{const s=t.bw[a]||[];if(!s.length)return;const o=s.map(l=>{const c=Bt(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${i} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Th(t,e="Opponent"){var r,a;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(a=t.fw.O)!=null&&a.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function Nh(t){var i,s,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=xe(t);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((i=r.oh)==null?void 0:i.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function es(t={},e,{complete:n=!1,result:r="",margin:a="",potm:i=""}={}){const s=ot(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=sa(o.x),d=sa(l.x),u={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:Bt(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:Bt(l.b),oppWickets:l.w,oppExtras:d,batting:Rh(e,s),bowling:Ch(e,s),fow:Th(e,s),partnerships:Nh(e),updatedMs:Date.now()};if(e.tw&&(u.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(u.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let h=ot(r),p=ot(a);h||(o.r>l.r?(h="RDM WON",p||(p=Ut(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(h="RDM LOST",p||(p=Ut(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):h="TIE"),u.result=h,p&&(u.margin=p),i!==void 0&&(u.potm=ot(i))}return u}function Ve(t={}){var U,tt,K,R,T,W;const e=ot(t.opponent,"Opponent"),n=Qo(t),r=Math.max(1,G((n==null?void 0:n.ov)??t.overs,20)||20),a=r*6,i=aa(t.ourScore,t.ourWickets),s=aa(t.oppScore,t.oppWickets),o=n?n.s.R:{r:i.runs,w:i.wickets,b:ra(t.ourOvers),x:{wd:G(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:ra(t.oppOvers),x:{wd:G(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?Ut(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,u=c==="R"?l:o,h=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),p=(n==null?void 0:n.tgt)||(h===2&&u.r>0?u.r+1:0),y=c==="R"?"RDM":e,$=c==="R"?e:"RDM",g=d.b>0?d.r/(d.b/6):0,w=Math.max(0,a-d.b),k=Math.max(0,10-d.w);let v=0,A=0,P="",N="",j="neutral",M=50,C=d.b>0?Math.round(g*r):r*8;C=Math.max(d.r,C);const D=a>0?d.b/a:0,H=D<=.3?"Powerplay":D<=.75?"Middle Overs":"Death Overs";if(h===2&&p>0)if(v=Math.max(0,p-d.r),A=w>0?v/(w/6):v>0?99.99:0,v===0)P=`${y} reached the target of ${p}!`,N=`${y} Winning Target Achieved`,j=c==="R"?"win":"loss",M=c==="R"?98:2;else if(w===0||k===0)P=`${$} defend ${p-1} · Short by ${v} run${v===1?"":"s"}`,N=`${$} Ahead at Close`,j=c==="R"?"loss":"win",M=c==="R"?5:95;else{P=`${y} need ${v} run${v===1?"":"s"} from ${w} ball${w===1?"":"s"} · RRR ${A.toFixed(2)}`;const Q=(g||A)-A,Z=(k-5)*4.5,at=Math.max(6,Math.min(94,Math.round(50+Q*9+Z)));M=c==="R"?at:100-at,A<=6.5&&k>=5?(N=`${y} in Control · Easy Chase`,j=c==="R"?"win":"loss"):Q>=.75&&k>=4?(N=`${y} Ahead of Required Rate`,j=c==="R"?"win":"loss"):A>12||k<=2?(N=`${$} on Top · Steep Ask (${A.toFixed(2)} RPO)`,j=c==="R"?"loss":"win"):(N=`Tight Finish · ${A.toFixed(2)} RPO Required`,j="neutral")}else{P=`${y} ${d.r}/${d.w} (${Bt(d.b)} / ${r} ov) · Proj ${C}`;const Z=(g||0)-7.5,at=Math.max(15,Math.min(85,Math.round(50+Z*5+(k-6)*3)));M=c==="R"?at:100-at,g>=9&&k>=5?(N=`${H} Acceleration · Projected ${C}`,j=c==="R"?"win":"loss"):d.w>=5&&D<.6?(N=`Rebuilding Under Pressure · ${k} wkts left`,j=c==="R"?"loss":"win"):(N=`${H} · Current Rate ${g.toFixed(2)} RPO`,j="neutral")}const _=((n==null?void 0:n.rb)||[]).map(Q=>{const Z=String(Q).split("|");return{over:Z[0]||"",code:Z[1]||"",batter:Z[2]||"",bowler:Z[3]||"",text:Z[4]||""}}),q=Q=>{const at=String(Q||"").toLowerCase().match(/(\d+)/);return at?Number(at[1]):0},rt=_.slice(-6),E=_.slice(-12),B=rt.reduce((Q,Z)=>Q+q(Z.code),0),L=E.reduce((Q,Z)=>Q+q(Z.code),0),nt=rt.filter(Q=>Q.code.startsWith("W")).length,it=((tt=(U=n==null?void 0:n.bt)==null?void 0:U[c])==null?void 0:tt.find(Q=>Q.n.toLowerCase()===(n.str||"").toLowerCase()))||null,b=((R=(K=n==null?void 0:n.bt)==null?void 0:K[c])==null?void 0:R.find(Q=>Q.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,F=_n(c),O=((W=(T=n==null?void 0:n.bw)==null?void 0:T[F])==null?void 0:W.find(Q=>Q.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,X=(n==null?void 0:n.oh)||[],Y=X.length?X[X.length-1]:null,J=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:h,batKey:c,battingTeam:y,bowlingTeam:$,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${Bt(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${Bt(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:A,rrrText:A>0?A.toFixed(2):"—",target:p,runsNeeded:v,ballsRemaining:w,wicketsInHand:k,projectedScore:C,phase:H,equation:P,verdict:N,tone:j,rdmMomentumPct:M,oppMomentumPct:100-M,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:J,lastCompletedOver:Y,overHistory:X,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:_,last6Runs:B,last6Wkts:nt,last12Runs:L,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:it,nonStrikerRow:b,bowlerRow:O,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Lh(t,e="Opponent"){var B;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,a=(t==null?void 0:t.batKey)||"R",i=a==="R"?t.rSide:t.oSide,s=n.map(L=>({...L}));r&&((B=r.co)!=null&&B.length)&&s.push({i:r.inn,k:a,o:Math.floor(i.b/6)+1,b:r.bwl||"Bowler",r:G(r.cor),w:G(r.cow),m:0,t:i.r,wt:i.w,c:r.co});const o=s.filter(L=>L.k==="R").sort((L,nt)=>L.o-nt.o),l=s.filter(L=>L.k==="O").sort((L,nt)=>L.o-nt.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,d=c===o?"RDM":e,u=Math.max(12,...c.map(L=>L.r)),h=520,p=158,y=28,$=24,g=16,w=h-y-12,k=p-$-g,v=Math.max(12,Math.min(34,w/Math.max(1,c.length))),A=Math.max(3,Math.min(8,v*.22)),P=Math.max(8,v-A),N=c.map((L,nt)=>{const it=y+nt*v+A*.5,b=Math.max(2,L.r/u*k),F=g+k-b,O=L.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",X=L.w>0?`<circle cx="${(it+P/2).toFixed(1)}" cy="${Math.max(7,F-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(it+P/2).toFixed(1)}" y="${Math.max(10,F-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${L.w}</text>`:"";return`
      <rect x="${it.toFixed(1)}" y="${F.toFixed(1)}" width="${P.toFixed(1)}" height="${b.toFixed(1)}" rx="3" fill="${O}" opacity="0.9"></rect>
      <text x="${(it+P/2).toFixed(1)}" y="${(g+k+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${L.o}</text>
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
  `,M=Math.max(1,...o.map(L=>L.o),...l.map(L=>L.o)),C=Math.max(20,...o.map(L=>L.t),...l.map(L=>L.t)),D=L=>{if(!L.length)return"";const nt=[[y,g+k]];return L.forEach(it=>{const b=y+it.o/M*(w-8),F=g+k-it.t/C*k;nt.push([b,F])}),nt.map(it=>`${it[0].toFixed(1)},${it[1].toFixed(1)}`).join(" ")},H=D(o),_=D(l),q=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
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
              <strong style="font-size:0.78rem;">${L.k==="R"?"RDM":e} · Ov ${L.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${L.b||"Bowler"} · ${L.r}r, ${L.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(L.c||[]).map(nt=>`<span class="ballChip ${nt.startsWith("W")?"is-wicket":nt==="4"?"is-four":nt==="6"?"is-six":/wd|nb|b|lb|pen/i.test(nt)?"is-extra":""}">${nt}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${L.t}/${L.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${j}${q}${E}`}function Bh(t={},e=null){const n=e||Ve(t),r=ot(t.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,u)=>u.r-d.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,u)=>u.w-d.w||d.r-u.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${Bt(d.b)})`).join(" · "))};return i(n.batters.R,"RDM"),s(n.bowlers.O,r),i(n.batters.O,r),s(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const S={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:Ih(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},ct=[];function Zo(){return{screen:S.screen,publicTab:S.publicTab,matchesSubTab:S.matchesSubTab,detailPlayerId:S.detailPlayerId,morePage:S.morePage,adminTab:S.adminTab,playerAuthSelectedId:S.playerAuthSelectedId}}function Dh(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function Be(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&S.portalPlayerId?`#portal-${S.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function ii(t){S.screen=t.screen,S.publicTab=t.publicTab||"home",S.matchesSubTab=t.matchesSubTab||"fixtures",S.detailPlayerId=t.detailPlayerId||null,S.morePage=t.morePage||"news",S.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(S.playerAuthSelectedId=t.playerAuthSelectedId),S.drawerOpen=!1,z(),window.scrollTo({top:0,behavior:"auto"})}function dt(t,{push:e=!0,replace:n=!1}={}){if(t.screen==="admin"&&(mt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const i=t.portalPlayerId||S.portalPlayerId||le();!i||!je(i)&&!mt()?t={screen:"playerAuth",playerAuthSelectedId:i||S.playerAuthSelectedId||"RDM001"}:(S.portalMode="player",S.portalPlayerId=i)}t.screen,t.screen;const r={...Zo(),...t},a=ct[ct.length-1];if(!Dh(a,r)){if(n&&ct.length>0){ct[ct.length-1]=r;try{window.history.replaceState({rdmIdx:ct.length-1},"",Be(r))}catch{}}else if(e||ct.length===0){ct.push(r),ct.length>24&&ct.shift();try{window.history.pushState({rdmIdx:ct.length-1},"",Be(r))}catch{}}}ii(r)}function Kt(t){S.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",S.drawerOpen),e.setAttribute("aria-hidden",S.drawerOpen?"false":"true")}else z()}function tl(){if(fe())return Rs(),!0;if(S.drawerOpen)return Kt(!1),!0;if(ct.length>1){ct.pop();const t=ct[ct.length-1];try{window.history.replaceState({rdmIdx:ct.length-1},"",Be(t))}catch{}return ii(t),!0}return!1}function Ih(){try{const t=localStorage.getItem("rdm-app-theme")||"crimson",e=da(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"crimson"}}function Oh(t){return os(t).label}function en(t){const e=da(t);S.theme=e,document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("rdm-app-theme",e)}catch{}ds(e),z()}function gt(){return m.brandLogo||V.logoPath}function nr(){return Tt(m.apkDownloadUrl)||V.apkDownloadUrl}function Fh(){return Tt(m.apkReleasesUrl)||V.apkReleasesUrl}function rr(){return String(m.nativeVersionName||m.appVersion||ft.versionName||V.appVersion||"1.3.1").replace(/^v/i,"")}function Ke(t){const e=la(t,gt()),n=e===gt()||e===V.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Yt(t){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[t]||""}function mr(t){return{home:Yt("home"),squad:Yt("squad"),matches:Yt("matches"),gallery:Yt("gallery"),more:Yt("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[t]||""}function Qt({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],i=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${As()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,c=r?`${o}${r}`:`${o}<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${i}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${f(gt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            <span class="topBrandText">${f(t)}</span>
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
  `}function Uh(){const t=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],e=ws(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${f(x(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${mt()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${S.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${S.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${f(gt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${t.map(([a,i])=>`
            <button type="button" class="drawerNavBtn ${S.screen==="subpage"&&S.morePage===a?"active":""}" data-open-subpage="${a}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${mr(a)}</span>
                <span>${i}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${f(Oh(S.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function ar(){const t=ws();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${f(gt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
          <div>
            <strong>${f(x(V.orgName))}</strong>
            <span>${f(V.location)} · Est. ${f(V.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${f(V.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function el(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${f(gt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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
  `}function qh(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${S.screen==="public"&&S.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${S.screen==="public"&&S.publicTab===e?"page":"false"}">
            <span class="navIconPill">${Yt(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function nl(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(x).join(" · "),a=[n.result,n.margin].filter(Boolean).map(x).join(" · ")||x(n.note||"Completed Match"),i=n.potm?Xo(n.potm,m.players):null,s=x(i?i.name:n.potm||""),o=gn((i==null?void 0:i.image)||"",gt()),l=n.potm?`
    <div class="spotlightPotmRow${i?" is-clickable":""}"${i?` role="button" tabindex="0" data-open-player="${f(i.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        ${yn(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ri("Player of the Match")}
        <strong>${f(s)}</strong>
        ${i!=null&&i.role?`<small>${f(x(i.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${f(t.reason)}</span>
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
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function Hh(){const t=Yo(m.matches),n=ni(m.players,m.stats,m.matches,m.achievements).bestPlayer;let r="";if(n){const a=gn(n.p.image,gt()),i=n.potmCount>0?yn(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?ri(`${n.potmCount}× Player of the Match`):"",o=Ft[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${f(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${f(a.src)}" alt="${f(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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
        ${nl(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Wh(){const t=m.matches.find(h=>Ot(h)==="LIVE"),e=t||m.matches.find(h=>Ot(h)==="UPCOMING"),n=m.matches.find(h=>Ot(h)==="COMPLETED"),r=t||e||n,a=m.updates.find(h=>h.pinned)||m.updates[0],i=m.news.find(h=>h.pinned)||m.news[0],s=a||i,o=m.players.find(h=>h.id==="RDM001")||m.players[0],l=m.players.find(h=>h.id==="RDM003"),c=m.players.find(h=>h.id==="RDM006"),d=[o,l,c].filter(Boolean),u=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${f(r.date||"Scheduled")}${r.time?" · "+f(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${f(x(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${f(x(r.venueName||r.venue||V.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${m.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${f(x(V.motto))}</div>
      <div class="heroTicketBottom">
        <span>${f(V.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${m.loadError?`<div class="infoBanner"><span>${f(m.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${f(V.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${f(gt())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${f(V.founded)}</span>
              <h1 class="heroDisplayTitle">${f(x(V.orgName))}</h1>
              <p>${f(V.locationLabel)} · Limited Overs &amp; T20</p>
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
          <span class="kpiIconBox" aria-hidden="true">${Yt("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${mr("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Yt("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Yt("gallery")}</span>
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
              <span class="sectionKicker">${t?'<span class="liveTagInline"><span class="liveStreamDot"></span>Live Match</span>':"Match Centre"}</span>
              <h2 class="sectionTitle">${t?"Live Match &amp; Strategy":e?"Upcoming Fixture":n?"Recent Match":"Match Schedule"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
          </div>
          ${e||n?rl(e||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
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
        ${a!=null&&a.url&&Tt(a.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${f(Tt(a.url))}">Open Link</button>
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
        ${d.map(h=>{const p=Ke(h.image),y=Ft[h.id]||h.id;return`
            <button type="button" class="leaderCard" data-open-player="${f(h.id)}">
              <div class="leaderCardTop">
                <img class="${p.cls}" src="${f(p.src)}" alt="${f(h.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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

    ${Hh()}
  `}function ir(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${f(e)}</span>`}function rl(t){var h,p,y,$,g,w;const e=Ot(t),n=e==="LIVE",r=x(t.matchStatus||t.status||"Match"),a=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(x).join(" · "),i=t.potm?Xo(t.potm,m.players):null,s=x(i?i.name:t.potm||""),o=i?gn(i.image,gt()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?Ve(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),d=!!(mt()&&t._docId&&(n||e==="UPCOMING")),u=l&&(n||l.hasLiveState)?`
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
          <small>${l.bowlerRow?`${Bt(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(ir).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${f(x(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${f(r)}</span>`}
      </div>
      ${a?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${f(a)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${f(t.ourScore||"0/0")}${t.ourOvers?` (${f(t.ourOvers)})`:""}</span>
          <span>${f(x(t.opponent||"Opp"))}: ${f(t.oppScore||"0/0")}${t.oppOvers?` (${f(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${u}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${f(x(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?i?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${f(i.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${yn(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${ri("Player of the Match")}
            <strong>${f(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${f(s)}</p>`:""}
      ${c||d?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${f(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${f(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function Vh(){const t=S.squadQuery.trim().toLowerCase(),e=m.players.filter(n=>{const r=String(n.role||"").toUpperCase();return S.squadFilter==="ALL"||S.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||S.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||S.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${Ft[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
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

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=Ft[n.id]||n.id,a=Ke(n.image);return`
            <button type="button" class="playerCard" data-open-player="${f(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${f(a.src)}" alt="${f(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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
  `}function jh(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${t.losses} Lost`];t.ties>0&&a.push(`${t.ties} Tied`),t.noResult>0&&a.push(`${t.noResult} NR`);const i=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",s=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",d=t.highestScore?t.highestScore.display:"—",u=t.highestScore?`vs ${x(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",h=t.recentTrend,p=h.filter(A=>A.code==="W").length,y=h.filter(A=>A.code==="L").length,$=h.filter(A=>A.code==="T").length,g=h.length?`Win / Loss Trend · Last ${h.length} Match${h.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",w=h.length?`${p}W · ${y}L${$?` · ${$}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",k=t.winStreak>0?"is-hot":"is-neutral",v=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${f(r)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${f(a.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${f(t.winPctText)}</strong>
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
  `}function Gh(){let t="";if(S.matchesSubTab==="fixtures"){const e=Ko(m.matches),n=Yo(m.matches),r=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],a=m.matches.filter(i=>{const s=Ot(i);return S.matchesStatusFilter==="ALL"||s===S.matchesStatusFilter});t=`
      ${jh(e)}
      ${n?`<div style="margin-bottom:4px;">${nl(n,{compact:!1})}</div>`:""}
      ${m.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([i,s,o])=>`<button type="button" class="segTab ${S.matchesStatusFilter===i?"active":""}" data-matches-status-filter="${i}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(i=>`<article class="surfaceCard">${rl(i)}</article>`).join("")}</div>`:`<div class="emptyState">${m.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else S.matchesSubTab==="xi"?t=al():t=il();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([e,n])=>`<button type="button" class="segTab ${S.matchesSubTab===e?"active":""}" data-matches-sub="${e}">${n}</button>`).join("")}
    </div>
    ${t}
  `}function al(){return m.lineups.length?`<div class="stackList">${m.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${f(x(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${f(x(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const r=m.players.find(i=>i.id===e),a=`${n+1}. ${x((r==null?void 0:r.name)||e)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${f(e)}">${f(a)}</button>`:`<div style="padding:6px 8px;">${f(a)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return f(x(((n=m.players.find(r=>r.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function il(){return m.tournaments.length>0||m.records.length>0||m.opponents.length>0?`
    <div class="stackList">
      ${m.tournaments.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(x(e.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(x(e.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[e.season,e.position,e.venueName||e.venue].filter(Boolean).map(x).join(" · ")}</p>
          ${e.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${f(e.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${m.records.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(x(e.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(x(e.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(x(e.value||""))}${e.player?" · "+f(x(e.player)):""}</p>
        </article>
      `).join("")}
      ${m.opponents.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${f(x(e.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(e.played||0)} Played · ${Number(e.won||0)} Won · ${Number(e.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function zh(){return`
    <div class="honoursGrid">
      ${m.honours.map(t=>{const e=t.image||gt(),n=!t.image||e===gt()||e===V.logoPath||/rdm-logo/i.test(e);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${f(e)}" data-zoom-cap="${f(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${n?"is-crest":""}" src="${f(e)}" alt="${f(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${f(t.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${f(x(t.title))}</h3>
            <p class="honourCardSub">${f(x(t.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function Kh(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=m.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return S.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===S.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${S.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${f(n==="ALL"?"All Photos":x(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,r)=>`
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
        <span class="moreQuickIcon" aria-hidden="true">${mr("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${m.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function sl(){const t=a=>{const i=String(a||"").toLowerCase();return i.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':i.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':i.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':i.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':i.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=Tt(V.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${V.captainPhoneDisplay}`,actionLabel:"Message",url:e})),m.socials.forEach(a=>{const i=Tt(a.url);if(!i||n.has(i.toLowerCase()))return;n.add(i.toLowerCase());const s=x(a.displayName||a.name||"Official Channel"),o=x(a.name||""),l=o&&o.toLowerCase()!==s.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${a.name||""} ${s}`,label:s,sub:l,actionLabel:"Open",url:i})}),`
    <div class="socialChannelList">
      ${r.map(a=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(a.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${f(a.label)}</strong>
              ${a.sub?`<span>${f(a.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${f(a.url)}"><span>${f(a.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function Yh(){const t=cs();return`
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
            <span class="moreQuickIcon" aria-hidden="true">${mr(n)}</span>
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
      ${sl()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${f(rr())}${m.otaBuild?` · OTA #${m.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${ie()?`Installed Build v${f(m.nativeVersionName||ft.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates</button>
          ${t?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Xh(){const t=m.players.find(o=>o.id===S.detailPlayerId);if(!t)return`
      ${Qt({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${ar()}
    `;const e=Ke(t.image),n=m.stats.find(o=>o.playerId===t.id),r=m.availability.find(o=>o.playerId===t.id),a=Ft[t.id]||t.id,i=(Array.isArray(t.socials)?t.socials:[]).filter(o=>Tt((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${Qt({title:x(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${e.cls}" src="${f(e.src)}" alt="${f(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(a)} · ${f(t.id)}${t.jersey?" · #"+f(t.jersey):""}</span>
          <h1 class="fullProfileName">${f(x(t.name))}</h1>
          <div class="fullProfileRole">${f(x(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(x(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(x(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${f(x(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${f(t.id)}">${je(t.id)||mt()?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${f(x(t.bio))}</p>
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
            ${i.map((o,l)=>{const c=Tt(typeof o=="string"?o:o.url),d=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${f(c)}">${f(x(d))}</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${ar()}
  `}function Jh(){var r;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[S.morePage]||"Team Info";let n="";if(S.morePage==="news")n=m.news.length?`<div class="stackList">${m.news.map(a=>`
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
            ${a.url&&Tt(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${f(Tt(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(S.morePage==="xi")n=al();else if(S.morePage==="records"){const i=ni(m.players,m.stats,m.matches,m.achievements).bestPlayer;n=`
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
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(S.morePage==="tournaments")n=il();else if(S.morePage==="honours")n=zh();else if(S.morePage==="socials")n=sl();else if(S.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${f(gt())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${f(V.founded)} · ${f(V.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${f(x(V.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${f(V.motto)}</p>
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
    `;else{const a=cs(),i=cn(),s=i.otaBuild?` · OTA #${i.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${f(i.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${ie()?`You are running the native RDM Official Android App (v${f(i.currentVersion)}${f(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${i.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${f(i.latestVersion)} ready — ${f(i.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${ie()?`Installed: v${f(i.currentVersion)} (Code ${Number(i.currentCode)||ft.versionCode})${f(s)}`:`Web Version: v${f(i.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${f(i.latestVersion)} (Code ${Number(i.latestCode)||ft.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${yt()?i.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${f(i.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${f(i.latestVersion)})</button>`}
          <button type="button" class="${yt()&&!i.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${Qt({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${f(e)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${ar()}
  `}function ol(){return`
    ${Qt({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${f(gt())}" alt="RDM Crest" referrerPolicy="no-referrer">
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
  `}function ll(){const t=m.players.length?m.players:[],e=t.find(s=>s.id===S.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||S.playerAuthSelectedId||"RDM001",r=Ke(e==null?void 0:e.image),a=Ft[n]||n,i=S.playerAuthTab!=="firebase";return`
    ${Qt({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${f(r.src)}" alt="${f((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${f(a)} · ${f(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?f(x(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?f(x(e.role)):"Sign in to manage your RDM player profile"}</p>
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
                ${t.map(s=>{const o=Ft[s.id]||s.id;return`<option value="${f(s.id)}" ${s.id===n?"selected":""}>${f(x(s.name))} · ${f(s.id)} (${f(o)})</option>`}).join("")}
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
  `}function Qh(){var c,d;const t=S.portalPlayerId||le();if(!t||!je(t)&&!mt())return ll();const e=m.players.find(u=>u.id===t);if(!e)return`
      ${Qt({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=Ke(e.image),r=m.stats.find(u=>u.playerId===e.id),a=((c=m.availability.find(u=>u.playerId===e.id))==null?void 0:c.status)||"NOT SET",i=Ft[e.id]||e.id,s=(Array.isArray(e.socials)?e.socials:[]).map((u,h)=>typeof u=="string"?{name:`Social ${h+1}`,url:u}:{name:(u==null?void 0:u.name)||`Social ${h+1}`,url:(u==null?void 0:u.url)||""}).filter(u=>Tt(u.url)),o=ga(e.id)||be(),l=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${Qt({title:`${x(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">
      <div class="infoBanner">
        <span>${o?`Cloud Sync Active (${f(((d=m.user)==null?void 0:d.email)||"Verified")}) — Edits update Website &amp; Android App live.`:`Player Session Unlocked (${f(i)}) — Edits sync live to Website &amp; Android App.`}</span>
        ${o?"":'<div class="rowActions"><button type="button" class="btnSecondary btnSm" id="btnPlayerPortalVerify">Connect Sync</button></div>'}
      </div>

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${f(n.src)}" alt="${f(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(i)} · ${f(e.id)}${e.jersey?" · #"+f(e.jersey):""}</span>
          <h1 class="fullProfileName">${f(x(e.name))}</h1>
          <div class="fullProfileRole">${f(x(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(x(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(x(e.nick))}</p>`:""}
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+f(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?f(x(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?f(x(e.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
          ${s.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${s.length?s.map((u,h)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${f(x(u.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(u.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${f(Tt(u.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${h}">Remove</button>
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
            <span>Best: ${f(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
      </section>
    </div>
    ${el("player")}
  `}function Zh(){if(!mt())return ol();let t="";return S.adminTab==="overview"?t=`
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
            <span class="sectionKicker">APK Admin v${f(rr())} · ${be()?"Firebase Cloud Sync Live":"Local Admin Unlocked"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">${be()?"Every change published here saves to Firebase and updates Website, PWA, and all installed Android APKs in real time.":"APK Admin unlocked with password. Connect Firebase Cloud Sync once if live cloud rules require signed-in Firebase Admin Auth."}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${be()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
          </div>
        </div>
      </div>
    `:S.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${m.players.map(e=>{var r;const n=((r=m.availability.find(a=>a.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${f(x(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(e.id)} · ${f(x(n))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${f(e.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${f(e.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${f(e.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${f(e.id)}">Remove</button>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `:S.adminTab==="matches"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${m.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${m.matches.length?m.matches.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${f(x(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(x(e.matchStatus||e.status||"Match"))} · ${f(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${f(e.ourScore||"0/0")} vs ${f(e.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${f(e._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${f(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No matches yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Playing XI (${m.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${m.lineups.length?m.lineups.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${f(x(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${f(x(e.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${f(e._docId)}">Delete</button>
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
        ${[...m.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...m.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${f(x(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(e._col)}${e.sub?" · "+f(x(e.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${f(e._col)}:${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${f(e._col)}:${f(e._docId)}">Delete</button>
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
        ${[...m.news.map(e=>({...e,_col:"News"})),...m.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${f(x(e.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(e._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${f(e._col)}:${f(e._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${f(e._col)}:${f(e._docId)}:${e.pinned?"0":"1"}">${e.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${f(e._col)}:${f(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No news or updates yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Team Honours (${m.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${m.honours.length?m.honours.map(e=>{const n=e.image||gt(),r=!e.image||n===gt()||n===V.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${f(n)}" alt="${f(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${f(e.year||"")} · ${f(x(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(x(e.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${f(e._docId)}">Delete</button>
            </div>
          </div>`}).join(""):'<p class="sectionSub">No honours yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Gallery Photos (${m.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${m.gallery.length?m.gallery.map(e=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${f(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${f(x(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(x(e.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${f(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No gallery photos yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Social Channels</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addSocial">+ Social</button>
        </div>
        ${m.socials.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${f(x(e.displayName||e.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(e.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${f(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle is-sub">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${f(rr())} (Code ${f(String(m.appVersionCode||ft.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${Qt({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      ${be()?"":`
        <div class="infoBanner">
          <span><strong>Local Admin Mode:</strong> Connect Firebase Cloud Sync once if deleting or saving records returns a permission error.</span>
          <button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebaseBanner">Connect Sync</button>
        </div>
      `}
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${S.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${el("admin")}
  `}function tf(){let t="";return S.publicTab==="home"?t=Wh():S.publicTab==="squad"?t=Vh():S.publicTab==="matches"?t=Gh():S.publicTab==="gallery"?t=Kh():t=Yh(),`
    ${Qt({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${ar()}
    ${qh()}
  `}function z(){const t=document.getElementById("appViewport");if(!t)return;let e="";if(S.screen==="playerDetail"?e=Xh():S.screen==="subpage"?e=Jh():S.screen==="playerPortal"?e=Qh():S.screen==="playerAuth"?e=ll():S.screen==="portalAuth"?e=ol():S.screen==="admin"?e=Zh():e=tf(),t.innerHTML=e+Uh(),ef(),S.screen==="public"&&S.publicTab==="matches"&&S.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&$h(n,Ko(m.matches))}}function ef(){var l,c,d,u,h,p,y,$,g,w,k,v,A,P,N,j,M,C,D,H,_,q,rt,E,B,L,nt,it;const t=b=>document.getElementById(b);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{tl()||dt({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{Kt(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",b=>{b.target.id==="drawerOverlay"&&Kt(!1)}),e&&n){let b=0,F=0,O=!1;n.addEventListener("touchstart",Y=>{!S.drawerOpen||Y.touches.length!==1||(b=Y.touches[0].clientX,F=0,O=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",Y=>{if(!O||Y.touches.length!==1)return;const J=Y.touches[0].clientX-b;F=Math.min(0,J),n.style.transform=`translateX(${F}px)`},{passive:!0});const X=()=>{O&&(O=!1,e.classList.remove("dragging"),n.style.transform="",F<=-68&&Kt(!1))};n.addEventListener("touchend",X,{passive:!0}),n.addEventListener("touchcancel",X,{passive:!0})}const r=async()=>{const b=await sn();Ns({perms:b,alerts:$n(),isNative:yt(),onAllowAll:async()=>{Je();const F=await Lr();return await ms(),F},onOpenAppSettings:()=>fs(),onOpenInstallSettings:()=>fa(),onMarkAllRead:()=>{Ms(),refreshAlertButtonDot()},onClearAlerts:()=>{Es(),refreshAlertButtonDot()},onOpenAlertTarget:F=>dt(F)})};(d=t("btnOpenAlerts"))==null||d.addEventListener("click",()=>{r()}),(u=t("btnPickTheme"))==null||u.addEventListener("click",()=>{$r({currentTheme:S.theme,onSelectTheme:en})}),document.querySelectorAll("[data-pick-theme]").forEach(b=>{b.addEventListener("click",()=>{$r({currentTheme:S.theme,onSelectTheme:en})})}),(h=t("btnDrawerTheme"))==null||h.addEventListener("click",()=>{Kt(!1),$r({currentTheme:S.theme,onSelectTheme:en})}),document.querySelectorAll("[data-quick-theme]").forEach(b=>{b.addEventListener("click",()=>en(b.dataset.quickTheme))}),(p=t("btnBrandHome"))==null||p.addEventListener("click",()=>{dt({screen:"public",publicTab:"home"})}),(y=t("btnPortalPublicView"))==null||y.addEventListener("click",()=>{dt({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(b=>{b.addEventListener("click",()=>{dt({screen:"public",publicTab:"home"})})});const a=(b=null)=>{var O;Kt(!1);const F=le();if(b&&(je(b)||mt())){S.portalMode="player",S.portalPlayerId=b,dt({screen:"playerPortal"});return}if(!b&&F){S.portalMode="player",S.portalPlayerId=F,dt({screen:"playerPortal"});return}S.playerLoginError="",S.playerAuthSelectedId=b||S.playerAuthSelectedId||((O=m.players[0])==null?void 0:O.id)||"RDM001",dt({screen:"playerAuth",playerAuthSelectedId:S.playerAuthSelectedId})};($=t("btnOpenPlayerPortal"))==null||$.addEventListener("click",()=>a()),(g=t("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>a()),(w=t("btnDetailPlayerPortal"))==null||w.addEventListener("click",()=>{var F;const b=((F=t("btnDetailPlayerPortal"))==null?void 0:F.dataset.detailLoginPlayer)||S.detailPlayerId;a(b)});const i=()=>{Kt(!1),dt({screen:mt()?"admin":"portalAuth",adminTab:"overview"})};(k=t("btnOpenAdminPortal"))==null||k.addEventListener("click",i),(v=t("btnFooterAdminPortal"))==null||v.addEventListener("click",i),(A=t("btnDownloadLatestApk"))==null||A.addEventListener("click",()=>{const b=cn();if(yt()){pl(b);return}hs(b.apkUrl||nr()),I(`Downloading RDM Official APK v${b.latestVersion}...`)}),(P=t("btnCheckAppUpdate"))==null||P.addEventListener("click",async()=>{var F;I("Checking for latest update...");const b=await Ur();if(z(),(F=b==null?void 0:b.otaResult)!=null&&F.updated){I(`App updated silently to OTA v${b.otaResult.otaVersion||""}`);return}await nn(!0)}),(N=t("btnRetrySync"))==null||N.addEventListener("click",async()=>{await Pt(),z()}),(j=t("btnInstallWebApp"))==null||j.addEventListener("click",async()=>{await Bl()&&(z(),I("App installed"))});const s=()=>{Oe({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await Ss(),S.drawerOpen=!1,S.portalMode="public",S.portalPlayerId=null,S.screen==="playerPortal"?dt({screen:"playerAuth"},{replace:!0}):z(),I("Player profile locked")}})};(M=t("btnPlayerLogout"))==null||M.addEventListener("click",s),(C=t("btnMorePlayerLogout"))==null||C.addEventListener("click",s),(D=t("btnLogout"))==null||D.addEventListener("click",()=>{Oe({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const b=S.portalMode==="admin";await $s(),S.drawerOpen=!1,S.portalMode="public",S.portalPlayerId=null,b?dt({screen:"portalAuth"},{replace:!0}):S.screen==="admin"?dt({screen:"public",publicTab:"home"},{replace:!0}):z(),I("Signed out")}})}),(H=t("btnTogglePw"))==null||H.addEventListener("click",()=>{const b=t("loginPassword"),F=t("btnTogglePw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(_=t("rdmPortalAuthForm"))==null||_.addEventListener("submit",async b=>{var O;b.preventDefault();const F=((O=t("loginPassword"))==null?void 0:O.value)||"";S.loginBusy=!0,S.loginError="",z();try{const X=await ic(F);S.loginBusy=!1,I(X.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),dt({screen:"admin",adminTab:"overview"},{replace:!0})}catch(X){S.loginBusy=!1;const Y=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");Y==="INVALID_ADMIN_PASSWORD"||Y==="PASSWORD_REQUIRED"?S.loginError="Incorrect Admin password. Please enter the correct password.":S.loginError="Unable to unlock Admin Panel. Please try again.",z()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(b=>{b.addEventListener("click",()=>{S.playerAuthTab=b.dataset.playerAuthTab==="firebase"?"firebase":"password",S.playerLoginError="",z()})}),(q=t("playerLoginSelect"))==null||q.addEventListener("change",b=>{const F=String(b.target.value||"RDM001").toUpperCase();S.playerAuthSelectedId=F,S.playerLoginError="";const O=m.players.find(X=>X.id===F);if(O){const X=Ke(O.image),Y=t("playerLoginAvatar");Y&&(Y.src=X.src,Y.className=X.cls,Y.alt=O.name);const J=t("playerLoginMeta");J&&(J.textContent=`${Ft[O.id]||O.id} · ${O.id}`);const U=t("playerLoginTitle");U&&(U.textContent=x(O.name));const tt=t("playerLoginRole");tt&&(tt.textContent=x(O.role))}}),(rt=t("btnTogglePlayerPw"))==null||rt.addEventListener("click",()=>{const b=t("playerLoginPassword"),F=t("btnTogglePlayerPw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(E=t("btnTogglePlayerFbPw"))==null||E.addEventListener("click",()=>{const b=t("playerFbPassword"),F=t("btnTogglePlayerFbPw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(B=t("btnPlayerForgotPw"))==null||B.addEventListener("click",()=>{var F,O;const b=((O=(F=t("playerFbEmail"))==null?void 0:F.value)==null?void 0:O.trim())||"";Fe({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:b,required:!0}],submitLabel:"Send Reset Link",onSubmit:async X=>{await cc(X.email),I("Password reset email sent")}})}),(L=t("rdmPlayerPasswordForm"))==null||L.addEventListener("submit",async b=>{var X,Y;b.preventDefault();const F=((X=t("playerLoginSelect"))==null?void 0:X.value)||S.playerAuthSelectedId||"RDM001",O=((Y=t("playerLoginPassword"))==null?void 0:Y.value)||"";S.playerAuthSelectedId=F,S.playerLoginBusy=!0,S.playerLoginError="",z();try{const J=await sc(F,O);S.playerLoginBusy=!1,S.portalMode="player",S.portalPlayerId=J.playerId;const U=m.players.find(tt=>tt.id===J.playerId);I(`${x((U==null?void 0:U.name)||J.playerId)} profile unlocked`),dt({screen:"playerPortal"},{replace:!0})}catch(J){S.playerLoginBusy=!1;const U=String((J==null?void 0:J.code)||(J==null?void 0:J.message)||"");if(U==="INVALID_PLAYER_PASSWORD"||U==="PASSWORD_REQUIRED"){const tt=m.players.find(K=>K.id===F);S.playerLoginError=`Incorrect password for ${x((tt==null?void 0:tt.name)||F)}. Please try again.`}else S.playerLoginError="Unable to unlock player profile. Please try again.";z()}}),(nt=t("rdmPlayerFirebaseForm"))==null||nt.addEventListener("submit",async b=>{var X,Y,J;b.preventDefault();const F=((Y=(X=t("playerFbEmail"))==null?void 0:X.value)==null?void 0:Y.trim())||"",O=((J=t("playerFbPassword"))==null?void 0:J.value)||"";S.playerLoginBusy=!0,S.playerLoginError="",z();try{const U=await oc(F,O);S.playerLoginBusy=!1,S.portalMode="player",S.portalPlayerId=U.playerId;const tt=m.players.find(K=>K.id===U.playerId);I(`Signed in as ${x((tt==null?void 0:tt.name)||U.playerId)}`),dt({screen:"playerPortal"},{replace:!0})}catch(U){S.playerLoginBusy=!1;const tt=String((U==null?void 0:U.message)||(U==null?void 0:U.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(tt)?S.playerLoginError="Invalid email or password. Please check your credentials.":S.playerLoginError=tt||"Unable to sign in with Firebase account.",z()}}),nf(),document.querySelectorAll("[data-public-tab]").forEach(b=>{b.addEventListener("click",()=>{dt({screen:"public",publicTab:b.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(b=>{b.addEventListener("click",()=>{if(b.dataset.openSubpage==="alerts"){Kt(!1),r();return}dt({screen:"subpage",morePage:b.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(b=>{b.addEventListener("click",()=>{b.dataset.openPlayer&&dt({screen:"playerDetail",detailPlayerId:b.dataset.openPlayer})}),b.tagName!=="BUTTON"&&b.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&b.dataset.openPlayer&&(F.preventDefault(),dt({screen:"playerDetail",detailPlayerId:b.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(b=>{b.addEventListener("click",()=>{sf(b.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(b=>{b.addEventListener("click",()=>{ul(b.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(b=>{b.addEventListener("click",()=>{si(b.dataset.openLiveScorer||"")})}),(it=t("btnDownloadDetailCard"))==null||it.addEventListener("click",async()=>{var F;const b=m.players.find(O=>O.id===S.detailPlayerId);if(b)try{const O=m.stats.find(U=>U.playerId===b.id)||null,X=((F=m.availability.find(U=>U.playerId===b.id))==null?void 0:F.status)||"",Y=String(b.name||"").trim().toUpperCase(),J=m.matches.filter(U=>{const tt=String((U==null?void 0:U.potm)||"").trim().toUpperCase();return tt&&(tt===b.id.toUpperCase()||Y&&tt===Y)}).length;await Ts({player:b,stat:O,availability:X,potmCount:J,brandLogo:gt()})}catch{I("Unable to export profile card")}});const o=t("squadSearchInput");o&&o.addEventListener("input",b=>{const F=b.target.selectionStart;S.squadQuery=b.target.value,z();const O=document.getElementById("squadSearchInput");if(O){O.focus();try{O.setSelectionRange(F,F)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(b=>{b.addEventListener("click",()=>{S.squadFilter=b.dataset.squadFilter,z()})}),document.querySelectorAll("[data-matches-sub]").forEach(b=>{b.addEventListener("click",()=>{S.matchesSubTab=b.dataset.matchesSub,z()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(b=>{b.addEventListener("click",()=>{S.matchesStatusFilter=b.dataset.matchesStatusFilter||"ALL",z()})}),document.querySelectorAll("[data-gallery-album]").forEach(b=>{b.addEventListener("click",()=>{S.galleryAlbum=b.dataset.galleryAlbum,z()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(b=>{b.addEventListener("click",()=>{const O=m.gallery.filter(X=>{const Y=String(X.album||"MEMORIES").toUpperCase();return S.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(Y):Y===S.galleryAlbum})[Number(b.dataset.zoomGallery)];O!=null&&O.image&&vi(O.image,x(O.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(b=>{b.addEventListener("click",()=>vi(b.dataset.zoomSrc,b.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(b=>{b.addEventListener("click",()=>us(b.dataset.extUrl))}),rf()}function ee(t){Fe({title:`Connect Sync · ${x(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await $a(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await Ss(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);z(),I("Cloud sync connected")}})}function nf(){var i,s,o,l,c,d,u,h;const t=S.portalPlayerId||le();if(S.screen!=="playerPortal"||!t||!je(t)&&!mt())return;const e=m.players.find(p=>p.id===t);if(!e)return;const n=p=>document.getElementById(p),r=()=>ka(e.id)?!0:(ee(e),!1);(i=n("btnPlayerPortalVerify"))==null||i.addEventListener("click",()=>ee(e)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{var p;try{const y=m.stats.find(k=>k.playerId===e.id)||null,$=((p=m.availability.find(k=>k.playerId===e.id))==null?void 0:p.status)||"",g=String(e.name||"").trim().toUpperCase(),w=m.matches.filter(k=>{const v=String((k==null?void 0:k.potm)||"").trim().toUpperCase();return v&&(v===e.id.toUpperCase()||g&&v===g)}).length;await Ts({player:e,stat:y,availability:$,potmCount:w,brandLogo:gt()})}catch{I("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&$c({onSaveDataUrl:async p=>{try{await Ye(e.id,{image:p}),z(),I("Profile photo updated live")}catch(y){if(Ie(y)){ee(e);return}throw y}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;Oe({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Ye(e.id,{image:""}),z(),I("Photo reset to RDM logo")},onPermissionDenied:()=>ee(e)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let p=null;Fe({title:`Edit ${x(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async y=>{p={jersey:y.jersey,nick:y.nick,bio:y.bio},await Ye(e.id,p),z(),I("Profile updated live")},onPermissionDenied:()=>ee(e)})});const a=async p=>{if(r())try{await ks(e.id,p),z(),I(`Availability: ${p}`)}catch(y){if(Ie(y)){ee(e);return}I((y==null?void 0:y.message)||"Failed to save availability")}};(d=n("btnPortalAvailYes"))==null||d.addEventListener("click",()=>a("AVAILABLE")),(u=n("btnPortalAvailNo"))==null||u.addEventListener("click",()=>a("UNAVAILABLE")),(h=n("btnPortalAddSocial"))==null||h.addEventListener("click",()=>{if(!r())return;const p=Array.isArray(e.socials)?e.socials:[];if(p.length>=3)return I("Maximum 3 social links allowed");Fe({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async y=>{const $=Tt(y.url);if(!$)throw new Error("Valid https:// link required");const g=[...p,{name:y.name,url:$}].slice(0,3);await Ye(e.id,{socials:g}),z(),I("Social link added live")},onPermissionDenied:()=>ee(e)})}),document.querySelectorAll("[data-portal-ext]").forEach(p=>{p.addEventListener("click",()=>us(p.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(p=>{p.addEventListener("click",()=>{if(!r())return;const y=Number(p.dataset.portalDelSocial),$=Array.isArray(e.socials)?[...e.socials]:[];$.splice(y,1),Oe({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Ye(e.id,{socials:$}),z(),I("Social link removed")},onPermissionDenied:()=>ee(e)})})})}function rf(){var t,e;mt()&&(document.querySelectorAll("[data-admin-tab]").forEach(n=>{n.addEventListener("click",()=>{dt({screen:"admin",adminTab:n.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(n=>{n.addEventListener("click",()=>af(n.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(n=>{n.addEventListener("click",()=>{const r=m.players.find(a=>a.id===n.dataset.adminEditPlayer);r&&bt({title:`Edit ${x(r.name)}`,fields:[{name:"name",label:"Player Name",value:r.name,required:!0},{name:"role",label:"Role",value:r.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:r.detail,rows:3},{name:"jersey",label:"Jersey Number",value:r.jersey||""},{name:"nick",label:"Nickname",value:r.nick||""},{name:"bio",label:"Bio",type:"textarea",value:r.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async a=>{const i={...a};a.photo&&(i.image=await ye(a.photo,700,.74)),await uc(r.id,i),z(),I("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminRemovePlayer,a=m.players.find(s=>s.id===r),i=async()=>{await bc(r),z(),I("Player removed")};Oe({title:"Remove Player",message:`Remove ${x((a==null?void 0:a.name)||r)} (${r}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:i,onPermissionDenied:()=>ne(i)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{ne()}),(e=document.getElementById("btnAdminConnectFirebaseBanner"))==null||e.addEventListener("click",()=>{ne()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminEditStats,a=m.players.find(s=>s.id===r),i=m.stats.find(s=>s.playerId===r)||{};bt({title:`Stats · ${x((a==null?void 0:a.name)||r)}`,fields:[{name:"matches",label:"Matches",type:"number",value:i.matches||0},{name:"runs",label:"Runs",type:"number",value:i.runs||0},{name:"highScore",label:"High Score",type:"number",value:i.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:i.wickets||0},{name:"fours",label:"Fours",type:"number",value:i.fours||0},{name:"sixes",label:"Sixes",type:"number",value:i.sixes||0},{name:"fifties",label:"50s",type:"number",value:i.fifties||0},{name:"hundreds",label:"100s",type:"number",value:i.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:i.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:i.economy||0},{name:"bestBowling",label:"Best Bowling",value:i.bestBowling||""},{name:"season",label:"Season",value:i.season||"2027"}],onSubmit:async s=>{const o=l=>Number(l||0)||0;await wt("PlayerStats",r,{playerId:r,matches:o(s.matches),runs:o(s.runs),highScore:o(s.highScore),wickets:o(s.wickets),fours:o(s.fours),sixes:o(s.sixes),fifties:o(s.fifties),hundreds:o(s.hundreds),strikeRate:o(s.strikeRate),economy:o(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),z(),I("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(n=>{n.addEventListener("click",()=>{var i;const r=n.dataset.adminAvail,a=((i=m.availability.find(s=>s.playerId===r))==null?void 0:i.status)||"AVAILABLE";bt({title:`Availability · ${r}`,fields:[{name:"status",label:"Status",type:"select",value:a,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await ks(r,s.status),z(),I("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(n=>{n.addEventListener("click",()=>{const r=m.matches.find(a=>a._docId===n.dataset.adminEditMatch);r&&cl(r)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(n=>{n.addEventListener("click",()=>{const r=m.lineups.find(a=>a._docId===n.dataset.adminEditLineup);r&&bt({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:r.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:r.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(r.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(r.subs||[]).join(",")}],onSubmit:async a=>{const i=l=>[...new Set(String(l||"").split(",").map(c=>c.trim().toUpperCase()).filter(c=>/^RDM\d{3}$/.test(c)))],s=i(a.players).slice(0,11),o=i(a.subs).filter(l=>!s.includes(l));if(s.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await wt("PlayingXI",r._docId,{title:a.title,match:a.match,players:s,subs:o,createdMs:r.createdMs||Date.now()}),z(),I("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditItem||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(i==="Tournaments"){const o=m.tournaments.find(l=>l._docId===s);if(!o)return;bt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:o.name||"",required:!0},{name:"season",label:"Season / Year",value:o.season||""},{name:"status",label:"Status",type:"select",value:o.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:o.position||""},{name:"venueName",label:"Venue",value:o.venueName||o.venue||""}],onSubmit:async l=>{await wt("Tournaments",o._docId,{name:String(l.name||"").trim(),season:String(l.season||"").trim(),status:String(l.status||"UPCOMING").trim(),position:String(l.position||"").trim(),venueName:String(l.venueName||"").trim(),venue:String(l.venueName||"").trim(),createdMs:o.createdMs||Date.now()}),z(),I("Tournament updated")}})}else if(i==="TeamRecords"){const o=m.records.find(l=>l._docId===s);if(!o)return;bt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:o.title||"",required:!0},{name:"value",label:"Record Value",value:o.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:o.player||""},{name:"season",label:"Season / Year",value:o.season||""}],onSubmit:async l=>{await wt("TeamRecords",o._docId,{title:String(l.title||"").trim(),value:String(l.value||"").trim(),player:String(l.player||"").trim(),season:String(l.season||"").trim(),createdMs:o.createdMs||Date.now()}),z(),I("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditPost||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(i==="News"){const o=m.news.find(l=>l._docId===s);if(!o)return;bt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await wt("News",o._docId,{title:l.title,text:l.text,pinned:!!l.pinned,createdMs:o.createdMs||Date.now()}),z(),I("News updated")}})}else if(i==="Updates"){const o=m.updates.find(l=>l._docId===s);if(!o)return;bt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:o.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:o.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await wt("Updates",o._docId,{category:l.category,title:l.title,text:l.text,url:l.url,pinned:!!l.pinned,date:o.date||new Date().toISOString().slice(0,10),createdMs:o.createdMs||Date.now()}),z(),I("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(n=>{n.addEventListener("click",()=>{const r=m.honours.find(a=>a._docId===n.dataset.adminEditHonour);r&&bt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:r.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:r.title||"",required:!0},{name:"sub",label:"Tournament Name",value:r.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await ye(a.photo,900,.78):r.image||V.logoPath;await wt("Honours",r._docId,{year:String(a.year||"").trim(),title:String(a.title||"").trim(),sub:String(a.sub||"").trim(),image:i,order:r.order||99}),z(),I("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(n=>{n.addEventListener("click",()=>{const r=m.gallery.find(a=>a._docId===n.dataset.adminEditGallery);r&&bt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:r.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(r.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await ye(a.photo,960,.72):r.image;await wt("Gallery",r._docId,{image:i,caption:a.caption,album:a.album,createdMs:r.createdMs||Date.now()}),z(),I("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(n=>{n.addEventListener("click",()=>{const r=m.socials.find(a=>a._docId===n.dataset.adminEditSocial);r&&bt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:r.name||"",required:!0},{name:"displayName",label:"Display Title",value:r.displayName||r.name||""},{name:"url",label:"URL",value:r.url||"",placeholder:"https://..."}],onSubmit:async a=>{await wt("Socials",r._docId,{name:a.name.toUpperCase(),displayName:a.displayName||a.name,url:a.url,icon:r.icon==="↗"?"":r.icon||"",order:r.order||9}),z(),I("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(n=>{n.addEventListener("click",async()=>{const r=String(n.dataset.adminPin||"").split(":"),a=r[0]||"",i=r[1]||"",s=r[2]||"0";if(!a||!i)return;const o=async()=>{await yc(a,i,s==="1"),z(),I(s==="1"?"Pinned to Home":"Unpinned")};try{await o()}catch(l){if(Ie(l)){ne(o);return}I((l==null?void 0:l.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminDel||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(!i||!s){I("Invalid record identifier");return}const o=async()=>{await mc(i,s),z(),I("Deleted")};Oe({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:o,onPermissionDenied:()=>ne(o)})})}))}function ne(t){Fe({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await lc(e.email,e.password),typeof t=="function"?await t():(z(),I("Firebase Cloud Sync connected"))}})}function bt(t){let e=null;Fe({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>ne(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function cl(t=null){bt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await wt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),z(),I("Match saved")}})}function af(t){if(t==="liveScorer")return si("");if(t==="addMatch")return cl(null);if(t==="addNews")return bt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await wt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),z(),I("News added")}});if(t==="addUpdate")return bt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await wt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),z(),I("Update saved")}});if(t==="addGallery")return bt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await ye(e.photo,960,.72);await wt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),z(),I("Photo uploaded")}});if(t==="addPlayer"){const e=m.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return bt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await ye(r.photo,700,.74):"",i=Date.now();await wt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,socials:[],order:m.players.length+1,active:!0,createdMs:i,updatedMs:i}),z(),I("Player added")}})}if(t==="addLineup")return bt({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async e=>{const n=i=>[...new Set(String(i||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(e.players).slice(0,11),a=n(e.subs).filter(i=>!r.includes(i));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await wt("PlayingXI",null,{title:e.title,match:e.match,players:r,subs:a,createdMs:Date.now()}),z(),I("Playing XI published")}});if(t==="addHonour")return bt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await ye(e.photo,900,.78):V.logoPath;await wt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:m.honours.length+1}),z(),I("Honour saved")}});if(t==="addTournament")return bt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await wt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),z(),I("Tournament added")}});if(t==="addRecord")return bt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await wt("TeamRecords",null,{...e,createdMs:Date.now()}),z(),I("Record saved")}});if(t==="editAppConfig")return bt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:rr(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(m.appVersionCode||ft.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:m.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:nr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Fh()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!m.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await ye(e.logoPhoto,600,.8):"";await pc({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),z(),I("APK update settings synced to all devices")}});if(t==="addSocial")return bt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await wt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:m.socials.length+1}),z(),I("Social channel added")}})}function sf(t=""){const n=ni(m.players,m.stats,m.matches,m.achievements).ranked;if(!n.length){I("No squad players available to compare");return}let r=t&&n.some(s=>s.p.id===t)?t:n[0].p.id,a=(n.find(s=>s.p.id!==r)||n[0]).p.id;const i=()=>{const s=n.find(p=>p.p.id===r)||n[0],o=n.find(p=>p.p.id===a)||n[Math.min(1,n.length-1)]||s,l=gn(s.p.image,gt()),c=gn(o.p.image,gt()),d=p=>n.map(y=>`
      <option value="${f(y.p.id)}" ${y.p.id===p?"selected":""}>${f(x(y.p.name))} (${f(Ft[y.p.id]||y.p.id)})</option>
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
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${f(l.src)}" alt="${f(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${s.potmCount>0?yn(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(x(s.p.name))}</strong>
            <span>${f(x(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${f(c.src)}" alt="${f(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${o.potmCount>0?yn(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(x(o.p.name))}</strong>
            <span>${f(x(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${h}</div>
    `};xa({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:i(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",u=>{r=u.target.value,o.innerHTML=i(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",u=>{a=u.target.value,o.innerHTML=i(),l()})};l()}})}const oa="RDM_SCORER_UNDO_";function Cr(t){if(!t)return[];try{const e=localStorage.getItem(`${oa}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function ns(t,e){if(t)try{localStorage.setItem(`${oa}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${oa}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function rs(t){var n,r,a,i;const e=new Set;return m.players.forEach(s=>{s!=null&&s.name&&e.add(x(s.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((i=t==null?void 0:t.bw)==null?void 0:i.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),[...e].map(s=>`<option value="${f(s)}">`).join("")}function of(t,e=new Set){var i,s,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),a=c=>{const d=String(c||"").trim();if(!d)return;const u=d.toLowerCase();r.has(u)||(r.add(u),n.push(d))};return m.players.forEach(c=>a(x((c==null?void 0:c.name)||""))),(((i=t==null?void 0:t.bt)==null?void 0:i.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((s=t==null?void 0:t.bt)==null?void 0:s.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function dl(t,e){const n=Bh(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${x(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),I("Scorecard summary copied to share!")}catch{I("Unable to copy scorecard")}}function ul(t){const e=()=>m.matches.find(s=>s._docId===t),n=e();if(!n){I("Match not found");return}let r="strategy",a="ALL";const i=s=>{const l=Ot(s)==="LIVE",c=x(s.opponent||"Opponent"),d=Ve(s),u=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),h=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),p=kh(s.partnerships||""),y=(w,k,v,A)=>!w||!w.length?"":`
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
                ${w.map(v=>{const A=v.b>0?(v.r/(v.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${f(v.n)}</strong></td><td>${Bt(v.b)}</td><td>${v.m}</td><td>${v.r}</td><td><strong>${v.w}</strong></td><td>${A}</td></tr>`}).join("")}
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
              <small>${d.bowlerRow?`${Bt(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(ir).join("")}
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
      `;g=w?`${y(d.batters.R,"RDM",d.rSide.x,u)}${$(d.bowlers.O,c)}${y(d.batters.O,c,d.oSide.x,h)}${$(d.bowlers.R,"RDM")}${v}${A}`:P||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=Lh(d,c);else{const w=[...d.recentBalls].reverse().filter(v=>a==="BOUNDARY"?v.code==="4"||v.code==="6":a==="WICKET"?v.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${w.length?`<div class="stackList">${w.map(v=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${ir(v.code)}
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
        ${mt()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};xa({title:`RDM vs ${x(n.opponent||"Opponent")}`,subtitle:`${Ot(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:i(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var h,p;l.querySelectorAll("[data-live-sc-tab]").forEach(y=>{y.addEventListener("click",()=>{r=y.dataset.liveScTab||"strategy";const $=e();$&&(l.innerHTML=i($),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(y=>{y.addEventListener("click",()=>{a=y.dataset.ballFilter||"ALL";const $=e();$&&(l.innerHTML=i($),c())})}),(h=l.querySelector("[data-sheet-share-scorecard]"))==null||h.addEventListener("click",()=>{const y=e();y&&dl(y,Ve(y))}),(p=l.querySelector("[data-sheet-open-scorer]"))==null||p.addEventListener("click",()=>{o(),si(t)})};c();const d=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const h=e();h&&(l.innerHTML=i(h),c())};window.addEventListener("rdm-matches-updated",d);const u=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",d),u.disconnect())});u.observe(document.body,{childList:!0})}})}function si(t=""){if(!mt()){I("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,a="",i="",s=!1;const o=()=>m.matches.find(h=>h._docId===e)||null,l=h=>Qo(h)||ia(h),c=(h,p)=>{if(!h||!p)return;const y=Cr(h);y.push(JSON.stringify(p)),ns(h,y)},d=()=>{var $,g;const h=m.matches.filter(w=>Ot(w)!=="CANCELLED"),p=($=m.players[0])!=null&&$.name?x(m.players[0].name):"Rehan Akhtar",y=(g=m.players[2])!=null&&g.name?x(m.players[2].name):"Saif Ali";return`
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
          <datalist id="rdmScorerPlayers">${rs(null)}</datalist>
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
    `},u=h=>{const p=l(h),y=Ve(h),$=x(h.opponent||"Opponent"),g=Cr(e).length,w=rs(p),k=y.batKey,v=k==="R"?"O":"R",A=(p.bt[k]||[]).filter(_=>_.out==="retired hurt"||_.out==="not out"&&_.n!==p.str&&_.n!==p.nstr),P=(p.bw[v]||[]).map(_=>_.n).filter(_=>_&&_.toLowerCase()!==(p.bwl||"").toLowerCase()),N=new Set((p.bt[k]||[]).filter(_=>_.out&&_.out!=="not out"&&_.out!=="retired hurt").map(_=>_.n)),j=of(p,N),M=n!=="NONE"?`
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
        ${p.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${p.cor||0}r)</span>${p.co.map(ir).join("")}</div>`:""}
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
          <div class="kdmCreaseStat num">${y.bowlerRow?`${Bt(y.bowlerRow.b)}-${y.bowlerRow.m}-${y.bowlerRow.r}-${y.bowlerRow.w}`:"0.0-0-0-0"}</div>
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
    `};xa({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?u(o()):d(),onReady:(h,p)=>{const y=h.querySelector(".customSheetBody"),$=()=>{const k=e?o():null;y.innerHTML=k?u(k):d(),w()},g=async(k,v={})=>{if(s||!e)return;const A=o();if(A){s=!0;try{const P=es(A,k,v);await gi(e,P),z(),$(),v.complete&&I("Match completed & synced live!")}catch(P){Ie(P)?ne(()=>$()):I((P==null?void 0:P.message)||"Unable to sync ball")}finally{s=!1}}},w=()=>{var P,N,j,M,C,D,H,_,q,rt,E,B,L,nt,it,b,F,O,X,Y,J,U,tt,K;const k=y.querySelector("#liveQuickStartForm");if(k){y.querySelectorAll("[data-qs-overs]").forEach(T=>{T.addEventListener("click",()=>{const W=y.querySelector("#qsOversInput");W&&(W.value=T.dataset.qsOvers)})});const R=()=>{var Z,at;const T=(Z=y.querySelector("#qsTossWinner"))==null?void 0:Z.value,W=(at=y.querySelector("#qsTossDecision"))==null?void 0:at.value,Q=y.querySelector("#qsBattingSide");Q&&T&&W&&(Q.value=T==="RDM"&&W==="BAT"||T==="OPP"&&W==="BOWL"?"RDM":"OPP")};(P=y.querySelector("#qsTossWinner"))==null||P.addEventListener("change",R),(N=y.querySelector("#qsTossDecision"))==null||N.addEventListener("change",R),k.addEventListener("submit",async T=>{if(T.preventDefault(),!s){s=!0;try{const W=new FormData(k),Q=String(W.get("opponent")||"").trim(),Z=Math.max(1,Math.min(50,Number(W.get("overs"))||20)),at=String(W.get("tossWinner")||"RDM"),Mt=String(W.get("tossDecision")||"BAT"),pt=String(W.get("battingSide")||"RDM"),kt=String(W.get("venueName")||"Mahuawan Ground").trim(),Et=String(W.get("striker")||"").trim(),ue=String(W.get("nonStriker")||"").trim(),Rt=String(W.get("bowler")||"").trim(),lt={opponent:Q,overs:Z,tossWinner:at==="OPP"?"OPPONENT":"RDM",tossDecision:Mt==="BOWL"?"BOWLING":"BATTING",venueName:kt,venue:kt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},_e=ia(lt,{battingSide:pt,oversLimit:Z,tossWinner:at,tossDecision:Mt,striker:Et,nonStriker:ue,bowler:Rt}),Ht={...lt,...es(lt,_e)};e=await gi(null,Ht),z(),$(),I("Live match started!")}catch(W){Ie(W)?ne(()=>$()):I((W==null?void 0:W.message)||"Unable to start live match")}finally{s=!1}}})}y.querySelectorAll("[data-pick-live-match]").forEach(R=>{R.addEventListener("click",()=>{e=R.dataset.pickLiveMatch,$()})});const v=o();if(!v)return;y.querySelectorAll("[data-tap-edit-slot]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.tapEditSlot;a=a===T?"":T,$()})}),(j=y.querySelector("#btnCloseEditSlot"))==null||j.addEventListener("click",()=>{a="",$()}),y.querySelectorAll("[data-fill-edit-name]").forEach(R=>{R.addEventListener("click",()=>{const T=y.querySelector("#inpEditSlotName");T&&(T.value=R.dataset.fillEditName)})});const A=async R=>{var Z,at;const T=(at=(Z=y.querySelector("#inpEditSlotName"))==null?void 0:Z.value)==null?void 0:at.trim();if(!T){I("Enter a player name");return}const W=l(v);c(e,W);const Q=Rr(W,a,T,R);a="",await g(Q),I(R==="RENAME"?"Player renamed":"Player switched")};(M=y.querySelector("#btnEditSlotRename"))==null||M.addEventListener("click",()=>A("RENAME")),(C=y.querySelector("#btnEditSlotReplace"))==null||C.addEventListener("click",()=>A("REPLACE")),y.querySelectorAll("[data-quick-next-bowler]").forEach(R=>{R.addEventListener("click",async()=>{const T=l(v);c(e,T),await g(Rr(T,"BWL",R.dataset.quickNextBowler,"REPLACE")),I(`Bowler: ${R.dataset.quickNextBowler}`)})}),(D=y.querySelector("#btnConfirmNextBowler"))==null||D.addEventListener("click",async()=>{var W,Q;const R=(Q=(W=y.querySelector("#inpNextBowlerPrompt"))==null?void 0:W.value)==null?void 0:Q.trim();if(!R){I("Select next bowler");return}const T=l(v);c(e,T),await g(Rr(T,"BWL",R,"REPLACE"))}),y.querySelectorAll("[data-toggle-extra]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.toggleExtra;n=n===T?"NONE":T,n!=="NB"&&(r=!1),$()})}),(H=y.querySelector("#btnClearExtraMod"))==null||H.addEventListener("click",()=>{n="NONE",r=!1,$()}),(_=y.querySelector("#btnToggleNbBye"))==null||_.addEventListener("click",()=>{r=!r,$()}),y.querySelectorAll("[data-score-runs]").forEach(R=>{R.addEventListener("click",async()=>{const T=Number(R.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&T===0){I("Bye/Leg Bye needs at least 1 run");return}const W=l(v);c(e,W);const Q=Bn(W,{runs:T,extraType:n,nbBye:r});n="NONE",r=!1,await g(Q)})}),(q=y.querySelector("[data-score-custom-5]"))==null||q.addEventListener("click",async()=>{const R=l(v);c(e,R);const T=Bn(R,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(T)}),(rt=y.querySelector("#btnScrSwapStrike"))==null||rt.addEventListener("click",async()=>{const R=l(v);c(e,R),await g(Ph(R))}),(E=y.querySelector("#btnScrUndo"))==null||E.addEventListener("click",async()=>{const R=Cr(e),T=R.pop();T&&(ns(e,R),await g(JSON.parse(T)),I("Undid last action"))}),y.querySelectorAll("[data-close-subpanel]").forEach(R=>{R.addEventListener("click",()=>{i="",$()})}),(B=y.querySelector("#btnScrToggleWicket"))==null||B.addEventListener("click",()=>{i=i==="WICKET"?"":"WICKET",$()}),(L=y.querySelector("#scrDismissal"))==null||L.addEventListener("change",R=>{const T=y.querySelector("#scrOutBatterWrap");T&&(T.style.display=R.target.value==="run out"?"block":"none")}),y.querySelectorAll("[data-fill-next-batter]").forEach(R=>{R.addEventListener("click",()=>{const T=y.querySelector("#scrNextBatter");T&&(T.value=R.dataset.fillNextBatter)})}),(nt=y.querySelector("#btnScrConfirmWicket"))==null||nt.addEventListener("click",async()=>{var kt,Et,ue,Rt,lt,_e,Ht;const R=l(v),T=((kt=y.querySelector("#scrDismissal"))==null?void 0:kt.value)||"b",W=((Et=y.querySelector("#scrOutSide"))==null?void 0:Et.value)||"STR",Q=((Rt=(ue=y.querySelector("#scrFielder"))==null?void 0:ue.value)==null?void 0:Rt.trim())||"",Z=Number((lt=y.querySelector("#scrWicketRuns"))==null?void 0:lt.value)||0,at=((Ht=(_e=y.querySelector("#scrNextBatter"))==null?void 0:_e.value)==null?void 0:Ht.trim())||"";c(e,R),i="";const Mt=n;n="NONE",r=!1;const pt=Bn(R,{runs:Z,extraType:Mt,isWicket:!0,dismissal:T,fielder:Q,outSide:W,nextBatter:at});await g(pt)}),(it=y.querySelector("#btnScrRetireToggle"))==null||it.addEventListener("click",()=>{i=i==="RETIRE"?"":"RETIRE",$()}),(b=y.querySelector("#btnScrConfirmRetire"))==null||b.addEventListener("click",async()=>{var Q,Z,at;const R=l(v),T=((Q=y.querySelector("#scrRetireWho"))==null?void 0:Q.value)||"STR",W=((at=(Z=y.querySelector("#scrRetireNext"))==null?void 0:Z.value)==null?void 0:at.trim())||"";c(e,R),i="",await g(Ah(R,{who:T,nextBatter:W}))}),(F=y.querySelector("#btnScrPenaltyToggle"))==null||F.addEventListener("click",()=>{i=i==="PENALTY"?"":"PENALTY",$()}),(O=y.querySelector("#btnScrConfirmPenalty"))==null||O.addEventListener("click",async()=>{var Q,Z,at;const R=l(v),T=Math.max(1,Number((Q=y.querySelector("#scrPenaltyRuns"))==null?void 0:Q.value)||5),W=((at=(Z=y.querySelector("#scrPenaltyNote"))==null?void 0:Z.value)==null?void 0:at.trim())||"";c(e,R),i="",await g(Bn(R,{runs:T,extraType:"PEN",commentary:W?`Penalty +${T} (${W})`:""}))}),(X=y.querySelector("#btnScrSwitchInnings"))==null||X.addEventListener("click",()=>{i=i==="INNINGS"?"":"INNINGS",$()}),(Y=y.querySelector("#btnScrConfirmInnings"))==null||Y.addEventListener("click",async()=>{var W,Q,Z,at,Mt,pt;const R=l(v);c(e,R),i="";const T=Eh(R,{striker:((Q=(W=y.querySelector("#scrInnStriker"))==null?void 0:W.value)==null?void 0:Q.trim())||"",nonStriker:((at=(Z=y.querySelector("#scrInnNonStriker"))==null?void 0:Z.value)==null?void 0:at.trim())||"",bowler:((pt=(Mt=y.querySelector("#scrInnBowler"))==null?void 0:Mt.value)==null?void 0:pt.trim())||""});await g(T),I("2nd Innings started")}),(J=y.querySelector("#btnScrFinishToggle"))==null||J.addEventListener("click",()=>{i=i==="FINISH"?"":"FINISH",$()}),(U=y.querySelector("#btnScrConfirmFinish"))==null||U.addEventListener("click",async()=>{var Q,Z,at;const R=l(v),T=((Q=y.querySelector("#scrFinishResult"))==null?void 0:Q.value)||"",W=((at=(Z=y.querySelector("#scrFinishPotm"))==null?void 0:Z.value)==null?void 0:at.trim())||"";i="",await g(R,{complete:!0,result:T,potm:W}),p()}),(tt=y.querySelector("#btnScrShare"))==null||tt.addEventListener("click",()=>{dl(v,Ve(v))}),(K=y.querySelector("#btnScrViewPublic"))==null||K.addEventListener("click",()=>{p(),ul(e)})};w()}})}async function pl(t){const e=yt(),n=e?await Ol():!0;kc({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>fa(),onSubscribeProgress:r=>ql(r),onDownload:async()=>e?await Ul(t.apkUrl||nr()):(hs(t.apkUrl||nr()),I(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function nn(t=!1){const e=cn();if(!e.hasUpdate)return t&&I(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await Xl({checkResult:e,forcePrompt:t,onPrompt:r=>pl(r)});return!!(n!=null&&n.prompted)}function lf(){if(tl())return;const t=Date.now();if(t-S.lastBackPressAt<2e3){Il();return}S.lastBackPressAt=t,I("Press back again to exit RDM Official")}function cf(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:1450)}async function df(){en(S.theme),cf(),requestAnimationFrame(()=>En());try{const i=new URLSearchParams(window.location.search).get("key")||"";if(i.trim()){const s=await Sl(i);(s==null?void 0:s.role)==="admin"?(S.portalMode="admin",S.screen="portalAuth"):(s==null?void 0:s.role)==="player"&&s.playerId&&(S.portalMode="player",S.portalPlayerId=s.playerId,S.screen="playerPortal")}}catch{}const t=Zo();ct.length=0,ct.push(t);try{window.history.replaceState({rdmIdx:0},"",Be(t))}catch{}window.addEventListener("popstate",()=>{if(fe()){Rs();try{window.history.pushState({rdmIdx:ct.length-1},"",Be(ct[ct.length-1]))}catch{}return}if(S.drawerOpen){Kt(!1);try{window.history.pushState({rdmIdx:ct.length-1},"",Be(ct[ct.length-1]))}catch{}return}ct.length>1&&(ct.pop(),ii(ct[ct.length-1]))}),await Dl(lf),window.addEventListener("rdm-pwa-ready",()=>{(S.screen==="public"&&S.publicTab==="more"||S.screen==="subpage"&&S.morePage==="download")&&z()}),await Pt();const e=async()=>{try{if(await ms(),!vc())return;if((await sn()).allRuntimeGranted){Je();return}if(yt()){Je(),await Lr();return}setTimeout(async()=>{if(fe())return;const s=await sn();if(s.notifications){Je();return}Je(),Ns({perms:s,alerts:$n(),isNative:yt(),onAllowAll:async()=>await Lr(),onOpenAppSettings:()=>fs(),onOpenInstallSettings:()=>fa(),onMarkAllRead:()=>{Ms(),n()},onClearAlerts:()=>{Es(),n()},onOpenAlertTarget:o=>dt(o)})},1800)}catch{}};function n(){const i=document.getElementById("btnOpenAlerts");if(!i)return;const s=As();let o=i.querySelector(".topAlertDot");s>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),i.appendChild(o)):s===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),a=!1;Rn(m).catch(()=>{}),e(),Ur().then(i=>{var s;(s=i==null?void 0:i.otaResult)!=null&&s.updated&&I(`Updated silently to v${i.otaResult.otaVersion||""}`),nn(!1)}).catch(()=>{}),Hl(()=>{Pt().then(()=>{Rn(m).catch(()=>{}),fe()?a=!0:z()}).catch(()=>{});const i=Date.now();i-r<3e4||(r=i,Ur().then(()=>{nn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{Pt().then(()=>{Rn(m).catch(()=>{}),fe()?a=!0:z()}).catch(()=>{})}),window.addEventListener("rdm-overlay-closed",()=>{a&&!fe()&&(a=!1,z(),nn(!1))}),ac(()=>{Rn(m).catch(()=>{});const i=document.activeElement,s=i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.tagName==="SELECT");!fe()&&!s?(a=!1,z(),nn(!1)):a=!0}),dc(({role:i,playerId:s,verified:o})=>{if(o&&i==="player"&&s&&(S.portalPlayerId=s,S.screen==="playerAuth")){S.portalMode="player",dt({screen:"playerPortal"},{replace:!0}),En();return}S.portalMode==="admin"?o&&i==="admin"?dt({screen:"admin",adminTab:"overview"},{replace:!0}):dt({screen:"portalAuth"},{replace:!0}):S.screen==="portalAuth"&&o&&i==="admin"?dt({screen:"admin",adminTab:"overview"},{replace:!0}):S.screen==="admin"&&!(o&&i==="admin")?dt({screen:"portalAuth"},{replace:!0}):S.screen==="playerPortal"&&!(je(S.portalPlayerId||le())||mt())?dt({screen:"playerAuth"},{replace:!0}):z(),En()}),setTimeout(()=>En(),1200)}df();export{ua as W};
