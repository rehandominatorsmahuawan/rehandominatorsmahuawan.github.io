(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const ft={versionName:"1.3.1",versionCode:6},is="https://rehandominatorsmahuawan.github.io/metadata.json",gl="https://rehandominatorsmahuawan.github.io/version.json",vl="https://rehandominatorsmahuawan.github.io/ota/manifest.json",wl=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],li={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function ss(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(li,n)?li[n]:e}function Tr(t="0.0.0",e="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),a=n(e),i=Math.max(r.length,a.length,3);for(let s=0;s<i;s++){const o=r[s]||0,l=a[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const V={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:ft.versionName,metadataUrl:is,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Ut={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Nr={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},ae=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=Nr[t[0]])==null?void 0:n.nick)||"",bio:((r=Nr[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),wn=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],Sn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function x(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(i,s,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,i=>i.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function h(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Nt(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function Re(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function la(t,e=""){const n=String(t||"").trim();return Re(n)?e&&!Re(e)?e:V.logoPath:n}const ca=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],os=new Map(ca.map(t=>[t.id,t]));function da(t){return t==="copper"||t==="leather"||t==="turf"||t==="azure"||t==="alabaster"||t==="daylight"?"crimson":t==="carbon"||t==="night"?"floodlight":os.has(t)?t:"crimson"}function ls(t){return os.get(da(t))||ca[0]}async function Sl(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Be;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(Be||(Be={}));class vr extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const $l=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},kl=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>e!==null?e.name:$l(t),i=()=>a()!=="web",s=p=>{const f=c.get(p);return!!(f!=null&&f.platforms.has(a())||o(p))},o=p=>{var f;return(f=n.PluginHeaders)===null||f===void 0?void 0:f.find(u=>u.name===p)},l=p=>t.console.error(p),c=new Map,d=(p,f={})=>{const u=c.get(p);if(u)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),u.proxy;const y=a(),$=o(p);let g;const w=async()=>(!g&&y in f?g=typeof f[y]=="function"?g=await f[y]():g=f[y]:e!==null&&!g&&"web"in f&&(g=typeof f.web=="function"?g=await f.web():g=f.web),g),k=(M,C)=>{var D,H;if($){const _=$==null?void 0:$.methods.find(q=>C===q.name);if(_)return _.rtype==="promise"?q=>n.nativePromise(p,C.toString(),q):(q,rt)=>n.nativeCallback(p,C.toString(),q,rt);if(M)return(D=M[C])===null||D===void 0?void 0:D.bind(M)}else{if(M)return(H=M[C])===null||H===void 0?void 0:H.bind(M);throw new vr(`"${p}" plugin is not implemented on ${y}`,Be.Unimplemented)}},v=M=>{let C;const D=(...H)=>{const _=w().then(q=>{const rt=k(q,M);if(rt){const E=rt(...H);return C=E==null?void 0:E.remove,E}else throw new vr(`"${p}.${M}()" is not implemented on ${y}`,Be.Unimplemented)});return M==="addListener"&&(_.remove=async()=>C()),_};return D.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(D,"name",{value:M,writable:!1,configurable:!1}),D},A=v("addListener"),P=v("removeListener"),N=(M,C)=>{const D=A({eventName:M},C).then(q=>q),H=async()=>{const q=await D;await P({eventName:M,callbackId:q})},_=new Promise(q=>D.then(()=>q({remove:H})));return _.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},_},j=new Proxy({},{get(M,C){switch(C){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return $?N:A;case"removeListener":return P;default:return v(C)}}});return r[p]=j,c.set(p,{name:p,proxy:j,platforms:new Set([...Object.keys(f),...$?[y]:[]])}),j};return n.convertFileSrc||(n.convertFileSrc=p=>p),n.getPlatform=a,n.handleError=l,n.isNativePlatform=i,n.isPluginAvailable=s,n.registerPlugin=d,n.Exception=vr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},xl=t=>t.Capacitor=kl(t),Mt=xl(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),te=Mt.registerPlugin;class ua{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const i=this.windowListeners[e];i&&!i.registered&&this.addWindowListener(i),r&&this.sendRetainedArgumentsForEvent(e);const s=async()=>this.removeListener(e,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const a=this.listeners[e];if(!a){if(r){let i=this.retainedEventArguments[e];i||(i=[]),i.push(n),this.retainedEventArguments[e]=i}return}a.forEach(i=>i(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new Mt.Exception(e,Be.Unimplemented)}unavailable(e="not available"){return new Mt.Exception(e,Be.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[e].splice(a,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const ci=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),di=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class _l extends ua{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[a,i]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=di(a).trim(),i=di(i).trim(),n[a]=i}),n}async setCookie(e){try{const n=ci(e.key),r=ci(e.value),a=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",i=(e.path||"/").replace("path=",""),s=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${i}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}te("CapacitorCookies",{web:()=>new _l});const Pl=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;e(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(t)}),Al=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(a=>a.toLocaleLowerCase()).reduce((a,i,s)=>(a[i]=t[e[s]],a),{})},Ml=(t,e=!0)=>t?Object.entries(t).reduce((r,a)=>{const[i,s]=a;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(s):s,l=`${i}=${o}`),`${r}&${l}`},"").substr(1):null,El=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),a=Al(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(a.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[s,o]of Object.entries(t.data||{}))i.set(s,o);n.body=i.toString()}else if(a.includes("multipart/form-data")||t.data instanceof FormData){const i=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(t.data))i.append(o,t.data[o]);n.body=i;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(a.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Rl extends ua{async request(e){const n=El(e,e.webFetchExtra),r=Ml(e.params,e.shouldEncodeUrlParams),a=r?`${e.url}?${r}`:e.url,i=await fetch(a,n),s=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?e:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await i.blob(),l=await Pl(c);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const d={};return i.headers.forEach((p,f)=>{d[f]=p}),{data:l,headers:d,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}te("CapacitorHttp",{web:()=>new Rl});var ui;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(ui||(ui={}));var pi;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(pi||(pi={}));class Cl extends ua{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}te("SystemBars",{web:()=>new Cl});const Tl="modulepreload",Nl=function(t,e){return new URL(t,e).href},hi={},pa=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=s(n.map(d=>{if(d=Nl(d,r),d in hi)return;hi[d]=!0;const p=d.endsWith(".css"),f=p?'[rel="stylesheet"]':"";if(!!r)for(let $=o.length-1;$>=0;$--){const g=o[$];if(g.href===d&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const y=document.createElement("link");if(y.rel=p?"stylesheet":Tl,p||(y.as="script"),y.crossOrigin="",y.href=d,c&&y.setAttribute("nonce",c),document.head.appendChild(y),p)return new Promise(($,g)=>{y.addEventListener("load",$),y.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})},ha=te("App",{web:()=>pa(()=>import("./web-Dhei6odK.js"),[],import.meta.url).then(t=>new t.AppWeb)});var Un;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Un||(Un={}));var fi;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(fi||(fi={}));const wr=te("StatusBar"),Ll=te("SplashScreen",{web:()=>pa(()=>import("./web-DlUdWch3.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var mi;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(mi||(mi={}));var bi;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(bi||(bi={}));const yi=te("Keyboard"),cs=te("Browser",{web:()=>pa(()=>import("./web-ByXJTSRt.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),ut=Mt.isNativePlatform()?te("RdmUpdater"):null;let gi=!1,Ae=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),Ae=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function yt(){return Mt.isNativePlatform()&&Mt.getPlatform()==="android"}function se(){return Mt.isNativePlatform()}function ds(){return!Mt.isNativePlatform()&&!!Ae}async function Bl(){if(!Ae)return!1;try{await Ae.prompt();const t=await Ae.userChoice;if((t==null?void 0:t.outcome)==="accepted")return Ae=null,!0}catch{}return!1}async function us(t="crimson"){const e=ls(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Mt.isNativePlatform())try{await wr.setOverlaysWebView({overlay:!1}),await wr.setBackgroundColor({color:n}),await wr.setStyle({style:e.dark?Un.Dark:Un.Light})}catch{}}async function Dl(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await us(e),Mt.isNativePlatform()){try{yi.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),yi.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!gi&&typeof t=="function"){gi=!0;try{ha.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function Rn(){if(Mt.isNativePlatform())try{await Ll.hide({fadeOutDuration:220})}catch{}}async function Il(){if(Mt.isNativePlatform())try{await ha.exitApp()}catch{}}async function ps(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Mt.isNativePlatform())try{return await cs.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function hs(){if(!yt()||!ut)return null;try{return await ut.getVersionInfo()}catch{return null}}async function Ol(){if(!yt()||!ut)return!1;try{const t=await ut.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function fa(){if(!yt()||!ut)return!1;try{const t=await ut.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Fl(t){if(!yt()||!ut)return{updated:!1};try{return await ut.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Ul(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!yt()||!ut)throw new Error("Native APK updater is only available inside the Android app.");return await ut.downloadAndInstallApk({url:e})}function ql(t){if(!yt()||!ut||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=ut.addListener("apkDownloadProgress",a=>{n||t(a||{})});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function Hl(t){if(!Mt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=ha.addListener("appStateChange",({isActive:a})=>{a&&!n&&t()});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function fs(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(yt()&&ut)return await ut.downloadAndInstallApk({url:e});if(Mt.isNativePlatform())try{return await cs.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Wl(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function Vl(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),a=r?r[1]:e,i=atob(n[1]),s=new Uint8Array(i.length);for(let o=0;o<i.length;o++)s[o]=i.charCodeAt(o);return new Blob([s],{type:a})}catch{return null}}async function jl({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png"}){var c;const r=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),a=t||(e?await Wl(e):""),i=e||(a?Vl(a):null);if(yt()&&ut&&a)try{const d=await ut.saveImageToGallery({dataUrl:a,fileName:r});if(d!=null&&d.saved)return{ok:!0,method:d.shared?"share":"gallery",fileName:d.fileName||r}}catch{}if(typeof window<"u"&&((c=window.RdmAndroidBridge)!=null&&c.saveImageToGallery)&&a)try{if(window.RdmAndroidBridge.saveImageToGallery(a,r))return{ok:!0,method:"gallery",fileName:r}}catch{}if(i&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const d=new File([i],r,{type:i.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[d]}))return await navigator.share({files:[d],title:r,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:r}}catch(d){if(d&&d.name==="AbortError")return{ok:!1,method:"cancelled",fileName:r}}if(Mt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:a,blob:i,fileName:r};let s=a||"",o=!1;if(i&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(s=URL.createObjectURL(i),o=!0),!s)throw new Error("Unable to generate image file");const l=document.createElement("a");return l.href=s,l.download=r,l.rel="noopener noreferrer",document.body.appendChild(l),l.click(),l.remove(),o&&setTimeout(()=>{try{URL.revokeObjectURL(s)}catch{}},1e4),{ok:!0,method:"downloads",fileName:r}}async function sn(){if(yt()&&ut)try{const e=await ut.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function Lr(){if(yt()&&ut)try{return await ut.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await sn()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await sn()}async function ms(){if(yt()&&ut)try{const t=await ut.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function Gl({title:t,body:e,tag:n="updates",id:r}){var s;const a=String(t||"Rehan Dominators Mahuawan"),i=String(e||"New update available in RDM Official.");if(yt()&&ut)try{const o=await ut.showNotification({title:a,body:i,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((s=navigator.serviceWorker)!=null&&s.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(a,{body:i,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(a,{body:i,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function bs(){if(!yt()||!ut)return!1;try{const t=await ut.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}const on=is;function Br(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function ln(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function zl(t,e){const n=String(t||"").trim()||"0.0.0",r=ln(e);return`rdm-dismiss-update-${n}-${r}`}function Kl(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=ln(n),a=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),i=String(a||"").trim();if(!r&&!i)return null;const s=String(e.versionName||ft.versionName).trim(),o=ln(e.versionCode)||ft.versionCode;return{versionCode:r||o,versionName:i||s,apkDownloadUrl:Br(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||V.apkDownloadUrl),apkReleasesUrl:Br(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||V.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function Yl({metadataUrl:t=on,isNative:e=se(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const i=Br(t,on),s=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(i)),[...new Set(o)]}async function ys({metadataUrl:t=on,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=se(),fallback:a=ft}={}){if(typeof e!="function")return null;const i=Yl({metadataUrl:t,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of i)try{const c=await e(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const d=await c.json(),p=Kl(d,a);if(p)return{...p,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function gs({installedVersionCode:t=ft.versionCode,installedVersionName:e=ft.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(t)||0,i=Number(n)||0;if(i>0&&a>0){if(i>a)return!0;if(i<a)return!1}return r&&e?Tr(e,r)<0:!1}async function Xl({metadataUrl:t=on,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=hs,installedFallback:a=ft,isNative:i=se()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=ln(s==null?void 0:s.versionCode)||ln(a==null?void 0:a.versionCode)||ft.versionCode,l=String((s==null?void 0:s.versionName)||(a==null?void 0:a.versionName)||ft.versionName).trim(),c=await ys({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:i,fallback:{versionCode:o,versionName:l,apkDownloadUrl:V.apkDownloadUrl,apkReleasesUrl:V.apkReleasesUrl}});return c?{ok:!0,hasUpdate:gs({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||on}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:V.apkDownloadUrl,releasesUrl:V.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Jl(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=zl(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function Ql({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const i=t||await Xl(a);return!i||!i.hasUpdate?{prompted:!1,result:i}:!e&&!i.forceUpdate&&Jl(i,r)?{prompted:!1,dismissed:!0,result:i}:typeof n=="function"?(await n(i),{prompted:!0,result:i}):{prompted:!1,result:i}}const Zl="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",Dr="rdm_apk_admin_unlocked_v1",Ir="rdm_apk_player_unlocked_v1",vs={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function tc(t){function e(p,f){return p>>>f|p<<32-f}const n=Math.pow,r=n(2,32);let a="";const i=[],s=t.length*8,o=[],l=[];let c=0;const d={};for(let p=2;c<64;p++)if(!d[p]){for(let f=0;f<313;f+=p)d[f]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const f=t.charCodeAt(p);i[p>>2]|=f<<(3-p)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let p=0;p<i.length;){const f=i.slice(p,p+=16),u=o.slice(0);for(let y=0;y<64;y++){const $=f[y-15],g=f[y-2],w=o[0],k=o[4],v=o[7]+(e(k,6)^e(k,11)^e(k,25))+(k&o[5]^~k&o[6])+l[y]+(f[y]=y<16?f[y]:f[y-16]+(e($,7)^e($,18)^$>>>3)+f[y-7]+(e(g,17)^e(g,19)^g>>>10)|0),A=(e(w,2)^e(w,13)^e(w,22))+(w&o[1]^w&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+v|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=v+A|0}for(let y=0;y<8;y++)o[y]=o[y]+u[y]|0}for(let p=0;p<8;p++)for(let f=3;f+1;f--){const u=o[p]>>f*8&255;a+=(u<16?0:"")+u.toString(16)}return a}async function Or(t){var r,a;const e=String(t??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return tc(n)}function ec(){try{return localStorage.getItem(Dr)==="1"}catch{return!1}}function ma(t){try{t?localStorage.setItem(Dr,"1"):localStorage.removeItem(Dr)}catch{}}function nc(){try{const t=String(localStorage.getItem(Ir)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(vs,t)?t:null}catch{return null}}function $n(t){try{t?localStorage.setItem(Ir,String(t).trim().toUpperCase()):localStorage.removeItem(Ir)}catch{}}function le(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function It(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function ba(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const rc=/\s*\[\[RDM_BEST\]\]\s*/g,ac={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function ya(t){return String(t??"").replace(rc," ").replace(/[ \t]+\n/g,`
`).trim()}function ws(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function Tt(t,e,{includeTimestamp:n=!0}={}){const r=ws(e);if(t==="Matches"){const s=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES";if("isBestMatch"in r||"bestMatch"in r||typeof r.note=="string"&&/\[\[RDM_BEST\]\]/.test(r.note)){const l=ya(r.note||"");r.note=s?`${l}${l?" ":""}[[RDM_BEST]]`.slice(0,4e3):l.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const s=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(s)?s:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const a=ac[t],i={};if(Array.isArray(a))for(const s of a)s in r&&r[s]!==void 0&&r[s]!==null&&(i[s]=r[s]);else Object.assign(i,r);return n&&!("updatedAt"in i)&&(i.updatedAt=ba()),i}function De(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function ee(t){if(De(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Pt=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0,n.note=ya(n.note)),n},m={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:ec(),apkPlayerId:nc(),user:null,account:null,role:"guest",playerId:null,brandLogo:V.logoPath,apkDownloadUrl:V.apkDownloadUrl,apkReleasesUrl:V.apkReleasesUrl,appVersion:ft.versionName,appVersionCode:ft.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:ae.map(t=>({...t})),matches:[],news:[],updates:[],honours:wn.map(t=>({...t})),gallery:[],socials:Sn.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function cn(){return!!(m.user&&m.account&&m.account.active===!0&&m.account.role==="admin"&&m.role==="admin")}function mt(){return!!(cn()||m.apkAdminUnlocked)}function ga(t=""){return!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId)?!1:t?m.playerId===t:!0}function ce(){return ga()?m.playerId:m.apkPlayerId?m.apkPlayerId:null}function Ve(t=""){const e=ce();return e?t?e===t:!0:!1}function Ss(){const t=ce();return t&&m.players.find(e=>e.id===t)||null}function ic(t,e,n){const r=new Map(ae.map((l,c)=>[l.id,c+1])),a=new Map(ae.map(l=>[l.id,l])),i=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let s;return t.length>0?(s=t.map(l=>{const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Re(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:i(l),_docId:l._docId||l.id}}),ae.forEach(l=>{s.some(c=>c.id===l.id)||s.push({...l,_teamUpdatedMs:0})})):s=ae.map(l=>({...l,_teamUpdatedMs:0})),s.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const d=i(l)-i(c);if(d!==0)return d;const p=n&&l._docId===n?1:0,f=n&&c._docId===n?1:0;return p-f}).forEach(l=>{const c=s.find(u=>u.id===l.playerId);if(!c)return;const d=i(l),p=Number(c._teamUpdatedMs||0);d===0||p===0||d>=p?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Re(l.image)?"":String(l.image))):!c.image&&l.image&&!Re(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),s.forEach(l=>{const c=Nr[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),s.filter(l=>l.active!==!1)}let va=[],wa=[],Pe=[];function Fr(){var e,n;const t=((n=(e=le())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";m.players=ic(va,wa,t)}function sc(t){const e=It();if(!e)return()=>{};Pe.forEach(i=>{try{i()}catch{}}),Pe=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{m.ready=!0,t()},50))},a=(i,s)=>{try{const o=e.collection(i).onSnapshot(l=>{s(l.docs.map(Pt)),r()},()=>{});Pe.push(o)}catch{}};a("TeamPlayers",i=>{va=i,Fr()}),a("PlayerProfiles",i=>{wa=i,Fr()}),a("Matches",i=>{if(m.matches=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",i=>{m.news=i.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),a("Honours",i=>{m.honours=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):wn.map(s=>({...s}))}),a("Gallery",i=>{m.gallery=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Socials",i=>{m.socials=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):Sn.map(s=>({...s}))}),a("PlayerStats",i=>{m.stats=i}),a("Achievements",i=>{m.achievements=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Availability",i=>{m.availability=i}),a("PlayingXI",i=>{m.lineups=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("TeamRecords",i=>{m.records=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Tournaments",i=>{m.tournaments=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Opponents",i=>{m.opponents=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Updates",i=>{m.updates=i.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const i=e.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(_s(s.data()||{}),r())},()=>{});Pe.push(i)}catch{}return()=>{clearTimeout(n),Pe.forEach(i=>{try{i()}catch{}}),Pe=[]}}async function At(){const t=It();if(!t)return m.loadError="Firebase is unavailable. Check your internet connection and retry.",m.ready=!0,!1;m.loadingData=!0,m.loadError="";try{const[e,n,r,a,i,s,o,l,c,d,p,f,u,y,$]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);va=e.docs.map(Pt),wa=o.docs.map(Pt),Fr(),m.matches=n.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.news=r.docs.map(Pt).sort((g,w)=>(w.pinned?1:0)-(g.pinned?1:0)||(w.createdMs||0)-(g.createdMs||0)),m.honours=a.empty?wn.map(g=>({...g})):a.docs.map(Pt).sort((g,w)=>(g.order||999)-(w.order||999)),m.gallery=i.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.socials=s.empty?Sn.map(g=>({...g})):s.docs.map(Pt).sort((g,w)=>(g.order||999)-(w.order||999)),m.stats=l.docs.map(Pt),m.achievements=c.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.availability=d.docs.map(Pt),m.lineups=p.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.records=f.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.tournaments=u.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.opponents=y.docs.map(Pt).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.updates=$.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(Pt).sort((g,w)=>(w.pinned?1:0)-(g.pinned?1:0)||(w.createdMs||0)-(g.createdMs||0));try{const g=await t.collection("BrandSettings").doc("main").get();g.exists&&_s(g.data()||{})}catch{m.brandLogo=V.logoPath}return m.ready=!0,!0}catch(e){return console.error("Club data load failed",e),m.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",m.ready=!0,!1}finally{m.loadingData=!1}}async function Sa(t){var r,a,i,s;const e=le(),n=It();if(!t||!n)return m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return m.user=t,m.account=l,m.role="admin",m.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(m.players.some(p=>p.id===c)||ae.some(p=>p.id===c))?(m.user=t,m.account=l,m.role="player",m.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function $a(t,e){const n=le();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=ss(t),a=String(e||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const i=await n.signInWithEmailAndPassword(r,a),s=await Sa(i.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await At(),s}async function oc(t){const e=String(t||"");if(!e){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await Or(e);if(!(n?n===Zl:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}m.apkAdminUnlocked=!0,m.role="admin",ma(!0);let a=cn();const i=le();if(i&&!a)for(const s of wl)try{const o=await i.signInWithEmailAndPassword(s,e),l=await Sa(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await At()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function lc(t,e){const n=String(t).trim().toUpperCase(),r=vs[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(e||""),i=a.trim();if(!i){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await Or(a),o=i!==a?await Or(i):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}m.apkPlayerId=n,$n(n),mt()||(m.role="player",m.playerId=n);try{await At()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:ga(n)}}async function cc(t,e){const n=await $a(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return m.apkPlayerId=n.playerId,$n(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function dc(t,e){const n=await $a(t,e);if(n.role!=="admin"){await ks();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return m.apkAdminUnlocked=!0,m.role="admin",ma(!0),n}async function uc(t){const e=le();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=ss(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function $s(){if(m.apkPlayerId=null,$n(null),m.role==="player"||m.account&&m.account.role==="player"){const t=le();if(t)try{await t.signOut()}catch{}m.user=null,m.account=null}m.apkAdminUnlocked?(m.role="admin",m.playerId=null):(m.role="guest",m.playerId=null)}async function ks(){m.apkAdminUnlocked=!1,m.apkPlayerId=null,ma(!1),$n(null);const t=le();if(t)try{await t.signOut()}catch{}m.user=null,m.account=null,m.role="guest",m.playerId=null}function pc(t){const e=le();return e?e.onAuthStateChanged(async n=>{if(!n){if(m.user=null,m.account=null,m.apkAdminUnlocked){m.role="admin",m.playerId=null,m.authChecked=!0,t({role:"admin",verified:!0});return}if(m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,m.authChecked=!0,t({role:"player",playerId:m.apkPlayerId,verified:!0});return}m.role="guest",m.playerId=null,m.authChecked=!0,t({role:"guest",verified:!1});return}const r=await Sa(n);if(m.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(m.apkPlayerId=r.playerId,$n(r.playerId)),!r.ok&&m.apkAdminUnlocked){m.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,t({role:"player",playerId:m.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(m.authChecked=!0,m.apkAdminUnlocked?(m.role="admin",t({role:"admin",verified:!0})):m.apkPlayerId?(m.role="player",m.playerId=m.apkPlayerId,t({role:"player",playerId:m.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function ka(t){return t?mt()||ce()===t?!0:!!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId===t):!1}async function Ye(t,e){const n=It();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!ka(t))throw new Error("NOT_ALLOWED");const r=m.players.find(o=>o.id===t)||ae.find(o=>o.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${t}`,i=Array.isArray(e.socials)?e.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:i,updatedMs:Date.now(),updatedAt:ba()};"image"in e&&(s.image=String(e.image||""));try{if(await n.collection("PlayerProfiles").doc(a).set(Tt("PlayerProfiles",s),{merge:!0}),"jersey"in e||"image"in e){const o=Tt("TeamPlayers",{id:t,jersey:s.jersey,updatedMs:s.updatedMs,..."image"in e?{image:s.image}:{}});try{await n.collection("TeamPlayers").doc(t).set(o,{merge:!0})}catch{}}await At()}catch(o){throw ee(o)}}async function xs(t,e){const n=It();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!ka(t))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(t).set(Tt("Availability",{playerId:t,status:r}),{merge:!0}),await At()}catch(a){throw ee(a)}}async function wt(t,e,n){const r=It();if(!r||!mt())throw new Error("ADMIN_REQUIRED");const a=Tt(t,n),i=e&&!String(e).startsWith("loc_")?String(e):"";try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?wn:Sn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==i){const{_docId:d,...p}=c;l.set(r.collection(t).doc(d),Tt(t,p),{merge:!0})}}),await l.commit()}i?await r.collection(t).doc(i).set(a,{merge:!0}):await r.collection(t).add(Tt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await At()}catch(s){throw ee(s)}}async function vi(t,e){const n=It();if(!n||!mt())throw new Error("ADMIN_REQUIRED");const r=Tt("Matches",e),a=t&&!String(t).startsWith("loc_")?String(t):"";try{let i=a;a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add(Tt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id;const s={...e};typeof s.note=="string"&&/\[\[RDM_BEST\]\]/.test(s.note)&&(s.isBestMatch=!0,s.bestMatch=!0,s.note=ya(s.note));const o=m.matches.findIndex(l=>l._docId===i||t&&l._docId===t);if(o>=0?m.matches[o]={...m.matches[o],...s,_docId:i}:m.matches.unshift({...s,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return i}catch(i){throw ee(i)}}async function hc(t,e){const n=It();if(!n||!mt())throw new Error("ADMIN_REQUIRED");const r=Date.now(),a=m.players.find(c=>c.id===t),i=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(a==null?void 0:a.socials)?a.socials.slice(0,3):[],s=Tt("TeamPlayers",{id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}}),o=(a==null?void 0:a._profileUid)||`profile_${t}`,l=Tt("PlayerProfiles",{playerId:t,name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:String(e.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(e.bio??(a==null?void 0:a.bio)??"").trim(),socials:i,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}});try{await n.collection("TeamPlayers").doc(t).set(s,{merge:!0}),await n.collection("PlayerProfiles").doc(o).set(l,{merge:!0}),await At()}catch(c){throw ee(c)}}async function fc(t){const e=It();if(!e||!mt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=Tt("BrandSettings",{appVersion:String(t.appVersion||V.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:m.appVersionCode||ft.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||V.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||V.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await At()}catch(a){throw ee(a)}}function _s(t){t&&(t.logo&&!Re(t.logo)&&(m.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(m.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(m.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(m.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(m.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(m.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(m.forceUpdate=!!t.forceUpdate))}async function mc(){const t=await hs();return t&&(t.versionName||t.versionCode)&&(m.nativeVersionName=String(t.versionName||ft.versionName).trim(),m.nativeVersionCode=Number(t.versionCode)||ft.versionCode,m.otaBuild=Number(t.otaBuild)||0,m.otaVersion=String(t.otaVersion||""),m.canInstallPackages=!!t.canInstallPackages),t}function dn(){var i;const t=m.nativeVersionName||ft.versionName,e=Number(m.nativeVersionCode)||ft.versionCode,n=[];(m.appVersion||m.appVersionCode)&&n.push({versionName:m.appVersion||t,versionCode:Number(m.appVersionCode)||e,apkDownloadUrl:m.apkDownloadUrl||V.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||V.apkReleasesUrl,notes:m.updateNotes||"",forceUpdate:!!m.forceUpdate}),m.remoteVersionInfo&&n.push(m.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:m.apkDownloadUrl||V.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||V.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Tr(r.versionName,o)<0,d=Tr(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:gs({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(m.otaBuild)||0,otaVersion:m.otaVersion||"",canInstallPackages:!!m.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((i=m.remoteVersionInfo)==null?void 0:i.source)||"metadata.json"}}async function bc(){await mc().catch(()=>null);const t=await ys({isNative:se()}).catch(()=>null);if(t)return m.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},dn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!se()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${gl}?t=${Date.now()}`);for(const a of r)try{const i=await fetch(a,{cache:"no-store",signal:e==null?void 0:e.signal});if(!i.ok)continue;const s=await i.json();if(s&&(s.versionName||s.versionCode)){m.remoteVersionInfo={versionName:String(s.versionName||ft.versionName).trim(),versionCode:Number(s.versionCode)||ft.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||V.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||V.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),dn()}async function Ur(){const t=await Fl(vl).catch(()=>({updated:!1})),e=await bc();return{otaResult:t,apkUpdate:e}}async function yc(t,e){const n=It();if(!n||!mt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const a=t==="Honours"?wn:Sn,i=n.batch();a.forEach(s=>{if(s._docId&&s._docId!==String(e)){const{_docId:o,...l}=s;i.set(n.collection(t).doc(o),ws({...l,updatedAt:ba()}),{merge:!0})}}),await i.commit(),await At();return}await n.collection(t).doc(String(e)).delete(),await At()}catch(r){throw ee(r)}}async function gc(t){const e=It();if(!e||!mt()||!t)throw new Error("ADMIN_REQUIRED");const n=ae.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(Tt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await At()}catch(r){throw ee(r)}}async function vc(t,e,n){const r=It();if(!r||!mt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const a=await r.collection(t).where("pinned","==",!0).get();if(!a.empty){const i=r.batch();a.docs.forEach(s=>{s.id!==e&&i.set(s.ref,Tt(t,{pinned:!1}),{merge:!0})}),await i.commit()}}await r.collection(t).doc(e).set(Tt(t,{pinned:!!n}),{merge:!0}),await At()}catch(a){throw ee(a)}}function be(t,e=960,n=.74){return new Promise((r,a)=>{if(!t)return r("");const i=new FileReader;i.onerror=()=>a(new Error("READ_FAILED")),i.onload=()=>{const s=new Image;s.onerror=()=>a(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,e/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=i.result},i.readAsDataURL(t)})}const Sr="rdm-notify-baseline-v1",or="rdm-alerts-history-v1",Ps="rdm-perm-prompted-v1",wc=40;function As(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function un(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function Sc(){try{return localStorage.getItem(Ps)!=="1"}catch{return!1}}function Je(){try{localStorage.setItem(Ps,"1")}catch{}}function kn(){const t=As(or,[]);return Array.isArray(t)?t:[]}function Ms(){return kn().filter(t=>!t.read).length}function Es(){const t=kn().map(e=>({...e,read:!0}));un(or,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Rs(){un(or,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function $c(t){if(!t.length)return;const e=kn(),n=[...t,...e].slice(0,wc);un(or,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function kc(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const a=String(n.matchStatus||n.status||n.result||"").trim(),i=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${a}|${i}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||i||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official club notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"subpage",morePage:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function Cn(t){var o,l,c;if(!t||!((o=t.players)!=null&&o.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=kc(t),n=As(Sr,null);if(!n||!n.initialized){const d={};Object.keys(e).forEach(p=>{d[p]=e[p].sig}),un(Sr,{initialized:!0,signatures:d,updatedAt:Date.now()});return}const r=n.signatures||{},a=[],i=Date.now();Object.entries(e).forEach(([d,p])=>{const f=r[d];f!==p.sig&&(f===void 0||!d.startsWith("player:"))&&a.push({id:`${d}:${i}`,title:p.title,body:p.body,tag:p.tag,target:p.target,timeMs:i,read:!1})});const s={};if(Object.keys(e).forEach(d=>{s[d]=e[d].sig}),un(Sr,{initialized:!0,signatures:s,updatedAt:i}),a.length){$c(a);const d=a.slice(0,3);for(let p=0;p<d.length;p++){const f=d[p];await Gl({title:f.title,body:f.body,tag:f.tag,id:Math.floor(i%1e5+p)})}}}let rn=[];function I(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function fe(){return rn.length>0}function Cs(){const t=rn.pop();return t&&t.isConnected?(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function ne(t){return rn.push(t),()=>{rn=rn.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function Ts(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function Ie({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${h(t)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${h(e)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${h(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(s);const o=ne(s);s.querySelector("[data-cancel]").onclick=o,s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(d){if(Ts(d)&&typeof i=="function"){o(),i(d);return}c.disabled=!1,I((d==null?void 0:d.message)||"Action failed")}}}function Oe({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",p=h(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <textarea name="${h(c.name)}" rows="${c.rows||4}" placeholder="${h(c.placeholder||"")}" ${d}>${p}</textarea>
        </label>
      `;if(c.type==="select"){const f=(c.options||[]).map(u=>{const y=typeof u=="object"?u.value:u,$=typeof u=="object"?u.label:u,g=String(y)===String(c.value??"")?"selected":"";return`<option value="${h(y)}" ${g}>${h($)}</option>`}).join("");return`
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
          <h3>${h(t)}</h3>
          ${e?`<p class="sheetSub">${h(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${h(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(s);const l=ne(s);s.querySelector("[data-cancel]").onclick=l,s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,p=d.querySelector('[type="submit"]');p.disabled=!0;try{const f={};n.forEach(u=>{var $;const y=d.elements[u.name];y&&(u.type==="checkbox"?f[u.name]=y.checked:u.type==="file"?f[u.name]=(($=y.files)==null?void 0:$[0])||null:u.type==="textarea"?f[u.name]=String(y.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):f[u.name]=String(y.value??"").trim())}),await a(f),l()}catch(f){if(Ts(f)&&typeof i=="function"){l(),i(f);return}p.disabled=!1,I((f==null?void 0:f.message)||"Save failed")}}}function $r({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
              <strong>${h(a.label)}</strong>
              <span>${h(a.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===a.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=ne(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",a=>{a.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{e(a.dataset.pickTheme),r()})})}function wi(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=ne(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function xc({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var a;const n=(a=e.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=ne(s);s.querySelector("[data-close-sheet]").onclick=o;const l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),d=l.getContext("2d"),p={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},f=()=>{d.clearRect(0,0,300,300);const y=Math.max(300/i.width,300/i.height)*p.scale,$=i.width*y,g=i.height*y,w=(300-$)/2+p.x,k=(300-g)/2+p.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(i,w,k,$,g),d.restore()};f(),c.oninput=u=>{p.scale=Number(u.target.value)||1,f()},l.onpointerdown=u=>{p.drag=!0,p.lx=u.clientX,p.ly=u.clientY,l.setPointerCapture(u.pointerId)},l.onpointermove=u=>{p.drag&&(p.x+=u.clientX-p.lx,p.y+=u.clientY-p.ly,p.lx=u.clientX,p.ly=u.clientY,f())},l.onpointerup=()=>{p.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",u=>{u.target===s&&o()}),s.querySelector("[data-save]").onclick=async u=>{const y=u.currentTarget;y.disabled=!0;try{const $=document.createElement("canvas");$.width=320,$.height=320,$.getContext("2d").drawImage(l,0,0,320,320);const g=$.toDataURL("image/jpeg",.72);await t(g),o()}catch($){y.disabled=!1,I(($==null?void 0:$.message)||"Photo save failed")}}},i.src=r.result},r.readAsDataURL(n)},e.click()}async function Ns({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:a}){var X;try{(X=document.fonts)!=null&&X.ready&&await Promise.race([document.fonts.ready,new Promise(Y=>setTimeout(Y,400))])}catch{}const i=1080,o=document.createElement("canvas").getContext("2d"),l=(Y,J,U,tt)=>{Y.font=tt;const K=String(J||"").replace(/\r/g,"").split(`
`),R=[];for(const T of K){const W=T.trim();if(!W){R.length&&R[R.length-1]!==""&&R.push("");continue}const Q=W.split(/\s+/);let Z="";for(const at of Q){const Et=Z?`${Z} ${at}`:at;if(Y.measureText(Et).width<=U)Z=Et;else if(Z&&R.push(Z),Y.measureText(at).width<=U)Z=at;else{let pt="";for(const xt of at)Y.measureText(pt+xt).width<=U?pt+=xt:(pt&&R.push(pt),pt=xt);Z=pt}}Z&&R.push(Z)}for(;R.length&&R[R.length-1]==="";)R.pop();return R},c=Ut[t.id]||t.id,d=x(t.name||"RDM Player"),p=x(t.role||"Squad Member"),f=x(t.detail||""),u=x(t.nick||""),y=x(n||"Squad Member"),$=x(t.bio||""),g=(Array.isArray(t.socials)?t.socials:[]).filter(Y=>Y&&(typeof Y=="string"||Y.url||Y.name)),w=l(o,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),k=f?l(o,f,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],v=$?l(o,$,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],A=Math.max(1,w.length)*56,P=k.length?k.length*32+12:0,N=u?34:0,j=r>0?44:0,M=440+A+P+N+j,C=114,D=386,H=v.length?96+v.length*32:120,_=g.length?Math.ceil(g.length/2):0,q=_?88+_*80:0,rt=110,E=68,B=24;let L=24+M+B+C+B+D+B+H;q&&(L+=B+q),L+=B+rt;const nt=Math.max(1520,L+88),it=document.createElement("canvas");it.width=i,it.height=nt;const b=it.getContext("2d"),F=async Y=>{const J=String(Y||"").trim();if(!J)throw new Error("empty image");const U=tt=>new Promise((K,R)=>{const T=new Image;!tt.startsWith("data:")&&!tt.startsWith("blob:")&&(T.crossOrigin="anonymous");const W=setTimeout(()=>R(new Error("image timeout")),6500);T.onload=()=>{clearTimeout(W),K(T)},T.onerror=()=>{clearTimeout(W),R(new Error("image load failed"))},T.src=tt});if(/^https?:\/\//i.test(J)&&typeof fetch=="function"){const tt=typeof AbortController<"u"?new AbortController:null,K=tt?setTimeout(()=>{try{tt.abort()}catch{}},6e3):null;try{const R=await fetch(J,{mode:"cors",credentials:"omit",cache:"no-store",signal:tt==null?void 0:tt.signal});if(R.ok){const T=await R.blob(),W=URL.createObjectURL(T);return O.push(W),await U(W)}}catch{}finally{K&&clearTimeout(K)}}return await U(J)},O=[];try{const Y=(et,st,ht,vt,pe)=>{const _t=Math.min(pe,ht/2,vt/2);b.beginPath(),b.moveTo(et+_t,st),b.arcTo(et+ht,st,et+ht,st+vt,_t),b.arcTo(et+ht,st+vt,et,st+vt,_t),b.arcTo(et,st+vt,et,st,_t),b.arcTo(et,st,et+ht,st,_t),b.closePath()},J=(et,st,ht,vt,pe,_t,Vt,gr=1.5)=>{Y(et,st,ht,vt,pe),_t&&(b.fillStyle=_t,b.fill()),Vt&&(b.strokeStyle=Vt,b.lineWidth=gr,b.stroke())},U=b.createLinearGradient(0,0,0,nt);U.addColorStop(0,"#E9EAF0"),U.addColorStop(.45,"#F5F5F7"),U.addColorStop(1,"#E6E7ED"),b.fillStyle=U,b.fillRect(0,0,i,nt);const tt=b.createRadialGradient(i/2,160,40,i/2,160,560);tt.addColorStop(0,"rgba(200, 30, 37, 0.10)"),tt.addColorStop(1,"rgba(200, 30, 37, 0)"),b.fillStyle=tt,b.fillRect(0,0,i,720),b.save(),b.shadowColor="rgba(15, 23, 42, 0.14)",b.shadowBlur=42,b.shadowOffsetY=16,J(44,44,i-88,nt-88,44,"#FFFFFF",null),b.restore(),J(44,44,i-88,nt-88,44,null,"#DCDCE3",2);const K=68,R=E,T=i-136;b.save(),Y(K,R,T,M,34),b.clip();const W=b.createLinearGradient(K,R,K+T,R+M);W.addColorStop(0,"#101217"),W.addColorStop(.55,"#1D0A10"),W.addColorStop(1,"#2D0D16"),b.fillStyle=W,b.fillRect(K,R,T,M);const Q=b.createRadialGradient(i/2,R+250,20,i/2,R+250,340);Q.addColorStop(0,"rgba(225, 29, 72, 0.28)"),Q.addColorStop(1,"rgba(225, 29, 72, 0)"),b.fillStyle=Q,b.fillRect(K,R,T,M);let Z=null;try{Z=await F(a||V.logoPath)}catch{try{Z=await F(V.logoPath)}catch{}}Z?(b.save(),b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.fillStyle="#9E9E9E",b.fill(),b.clip(),b.drawImage(Z,K+32,R+28,56,56),b.restore()):(b.save(),b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.fillStyle="#C81E25",b.fill(),b.fillStyle="#FFFFFF",b.font='700 18px "Outfit", sans-serif',b.textAlign="center",b.fillText("RDM",K+60,R+62),b.restore()),b.strokeStyle="rgba(255,255,255,0.28)",b.lineWidth=2,b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.stroke(),b.textAlign="left",b.fillStyle="#FFFFFF",b.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Rehan Dominators Mahuawan",K+102,R+52),b.fillStyle="rgba(255, 255, 255, 0.68)",b.font='600 15px "Plus Jakarta Sans", sans-serif',b.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",K+102,R+75);const at=`${c} · ${t.id}`;b.font='700 16px "JetBrains Mono", monospace';const Et=Math.max(150,b.measureText(at).width+36);J(K+T-Et-30,R+34,Et,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),b.textAlign="center",b.fillStyle="#F8FAFC",b.fillText(at,K+T-Et/2-30,R+60);let pt=null;try{pt=await F(la(t.image,a))}catch{pt=Z}const xt=R+236,Rt=118;if(b.save(),b.beginPath(),b.arc(i/2,xt,Rt,0,Math.PI*2),b.fillStyle="#18181B",b.fill(),b.clip(),pt){const et=Math.max(Rt*2/pt.width,Rt*2/pt.height);b.drawImage(pt,i/2-pt.width*et/2,xt-pt.height*et/2,pt.width*et,pt.height*et)}else{const et=d.split(/\s+/).filter(Boolean).slice(0,2).map(st=>st[0].toUpperCase()).join("")||"RD";b.fillStyle="#E11D48",b.fillRect(i/2-Rt,xt-Rt,Rt*2,Rt*2),b.fillStyle="#FFFFFF",b.font='700 72px "Outfit", sans-serif',b.textAlign="center",b.fillText(et,i/2,xt+24)}b.restore(),b.strokeStyle="#E11D48",b.lineWidth=6,b.beginPath(),b.arc(i/2,xt,Rt+5,0,Math.PI*2),b.stroke(),b.strokeStyle="rgba(255,255,255,0.22)",b.lineWidth=2,b.beginPath(),b.arc(i/2,xt,Rt+13,0,Math.PI*2),b.stroke(),b.font='700 18px "Plus Jakarta Sans", sans-serif';const ue=Math.min(T-80,Math.max(200,b.measureText(p).width+48));J(i/2-ue/2,R+372,ue,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),b.fillStyle="#FECDD3",b.textAlign="center",b.fillText(p,i/2,R+397);let Ct=R+462;b.fillStyle="#FFFFFF",b.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const et of w)b.fillText(et,i/2,Ct),Ct+=56;if(r>0){const et=`★ ${r}× Player of the Match`;b.font='700 17px "Plus Jakarta Sans", sans-serif';const st=Math.max(210,b.measureText(et).width+40);J(i/2-st/2,Ct-22,st,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),b.fillStyle="#FDE68A",b.fillText(et,i/2,Ct+2),Ct+=44}if(u&&(b.fillStyle="rgba(255, 255, 255, 0.78)",b.font='600 19px "Plus Jakarta Sans", sans-serif',b.fillText(`Nickname: "${u}"`,i/2,Ct),Ct+=34),k.length){b.fillStyle="rgba(255, 255, 255, 0.86)",b.font='500 22px "Plus Jakarta Sans", sans-serif';for(const et of k)b.fillText(et,i/2,Ct+6),Ct+=32}b.restore(),J(K,R,T,M,34,null,"rgba(255,255,255,0.12)",1.5);let lt=R+M+B;const _e=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",y]],Wt=(T-36)/4;_e.forEach(([et,st],ht)=>{const vt=K+ht*(Wt+12);J(vt,lt,Wt,C,22,"#F5F5F7","#E4E4EA",1.5),b.textAlign="center",b.fillStyle="#C81E25",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(et,vt+Wt/2,lt+38),b.fillStyle="#0F172A",b.font=st.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',b.fillText(st,vt+Wt/2,lt+78,Wt-20)}),lt+=C+B,J(K,lt,T,D,28,"#F5F5F7","#E4E4EA",1.5),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("PERFORMANCE RECORD",K+28,lt+38),b.fillStyle="#0F172A",b.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Verified Career Statistics",K+28,lt+70),b.textAlign="right",b.fillStyle="#64748B",b.font='600 15px "JetBrains Mono", monospace',b.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",K+T-28,lt+56);const fl=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],An=(T-56-36)/4,Mn=lt+94;fl.forEach(([et,st],ht)=>{const vt=K+28+ht*(An+12);J(vt,Mn,An,118,20,"#FFFFFF","#E4E4EA",1.5),b.textAlign="center",b.fillStyle="#0F172A",b.font='700 42px "Outfit", sans-serif',b.fillText(st,vt+An/2,Mn+62),b.fillStyle="#64748B",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(et,vt+An/2,Mn+94)});const ml=[["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["POTM AWARDS",String(r)]],yr=(T-56-24)/3,bl=Mn+134;if(ml.forEach(([et,st],ht)=>{const vt=ht%3,pe=Math.floor(ht/3),_t=K+28+vt*(yr+12),Vt=bl+pe*68;J(_t,Vt,yr,58,16,"#FFFFFF","#E4E4EA",1.2),b.textAlign="left",b.fillStyle="#64748B",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(et,_t+16,Vt+34),b.textAlign="right",b.fillStyle="#0F172A",b.font='700 18px "JetBrains Mono", monospace',b.fillText(st,_t+yr-16,Vt+35)}),lt+=D+B,J(K,lt,T,H,28,"#F5F5F7","#E4E4EA",1.5),J(K+24,lt+26,6,H-52,3,"#C81E25",null),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("ABOUT PLAYER",K+44,lt+42),b.fillStyle="#0F172A",b.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Player Biography & Squad Profile",K+44,lt+70),v.length){b.fillStyle="#334155",b.font='500 22px "Plus Jakarta Sans", sans-serif';let et=lt+104;for(const st of v)st&&b.fillText(st,K+44,et),et+=32}else b.fillStyle="#475569",b.font='500 21px "Plus Jakarta Sans", sans-serif',b.fillText(`Official squad member of Rehan Dominators Mahuawan (${p}).`,K+44,lt+102);if(lt+=H+B,q){J(K,lt,T,q,28,"#F5F5F7","#E4E4EA",1.5),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("OFFICIAL CONNECTIONS",K+28,lt+38),b.fillStyle="#0F172A",b.font='700 22px "Outfit", sans-serif',b.fillText("Verified Social Profiles",K+28,lt+66);const et=(T-56-14)/2;g.forEach((st,ht)=>{const vt=ht%2,pe=Math.floor(ht/2),_t=K+28+vt*(et+14),Vt=lt+84+pe*74,gr=x(typeof st=="string"?`Social ${ht+1}`:st.name||`Social ${ht+1}`),yl=String(typeof st=="string"?st:st.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");J(_t,Vt,et,64,18,"#FFFFFF","#E4E4EA",1.2),b.textAlign="left",b.fillStyle="#0F172A",b.font='700 17px "Plus Jakarta Sans", sans-serif',b.fillText(gr,_t+18,Vt+27,et-36),b.fillStyle="#64748B",b.font='500 14px "JetBrains Mono", monospace',b.fillText(yl||"Verified RDM Link",_t+18,Vt+49,et-36)}),lt+=q+B}b.strokeStyle="#E4E4EA",b.lineWidth=1.5,b.beginPath(),b.moveTo(K,lt+4),b.lineTo(K+T,lt+4),b.stroke(),b.textAlign="center",b.fillStyle="#B45309",b.font='700 18px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",i/2,lt+44),b.fillStyle="#64748B",b.font='600 14px "JetBrains Mono", monospace',b.fillText("REHAN DOMINATORS MAHUWAN · OFFICIAL PLAYER IDENTITY CARD · EST. 2024",i/2,lt+74);const oi=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let Ke=null;try{Ke=await new Promise(et=>{try{it.toBlob(et,"image/png")}catch{et(null)}})}catch{}let En="";try{En=it.toDataURL("image/png")}catch{Ke&&typeof FileReader<"u"&&(En=await new Promise(st=>{const ht=new FileReader;ht.onload=()=>st(String(ht.result||"")),ht.onerror=()=>st(""),ht.readAsDataURL(Ke)}))}const St=await jl({dataUrl:En,blob:Ke,fileName:oi});(St==null?void 0:St.method)==="gallery"?I("Player card saved to Gallery"):(St==null?void 0:St.method)==="share"?I("Choose Photos / Gallery to save card"):(St==null?void 0:St.method)==="downloads"?I("Player card saved to Downloads"):(St==null?void 0:St.method)==="cancelled"?I("Card save cancelled"):(St==null?void 0:St.method)==="preview"?_c({dataUrl:St.dataUrl||En,blob:St.blob||Ke,fileName:St.fileName||oi,playerName:d}):I("Unable to save card to Gallery")}finally{setTimeout(()=>{O.forEach(Y=>{try{URL.revokeObjectURL(Y)}catch{}})},4e3)}}function _c({dataUrl:t,blob:e,fileName:n,playerName:r="Player"}){var o;const a=document.createElement("div");a.className="sheetOverlay show";const i=t||(e&&typeof URL<"u"?URL.createObjectURL(e):"");a.innerHTML=`
    <div class="sheetCard is-wide" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(r)} · Player Card</h3>
          <p class="sheetSub">Tap Share / Save to Photos below, or press &amp; hold the card image to save directly to Gallery.</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="cardPreviewImgWrap">
        <img src="${h(i)}" alt="${h(r)} Card">
      </div>
      <div class="equalBtnGrid">
        <button type="button" class="btnPrimary btnSm" id="btnCardPreviewShare">Share / Save to Photos</button>
        <a class="btnSecondary btnSm" id="btnCardPreviewDl" href="${h(i)}" download="${h(n||"RDM-Player-Card.png")}">Download PNG</a>
      </div>
    </div>
  `,document.body.appendChild(a);const s=ne(a);a.querySelector("[data-close-sheet]").onclick=s,a.addEventListener("click",l=>{l.target===a&&s()}),(o=a.querySelector("#btnCardPreviewShare"))==null||o.addEventListener("click",async()=>{try{if(e&&typeof File<"u"&&navigator.share){const l=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});await navigator.share({files:[l],title:n||"RDM Player Card"}),I("Choose Photos / Gallery to save card");return}}catch(l){if(l&&l.name==="AbortError")return}I("Press & hold the card image above to Save to Photos")})}function Ls({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:a,onOpenInstallSettings:i,onMarkAllRead:s,onClearAlerts:o,onOpenAlertTarget:l}){var u,y,$,g,w;const c=document.createElement("div");c.className="sheetOverlay show";const d=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],p=k=>k.length?`
      <div class="alertList">
        ${k.map((v,A)=>`
          <button type="button" class="alertRow ${v.read?"":"is-unread"}" data-alert-idx="${A}">
            <div class="alertRowTop">
              <strong>${h(x(v.title||"RDM Update"))}</strong>
              <span>${v.timeMs?new Date(v.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${h(x(v.body||""))}</p>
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
              <strong>${h(k.label)}</strong>
              <span>${h(k.desc)}</span>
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
      <div id="rdmAlertsInboxWrap">${p(e)}</div>
    </div>
  `,document.body.appendChild(c);const f=ne(c);c.querySelector("[data-close-sheet]").onclick=f,c.addEventListener("click",k=>{k.target===c&&f()}),(u=c.querySelector("[data-allow-all]"))==null||u.addEventListener("click",async k=>{const v=k.currentTarget;v.disabled=!0;try{const A=await(r==null?void 0:r());I(A!=null&&A.notifications?"All permissions updated":"Please allow permissions when prompted"),f()}catch{v.disabled=!1}}),(y=c.querySelector("[data-open-settings]"))==null||y.addEventListener("click",()=>{a==null||a()}),($=c.querySelector("[data-install-perm]"))==null||$.addEventListener("click",()=>{i==null||i()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{s==null||s(),c.querySelectorAll(".alertRow.is-unread").forEach(k=>k.classList.remove("is-unread")),I("All alerts marked read")}),(w=c.querySelector("[data-clear-alerts]"))==null||w.addEventListener("click",()=>{o==null||o();const k=c.querySelector("#rdmAlertsInboxWrap");k&&(k.innerHTML=p([])),I("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(k=>{k.addEventListener("click",()=>{const v=e[Number(k.dataset.alertIdx)];s==null||s(),f(),v!=null&&v.target&&typeof l=="function"&&l(v.target)})})}function Pc({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:i=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const p=document.createElement("div");p.id="rdmUpdateSheetOverlay",p.className="sheetOverlay show";let f=!!(s&&o);const u=s?f?"Allow App Updates Setting":`Update App In-Place (v${h(n)})`:`Download APK v${h(n)}`,y=Number(e)>0?` (Code ${Number(e)})`:"",$=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};p.innerHTML=`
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
        <span class="metaCode">Installed: v${h(t)}${h(y)}</span>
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
  `,document.body.appendChild(p);const w=ne(p),k=p.querySelector("#rdmUpdatePermBox"),v=p.querySelector("#rdmUpdateProgressWrap"),A=p.querySelector("#rdmUpdateStatusText"),P=p.querySelector("#rdmUpdatePercentText"),N=p.querySelector("#rdmUpdateProgressFill"),j=p.querySelector("#rdmUpdateErrorBox"),M=p.querySelector("[data-download]"),C=p.querySelector("[data-later]");let D=()=>{};const H=()=>{D(),w()};typeof d=="function"&&(D=d(({percent:q=0,downloadedBytes:rt=0,totalBytes:E=0})=>{v.style.display="block",j.style.display="none";const B=Math.max(0,Math.min(100,Number(q)||0));N.style.width=`${B}%`,P.textContent=`${B}%`;const L=(rt/(1024*1024)).toFixed(1);if(E>0){const nt=(E/1048576).toFixed(1);A.textContent=B>=100?"Verifying & opening Android updater...":`Downloading ${L} / ${nt} MB...`}else A.textContent=`Downloading ${L} MB...`}));const _=p.querySelector("[data-close-sheet]");_&&!i&&(_.onclick=()=>{g(),H()}),C&&(C.onclick=()=>{g(),H()}),i||p.addEventListener("click",q=>{q.target===p&&(g(),H())}),M.onclick=async()=>{if(j.style.display="none",s&&f){f=!1,k.style.display="none",M.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),i||H();return}M.disabled=!0,M.textContent="Downloading Update...",v.style.display="block",A.textContent="Starting secure download...";try{const q=await(l==null?void 0:l());if(q&&q.needsPermission){f=!0,k.style.display="flex",v.style.display="none",M.disabled=!1,M.textContent="Allow App Updates Setting";return}A.textContent="Installer ready. Confirm Update on Android prompt.",P.textContent="100%",N.style.width="100%",M.disabled=!1,M.textContent=`Install Update v${n}`,i||setTimeout(()=>H(),900)}catch(q){M.disabled=!1,M.textContent=`Retry Update (v${n})`,j.textContent=(q==null?void 0:q.message)||"Unable to download update. Please check your connection and try again.",j.style.display="block"}}}function xa({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(t)}</h3>
          ${e?`<p class="sheetSub">${h(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(i);const s=ne(i);return i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",o=>{o.target===i&&s()}),typeof a=="function"&&a(i,s),s}function an(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Bs(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function _a(t){let e,n,r;t.length!==2?(e=an,n=(o,l)=>an(t(o),l),r=(o,l)=>t(o)-l):(e=t===an||t===Bs?t:Ac,n=t,r=t);function a(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<0?c=p+1:d=p}while(c<d)}return c}function i(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<=0?c=p+1:d=p}while(c<d)}return c}function s(o,l,c=0,d=o.length){const p=a(o,l,c,d-1);return p>c&&r(o[p-1],l)>-r(o[p],l)?p-1:p}return{left:a,center:s,right:i}}function Ac(){return 0}function Mc(t){return t===null?NaN:+t}const Ec=_a(an),qr=Ec.right;_a(Mc).center;class Hr extends Map{constructor(e,n=Tc){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,a]of e)this.set(r,a)}get(e){return super.get(Si(this,e))}has(e){return super.has(Si(this,e))}set(e,n){return super.set(Rc(this,e),n)}delete(e){return super.delete(Cc(this,e))}}function Si({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function Rc({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function Cc({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function Tc(t){return t!==null&&typeof t=="object"?t.valueOf():t}const Nc=Math.sqrt(50),Lc=Math.sqrt(10),Bc=Math.sqrt(2);function qn(t,e,n){const r=(e-t)/Math.max(0,n),a=Math.floor(Math.log10(r)),i=r/Math.pow(10,a),s=i>=Nc?10:i>=Lc?5:i>=Bc?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/s,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,a)*s,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?qn(t,e,n*2):[o,l,c]}function Ds(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[a,i,s]=r?qn(e,t,n):qn(t,e,n);if(!(i>=a))return[];const o=i-a+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(i-c)/-s;else for(let c=0;c<o;++c)l[c]=(i-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(a+c)/-s;else for(let c=0;c<o;++c)l[c]=(a+c)*s;return l}function Hn(t,e,n){return e=+e,t=+t,n=+n,qn(t,e,n)[2]}function Is(t,e,n){e=+e,t=+t,n=+n;const r=e<t,a=r?Hn(e,t,n):Hn(t,e,n);return(r?-1:1)*(a<0?1/-a:a)}function Os(t,e,n){t=+t,e=+e,n=(a=arguments.length)<2?(e=t,t=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((e-t)/n))|0,i=new Array(a);++r<a;)i[r]=t+r*n;return i}function Dc(t){return t}var Ic=4,$i=1e-6;function Oc(t){return"translate(0,"+t+")"}function Fc(t){return e=>+t(e)}function Uc(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function qc(){return!this.__axis}function Hc(t,e){var n=[],r=null,a=null,i=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",p=Oc;function f(u){var y=r??(e.ticks?e.ticks.apply(e,n):e.domain()),$=a??(e.tickFormat?e.tickFormat.apply(e,n):Dc),g=Math.max(i,0)+o,w=e.range(),k=+w[0]+l,v=+w[w.length-1]+l,A=(e.bandwidth?Uc:Fc)(e.copy(),l),P=u.selection?u.selection():u,N=P.selectAll(".domain").data([null]),j=P.selectAll(".tick").data(y,e).order(),M=j.exit(),C=j.enter().append("g").attr("class","tick"),D=j.select("line"),H=j.select("text");N=N.merge(N.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),j=j.merge(C),D=D.merge(C.append("line").attr("stroke","currentColor").attr(d+"2",c*i)),H=H.merge(C.append("text").attr("fill","currentColor").attr(d,c*g).attr("dy","0.32em")),u!==P&&(N=N.transition(u),j=j.transition(u),D=D.transition(u),H=H.transition(u),M=M.transition(u).attr("opacity",$i).attr("transform",function(_){return isFinite(_=A(_))?p(_+l):this.getAttribute("transform")}),C.attr("opacity",$i).attr("transform",function(_){var q=this.parentNode.__axis;return p((q&&isFinite(q=q(_))?q:A(_))+l)})),M.remove(),N.attr("d",s?"M"+c*s+","+k+"H"+l+"V"+v+"H"+c*s:"M"+l+","+k+"V"+v),j.attr("opacity",1).attr("transform",function(_){return p(A(_)+l)}),D.attr(d+"2",c*i),H.attr(d,c*g).text($),P.filter(qc).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),P.each(function(){this.__axis=A})}return f.scale=function(u){return arguments.length?(e=u,f):e},f.ticks=function(){return n=Array.from(arguments),f},f.tickArguments=function(u){return arguments.length?(n=u==null?[]:Array.from(u),f):n.slice()},f.tickValues=function(u){return arguments.length?(r=u==null?null:Array.from(u),f):r&&r.slice()},f.tickFormat=function(u){return arguments.length?(a=u,f):a},f.tickSize=function(u){return arguments.length?(i=s=+u,f):i},f.tickSizeInner=function(u){return arguments.length?(i=+u,f):i},f.tickSizeOuter=function(u){return arguments.length?(s=+u,f):s},f.tickPadding=function(u){return arguments.length?(o=+u,f):o},f.offset=function(u){return arguments.length?(l=+u,f):l},f}function Fs(t){return Hc(Ic,t)}var Wc={value:()=>{}};function Pa(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new In(n)}function In(t){this._=t}function Vc(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}In.prototype=Pa.prototype={constructor:In,on:function(t,e){var n=this._,r=Vc(t+"",n),a,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((a=(t=r[i]).type)&&(a=jc(n[a],t.name)))return a;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++i<s;)if(a=(t=r[i]).type)n[a]=ki(n[a],t.name,e);else if(e==null)for(a in n)n[a]=ki(n[a],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new In(t)},call:function(t,e){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,i;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(i=this._[t],r=0,a=i.length;r<a;++r)i[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],a=0,i=r.length;a<i;++a)r[a].value.apply(e,n)}};function jc(t,e){for(var n=0,r=t.length,a;n<r;++n)if((a=t[n]).name===e)return a.value}function ki(t,e,n){for(var r=0,a=t.length;r<a;++r)if(t[r].name===e){t[r]=Wc,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var Wr="http://www.w3.org/1999/xhtml",Vr={svg:"http://www.w3.org/2000/svg",xhtml:Wr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function xn(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),Vr.hasOwnProperty(e)?{space:Vr[e],local:t}:t}function Gc(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===Wr&&e.documentElement.namespaceURI===Wr?e.createElement(t):e.createElementNS(n,t)}}function zc(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function Aa(t){var e=xn(t);return(e.local?zc:Gc)(e)}function Kc(){}function lr(t){return t==null?Kc:function(){return this.querySelector(t)}}function Yc(t){typeof t!="function"&&(t=lr(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=t.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new Lt(r,this._parents)}function Xc(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Jc(){return[]}function Ma(t){return t==null?Jc:function(){return this.querySelectorAll(t)}}function Qc(t){return function(){return Xc(t.apply(this,arguments))}}function Zc(t){typeof t=="function"?t=Qc(t):t=Ma(t);for(var e=this._groups,n=e.length,r=[],a=[],i=0;i<n;++i)for(var s=e[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(t.call(l,l.__data__,c,s)),a.push(l));return new Lt(r,a)}function Ea(t){return function(){return this.matches(t)}}function Us(t){return function(e){return e.matches(t)}}var td=Array.prototype.find;function ed(t){return function(){return td.call(this.children,t)}}function nd(){return this.firstElementChild}function rd(t){return this.select(t==null?nd:ed(typeof t=="function"?t:Us(t)))}var ad=Array.prototype.filter;function id(){return Array.from(this.children)}function sd(t){return function(){return ad.call(this.children,t)}}function od(t){return this.selectAll(t==null?id:sd(typeof t=="function"?t:Us(t)))}function ld(t){typeof t!="function"&&(t=Ea(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&t.call(l,l.__data__,c,i)&&o.push(l);return new Lt(r,this._parents)}function qs(t){return new Array(t.length)}function cd(){return new Lt(this._enter||this._groups.map(qs),this._parents)}function Wn(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Wn.prototype={constructor:Wn,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function dd(t){return function(){return t}}function ud(t,e,n,r,a,i){for(var s=0,o,l=e.length,c=i.length;s<c;++s)(o=e[s])?(o.__data__=i[s],r[s]=o):n[s]=new Wn(t,i[s]);for(;s<l;++s)(o=e[s])&&(a[s]=o)}function pd(t,e,n,r,a,i,s){var o,l,c=new Map,d=e.length,p=i.length,f=new Array(d),u;for(o=0;o<d;++o)(l=e[o])&&(f[o]=u=s.call(l,l.__data__,o,e)+"",c.has(u)?a[o]=l:c.set(u,l));for(o=0;o<p;++o)u=s.call(t,i[o],o,i)+"",(l=c.get(u))?(r[o]=l,l.__data__=i[o],c.delete(u)):n[o]=new Wn(t,i[o]);for(o=0;o<d;++o)(l=e[o])&&c.get(f[o])===l&&(a[o]=l)}function hd(t){return t.__data__}function fd(t,e){if(!arguments.length)return Array.from(this,hd);var n=e?pd:ud,r=this._parents,a=this._groups;typeof t!="function"&&(t=dd(t));for(var i=a.length,s=new Array(i),o=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],p=a[c],f=p.length,u=md(t.call(d,d&&d.__data__,c,r)),y=u.length,$=o[c]=new Array(y),g=s[c]=new Array(y),w=l[c]=new Array(f);n(d,p,$,g,w,u,e);for(var k=0,v=0,A,P;k<y;++k)if(A=$[k]){for(k>=v&&(v=k+1);!(P=g[v])&&++v<y;);A._next=P||null}}return s=new Lt(s,r),s._enter=o,s._exit=l,s}function md(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function bd(){return new Lt(this._exit||this._groups.map(qs),this._parents)}function yd(t,e,n){var r=this.enter(),a=this,i=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(a=e(a),a&&(a=a.selection())),n==null?i.remove():n(i),r&&a?r.merge(a).order():a}function gd(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,a=n.length,i=r.length,s=Math.min(a,i),o=new Array(a),l=0;l<s;++l)for(var c=n[l],d=r[l],p=c.length,f=o[l]=new Array(p),u,y=0;y<p;++y)(u=c[y]||d[y])&&(f[y]=u);for(;l<a;++l)o[l]=n[l];return new Lt(o,this._parents)}function vd(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],a=r.length-1,i=r[a],s;--a>=0;)(s=r[a])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function wd(t){t||(t=Sd);function e(p,f){return p&&f?t(p.__data__,f.__data__):!p-!f}for(var n=this._groups,r=n.length,a=new Array(r),i=0;i<r;++i){for(var s=n[i],o=s.length,l=a[i]=new Array(o),c,d=0;d<o;++d)(c=s[d])&&(l[d]=c);l.sort(e)}return new Lt(a,this._parents).order()}function Sd(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function $d(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function kd(){return Array.from(this)}function xd(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,i=r.length;a<i;++a){var s=r[a];if(s)return s}return null}function _d(){let t=0;for(const e of this)++t;return t}function Pd(){return!this.node()}function Ad(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var a=e[n],i=0,s=a.length,o;i<s;++i)(o=a[i])&&t.call(o,o.__data__,i,a);return this}function Md(t){return function(){this.removeAttribute(t)}}function Ed(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Rd(t,e){return function(){this.setAttribute(t,e)}}function Cd(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Td(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function Nd(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function Ld(t,e){var n=xn(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?Ed:Md:typeof e=="function"?n.local?Nd:Td:n.local?Cd:Rd)(n,e))}function Ra(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Bd(t){return function(){this.style.removeProperty(t)}}function Dd(t,e,n){return function(){this.style.setProperty(t,e,n)}}function Id(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function Od(t,e,n){return arguments.length>1?this.each((e==null?Bd:typeof e=="function"?Id:Dd)(t,e,n??"")):Se(this.node(),t)}function Se(t,e){return t.style.getPropertyValue(e)||Ra(t).getComputedStyle(t,null).getPropertyValue(e)}function Fd(t){return function(){delete this[t]}}function Ud(t,e){return function(){this[t]=e}}function qd(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function Hd(t,e){return arguments.length>1?this.each((e==null?Fd:typeof e=="function"?qd:Ud)(t,e)):this.node()[t]}function Hs(t){return t.trim().split(/^|\s+/)}function Ca(t){return t.classList||new Ws(t)}function Ws(t){this._node=t,this._names=Hs(t.getAttribute("class")||"")}Ws.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function Vs(t,e){for(var n=Ca(t),r=-1,a=e.length;++r<a;)n.add(e[r])}function js(t,e){for(var n=Ca(t),r=-1,a=e.length;++r<a;)n.remove(e[r])}function Wd(t){return function(){Vs(this,t)}}function Vd(t){return function(){js(this,t)}}function jd(t,e){return function(){(e.apply(this,arguments)?Vs:js)(this,t)}}function Gd(t,e){var n=Hs(t+"");if(arguments.length<2){for(var r=Ca(this.node()),a=-1,i=n.length;++a<i;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof e=="function"?jd:e?Wd:Vd)(n,e))}function zd(){this.textContent=""}function Kd(t){return function(){this.textContent=t}}function Yd(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function Xd(t){return arguments.length?this.each(t==null?zd:(typeof t=="function"?Yd:Kd)(t)):this.node().textContent}function Jd(){this.innerHTML=""}function Qd(t){return function(){this.innerHTML=t}}function Zd(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function tu(t){return arguments.length?this.each(t==null?Jd:(typeof t=="function"?Zd:Qd)(t)):this.node().innerHTML}function eu(){this.nextSibling&&this.parentNode.appendChild(this)}function nu(){return this.each(eu)}function ru(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function au(){return this.each(ru)}function iu(t){var e=typeof t=="function"?t:Aa(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function su(){return null}function ou(t,e){var n=typeof t=="function"?t:Aa(t),r=e==null?su:typeof e=="function"?e:lr(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function lu(){var t=this.parentNode;t&&t.removeChild(this)}function cu(){return this.each(lu)}function du(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function uu(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function pu(t){return this.select(t?uu:du)}function hu(t){return arguments.length?this.property("__data__",t):this.node().__data__}function fu(t){return function(e){t.call(this,e,this.__data__)}}function mu(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function bu(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,a=e.length,i;n<a;++n)i=e[n],(!t.type||i.type===t.type)&&i.name===t.name?this.removeEventListener(i.type,i.listener,i.options):e[++r]=i;++r?e.length=r:delete this.__on}}}function yu(t,e,n){return function(){var r=this.__on,a,i=fu(e);if(r){for(var s=0,o=r.length;s<o;++s)if((a=r[s]).type===t.type&&a.name===t.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=i,a.options=n),a.value=e;return}}this.addEventListener(t.type,i,n),a={type:t.type,name:t.name,value:e,listener:i,options:n},r?r.push(a):this.__on=[a]}}function gu(t,e,n){var r=mu(t+""),a,i=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(a=0,d=o[l];a<i;++a)if((s=r[a]).type===d.type&&s.name===d.name)return d.value}return}for(o=e?yu:bu,a=0;a<i;++a)this.each(o(r[a],e,n));return this}function Gs(t,e,n){var r=Ra(t),a=r.CustomEvent;typeof a=="function"?a=new a(e,n):(a=r.document.createEvent("Event"),n?(a.initEvent(e,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(e,!1,!1)),t.dispatchEvent(a)}function vu(t,e){return function(){return Gs(this,t,e)}}function wu(t,e){return function(){return Gs(this,t,e.apply(this,arguments))}}function Su(t,e){return this.each((typeof e=="function"?wu:vu)(t,e))}function*$u(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,i=r.length,s;a<i;++a)(s=r[a])&&(yield s)}var zs=[null];function Lt(t,e){this._groups=t,this._parents=e}function je(){return new Lt([[document.documentElement]],zs)}function ku(){return this}Lt.prototype=je.prototype={constructor:Lt,select:Yc,selectAll:Zc,selectChild:rd,selectChildren:od,filter:ld,data:fd,enter:cd,exit:bd,join:yd,merge:gd,selection:ku,order:vd,sort:wd,call:$d,nodes:kd,node:xd,size:_d,empty:Pd,each:Ad,attr:Ld,style:Od,property:Hd,classed:Gd,text:Xd,html:tu,raise:nu,lower:au,append:iu,insert:ou,remove:cu,clone:pu,datum:hu,on:gu,dispatch:Su,[Symbol.iterator]:$u};function Ks(t){return typeof t=="string"?new Lt([[document.querySelector(t)]],[document.documentElement]):new Lt([[t]],zs)}var xu=0;function xi(){this._="@"+(++xu).toString(36)}xi.prototype={constructor:xi,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function Ge(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function _n(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function de(){}var $e=.7,Fe=1/$e,Ce="\\s*([+-]?\\d+)\\s*",pn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",jt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",_u=/^#([0-9a-f]{3,8})$/,Pu=new RegExp(`^rgb\\(${Ce},${Ce},${Ce}\\)$`),Au=new RegExp(`^rgb\\(${jt},${jt},${jt}\\)$`),Mu=new RegExp(`^rgba\\(${Ce},${Ce},${Ce},${pn}\\)$`),Eu=new RegExp(`^rgba\\(${jt},${jt},${jt},${pn}\\)$`),Ru=new RegExp(`^hsl\\(${pn},${jt},${jt}\\)$`),Cu=new RegExp(`^hsla\\(${pn},${jt},${jt},${pn}\\)$`),_i={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Ge(de,oe,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:Pi,formatHex:Pi,formatHex8:Tu,formatHsl:Nu,formatRgb:Ai,toString:Ai});function Pi(){return this.rgb().formatHex()}function Tu(){return this.rgb().formatHex8()}function Nu(){return Ys(this).formatHsl()}function Ai(){return this.rgb().formatRgb()}function oe(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=_u.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?Mi(e):n===3?new kt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?Tn(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?Tn(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=Pu.exec(t))?new kt(e[1],e[2],e[3],1):(e=Au.exec(t))?new kt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=Mu.exec(t))?Tn(e[1],e[2],e[3],e[4]):(e=Eu.exec(t))?Tn(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Ru.exec(t))?Ci(e[1],e[2]/100,e[3]/100,1):(e=Cu.exec(t))?Ci(e[1],e[2]/100,e[3]/100,e[4]):_i.hasOwnProperty(t)?Mi(_i[t]):t==="transparent"?new kt(NaN,NaN,NaN,0):null}function Mi(t){return new kt(t>>16&255,t>>8&255,t&255,1)}function Tn(t,e,n,r){return r<=0&&(t=e=n=NaN),new kt(t,e,n,r)}function Ta(t){return t instanceof de||(t=oe(t)),t?(t=t.rgb(),new kt(t.r,t.g,t.b,t.opacity)):new kt}function Vn(t,e,n,r){return arguments.length===1?Ta(t):new kt(t,e,n,r??1)}function kt(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}Ge(kt,Vn,_n(de,{brighter(t){return t=t==null?Fe:Math.pow(Fe,t),new kt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?$e:Math.pow($e,t),new kt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new kt(ve(this.r),ve(this.g),ve(this.b),jn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ei,formatHex:Ei,formatHex8:Lu,formatRgb:Ri,toString:Ri}));function Ei(){return`#${ye(this.r)}${ye(this.g)}${ye(this.b)}`}function Lu(){return`#${ye(this.r)}${ye(this.g)}${ye(this.b)}${ye((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ri(){const t=jn(this.opacity);return`${t===1?"rgb(":"rgba("}${ve(this.r)}, ${ve(this.g)}, ${ve(this.b)}${t===1?")":`, ${t})`}`}function jn(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function ve(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function ye(t){return t=ve(t),(t<16?"0":"")+t.toString(16)}function Ci(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new Ot(t,e,n,r)}function Ys(t){if(t instanceof Ot)return new Ot(t.h,t.s,t.l,t.opacity);if(t instanceof de||(t=oe(t)),!t)return new Ot;if(t instanceof Ot)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,a=Math.min(e,n,r),i=Math.max(e,n,r),s=NaN,o=i-a,l=(i+a)/2;return o?(e===i?s=(n-r)/o+(n<r)*6:n===i?s=(r-e)/o+2:s=(e-n)/o+4,o/=l<.5?i+a:2-i-a,s*=60):o=l>0&&l<1?0:s,new Ot(s,o,l,t.opacity)}function Xs(t,e,n,r){return arguments.length===1?Ys(t):new Ot(t,e,n,r??1)}function Ot(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Ge(Ot,Xs,_n(de,{brighter(t){return t=t==null?Fe:Math.pow(Fe,t),new Ot(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?$e:Math.pow($e,t),new Ot(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,a=2*n-r;return new kt(kr(t>=240?t-240:t+120,a,r),kr(t,a,r),kr(t<120?t+240:t-120,a,r),this.opacity)},clamp(){return new Ot(Ti(this.h),Nn(this.s),Nn(this.l),jn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=jn(this.opacity);return`${t===1?"hsl(":"hsla("}${Ti(this.h)}, ${Nn(this.s)*100}%, ${Nn(this.l)*100}%${t===1?")":`, ${t})`}`}}));function Ti(t){return t=(t||0)%360,t<0?t+360:t}function Nn(t){return Math.max(0,Math.min(1,t||0))}function kr(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const Js=Math.PI/180,Qs=180/Math.PI,Gn=18,Zs=.96422,to=1,eo=.82521,no=4/29,Te=6/29,ro=3*Te*Te,Bu=Te*Te*Te;function ao(t){if(t instanceof Gt)return new Gt(t.l,t.a,t.b,t.opacity);if(t instanceof Jt)return oo(t);t instanceof kt||(t=Ta(t));var e=Ar(t.r),n=Ar(t.g),r=Ar(t.b),a=xr((.2225045*e+.7168786*n+.0606169*r)/to),i,s;return e===n&&n===r?i=s=a:(i=xr((.4360747*e+.3850649*n+.1430804*r)/Zs),s=xr((.0139322*e+.0971045*n+.7141733*r)/eo)),new Gt(116*a-16,500*(i-a),200*(a-s),t.opacity)}function io(t,e,n,r){return arguments.length===1?ao(t):new Gt(t,e,n,r??1)}function Gt(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}Ge(Gt,io,_n(de,{brighter(t){return new Gt(this.l+Gn*(t??1),this.a,this.b,this.opacity)},darker(t){return new Gt(this.l-Gn*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=Zs*_r(e),t=to*_r(t),n=eo*_r(n),new kt(Pr(3.1338561*e-1.6168667*t-.4906146*n),Pr(-.9787684*e+1.9161415*t+.033454*n),Pr(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function xr(t){return t>Bu?Math.pow(t,1/3):t/ro+no}function _r(t){return t>Te?t*t*t:ro*(t-no)}function Pr(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function Ar(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Du(t){if(t instanceof Jt)return new Jt(t.h,t.c,t.l,t.opacity);if(t instanceof Gt||(t=ao(t)),t.a===0&&t.b===0)return new Jt(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Qs;return new Jt(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function so(t,e,n,r){return arguments.length===1?Du(t):new Jt(t,e,n,r??1)}function Jt(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function oo(t){if(isNaN(t.h))return new Gt(t.l,0,0,t.opacity);var e=t.h*Js;return new Gt(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}Ge(Jt,so,_n(de,{brighter(t){return new Jt(this.h,this.c,this.l+Gn*(t??1),this.opacity)},darker(t){return new Jt(this.h,this.c,this.l-Gn*(t??1),this.opacity)},rgb(){return oo(this).rgb()}}));var lo=-.14861,Na=1.78277,La=-.29227,cr=-.90649,hn=1.97294,Ni=hn*cr,Li=hn*Na,Bi=Na*La-cr*lo;function Iu(t){if(t instanceof we)return new we(t.h,t.s,t.l,t.opacity);t instanceof kt||(t=Ta(t));var e=t.r/255,n=t.g/255,r=t.b/255,a=(Bi*r+Ni*e-Li*n)/(Bi+Ni-Li),i=r-a,s=(hn*(n-a)-La*i)/cr,o=Math.sqrt(s*s+i*i)/(hn*a*(1-a)),l=o?Math.atan2(s,i)*Qs-120:NaN;return new we(l<0?l+360:l,o,a,t.opacity)}function zn(t,e,n,r){return arguments.length===1?Iu(t):new we(t,e,n,r??1)}function we(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Ge(we,zn,_n(de,{brighter(t){return t=t==null?Fe:Math.pow(Fe,t),new we(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?$e:Math.pow($e,t),new we(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*Js,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),a=Math.sin(t);return new kt(255*(e+n*(lo*r+Na*a)),255*(e+n*(La*r+cr*a)),255*(e+n*(hn*r)),this.opacity)}}));var dr=t=>()=>t;function co(t,e){return function(n){return t+n*e}}function Ou(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Fu(t,e){var n=e-t;return n?co(t,n>180||n<-180?n-360*Math.round(n/360):n):dr(isNaN(t)?e:t)}function Uu(t){return(t=+t)==1?Ne:function(e,n){return n-e?Ou(e,n,t):dr(isNaN(e)?n:e)}}function Ne(t,e){var n=e-t;return n?co(t,n):dr(isNaN(t)?e:t)}var fn=(function t(e){var n=Uu(e);function r(a,i){var s=n((a=Vn(a)).r,(i=Vn(i)).r),o=n(a.g,i.g),l=n(a.b,i.b),c=Ne(a.opacity,i.opacity);return function(d){return a.r=s(d),a.g=o(d),a.b=l(d),a.opacity=c(d),a+""}}return r.gamma=t,r})(1);function uo(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),a;return function(i){for(a=0;a<n;++a)r[a]=t[a]*(1-i)+e[a]*i;return r}}function qu(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Hu(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,a=new Array(r),i=new Array(n),s;for(s=0;s<r;++s)a[s]=ur(t[s],e[s]);for(;s<n;++s)i[s]=e[s];return function(o){for(s=0;s<r;++s)i[s]=a[s](o);return i}}function po(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function Bt(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function ho(t,e){var n={},r={},a;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(a in e)a in t?n[a]=ur(t[a],e[a]):r[a]=e[a];return function(i){for(a in n)r[a]=n[a](i);return r}}var jr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Mr=new RegExp(jr.source,"g");function Wu(t){return function(){return t}}function Vu(t){return function(e){return t(e)+""}}function Ba(t,e){var n=jr.lastIndex=Mr.lastIndex=0,r,a,i,s=-1,o=[],l=[];for(t=t+"",e=e+"";(r=jr.exec(t))&&(a=Mr.exec(e));)(i=a.index)>n&&(i=e.slice(n,i),o[s]?o[s]+=i:o[++s]=i),(r=r[0])===(a=a[0])?o[s]?o[s]+=a:o[++s]=a:(o[++s]=null,l.push({i:s,x:Bt(r,a)})),n=Mr.lastIndex;return n<e.length&&(i=e.slice(n),o[s]?o[s]+=i:o[++s]=i),o.length<2?l[0]?Vu(l[0].x):Wu(e):(e=l.length,function(c){for(var d=0,p;d<e;++d)o[(p=l[d]).i]=p.x(c);return o.join("")})}function ur(t,e){var n=typeof e,r;return e==null||n==="boolean"?dr(e):(n==="number"?Bt:n==="string"?(r=oe(e))?(e=r,fn):Ba:e instanceof oe?fn:e instanceof Date?po:qu(e)?uo:Array.isArray(e)?Hu:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?ho:Bt)(t,e)}function fo(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var Di=180/Math.PI,Gr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function mo(t,e,n,r,a,i){var s,o,l;return(s=Math.sqrt(t*t+e*e))&&(t/=s,e/=s),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,s=-s),{translateX:a,translateY:i,rotate:Math.atan2(e,t)*Di,skewX:Math.atan(l)*Di,scaleX:s,scaleY:o}}var Ln;function ju(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?Gr:mo(e.a,e.b,e.c,e.d,e.e,e.f)}function Gu(t){return t==null||(Ln||(Ln=document.createElementNS("http://www.w3.org/2000/svg","g")),Ln.setAttribute("transform",t),!(t=Ln.transform.baseVal.consolidate()))?Gr:(t=t.matrix,mo(t.a,t.b,t.c,t.d,t.e,t.f))}function bo(t,e,n,r){function a(c){return c.length?c.pop()+" ":""}function i(c,d,p,f,u,y){if(c!==p||d!==f){var $=u.push("translate(",null,e,null,n);y.push({i:$-4,x:Bt(c,p)},{i:$-2,x:Bt(d,f)})}else(p||f)&&u.push("translate("+p+e+f+n)}function s(c,d,p,f){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),f.push({i:p.push(a(p)+"rotate(",null,r)-2,x:Bt(c,d)})):d&&p.push(a(p)+"rotate("+d+r)}function o(c,d,p,f){c!==d?f.push({i:p.push(a(p)+"skewX(",null,r)-2,x:Bt(c,d)}):d&&p.push(a(p)+"skewX("+d+r)}function l(c,d,p,f,u,y){if(c!==p||d!==f){var $=u.push(a(u)+"scale(",null,",",null,")");y.push({i:$-4,x:Bt(c,p)},{i:$-2,x:Bt(d,f)})}else(p!==1||f!==1)&&u.push(a(u)+"scale("+p+","+f+")")}return function(c,d){var p=[],f=[];return c=t(c),d=t(d),i(c.translateX,c.translateY,d.translateX,d.translateY,p,f),s(c.rotate,d.rotate,p,f),o(c.skewX,d.skewX,p,f),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,p,f),c=d=null,function(u){for(var y=-1,$=f.length,g;++y<$;)p[(g=f[y]).i]=g.x(u);return p.join("")}}}var yo=bo(ju,"px, ","px)","deg)"),go=bo(Gu,", ",")",")"),zu=1e-12;function Ii(t){return((t=Math.exp(t))+1/t)/2}function Ku(t){return((t=Math.exp(t))-1/t)/2}function Yu(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function a(i,s){var o=i[0],l=i[1],c=i[2],d=s[0],p=s[1],f=s[2],u=d-o,y=p-l,$=u*u+y*y,g,w;if($<zu)w=Math.log(f/c)/e,g=function(j){return[o+j*u,l+j*y,c*Math.exp(e*j*w)]};else{var k=Math.sqrt($),v=(f*f-c*c+r*$)/(2*c*n*k),A=(f*f-c*c-r*$)/(2*f*n*k),P=Math.log(Math.sqrt(v*v+1)-v),N=Math.log(Math.sqrt(A*A+1)-A);w=(N-P)/e,g=function(j){var M=j*w,C=Ii(P),D=c/(n*k)*(C*Yu(e*M+P)-Ku(P));return[o+D*u,l+D*y,c*C/Ii(e*M+P)]}}return g.duration=Math.abs(w)*1e3*e/Math.SQRT2,g}return a.rho=function(i){var s=Math.max(.001,+i),o=s*s,l=o*o;return t(s,o,l)},a})(Math.SQRT2,2,4);function vo(t){return(function e(n){n=+n;function r(a,i){var s=t((a=zn(a)).h,(i=zn(i)).h),o=Ne(a.s,i.s),l=Ne(a.l,i.l),c=Ne(a.opacity,i.opacity);return function(d){return a.h=s(d),a.s=o(d),a.l=l(Math.pow(d,n)),a.opacity=c(d),a+""}}return r.gamma=e,r})(1)}vo(Fu);vo(Ne);var Ue=0,Qe=0,Xe=0,wo=1e3,Kn,Ze,Yn=0,ke=0,pr=0,mn=typeof performance=="object"&&performance.now?performance:Date,So=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function hr(){return ke||(So(Xu),ke=mn.now()+pr)}function Xu(){ke=0}function Xn(){this._call=this._time=this._next=null}Xn.prototype=Da.prototype={constructor:Xn,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?hr():+n)+(e==null?0:+e),!this._next&&Ze!==this&&(Ze?Ze._next=this:Kn=this,Ze=this),this._call=t,this._time=n,zr()},stop:function(){this._call&&(this._call=null,this._time=1/0,zr())}};function Da(t,e,n){var r=new Xn;return r.restart(t,e,n),r}function $o(){hr(),++Ue;for(var t=Kn,e;t;)(e=ke-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Ue}function Oi(){ke=(Yn=mn.now())+pr,Ue=Qe=0;try{$o()}finally{Ue=0,Qu(),ke=0}}function Ju(){var t=mn.now(),e=t-Yn;e>wo&&(pr-=e,Yn=t)}function Qu(){for(var t,e=Kn,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:Kn=n);Ze=t,zr(r)}function zr(t){if(!Ue){Qe&&(Qe=clearTimeout(Qe));var e=t-ke;e>24?(t<1/0&&(Qe=setTimeout(Oi,Math.ceil(t-mn.now()-pr)+1)),Xe&&(Xe=clearInterval(Xe))):(Xe||(Yn=mn.now(),Xe=setInterval(Ju,wo)),Ue=1,So(Oi))}}function Kr(t,e,n){var r=new Xn;return e=e==null?0:+e,r.restart(a=>{r.stop(),t(a+e)},e,n),r}function Yr(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var Ia=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(Ia);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(Ia);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(Ia);function Jn(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var Oa=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(Oa);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(Oa);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(Oa);var qe=2*Math.PI,Fa=1,Ua=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=qe);function a(i){return e*Jn(- --i)*Math.sin((r-i)/n)}return a.amplitude=function(i){return t(i,n*qe)},a.period=function(i){return t(e,i)},a})(Fa,Ua);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=qe);function a(i){return 1-e*Jn(i=+i)*Math.sin((i+r)/n)}return a.amplitude=function(i){return t(i,n*qe)},a.period=function(i){return t(e,i)},a})(Fa,Ua);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=qe);function a(i){return((i=i*2-1)<0?e*Jn(-i)*Math.sin((r-i)/n):2-e*Jn(i)*Math.sin((r+i)/n))/2}return a.amplitude=function(i){return t(i,n*qe)},a.period=function(i){return t(e,i)},a})(Fa,Ua);var Zu=Pa("start","end","cancel","interrupt"),tp=[],ko=0,Fi=1,Xr=2,On=3,Ui=4,Jr=5,Fn=6;function fr(t,e,n,r,a,i){var s=t.__transition;if(!s)t.__transition={};else if(n in s)return;ep(t,n,{name:e,index:r,group:a,on:Zu,tween:tp,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:ko})}function qa(t,e){var n=Ht(t,e);if(n.state>ko)throw new Error("too late; already scheduled");return n}function zt(t,e){var n=Ht(t,e);if(n.state>On)throw new Error("too late; already running");return n}function Ht(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function ep(t,e,n){var r=t.__transition,a;r[e]=n,n.timer=Da(i,0,n.time);function i(c){n.state=Fi,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,p,f,u;if(n.state!==Fi)return l();for(d in r)if(u=r[d],u.name===n.name){if(u.state===On)return Kr(s);u.state===Ui?(u.state=Fn,u.timer.stop(),u.on.call("interrupt",t,t.__data__,u.index,u.group),delete r[d]):+d<e&&(u.state=Fn,u.timer.stop(),u.on.call("cancel",t,t.__data__,u.index,u.group),delete r[d])}if(Kr(function(){n.state===On&&(n.state=Ui,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Xr,n.on.call("start",t,t.__data__,n.index,n.group),n.state===Xr){for(n.state=On,a=new Array(f=n.tween.length),d=0,p=-1;d<f;++d)(u=n.tween[d].value.call(t,t.__data__,n.index,n.group))&&(a[++p]=u);a.length=p+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Jr,1),p=-1,f=a.length;++p<f;)a[p].call(t,d);n.state===Jr&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Fn,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function xo(t,e){var n=t.__transition,r,a,i=!0,s;if(n){e=e==null?null:e+"";for(s in n){if((r=n[s]).name!==e){i=!1;continue}a=r.state>Xr&&r.state<Jr,r.state=Fn,r.timer.stop(),r.on.call(a?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[s]}i&&delete t.__transition}}function np(t){return this.each(function(){xo(this,t)})}function rp(t,e){var n,r;return function(){var a=zt(this,t),i=a.tween;if(i!==n){r=n=i;for(var s=0,o=r.length;s<o;++s)if(r[s].name===e){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function ap(t,e,n){var r,a;if(typeof n!="function")throw new Error;return function(){var i=zt(this,t),s=i.tween;if(s!==r){a=(r=s).slice();for(var o={name:e,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===e){a[l]=o;break}l===c&&a.push(o)}i.tween=a}}function ip(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=Ht(this.node(),n).tween,a=0,i=r.length,s;a<i;++a)if((s=r[a]).name===t)return s.value;return null}return this.each((e==null?rp:ap)(n,t,e))}function Ha(t,e,n){var r=t._id;return t.each(function(){var a=zt(this,r);(a.value||(a.value={}))[e]=n.apply(this,arguments)}),function(a){return Ht(a,r).value[e]}}function _o(t,e){var n;return(typeof e=="number"?Bt:e instanceof oe?fn:(n=oe(e))?(e=n,fn):Ba)(t,e)}function sp(t){return function(){this.removeAttribute(t)}}function op(t){return function(){this.removeAttributeNS(t.space,t.local)}}function lp(t,e,n){var r,a=n+"",i;return function(){var s=this.getAttribute(t);return s===a?null:s===r?i:i=e(r=s,n)}}function cp(t,e,n){var r,a=n+"",i;return function(){var s=this.getAttributeNS(t.space,t.local);return s===a?null:s===r?i:i=e(r=s,n)}}function dp(t,e,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(t):(s=this.getAttribute(t),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o)))}}function up(t,e,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(s=this.getAttributeNS(t.space,t.local),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o)))}}function pp(t,e){var n=xn(t),r=n==="transform"?go:_o;return this.attrTween(t,typeof e=="function"?(n.local?up:dp)(n,r,Ha(this,"attr."+t,e)):e==null?(n.local?op:sp)(n):(n.local?cp:lp)(n,r,e))}function hp(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function fp(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function mp(t,e){var n,r;function a(){var i=e.apply(this,arguments);return i!==r&&(n=(r=i)&&fp(t,i)),n}return a._value=e,a}function bp(t,e){var n,r;function a(){var i=e.apply(this,arguments);return i!==r&&(n=(r=i)&&hp(t,i)),n}return a._value=e,a}function yp(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=xn(t);return this.tween(n,(r.local?mp:bp)(r,e))}function gp(t,e){return function(){qa(this,t).delay=+e.apply(this,arguments)}}function vp(t,e){return e=+e,function(){qa(this,t).delay=e}}function wp(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?gp:vp)(e,t)):Ht(this.node(),e).delay}function Sp(t,e){return function(){zt(this,t).duration=+e.apply(this,arguments)}}function $p(t,e){return e=+e,function(){zt(this,t).duration=e}}function kp(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Sp:$p)(e,t)):Ht(this.node(),e).duration}function xp(t,e){if(typeof e!="function")throw new Error;return function(){zt(this,t).ease=e}}function _p(t){var e=this._id;return arguments.length?this.each(xp(e,t)):Ht(this.node(),e).ease}function Pp(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;zt(this,t).ease=n}}function Ap(t){if(typeof t!="function")throw new Error;return this.each(Pp(this._id,t))}function Mp(t){typeof t!="function"&&(t=Ea(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&t.call(l,l.__data__,c,i)&&o.push(l);return new Qt(r,this._parents,this._name,this._id)}function Ep(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,a=n.length,i=Math.min(r,a),s=new Array(r),o=0;o<i;++o)for(var l=e[o],c=n[o],d=l.length,p=s[o]=new Array(d),f,u=0;u<d;++u)(f=l[u]||c[u])&&(p[u]=f);for(;o<r;++o)s[o]=e[o];return new Qt(s,this._parents,this._name,this._id)}function Rp(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function Cp(t,e,n){var r,a,i=Rp(e)?qa:zt;return function(){var s=i(this,t),o=s.on;o!==r&&(a=(r=o).copy()).on(e,n),s.on=a}}function Tp(t,e){var n=this._id;return arguments.length<2?Ht(this.node(),n).on.on(t):this.each(Cp(n,t,e))}function Np(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function Lp(){return this.on("end.remove",Np(this._id))}function Bp(t){var e=this._name,n=this._id;typeof t!="function"&&(t=lr(t));for(var r=this._groups,a=r.length,i=new Array(a),s=0;s<a;++s)for(var o=r[s],l=o.length,c=i[s]=new Array(l),d,p,f=0;f<l;++f)(d=o[f])&&(p=t.call(d,d.__data__,f,o))&&("__data__"in d&&(p.__data__=d.__data__),c[f]=p,fr(c[f],e,n,f,c,Ht(d,n)));return new Qt(i,this._parents,e,n)}function Dp(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Ma(t));for(var r=this._groups,a=r.length,i=[],s=[],o=0;o<a;++o)for(var l=r[o],c=l.length,d,p=0;p<c;++p)if(d=l[p]){for(var f=t.call(d,d.__data__,p,l),u,y=Ht(d,n),$=0,g=f.length;$<g;++$)(u=f[$])&&fr(u,e,n,$,f,y);i.push(f),s.push(d)}return new Qt(i,s,e,n)}var Ip=je.prototype.constructor;function Op(){return new Ip(this._groups,this._parents)}function Fp(t,e){var n,r,a;return function(){var i=Se(this,t),s=(this.style.removeProperty(t),Se(this,t));return i===s?null:i===n&&s===r?a:a=e(n=i,r=s)}}function Po(t){return function(){this.style.removeProperty(t)}}function Up(t,e,n){var r,a=n+"",i;return function(){var s=Se(this,t);return s===a?null:s===r?i:i=e(r=s,n)}}function qp(t,e,n){var r,a,i;return function(){var s=Se(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),Se(this,t))),s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o))}}function Hp(t,e){var n,r,a,i="style."+e,s="end."+i,o;return function(){var l=zt(this,t),c=l.on,d=l.value[i]==null?o||(o=Po(e)):void 0;(c!==n||a!==d)&&(r=(n=c).copy()).on(s,a=d),l.on=r}}function Wp(t,e,n){var r=(t+="")=="transform"?yo:_o;return e==null?this.styleTween(t,Fp(t,r)).on("end.style."+t,Po(t)):typeof e=="function"?this.styleTween(t,qp(t,r,Ha(this,"style."+t,e))).each(Hp(this._id,t)):this.styleTween(t,Up(t,r,e),n).on("end.style."+t,null)}function Vp(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function jp(t,e,n){var r,a;function i(){var s=e.apply(this,arguments);return s!==a&&(r=(a=s)&&Vp(t,s,n)),r}return i._value=e,i}function Gp(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,jp(t,e,n??""))}function zp(t){return function(){this.textContent=t}}function Kp(t){return function(){var e=t(this);this.textContent=e??""}}function Yp(t){return this.tween("text",typeof t=="function"?Kp(Ha(this,"text",t)):zp(t==null?"":t+""))}function Xp(t){return function(e){this.textContent=t.call(this,e)}}function Jp(t){var e,n;function r(){var a=t.apply(this,arguments);return a!==n&&(e=(n=a)&&Xp(a)),e}return r._value=t,r}function Qp(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,Jp(t))}function Zp(){for(var t=this._name,e=this._id,n=Ao(),r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var d=Ht(l,e);fr(l,t,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Qt(r,this._parents,t,n)}function th(){var t,e,n=this,r=n._id,a=n.size();return new Promise(function(i,s){var o={value:s},l={value:function(){--a===0&&i()}};n.each(function(){var c=zt(this,r),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),a===0&&i()})}var eh=0;function Qt(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function Ao(){return++eh}var Kt=je.prototype;Qt.prototype={constructor:Qt,select:Bp,selectAll:Dp,selectChild:Kt.selectChild,selectChildren:Kt.selectChildren,filter:Mp,merge:Ep,selection:Op,transition:Zp,call:Kt.call,nodes:Kt.nodes,node:Kt.node,size:Kt.size,empty:Kt.empty,each:Kt.each,on:Tp,attr:pp,attrTween:yp,style:Wp,styleTween:Gp,text:Yp,textTween:Qp,remove:Lp,tween:ip,delay:wp,duration:kp,ease:_p,easeVarying:Ap,end:th,[Symbol.iterator]:Kt[Symbol.iterator]};var nh={time:null,delay:0,duration:250,ease:Yr};function rh(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function ah(t){var e,n;t instanceof Qt?(e=t._id,t=t._name):(e=Ao(),(n=nh).time=hr(),t=t==null?null:t+"");for(var r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&fr(l,t,e,c,s,n||rh(l,e));return new Qt(r,this._parents,t,e)}je.prototype.interrupt=np;je.prototype.transition=ah;const tn=Math.PI,Qr=2*tn,me=1e-6,ih=Qr-me;function Mo(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function sh(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return Mo;const n=10**e;return function(r){this._+=r[0];for(let a=1,i=r.length;a<i;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function Eo(t,e,n,r){return t===n&&e===r}function oh(t){const e=Math.floor(t);if(!(e<=15))return Eo;const n=10**e,r=function(a){return Math.round(a*n)};return function(a,i,s,o){return r(a)===r(s)&&r(i)===r(o)}}class Ro{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?Mo:sh(e),this._equal=e==null?Eo:oh(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,a){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(e,n,r,a,i,s){this._append`C${+e},${+n},${+r},${+a},${this._x1=+i},${this._y1=+s}`}arcTo(e,n,r,a,i){if(e=+e,n=+n,r=+r,a=+a,i=+i,i<0)throw new Error(`negative radius: ${i}`);let s=this._x1,o=this._y1,l=r-e,c=a-n,d=s-e,p=o-n,f=d*d+p*p;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(f>me)if(!(Math.abs(p*l-c*d)>me)||!i)this._append`L${this._x1=e},${this._y1=n}`;else{let u=r-s,y=a-o,$=l*l+c*c,g=u*u+y*y,w=Math.sqrt($),k=Math.sqrt(f),v=i*Math.tan((tn-Math.acos(($+f-g)/(2*w*k)))/2),A=v/k,P=v/w;Math.abs(A-1)>me&&this._append`L${e+A*d},${n+A*p}`,this._append`A${i},${i},0,0,${+(p*u>d*y)},${this._x1=e+P*l},${this._y1=n+P*c}`}}arc(e,n,r,a,i,s){if(e=+e,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=e+o,d=n+l,p=1^s,f=s?a-i:i-a;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>me||Math.abs(this._y1-d)>me)&&this._append`L${c},${d}`,!!r){if(f<0&&(f=f%Qr+Qr),f>ih)this._append`A${r},${r},0,1,${p},${e-o},${n-l}A${r},${r},0,1,${p},${this._x1=c},${this._y1=d}`;else if(f>me){const u=e+r*Math.cos(i),y=n+r*Math.sin(i);if(f>=tn&&this._equal(c,d,u,y)){f/=2;let $=a+f;this._append`A${r},${r},0,${+(f>=tn)},${p},${e+r*Math.cos($)},${n+r*Math.sin($)}`}this._append`A${r},${r},0,${+(f>=tn)},${p},${this._x1=u},${this._y1=y}`}}}rect(e,n,r,a){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function lh(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Qn(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function He(t){return t=Qn(Math.abs(t)),t?t[1]:NaN}function ch(t,e){return function(n,r){for(var a=n.length,i=[],s=0,o=t[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),i.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=t[s=(s+1)%t.length];return i.reverse().join(e)}}function dh(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var uh=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function bn(t){if(!(e=uh.exec(t)))throw new Error("invalid format: "+t);var e;return new mr({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}bn.prototype=mr.prototype;function mr(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}mr.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function ph(t){t:for(var e=t.length,n=1,r=-1,a;n<e;++n)switch(t[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(a+1):t}var Zn;function hh(t,e){var n=Qn(t,e);if(!n)return Zn=void 0,t.toPrecision(e);var r=n[0],a=n[1],i=a-(Zn=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,s=r.length;return i===s?r:i>s?r+new Array(i-s+1).join("0"):i>0?r.slice(0,i)+"."+r.slice(i):"0."+new Array(1-i).join("0")+Qn(t,Math.max(0,e+i-1))[0]}function qi(t,e){var n=Qn(t,e);if(!n)return t+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var Hi={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:lh,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>qi(t*100,e),r:qi,s:hh,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function Wi(t){return t}var Vi=Array.prototype.map,ji=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Co(t){var e=t.grouping===void 0||t.thousands===void 0?Wi:ch(Vi.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",a=t.decimal===void 0?".":t.decimal+"",i=t.numerals===void 0?Wi:dh(Vi.call(t.numerals,String)),s=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(p,f){p=bn(p);var u=p.fill,y=p.align,$=p.sign,g=p.symbol,w=p.zero,k=p.width,v=p.comma,A=p.precision,P=p.trim,N=p.type;N==="n"?(v=!0,N="g"):Hi[N]||(A===void 0&&(A=12),P=!0,N="g"),(w||u==="0"&&y==="=")&&(w=!0,u="0",y="=");var j=(f&&f.prefix!==void 0?f.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(N)?"0"+N.toLowerCase():""),M=(g==="$"?r:/[%p]/.test(N)?s:"")+(f&&f.suffix!==void 0?f.suffix:""),C=Hi[N],D=/[defgprs%]/.test(N);A=A===void 0?6:/[gprs]/.test(N)?Math.max(1,Math.min(21,A)):Math.max(0,Math.min(20,A));function H(_){var q=j,rt=M,E,B,L;if(N==="c")rt=C(_)+rt,_="";else{_=+_;var nt=_<0||1/_<0;if(_=isNaN(_)?l:C(Math.abs(_),A),P&&(_=ph(_)),nt&&+_==0&&$!=="+"&&(nt=!1),q=(nt?$==="("?$:o:$==="-"||$==="("?"":$)+q,rt=(N==="s"&&!isNaN(_)&&Zn!==void 0?ji[8+Zn/3]:"")+rt+(nt&&$==="("?")":""),D){for(E=-1,B=_.length;++E<B;)if(L=_.charCodeAt(E),48>L||L>57){rt=(L===46?a+_.slice(E+1):_.slice(E))+rt,_=_.slice(0,E);break}}}v&&!w&&(_=e(_,1/0));var it=q.length+_.length+rt.length,b=it<k?new Array(k-it+1).join(u):"";switch(v&&w&&(_=e(b+_,b.length?k-rt.length:1/0),b=""),y){case"<":_=q+_+rt+b;break;case"=":_=q+b+_+rt;break;case"^":_=b.slice(0,it=b.length>>1)+q+_+rt+b.slice(it);break;default:_=b+q+_+rt;break}return i(_)}return H.toString=function(){return p+""},H}function d(p,f){var u=Math.max(-8,Math.min(8,Math.floor(He(f)/3)))*3,y=Math.pow(10,-u),$=c((p=bn(p),p.type="f",p),{suffix:ji[8+u/3]});return function(g){return $(y*g)}}return{format:c,formatPrefix:d}}var Bn,Wa,Va;To({thousands:",",grouping:[3],currency:["$",""]});function To(t){return Bn=Co(t),Wa=Bn.format,Va=Bn.formatPrefix,Bn}function No(t){return Math.max(0,-He(Math.abs(t)))}function Lo(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(He(e)/3)))*3-He(Math.abs(t)))}function Bo(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,He(e)-He(t))+1}function ja(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const Zr=Symbol("implicit");function Ga(){var t=new Hr,e=[],n=[],r=Zr;function a(i){let s=t.get(i);if(s===void 0){if(r!==Zr)return r;t.set(i,s=e.push(i)-1)}return n[s%n.length]}return a.domain=function(i){if(!arguments.length)return e.slice();e=[],t=new Hr;for(const s of i)t.has(s)||t.set(s,e.push(s)-1);return a},a.range=function(i){return arguments.length?(n=Array.from(i),a):n.slice()},a.unknown=function(i){return arguments.length?(r=i,a):r},a.copy=function(){return Ga(e,n).unknown(r)},ja.apply(a,arguments),a}function za(){var t=Ga().unknown(void 0),e=t.domain,n=t.range,r=0,a=1,i,s,o=!1,l=0,c=0,d=.5;delete t.unknown;function p(){var f=e().length,u=a<r,y=u?a:r,$=u?r:a;i=($-y)/Math.max(1,f-l+c*2),o&&(i=Math.floor(i)),y+=($-y-i*(f-l))*d,s=i*(1-l),o&&(y=Math.round(y),s=Math.round(s));var g=Os(f).map(function(w){return y+i*w});return n(u?g.reverse():g)}return t.domain=function(f){return arguments.length?(e(f),p()):e()},t.range=function(f){return arguments.length?([r,a]=f,r=+r,a=+a,p()):[r,a]},t.rangeRound=function(f){return[r,a]=f,r=+r,a=+a,o=!0,p()},t.bandwidth=function(){return s},t.step=function(){return i},t.round=function(f){return arguments.length?(o=!!f,p()):o},t.padding=function(f){return arguments.length?(l=Math.min(1,c=+f),p()):l},t.paddingInner=function(f){return arguments.length?(l=Math.min(1,f),p()):l},t.paddingOuter=function(f){return arguments.length?(c=+f,p()):c},t.align=function(f){return arguments.length?(d=Math.max(0,Math.min(1,f)),p()):d},t.copy=function(){return za(e(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(d)},ja.apply(p(),arguments)}function Do(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return Do(e())},t}function ta(){return Do(za.apply(null,arguments).paddingInner(1))}function fh(t){return function(){return t}}function mh(t){return+t}var Gi=[0,1];function Me(t){return t}function ea(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:fh(isNaN(e)?NaN:.5)}function bh(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function yh(t,e,n){var r=t[0],a=t[1],i=e[0],s=e[1];return a<r?(r=ea(a,r),i=n(s,i)):(r=ea(r,a),i=n(i,s)),function(o){return i(r(o))}}function gh(t,e,n){var r=Math.min(t.length,e.length)-1,a=new Array(r),i=new Array(r),s=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++s<r;)a[s]=ea(t[s],t[s+1]),i[s]=n(e[s],e[s+1]);return function(o){var l=qr(t,o,1,r)-1;return i[l](a[l](o))}}function vh(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function wh(){var t=Gi,e=Gi,n=ur,r,a,i,s=Me,o,l,c;function d(){var f=Math.min(t.length,e.length);return s!==Me&&(s=bh(t[0],t[f-1])),o=f>2?gh:yh,l=c=null,p}function p(f){return f==null||isNaN(f=+f)?i:(l||(l=o(t.map(r),e,n)))(r(s(f)))}return p.invert=function(f){return s(a((c||(c=o(e,t.map(r),Bt)))(f)))},p.domain=function(f){return arguments.length?(t=Array.from(f,mh),d()):t.slice()},p.range=function(f){return arguments.length?(e=Array.from(f),d()):e.slice()},p.rangeRound=function(f){return e=Array.from(f),n=fo,d()},p.clamp=function(f){return arguments.length?(s=f?!0:Me,d()):s!==Me},p.interpolate=function(f){return arguments.length?(n=f,d()):n},p.unknown=function(f){return arguments.length?(i=f,p):i},function(f,u){return r=f,a=u,d()}}function Sh(){return wh()(Me,Me)}function Io(t,e,n,r){var a=Is(t,e,n),i;switch(r=bn(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(i=Lo(a,s))&&(r.precision=i),Va(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(i=Bo(a,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=i-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(i=No(a))&&(r.precision=i-(r.type==="%")*2);break}}return Wa(r)}function $h(t){var e=t.domain;return t.ticks=function(n){var r=e();return Ds(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var a=e();return Io(a[0],a[a.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),a=0,i=r.length-1,s=r[a],o=r[i],l,c,d=10;for(o<s&&(c=s,s=o,o=c,c=a,a=i,i=c);d-- >0;){if(c=Hn(s,o,n),c===l)return r[a]=s,r[i]=o,e(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function Ka(){var t=Sh();return t.copy=function(){return vh(t,Ka())},ja.apply(t,arguments),$h(t)}function $t(t){return function(){return t}}const zi=1e-12;function Oo(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new Ro(e)}function Fo(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Uo(t){this._context=t}Uo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function Ya(t){return new Uo(t)}function qo(t){return t[0]}function Ho(t){return t[1]}function Xa(t,e){var n=$t(!0),r=null,a=Ya,i=null,s=Oo(o);t=typeof t=="function"?t:t===void 0?qo:$t(t),e=typeof e=="function"?e:e===void 0?Ho:$t(e);function o(l){var c,d=(l=Fo(l)).length,p,f=!1,u;for(r==null&&(i=a(u=s())),c=0;c<=d;++c)!(c<d&&n(p=l[c],c,l))===f&&((f=!f)?i.lineStart():i.lineEnd()),f&&i.point(+t(p,c,l),+e(p,c,l));if(u)return i=null,u+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:$t(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:$t(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:$t(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(i=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=i=null:i=a(r=l),o):r},o}function Wo(t,e,n){var r=null,a=$t(!0),i=null,s=Ya,o=null,l=Oo(c);t=typeof t=="function"?t:t===void 0?qo:$t(+t),e=typeof e=="function"?e:$t(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?Ho:$t(+n);function c(p){var f,u,y,$=(p=Fo(p)).length,g,w=!1,k,v=new Array($),A=new Array($);for(i==null&&(o=s(k=l())),f=0;f<=$;++f){if(!(f<$&&a(g=p[f],f,p))===w)if(w=!w)u=f,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),y=f-1;y>=u;--y)o.point(v[y],A[y]);o.lineEnd(),o.areaEnd()}w&&(v[f]=+t(g,f,p),A[f]=+e(g,f,p),o.point(r?+r(g,f,p):v[f],n?+n(g,f,p):A[f]))}if(k)return o=null,k+""||null}function d(){return Xa().defined(a).curve(s).context(i)}return c.x=function(p){return arguments.length?(t=typeof p=="function"?p:$t(+p),r=null,c):t},c.x0=function(p){return arguments.length?(t=typeof p=="function"?p:$t(+p),c):t},c.x1=function(p){return arguments.length?(r=p==null?null:typeof p=="function"?p:$t(+p),c):r},c.y=function(p){return arguments.length?(e=typeof p=="function"?p:$t(+p),n=null,c):e},c.y0=function(p){return arguments.length?(e=typeof p=="function"?p:$t(+p),c):e},c.y1=function(p){return arguments.length?(n=p==null?null:typeof p=="function"?p:$t(+p),c):n},c.lineX0=c.lineY0=function(){return d().x(t).y(e)},c.lineY1=function(){return d().x(t).y(n)},c.lineX1=function(){return d().x(r).y(e)},c.defined=function(p){return arguments.length?(a=typeof p=="function"?p:$t(!!p),c):a},c.curve=function(p){return arguments.length?(s=p,i!=null&&(o=s(i)),c):s},c.context=function(p){return arguments.length?(p==null?i=o=null:o=s(i=p),c):i},c}function tr(){}function Ki(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function Ja(t){this._context=t}Ja.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Ki(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Ki(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Vo(t,e){this._basis=new Ja(t),this._beta=e}Vo.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],a=e[0],i=t[n]-r,s=e[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*i),this._beta*e[o]+(1-this._beta)*(a+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new Ja(r):new Vo(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function er(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function Qa(t,e){this._context=t,this._k=(1-e)/6}Qa.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:er(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:er(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Qa(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Za(t,e){this._context=t,this._k=(1-e)/6}Za.prototype={areaStart:tr,areaEnd:tr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:er(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Za(r,e)}return n.tension=function(r){return t(+r)},n})(0);function ti(t,e){this._context=t,this._k=(1-e)/6}ti.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:er(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new ti(r,e)}return n.tension=function(r){return t(+r)},n})(0);function ei(t,e,n){var r=t._x1,a=t._y1,i=t._x2,s=t._y2;if(t._l01_a>zi){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,a=(a*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>zi){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,d=3*t._l23_a*(t._l23_a+t._l12_a);i=(i*c+t._x1*t._l23_2a-e*t._l12_2a)/d,s=(s*c+t._y1*t._l23_2a-n*t._l12_2a)/d}t._context.bezierCurveTo(r,a,i,s,t._x2,t._y2)}function jo(t,e){this._context=t,this._alpha=e}jo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:ei(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new jo(r,e):new Qa(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Go(t,e){this._context=t,this._alpha=e}Go.prototype={areaStart:tr,areaEnd:tr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:ei(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Go(r,e):new Za(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function zo(t,e){this._context=t,this._alpha=e}zo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:ei(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new zo(r,e):new ti(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Yi(t){return t<0?-1:1}function Xi(t,e,n){var r=t._x1-t._x0,a=e-t._x1,i=(t._y1-t._y0)/(r||a<0&&-0),s=(n-t._y1)/(a||r<0&&-0),o=(i*a+s*r)/(r+a);return(Yi(i)+Yi(s))*Math.min(Math.abs(i),Math.abs(s),.5*Math.abs(o))||0}function Ji(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function Er(t,e,n){var r=t._x0,a=t._y0,i=t._x1,s=t._y1,o=(i-r)/3;t._context.bezierCurveTo(r+o,a+o*e,i-o,s-o*n,i,s)}function nr(t){this._context=t}nr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Er(this,this._t0,Ji(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,Er(this,Ji(this,n=Xi(this,t,e)),n);break;default:Er(this,this._t0,n=Xi(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(nr.prototype).point=function(t,e){nr.prototype.point.call(this,e,t)};function na(t){return new nr(t)}function Ee(t,e,n){this.k=t,this.x=e,this.y=n}Ee.prototype={constructor:Ee,scale:function(t){return t===1?this:new Ee(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new Ee(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Ee.prototype;const kh=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:mr,InternMap:Hr,Path:Ro,ZoomTransform:Ee,area:Wo,ascending:an,axisLeft:Fs,bisect:qr,bisectRight:qr,bisector:_a,color:oe,creator:Aa,cubehelix:zn,curveLinear:Ya,curveMonotoneX:na,descending:Bs,dispatch:Pa,easeCubic:Yr,easeCubicInOut:Yr,get format(){return Wa},formatDefaultLocale:To,formatLocale:Co,get formatPrefix(){return Va},formatSpecifier:bn,hcl:so,hsl:Xs,interpolate:ur,interpolateDate:po,interpolateNumber:Bt,interpolateNumberArray:uo,interpolateObject:ho,interpolateRgb:fn,interpolateRound:fo,interpolateString:Ba,interpolateTransformCss:yo,interpolateTransformSvg:go,interrupt:xo,lab:io,line:Xa,matcher:Ea,namespace:xn,namespaces:Vr,now:hr,precisionFixed:No,precisionPrefix:Lo,precisionRound:Bo,range:Os,rgb:Vn,scaleBand:za,scaleImplicit:Zr,scaleLinear:Ka,scaleOrdinal:Ga,scalePoint:ta,select:Ks,selection:je,selector:lr,selectorAll:Ma,style:Se,tickFormat:Io,tickIncrement:Hn,tickStep:Is,ticks:Ds,timeout:Kr,timer:Da,timerFlush:$o,window:Ra},Symbol.toStringTag,{value:"Module"}));function he(t){const e=Number(t);return Number.isFinite(e)?e:0}function Qi(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),a=Number(e[3]||0),i=(e[4]||"").toUpperCase();return i==="PM"&&n<12&&(n+=12),i==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function xh(t){var p;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const f=e.toDate();return isNaN((p=f==null?void 0:f.getTime)==null?void 0:p.call(f))?null:f}if(typeof e.seconds=="number"){const f=new Date(e.seconds*1e3);return isNaN(f.getTime())?null:f}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),a=Qi(r),i=Qi(n),s=a||i||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const f=new Date(n);if(!isNaN(f.getTime()))return f}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(a.hh,a.mm,a.ss,0):!a&&!i&&d.setHours(9,0,0,0),d)}function Ft(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function yn(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Ko(t){if(!t)return null;const e=Ft(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=d=>{const p=String(d||"").trim().toUpperCase();if(!p)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(p))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(p))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(p)||n&&p.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(p)&&!/\bRDM\b/.test(p))return"LOSS";const f=p.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(f){const u=f[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!u||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(u)?"WIN":"LOSS"}return null},a=r(t.result);if(a)return a;const i=r(t.status||t.matchStatus);if(i)return i;const s=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=yn(t.ourScore),c=yn(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Yo(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,i=0,s=0,o=null;const l=[];e.forEach((v,A)=>{var j;const P=Ft(v);P==="LIVE"?n.LIVE++:P==="COMPLETED"?n.COMPLETED++:P==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const N=Ko(v);if(N==="WIN"?r++:N==="LOSS"?a++:N==="TIE"?i++:N==="NO_RESULT"&&s++,N==="WIN"||N==="LOSS"||N==="TIE"||N==="NO_RESULT"){const M=xh(v),C=(M==null?void 0:M.getTime())||Number(v.createdMs||0)||e.length-A,D=String(v.date||v.matchDate||"").trim();let H="";if(M&&!isNaN(M.getTime()))H=M.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(D)H=D;else if(v.updatedAt&&typeof v.updatedAt.toDate=="function"){const q=v.updatedAt.toDate();isNaN((j=q==null?void 0:q.getTime)==null?void 0:j.call(q))||(H=q.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(v.createdMs||0)>0&&(H=new Date(Number(v.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const _=N==="WIN"?"W":N==="LOSS"?"L":N==="TIE"?"T":"NR";l.push({code:_,outcome:N,ts:C,date:D,dateLabel:H||"Result logged",opponent:String(v.opponent||"Opponent").trim()||"Opponent",venue:String(v.venueName||v.venue||"").trim(),potm:String(v.potm||"").trim(),ourScore:String(v.ourScore||"").trim(),oppScore:String(v.oppScore||"").trim(),result:String(v.result||v.margin||v.note||"").trim()})}if(P==="COMPLETED"||P==="LIVE"){const M=yn(v.ourScore);M&&M.runs>=0&&String(v.ourScore||"").trim()&&(!o||M.runs>o.runs||M.runs===o.runs&&(M.wickets??99)<(o.wickets??99))&&(o={runs:M.runs,wickets:M.wickets,display:String(v.ourScore).trim(),opponent:v.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+a+i,p=d>0?d:c>s?c-s:0,f=p>0?Math.round(r/p*1e3)/10:null,u=f===null?"—":Number.isInteger(f)?`${f}%`:`${f.toFixed(1)}%`;l.sort((v,A)=>A.ts-v.ts);let y=0;for(const v of l)if(v.outcome!=="NO_RESULT")if(v.outcome==="WIN")y++;else break;const $=l.slice(0,5);let g=0,w=0;const k=[...l.slice(0,8)].reverse().map((v,A)=>{v.outcome==="WIN"?(g++,w++):(v.outcome==="LOSS"||v.outcome==="TIE")&&w++;const P=w>0?Math.round(g/w*1e3)/10:g>0?100:50;return{...v,index:A+1,runningWinPct:P}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:i,noResult:s,decided:d,winStreak:y,winPctNum:f,winPctText:u,highestScore:o,recentForm:$,recentTrend:k}}function Xo(t){const e=(t||[]).filter(i=>{const s=Ft(i);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(i.result||i.ourScore||i.oppScore||i.potm)});if(!e.length)return null;const n=e.find(i=>i.isBestMatch===!0||i.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(i.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const a=e.map((i,s)=>{const o=yn(i.ourScore),l=yn(i.oppScore),d=Ko(i)==="WIN",p=(o==null?void 0:o.runs)||0,f=(l==null?void 0:l.runs)||0,u=p+f,y=o&&l?Math.abs(p-f):null,$=y!==null&&y<=15,g=d&&y!==null&&y>=40;let w=0;d&&(w+=1e3),w+=u,$&&(w+=120),g&&(w+=80),i.potm&&(w+=60),i.batting&&(w+=40),i.bowling&&(w+=40);let k="Top Logged Match Result";return d&&$?k="Thriller Victory · Narrow Margin Contest":d&&g?k="Commanding RDM Victory":d&&p>0?k=`RDM Victory · ${p} Runs Scored`:i.potm?k=`Standout Performance · POTM ${x(i.potm)}`:u>0&&(k=`High-Scoring Match · ${u} Combined Runs`),{match:i,pts:w,reason:k,idx:s}}).sort((i,s)=>s.pts-i.pts||i.idx-s.idx)[0];return{match:a.match,reason:a.reason,completedCount:e.length}}function ni(t,e,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(t||[]).map(l=>{const c=(e||[]).filter(w=>w.playerId===l.id).reduce((w,k)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(A=>{w[A]=he(w[A])+he(k[A])}),w.highScore=Math.max(he(w.highScore),he(k.highScore)),w.strikeRate=Math.max(he(w.strikeRate),he(k.strikeRate));const v=he(k.economy);return v>0&&(w.economy=w.economy>0?Math.min(w.economy,v):v),k.bestBowling&&(w.bestBowling=k.bestBowling),w},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=a(l.name),p=a(l.id),f=(n||[]).filter(w=>{const k=a(w.potm);return k&&(d&&k.includes(d)||p&&k.includes(p))}).length,u=(r||[]).filter(w=>{if(!/player of the match|potm/i.test(`${w.title||""} ${w.detail||""}`))return!1;const k=a(w.playerName);return k&&(d&&k.includes(d)||p&&k.includes(p))}).length,y=Math.max(f,u),$=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+y*30,g=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||y>0;return{p:l,s:c,potmCount:y,mvpPoints:$,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Jo(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const i=e.find(o=>r(o.id)===a||r(o.name)===a);if(i)return i;const s=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function gn(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${h(e)}" aria-label="${h(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${h(String(t))}×</span>`:""}</span>`}function ri(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${h(t)}</span>`}function vn(t,e=""){const n=la(t,e),r=n===e||n===V.logoPath;return{src:n,isCrest:r}}function _h(t,e){if(!t||!kh)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=Ks(t);r.selectAll("svg.matchTrendSvg").remove();const a=680,i=168,s={top:20,right:24,bottom:32,left:42},o=a-s.left-s.right,l=i-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${i}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),p="rdmTrendAreaGrad",f=d.append("linearGradient").attr("id",p).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");f.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),f.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),f.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const u=c.append("g").attr("transform",`translate(${s.left},${s.top})`),y=Ka().domain([0,100]).range([l,0]);u.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",E=>E===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",E=>y(E)).attr("y2",E=>y(E));const $=Fs(y).tickValues([0,50,100]).tickFormat(E=>`${E}%`).tickSize(0).tickPadding(8);if(u.append("g").attr("class","rdmD3Axis").call($).select(".domain").remove(),!n.length){const E=["M1","M2","M3","M4","M5"],B=ta().domain(E).range([28,o-28]);u.selectAll("text.rdmD3XLabel").data(E).join("text").attr("class","rdmD3XLabel").attr("x",L=>B(L)).attr("y",l+20).attr("text-anchor","middle").text(L=>L),u.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",y(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const w=n.map((E,B)=>B),k=ta().domain(w).range(n.length===1?[o/2,o/2]:[30,o-30]),v=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),A=E=>E.code==="W"?l*.86:E.code==="T"?l*.52:E.code==="NR"?l*.36:l*.24,P=E=>E.code==="W"?"is-win":E.code==="L"?"is-loss":E.code==="T"?"is-tie":"is-nr";if(u.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",E=>`rdmD3Stem ${P(E)}`).attr("x",(E,B)=>k(B)-v/2).attr("y",E=>l-A(E)).attr("width",v).attr("height",E=>A(E)).attr("rx",5),n.length>1){const E=Wo().x((L,nt)=>k(nt)).y0(l).y1(L=>y(L.runningWinPct)).curve(na);u.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${p})`).attr("d",E);const B=Xa().x((L,nt)=>k(nt)).y(L=>y(L.runningWinPct)).curve(na);u.append("path").datum(n).attr("class","rdmD3Line").attr("d",B)}const N=E=>{const B=x(E||"Opp");return B.length>10?B.slice(0,9)+"…":B};u.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(E,B)=>`rdmD3XLabel${B===n.length-1?" is-latest":""}`).attr("x",(E,B)=>k(B)).attr("y",l+20).attr("text-anchor","middle").text((E,B)=>`M${B+1} · ${N(E.opponent)}`);const j=u.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),M=t.querySelector(".matchTrendTooltip"),C=E=>{if(u.selectAll("rect.rdmD3Stem").classed("is-hovered",(B,L)=>L===E),u.selectAll("g.rdmD3Node").classed("is-hovered",(B,L)=>L===E),E>=0&&E<n.length){const B=k(E);j.attr("x1",B).attr("x2",B).style("opacity",1)}else j.style("opacity",0)},D=(E,B)=>{if(!M)return;C(B);const L=x(E.opponent||"Opponent"),nt=E.dateLabel||E.date||"Result logged",it=E.venue?x(E.venue):"",b=E.ourScore||E.oppScore?`RDM ${E.ourScore||"—"} vs ${E.oppScore||"—"}`:"",F=E.code==="W"?"WIN":E.code==="L"?"LOSS":E.code==="T"?"TIE":"NR",O=E.result?x(E.result):E.code==="W"?"RDM Won":E.code==="L"?"RDM Lost":E.code==="T"?"Match Tied":"No Result",X=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${h(L)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${h(nt)}</strong></div>`];it&&X.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${h(it)}</strong></div>`),b&&X.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${h(b)}</strong></div>`);const Y=E.potm?`<span>POTM: <b>${h(x(E.potm))}</b></span>`:"";M.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${P(E)}">${h(F)}</b><span class="matchTrendTipMatchNum">Match ${B+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${X.join("")}</div><div class="matchTrendTipMeta">${h(O)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${h(String(E.runningWinPct))}%</b></span>${Y}</div>`,M.hidden=!1;const J=(s.left+k(B))/a*100,U=(s.top+y(E.runningWinPct))/i*100,tt=U<50;M.classList.toggle("is-below",tt),M.style.left=`${Math.min(78,Math.max(22,J))}%`,M.style.top=tt?`${Math.min(84,U+11)}%`:`${Math.max(14,U-9)}%`},H=()=>{C(-1),M&&(M.hidden=!0,M.classList.remove("is-below"))},_=n.length>1?(o-60)/(n.length-1):o,q=n.length>1?Math.max(44,_):o;u.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(E,B)=>k(B)-q/2).attr("y",0).attr("width",q).attr("height",l).on("mouseenter",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const L=n.indexOf(B);M&&!M.hidden&&M.dataset.activeIdx===String(L)?(H(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(L)),D(B,L))});const rt=u.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(E,B)=>`rdmD3Node ${P(E)}${B===n.length-1?" is-latest":""}`).attr("transform",(E,B)=>`translate(${k(B)},${y(E.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(E,B)=>`Match ${B+1}, Opponent ${x(E.opponent)}, Date ${E.dateLabel||"logged date"}, Result ${E.code}, running win rate ${E.runningWinPct}%`);rt.append("circle").attr("class","rdmD3Hit").attr("r",16),rt.append("circle").attr("class","rdmD3Dot").attr("r",(E,B)=>B===n.length-1?7:5.5),rt.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(E=>E.code),rt.on("mouseenter focus",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const L=n.indexOf(B);M&&!M.hidden&&M.dataset.activeIdx===String(L)?(H(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(L)),D(B,L))}).on("blur",()=>{M&&delete M.dataset.activeIdx,H()}),c.on("mouseleave",()=>{M&&delete M.dataset.activeIdx,H()})}const Qo=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function ot(t,e=""){return String(t??e).trim()}function G(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function Ph(t=""){return String(t||"").replace(Qo,"").trim()}function Dt(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function ra(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function aa(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function qt(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function Pn(t){return t==="R"?"O":"R"}function xe(t){return JSON.parse(JSON.stringify(t))}function Zi(t="",e="",n=0,r=0){const a=aa(t,n),i=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:ra(e),x:{wd:i,nb:0,b:0,lb:0,p:0}}}function ts(t){return!t||!t.n?null:{n:ot(t.n),r:G(t.r),b:G(t.b),f4:G(t.f4),f6:G(t.f6),out:ot(t.out,"not out")}}function es(t){return!t||!t.n?null:{n:ot(t.n),b:G(t.b),m:G(t.m),r:G(t.r),w:G(t.w)}}function Ah(t){return!t||typeof t!="object"?null:{i:G(t.i,1)===2?2:1,k:qt(t.k||"R"),w:Math.max(1,G(t.w,1)),b1:ot(t.b1,"Batter 1"),b2:ot(t.b2,"Batter 2"),r:Math.max(0,G(t.r)),b:Math.max(0,G(t.b))}}function Mh(t){return!t||typeof t!="object"?null:{i:G(t.i,1)===2?2:1,k:qt(t.k||"R"),o:Math.max(1,G(t.o,1)),b:ot(t.b,"Bowler"),r:Math.max(0,G(t.r)),w:Math.max(0,G(t.w)),m:t.m?1:0,t:Math.max(0,G(t.t)),wt:Math.max(0,G(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function ia(t={},e={}){const n=Math.max(1,Math.min(50,G(e.oversLimit??t.overs,20)||20)),r=ot(t.opponent,"Opponent");let a=ot(e.battingSide);const i=ot(e.tossWinner??t.tossWinner).toUpperCase(),s=ot(e.tossDecision??t.tossDecision).toUpperCase();a||(i==="RDM"&&(s==="BOWL"||s==="BOWLING")||(i==="OPPONENT"||i==="OPP")&&(s==="BAT"||s==="BATTING")?a="OPP":a="RDM");const o=qt(a),l=Zi(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=Zi(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),d=G(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,p=G(e.target,d===2?o==="R"?c.r+1:l.r+1:0),f=ot(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),u=ot(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),y=ot(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),$={R:[],O:[]},g={R:[],O:[]};f&&$[o].push({n:f,r:0,b:0,f4:0,f6:0,out:"not out"}),u&&u.toLowerCase()!==f.toLowerCase()&&$[o].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"});const w=Pn(o);return y&&g[w].push({n:y,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:p,tw:i==="OPPONENT"?"OPP":i==="RDM"||i==="OPP"?i:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:f,nstr:u,bwl:y,s:{R:l,O:c},pt:{r:0,b:0,b1:f,b2:u},co:[],cor:0,cow:0,rb:[],bt:$,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:ot(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Zo(t={}){var r,a,i,s,o,l,c,d,p,f,u,y,$,g,w,k,v,A,P,N,j,M;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(Qo);if(!n)return null;try{const C=JSON.parse(n[1]);if(!C||typeof C!="object")return null;const D=ia(t,{innings:C.inn,battingSide:C.bat,oversLimit:C.ov??t.overs,target:C.tgt,tossWinner:C.tw,tossDecision:C.td,striker:C.str,nonStriker:C.nstr,bowler:C.bwl,lastEvent:C.ev}),H=((r=C.s)==null?void 0:r.R)||{},_=((a=C.s)==null?void 0:a.O)||{};return D.s={R:{r:G(H.r,D.s.R.r),w:G(H.w,D.s.R.w),b:G(H.b,D.s.R.b),x:{wd:G((i=H.x)==null?void 0:i.wd),nb:G((s=H.x)==null?void 0:s.nb),b:G((o=H.x)==null?void 0:o.b),lb:G((l=H.x)==null?void 0:l.lb),p:G((c=H.x)==null?void 0:c.p)}},O:{r:G(_.r,D.s.O.r),w:G(_.w,D.s.O.w),b:G(_.b,D.s.O.b),x:{wd:G((d=_.x)==null?void 0:d.wd),nb:G((p=_.x)==null?void 0:p.nb),b:G((f=_.x)==null?void 0:f.b),lb:G((u=_.x)==null?void 0:u.lb),p:G((y=_.x)==null?void 0:y.p)}}},D.pt={r:G(($=C.pt)==null?void 0:$.r),b:G((g=C.pt)==null?void 0:g.b),b1:ot((w=C.pt)==null?void 0:w.b1,D.str),b2:ot((k=C.pt)==null?void 0:k.b2,D.nstr)},D.co=Array.isArray(C.co)?C.co.map(String).slice(-14):[],D.cor=G(C.cor),D.cow=G(C.cow),D.rb=Array.isArray(C.rb)?C.rb.map(String).slice(-30):[],D.bt={R:Array.isArray((v=C.bt)==null?void 0:v.R)?C.bt.R.map(ts).filter(Boolean).slice(0,12):D.bt.R,O:Array.isArray((A=C.bt)==null?void 0:A.O)?C.bt.O.map(ts).filter(Boolean).slice(0,12):D.bt.O},D.bw={R:Array.isArray((P=C.bw)==null?void 0:P.R)?C.bw.R.map(es).filter(Boolean).slice(0,10):D.bw.R,O:Array.isArray((N=C.bw)==null?void 0:N.O)?C.bw.O.map(es).filter(Boolean).slice(0,10):D.bw.O},D.fw={R:Array.isArray((j=C.fw)==null?void 0:j.R)?C.fw.R.map(String).slice(0,10):[],O:Array.isArray((M=C.fw)==null?void 0:M.O)?C.fw.O.map(String).slice(0,10):[]},D.ph=Array.isArray(C.ph)?C.ph.map(Ah).filter(Boolean).slice(0,20):[],D.oh=Array.isArray(C.oh)?C.oh.map(Mh).filter(Boolean).slice(0,100):[],D.oc=C.oc?1:0,D.ts=G(C.ts,Date.now()),D}catch{return null}}function ie(t,e,n){const r=ot(n);if(!r)return null;const a=t.bt[e];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i?i.out==="retired hurt"&&(i.out="not out"):(i={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(i)),i}function ai(t,e,n){const r=ot(n);if(!r)return null;const a=t.bw[e];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i||(i={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(i)),i}function Eh(t){const e=xe(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function Rr(t,e,n,r="RENAME"){var c,d;const a=ot(n);if(!a)return xe(t);const i=xe(t),s=qt(i.bat),o=Pn(s),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const p=l==="STR"?i.str:i.nstr;if(r==="RENAME"&&p){const f=i.bt[s].find(u=>u.n.toLowerCase()===p.toLowerCase());f&&(f.n=a),(c=i.pt)!=null&&c.b1&&i.pt.b1.toLowerCase()===p.toLowerCase()&&(i.pt.b1=a),(d=i.pt)!=null&&d.b2&&i.pt.b2.toLowerCase()===p.toLowerCase()&&(i.pt.b2=a),(i.ph||[]).forEach(u=>{u.k===s&&u.b1.toLowerCase()===p.toLowerCase()&&(u.b1=a),u.k===s&&u.b2.toLowerCase()===p.toLowerCase()&&(u.b2=a)})}l==="STR"?i.str=a:i.nstr=a,ie(i,s,a),r!=="RENAME"&&(l==="STR"?i.pt.b1=a:i.pt.b2=a)}else if(l==="BWL"){const p=i.bwl;if(r==="RENAME"&&p){const f=i.bw[o].find(u=>u.n.toLowerCase()===p.toLowerCase());f&&(f.n=a),(i.oh||[]).forEach(u=>{u.k===s&&u.b.toLowerCase()===p.toLowerCase()&&(u.b=a)})}i.bwl=a,ai(i,o,a),i.oc=0}return i.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,i.ts=Date.now(),i}function Rh(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=xe(t),i=qt(a.bat),s=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?a.str:a.nstr;if(o){const c=a.bt[i].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=ot(r,"retired hurt"))}const l=ot(n);return l&&ie(a,i,l),s==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function Ch(t,e,n){const r=Math.max(0,G(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Dn(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:i="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:p="",commentary:f=""}={}){const u=xe(t),y=qt(u.bat),$=Pn(y);d&&(u.str=ot(d)),p&&(u.nstr=ot(p)),c&&(u.bwl=ot(c));const g=u.s[y],w=ie(u,y,u.str),k=ie(u,y,u.nstr),v=ai(u,$,u.bwl),A=String(n||"NONE").toUpperCase(),P=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),N=A==="WD",j=A==="NB",M=A==="B",C=A==="LB",D=A==="PEN",H=!N&&!j&&!D;let _=P,q=0,rt=0,E=0,B=0;if(D){const U=Math.max(1,P||5);_=U,g.x.p=G(g.x.p)+U}else if(N)B=1+P,_=B,E=B,g.x.wd+=B;else if(j)B=1,_=1+P,q=r?0:P,rt=1,E=1+(r?0:P),g.x.nb+=1,r&&P>0&&(g.x.b+=P);else if(M){const U=Math.max(1,P);_=U,rt=1,g.x.b+=U}else if(C){const U=Math.max(1,P);_=U,rt=1,g.x.lb+=U}else _=P,q=P,rt=1,E=P;g.r+=_,H&&(g.b+=1),u.pt.r+=_,H&&(u.pt.b+=1),u.pt.b1||(u.pt.b1=u.str),u.pt.b2||(u.pt.b2=u.nstr),w&&(w.r+=q,w.b+=rt,q===4&&(w.f4+=1),q===6&&(w.f6+=1)),v&&(v.r+=E,H&&(v.b+=1));const L=M||C?Math.max(1,P):D?Math.max(1,P||5):P,nt=Ch(L,A,a);u.co.push(nt),u.cor=G(u.cor)+_,a&&(u.cow=G(u.cow)+1),u.oc=0;const it=Dt(g.b),b=u.str||"Batter",F=u.nstr||"Batter 2",O=u.bwl||"Bowler",X=ot(s);let Y=b;if(a){g.w=Math.min(10,g.w+1);const U=ot(i,"b").toLowerCase(),tt=/run\s*out/i.test(U),K=/retire/i.test(U),R=tt&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";Y=R==="NSTR"?F:b;const T=R==="NSTR"?k:w;v&&!tt&&!K&&(v.w+=1),T&&(K?T.out="retired out":tt?T.out=X?`run out (${X})`:"run out":U==="c&b"||/c\s*&\s*b/i.test(U)?T.out=`c & b ${O}`:/caught|^c$/i.test(U)?T.out=X?`c ${X} b ${O}`:`c sub b ${O}`:/lbw/i.test(U)?T.out=`lbw b ${O}`:/stump|^st$/i.test(U)?T.out=X?`st ${X} b ${O}`:`st b ${O}`:/hit/i.test(U)?T.out=`hit wicket b ${O}`:T.out=`b ${O}`),u.fw[y].push(`${g.r}-${g.w} (${Y}, ${it} ov)`),u.ph=u.ph||[],u.ph.push({i:u.inn,k:y,w:g.w,b1:u.pt.b1||b,b2:u.pt.b2||F,r:u.pt.r,b:u.pt.b});const W=ot(l);if(R==="NSTR"?(u.nstr=W,W&&ie(u,y,W)):(u.str=W,W&&ie(u,y,W)),P%2===1&&u.str&&u.nstr){const Q=u.str;u.str=u.nstr,u.nstr=Q}u.pt={r:0,b:0,b1:u.str||"Batter 1",b2:u.nstr||"Batter 2"}}else if(P%2===1&&u.str&&u.nstr){const U=u.str;u.str=u.nstr,u.nstr=U}const J=f?ot(f):a?`WICKET! ${Y} out (${it} ov)`:D?`Penalty +${_} runs`:N?`Wide ball${P>0?` + ${P}`:""} (${B} extra${B>1?"s":""})`:j?`No ball + ${P} run${P===1?"":"s"}`:M?`${L} Bye${L>1?"s":""}`:C?`${L} Leg Bye${L>1?"s":""}`:P===6?`SIX! ${b} hits 6 off ${O}`:P===4?`FOUR! ${b} hits 4 off ${O}`:P===0?`Dot ball · ${O} to ${b}`:`${P} run${P===1?"":"s"} · ${b}`;if(u.rb.push(`${it}|${nt}|${b}|${O}|${J.slice(0,60)}`),u.rb.length>30&&(u.rb=u.rb.slice(-30)),u.ev=`${it} · ${J}`,H&&g.b>0&&g.b%6===0){const U=Math.floor(g.b/6),tt=u.co.slice(),K=tt.length>=6&&G(u.cor)===0;if(K&&v&&(v.m+=1),u.oh=u.oh||[],u.oh.push({i:u.inn,k:y,o:U,b:O,r:G(u.cor),w:G(u.cow),m:K?1:0,t:g.r,wt:g.w,c:tt.slice(0,14)}),u.str&&u.nstr){const R=u.str;u.str=u.nstr,u.nstr=R}u.co=[],u.cor=0,u.cow=0,u.oc=1}return u.ts=Date.now(),u}function Th(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const a=xe(t),i=qt(a.bat),s=a.s[i];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:i,w:s.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:G(a.cor),w:G(a.cow),m:0,t:s.r,wt:s.w,c:a.co.slice(0,14)}));const o=Pn(i),l=s.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=ot(e),a.nstr=ot(n),a.bwl=ot(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&ie(a,o,a.str),a.nstr&&ie(a,o,a.nstr),a.bwl&&ai(a,i,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function sa(t){return G(t==null?void 0:t.wd)+G(t==null?void 0:t.nb)+G(t==null?void 0:t.b)+G(t==null?void 0:t.lb)+G(t==null?void 0:t.p)}function Nh(t,e="Opponent"){const n=[],r=(a,i)=>{const s=t.bt[a]||[],o=t.s[a];if(!(s.length>0||o.r>0||o.b>0))return;const c=qt(t.bat),d=s.map(u=>{const y=u.b>0?(u.r/u.b*100).toFixed(1):"0.0",$=c===a&&t.str&&u.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${u.n}${$} — ${u.r} (${u.b}b, ${u.f4}×4, ${u.f6}×6, SR ${y}) [${u.out}]`}),p=sa(o.x),f=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${p} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${f})`),n.push(`[${i} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function Lh(t,e="Opponent"){const n=[],r=(a,i)=>{const s=t.bw[a]||[];if(!s.length)return;const o=s.map(l=>{const c=Dt(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${i} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Bh(t,e="Opponent"){var r,a;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(a=t.fw.O)!=null&&a.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function Dh(t){var i,s,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=xe(t);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((i=r.oh)==null?void 0:i.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function ns(t={},e,{complete:n=!1,result:r="",margin:a="",potm:i=""}={}){const s=ot(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=sa(o.x),d=sa(l.x),p={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:Dt(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:Dt(l.b),oppWickets:l.w,oppExtras:d,batting:Nh(e,s),bowling:Lh(e,s),fow:Bh(e,s),partnerships:Dh(e),updatedMs:Date.now()};if(e.tw&&(p.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(p.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let f=ot(r),u=ot(a);f||(o.r>l.r?(f="RDM WON",u||(u=qt(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(f="RDM LOST",u||(u=qt(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):f="TIE"),p.result=f,u&&(p.margin=u),i!==void 0&&(p.potm=ot(i))}return p}function We(t={}){var U,tt,K,R,T,W;const e=ot(t.opponent,"Opponent"),n=Zo(t),r=Math.max(1,G((n==null?void 0:n.ov)??t.overs,20)||20),a=r*6,i=aa(t.ourScore,t.ourWickets),s=aa(t.oppScore,t.oppWickets),o=n?n.s.R:{r:i.runs,w:i.wickets,b:ra(t.ourOvers),x:{wd:G(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:ra(t.oppOvers),x:{wd:G(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?qt(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,p=c==="R"?l:o,f=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),u=(n==null?void 0:n.tgt)||(f===2&&p.r>0?p.r+1:0),y=c==="R"?"RDM":e,$=c==="R"?e:"RDM",g=d.b>0?d.r/(d.b/6):0,w=Math.max(0,a-d.b),k=Math.max(0,10-d.w);let v=0,A=0,P="",N="",j="neutral",M=50,C=d.b>0?Math.round(g*r):r*8;C=Math.max(d.r,C);const D=a>0?d.b/a:0,H=D<=.3?"Powerplay":D<=.75?"Middle Overs":"Death Overs";if(f===2&&u>0)if(v=Math.max(0,u-d.r),A=w>0?v/(w/6):v>0?99.99:0,v===0)P=`${y} reached the target of ${u}!`,N=`${y} Winning Target Achieved`,j=c==="R"?"win":"loss",M=c==="R"?98:2;else if(w===0||k===0)P=`${$} defend ${u-1} · Short by ${v} run${v===1?"":"s"}`,N=`${$} Ahead at Close`,j=c==="R"?"loss":"win",M=c==="R"?5:95;else{P=`${y} need ${v} run${v===1?"":"s"} from ${w} ball${w===1?"":"s"} · RRR ${A.toFixed(2)}`;const Q=(g||A)-A,Z=(k-5)*4.5,at=Math.max(6,Math.min(94,Math.round(50+Q*9+Z)));M=c==="R"?at:100-at,A<=6.5&&k>=5?(N=`${y} in Control · Easy Chase`,j=c==="R"?"win":"loss"):Q>=.75&&k>=4?(N=`${y} Ahead of Required Rate`,j=c==="R"?"win":"loss"):A>12||k<=2?(N=`${$} on Top · Steep Ask (${A.toFixed(2)} RPO)`,j=c==="R"?"loss":"win"):(N=`Tight Finish · ${A.toFixed(2)} RPO Required`,j="neutral")}else{P=`${y} ${d.r}/${d.w} (${Dt(d.b)} / ${r} ov) · Proj ${C}`;const Z=(g||0)-7.5,at=Math.max(15,Math.min(85,Math.round(50+Z*5+(k-6)*3)));M=c==="R"?at:100-at,g>=9&&k>=5?(N=`${H} Acceleration · Projected ${C}`,j=c==="R"?"win":"loss"):d.w>=5&&D<.6?(N=`Rebuilding Under Pressure · ${k} wkts left`,j=c==="R"?"loss":"win"):(N=`${H} · Current Rate ${g.toFixed(2)} RPO`,j="neutral")}const _=((n==null?void 0:n.rb)||[]).map(Q=>{const Z=String(Q).split("|");return{over:Z[0]||"",code:Z[1]||"",batter:Z[2]||"",bowler:Z[3]||"",text:Z[4]||""}}),q=Q=>{const at=String(Q||"").toLowerCase().match(/(\d+)/);return at?Number(at[1]):0},rt=_.slice(-6),E=_.slice(-12),B=rt.reduce((Q,Z)=>Q+q(Z.code),0),L=E.reduce((Q,Z)=>Q+q(Z.code),0),nt=rt.filter(Q=>Q.code.startsWith("W")).length,it=((tt=(U=n==null?void 0:n.bt)==null?void 0:U[c])==null?void 0:tt.find(Q=>Q.n.toLowerCase()===(n.str||"").toLowerCase()))||null,b=((R=(K=n==null?void 0:n.bt)==null?void 0:K[c])==null?void 0:R.find(Q=>Q.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,F=Pn(c),O=((W=(T=n==null?void 0:n.bw)==null?void 0:T[F])==null?void 0:W.find(Q=>Q.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,X=(n==null?void 0:n.oh)||[],Y=X.length?X[X.length-1]:null,J=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:f,batKey:c,battingTeam:y,bowlingTeam:$,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${Dt(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${Dt(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:A,rrrText:A>0?A.toFixed(2):"—",target:u,runsNeeded:v,ballsRemaining:w,wicketsInHand:k,projectedScore:C,phase:H,equation:P,verdict:N,tone:j,rdmMomentumPct:M,oppMomentumPct:100-M,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:J,lastCompletedOver:Y,overHistory:X,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:_,last6Runs:B,last6Wkts:nt,last12Runs:L,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:it,nonStrikerRow:b,bowlerRow:O,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Ih(t,e="Opponent"){var B;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,a=(t==null?void 0:t.batKey)||"R",i=a==="R"?t.rSide:t.oSide,s=n.map(L=>({...L}));r&&((B=r.co)!=null&&B.length)&&s.push({i:r.inn,k:a,o:Math.floor(i.b/6)+1,b:r.bwl||"Bowler",r:G(r.cor),w:G(r.cow),m:0,t:i.r,wt:i.w,c:r.co});const o=s.filter(L=>L.k==="R").sort((L,nt)=>L.o-nt.o),l=s.filter(L=>L.k==="O").sort((L,nt)=>L.o-nt.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,d=c===o?"RDM":e,p=Math.max(12,...c.map(L=>L.r)),f=520,u=158,y=28,$=24,g=16,w=f-y-12,k=u-$-g,v=Math.max(12,Math.min(34,w/Math.max(1,c.length))),A=Math.max(3,Math.min(8,v*.22)),P=Math.max(8,v-A),N=c.map((L,nt)=>{const it=y+nt*v+A*.5,b=Math.max(2,L.r/p*k),F=g+k-b,O=L.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",X=L.w>0?`<circle cx="${(it+P/2).toFixed(1)}" cy="${Math.max(7,F-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(it+P/2).toFixed(1)}" y="${Math.max(10,F-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${L.w}</text>`:"";return`
      <rect x="${it.toFixed(1)}" y="${F.toFixed(1)}" width="${P.toFixed(1)}" height="${b.toFixed(1)}" rx="3" fill="${O}" opacity="0.9"></rect>
      <text x="${(it+P/2).toFixed(1)}" y="${(g+k+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${L.o}</text>
      ${X}
    `}).join(""),j=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${f} ${u}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${y}" y1="${g}" x2="${y}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${y}" y1="${g+k}" x2="${f-8}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${y-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${p}</text>
        <text x="${y-4}" y="${g+k*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(p/2)}</text>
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
      <svg viewBox="0 0 ${f} ${u}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${y}" y1="${g}" x2="${y}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${y}" y1="${g+k}" x2="${f-8}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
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
  `;return`${j}${q}${E}`}function Oh(t={},e=null){const n=e||We(t),r=ot(t.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.r-d.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.w-d.w||d.r-p.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${Dt(d.b)})`).join(" · "))};return i(n.batters.R,"RDM"),s(n.bowlers.O,r),i(n.batters.O,r),s(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const S={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:Uh(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},ct=[];function tl(){return{screen:S.screen,publicTab:S.publicTab,matchesSubTab:S.matchesSubTab,detailPlayerId:S.detailPlayerId,morePage:S.morePage,adminTab:S.adminTab,playerAuthSelectedId:S.playerAuthSelectedId}}function Fh(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function Le(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&S.portalPlayerId?`#portal-${S.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function ii(t){S.screen=t.screen,S.publicTab=t.publicTab||"home",S.matchesSubTab=t.matchesSubTab||"fixtures",S.detailPlayerId=t.detailPlayerId||null,S.morePage=t.morePage||"news",S.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(S.playerAuthSelectedId=t.playerAuthSelectedId),S.drawerOpen=!1,z(),window.scrollTo({top:0,behavior:"auto"})}function dt(t,{push:e=!0,replace:n=!1}={}){if(t.screen==="admin"&&(mt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const i=t.portalPlayerId||S.portalPlayerId||ce();!i||!Ve(i)&&!mt()?t={screen:"playerAuth",playerAuthSelectedId:i||S.playerAuthSelectedId||"RDM001"}:(S.portalMode="player",S.portalPlayerId=i)}t.screen,t.screen;const r={...tl(),...t},a=ct[ct.length-1];if(!Fh(a,r)){if(n&&ct.length>0){ct[ct.length-1]=r;try{window.history.replaceState({rdmIdx:ct.length-1},"",Le(r))}catch{}}else if(e||ct.length===0){ct.push(r),ct.length>24&&ct.shift();try{window.history.pushState({rdmIdx:ct.length-1},"",Le(r))}catch{}}}ii(r)}function Yt(t){S.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",S.drawerOpen),e.setAttribute("aria-hidden",S.drawerOpen?"false":"true")}else z()}function el(){if(fe())return Cs(),!0;if(S.drawerOpen)return Yt(!1),!0;if(ct.length>1){ct.pop();const t=ct[ct.length-1];try{window.history.replaceState({rdmIdx:ct.length-1},"",Le(t))}catch{}return ii(t),!0}return!1}function Uh(){try{const t=localStorage.getItem("rdm-app-theme")||"crimson",e=da(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"crimson"}}function qh(t){return ls(t).label}function en(t){const e=da(t);S.theme=e,document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("rdm-app-theme",e)}catch{}us(e),z()}function gt(){return m.brandLogo||V.logoPath}function rr(){return Nt(m.apkDownloadUrl)||V.apkDownloadUrl}function Hh(){return Nt(m.apkReleasesUrl)||V.apkReleasesUrl}function ar(){return String(m.nativeVersionName||m.appVersion||ft.versionName||V.appVersion||"1.3.1").replace(/^v/i,"")}function ze(t){const e=la(t,gt()),n=e===gt()||e===V.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Xt(t){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[t]||""}function br(t){return{home:Xt("home"),squad:Xt("squad"),matches:Xt("matches"),gallery:Xt("gallery"),more:Xt("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[t]||""}function Zt({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],i=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${Ms()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,c=r?`${o}${r}`:`${o}<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${i}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${h(gt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            <span class="topBrandText">${h(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${a.map(([d,p])=>`
              <button type="button" class="topNavLink ${S.screen==="public"&&S.publicTab===d?"active":""}" data-public-tab="${d}">${p}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${c?`<div class="topBarActions">${c}</div>`:""}
      </div>
    </header>
  `}function Wh(){const t=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],e=Ss(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${h(x(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${mt()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${S.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${S.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${h(gt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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
                <span class="drawerNavIcon" aria-hidden="true">${br(a)}</span>
                <span>${i}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${h(qh(S.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function ir(){const t=Ss();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${h(gt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
          <div>
            <strong>${h(x(V.orgName))}</strong>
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
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function nl(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${h(gt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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
  `}function Vh(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${S.screen==="public"&&S.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${S.screen==="public"&&S.publicTab===e?"page":"false"}">
            <span class="navIconPill">${Xt(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function rl(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(x).join(" · "),a=[n.result,n.margin].filter(Boolean).map(x).join(" · ")||x(n.note||"Completed Match"),i=n.potm?Jo(n.potm,m.players):null,s=x(i?i.name:n.potm||""),o=vn((i==null?void 0:i.image)||"",gt()),l=n.potm?`
    <div class="spotlightPotmRow${i?" is-clickable":""}"${i?` role="button" tabindex="0" data-open-player="${h(i.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        ${gn(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ri("Player of the Match")}
        <strong>${h(s)}</strong>
        ${i!=null&&i.role?`<small>${h(x(i.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${h(t.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${h(x(n.opponent||"Opponent"))}</h3>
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
            <span>${h(x(n.opponent||"Opponent"))}</span>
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
  `}function jh(){const t=Xo(m.matches),n=ni(m.players,m.stats,m.matches,m.achievements).bestPlayer;let r="";if(n){const a=vn(n.p.image,gt()),i=n.potmCount>0?gn(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?ri(`${n.potmCount}× Player of the Match`):"",o=Ut[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${h(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${h(a.src)}" alt="${h(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${i}
          </div>
          <div class="mvpIdentity">
            <small class="num">${h(n.p.id)} · ${h(o)} · ${h(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${h(x(n.p.name))}</h3>
            <b>${h(x(n.p.role))}</b>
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
        ${rl(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Gh(){const t=m.matches.find(f=>Ft(f)==="LIVE"),e=t||m.matches.find(f=>Ft(f)==="UPCOMING"),n=m.matches.find(f=>Ft(f)==="COMPLETED"),r=t||e||n,a=m.updates.find(f=>f.pinned)||m.updates[0],i=m.news.find(f=>f.pinned)||m.news[0],s=a||i,o=m.players.find(f=>f.id==="RDM001")||m.players[0],l=m.players.find(f=>f.id==="RDM003"),c=m.players.find(f=>f.id==="RDM006"),d=[o,l,c].filter(Boolean),p=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${h(r.date||"Scheduled")}${r.time?" · "+h(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${h(x(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${h(x(r.venueName||r.venue||V.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${m.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${h(x(V.motto))}</div>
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
              <img src="${h(gt())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${h(V.founded)}</span>
              <h1 class="heroDisplayTitle">${h(x(V.orgName))}</h1>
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
          <span class="kpiIconBox" aria-hidden="true">${Xt("squad")}</span>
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
          <span class="kpiIconBox" aria-hidden="true">${Xt("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Xt("gallery")}</span>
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
          ${e||n?al(e||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${s?h(x(s.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${s?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(s.text||""))}</p>
            ${s.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${h(s.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${a!=null&&a.url&&Nt(a.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${h(Nt(a.url))}">Open Link</button>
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
        ${d.map(f=>{const u=ze(f.image),y=Ut[f.id]||f.id;return`
            <button type="button" class="leaderCard" data-open-player="${h(f.id)}">
              <div class="leaderCardTop">
                <img class="${u.cls}" src="${h(u.src)}" alt="${h(f.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
                <span class="metaCode">${h(f.jersey?"#"+f.jersey:y)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${h(x(f.role))}</div>
                <div class="leaderCardTitle">${h(x(f.name))}</div>
                ${f.detail?`<div class="leaderCardSub">${h(x(f.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${jh()}
  `}function sr(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${h(e)}</span>`}function al(t){var f,u,y,$,g,w;const e=Ft(t),n=e==="LIVE",r=x(t.matchStatus||t.status||"Match"),a=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(x).join(" · "),i=t.potm?Jo(t.potm,m.players):null,s=x(i?i.name:t.potm||""),o=i?vn(i.image,gt()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?We(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),d=!!(mt()&&t._docId&&(n||e==="UPCOMING")),p=l&&(n||l.hasLiveState)?`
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
          <strong>${h(((y=l.live)==null?void 0:y.nstr)||(($=l.nonStrikerRow)==null?void 0:$.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${h(((g=l.live)==null?void 0:g.bwl)||((w=l.bowlerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${Dt(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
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
        <strong>RDM vs ${h(x(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${h(r)}</span>`}
      </div>
      ${a?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${h(a)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${h(t.ourScore||"0/0")}${t.ourOvers?` (${h(t.ourOvers)})`:""}</span>
          <span>${h(x(t.opponent||"Opp"))}: ${h(t.oppScore||"0/0")}${t.oppOvers?` (${h(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${p}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${h(x(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?i?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${h(i.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${gn(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${ri("Player of the Match")}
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
  `}function zh(){const t=S.squadQuery.trim().toLowerCase(),e=m.players.filter(n=>{const r=String(n.role||"").toUpperCase();return S.squadFilter==="ALL"||S.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||S.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||S.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${Ut[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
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
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${h(S.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${S.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=Ut[n.id]||n.id,a=ze(n.image);return`
            <button type="button" class="playerCard" data-open-player="${h(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${h(a.src)}" alt="${h(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${h(r)}${n.jersey?" · #"+h(n.jersey):""}</span>
                <h3>${h(x(n.name))}</h3>
                <div class="playerCardRole">${h(x(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${h(x(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Kh(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${t.losses} Lost`];t.ties>0&&a.push(`${t.ties} Tied`),t.noResult>0&&a.push(`${t.noResult} NR`);const i=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",s=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",d=t.highestScore?t.highestScore.display:"—",p=t.highestScore?`vs ${x(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",f=t.recentTrend,u=f.filter(A=>A.code==="W").length,y=f.filter(A=>A.code==="L").length,$=f.filter(A=>A.code==="T").length,g=f.length?`Win / Loss Trend · Last ${f.length} Match${f.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",w=f.length?`${u}W · ${y}L${$?` · ${$}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",k=t.winStreak>0?"is-hot":"is-neutral",v=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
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
            <small class="matchSummarySub">${h(w)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${k}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${h(v)}</strong>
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
  `}function Yh(){let t="";if(S.matchesSubTab==="fixtures"){const e=Yo(m.matches),n=Xo(m.matches),r=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],a=m.matches.filter(i=>{const s=Ft(i);return S.matchesStatusFilter==="ALL"||s===S.matchesStatusFilter});t=`
      ${Kh(e)}
      ${n?`<div style="margin-bottom:4px;">${rl(n,{compact:!1})}</div>`:""}
      ${m.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([i,s,o])=>`<button type="button" class="segTab ${S.matchesStatusFilter===i?"active":""}" data-matches-status-filter="${i}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(i=>`<article class="surfaceCard">${al(i)}</article>`).join("")}</div>`:`<div class="emptyState">${m.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else S.matchesSubTab==="xi"?t=il():t=sl();return`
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
  `}function il(){return m.lineups.length?`<div class="stackList">${m.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${h(x(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${h(x(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const r=m.players.find(i=>i.id===e),a=`${n+1}. ${x((r==null?void 0:r.name)||e)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${h(e)}">${h(a)}</button>`:`<div style="padding:6px 8px;">${h(a)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return h(x(((n=m.players.find(r=>r.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function sl(){return m.tournaments.length>0||m.records.length>0||m.opponents.length>0?`
    <div class="stackList">
      ${m.tournaments.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(x(e.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(x(e.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[e.season,e.position,e.venueName||e.venue].filter(Boolean).map(x).join(" · ")}</p>
          ${e.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${h(e.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${m.records.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(x(e.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(x(e.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(x(e.value||""))}${e.player?" · "+h(x(e.player)):""}</p>
        </article>
      `).join("")}
      ${m.opponents.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${h(x(e.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(e.played||0)} Played · ${Number(e.won||0)} Won · ${Number(e.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Xh(){return`
    <div class="honoursGrid">
      ${m.honours.map(t=>{const e=t.image||gt(),n=!t.image||e===gt()||e===V.logoPath||/rdm-logo/i.test(e);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${h(e)}" data-zoom-cap="${h(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${n?"is-crest":""}" src="${h(e)}" alt="${h(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${h(t.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${h(x(t.title))}</h3>
            <p class="honourCardSub">${h(x(t.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function Jh(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=m.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return S.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===S.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${S.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${h(n==="ALL"?"All Photos":x(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${h(n.image)}" alt="${h(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${h(x(n.album||"Memories"))}</strong>
              <span>${h(x(n.caption||"RDM Memory"))}</span>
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
  `}function ol(){const t=a=>{const i=String(a||"").toLowerCase();return i.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':i.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':i.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':i.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':i.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=Nt(V.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${V.captainPhoneDisplay}`,actionLabel:"Message",url:e})),m.socials.forEach(a=>{const i=Nt(a.url);if(!i||n.has(i.toLowerCase()))return;n.add(i.toLowerCase());const s=x(a.displayName||a.name||"Official Channel"),o=x(a.name||""),l=o&&o.toLowerCase()!==s.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${a.name||""} ${s}`,label:s,sub:l,actionLabel:"Open",url:i})}),`
    <div class="socialChannelList">
      ${r.map(a=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(a.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${h(a.label)}</strong>
              ${a.sub?`<span>${h(a.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${h(a.url)}"><span>${h(a.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function Qh(){const t=ds();return`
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
      ${ol()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${h(ar())}${m.otaBuild?` · OTA #${m.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${se()?`Installed Build v${h(m.nativeVersionName||ft.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates</button>
          ${t?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Zh(){const t=m.players.find(o=>o.id===S.detailPlayerId);if(!t)return`
      ${Zt({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${ir()}
    `;const e=ze(t.image),n=m.stats.find(o=>o.playerId===t.id),r=m.availability.find(o=>o.playerId===t.id),a=Ut[t.id]||t.id,i=(Array.isArray(t.socials)?t.socials:[]).filter(o=>Nt((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${Zt({title:x(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${e.cls}" src="${h(e.src)}" alt="${h(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(a)} · ${h(t.id)}${t.jersey?" · #"+h(t.jersey):""}</span>
          <h1 class="fullProfileName">${h(x(t.name))}</h1>
          <div class="fullProfileRole">${h(x(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(x(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(x(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${h(x(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${h(t.id)}">${Ve(t.id)||mt()?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${h(x(t.bio))}</p>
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
            ${i.map((o,l)=>{const c=Nt(typeof o=="string"?o:o.url),d=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${h(c)}">${h(x(d))}</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${ir()}
  `}function tf(){var r;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[S.morePage]||"Team Info";let n="";if(S.morePage==="news")n=m.news.length?`<div class="stackList">${m.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(x(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(S.morePage==="updates")n=m.updates.length?`<div class="stackList">${m.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(x(a.category||"Official Update"))}${a.date?" · "+h(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(x(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(a.text||""))}</p>
            ${a.url&&Nt(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${h(Nt(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(S.morePage==="xi")n=il();else if(S.morePage==="records"){const i=ni(m.players,m.stats,m.matches,m.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(((r=i==null?void 0:i.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${i?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${h(x(i.p.name))}</strong> · ${i.mvpPoints} MVP Pts (${i.s.runs} Runs, ${i.s.wickets} Wkts, ${i.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(m.records.length?`<div class="stackList">${m.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(x(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${h(x(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(x(o.value||""))}${o.player?" · "+h(x(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(S.morePage==="tournaments")n=sl();else if(S.morePage==="honours")n=Xh();else if(S.morePage==="socials")n=ol();else if(S.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${h(gt())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${h(V.founded)} · ${h(V.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${h(x(V.orgName))}</h3>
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
    `;else{const a=ds(),i=dn(),s=i.otaBuild?` · OTA #${i.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${h(i.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${se()?`You are running the native RDM Official Android App (v${h(i.currentVersion)}${h(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${i.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${h(i.latestVersion)} ready — ${h(i.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${se()?`Installed: v${h(i.currentVersion)} (Code ${Number(i.currentCode)||ft.versionCode})${h(s)}`:`Web Version: v${h(i.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${h(i.latestVersion)} (Code ${Number(i.latestCode)||ft.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${yt()?i.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${h(i.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${h(i.latestVersion)})</button>`}
          <button type="button" class="${yt()&&!i.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${Zt({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${h(e)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${ir()}
  `}function ll(){return`
    ${Zt({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${h(gt())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${S.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(S.loginError)}</div>`:""}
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
  `}function cl(){const t=m.players.length?m.players:[],e=t.find(s=>s.id===S.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||S.playerAuthSelectedId||"RDM001",r=ze(e==null?void 0:e.image),a=Ut[n]||n,i=S.playerAuthTab!=="firebase";return`
    ${Zt({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${h(r.src)}" alt="${h((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${h(a)} · ${h(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?h(x(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?h(x(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${i?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${i?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${i?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${i?"false":"true"}">Firebase Account</button>
        </div>

        ${S.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(S.playerLoginError)}</div>`:""}

        ${i?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(s=>{const o=Ut[s.id]||s.id;return`<option value="${h(s.id)}" ${s.id===n?"selected":""}>${h(x(s.name))} · ${h(s.id)} (${h(o)})</option>`}).join("")}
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
  `}function ef(){var l;const t=S.portalPlayerId||ce();if(!t||!Ve(t)&&!mt())return cl();const e=m.players.find(c=>c.id===t);if(!e)return`
      ${Zt({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=ze(e.image),r=m.stats.find(c=>c.playerId===e.id),a=((l=m.availability.find(c=>c.playerId===e.id))==null?void 0:l.status)||"NOT SET",i=Ut[e.id]||e.id,s=(Array.isArray(e.socials)?e.socials:[]).map((c,d)=>typeof c=="string"?{name:`Social ${d+1}`,url:c}:{name:(c==null?void 0:c.name)||`Social ${d+1}`,url:(c==null?void 0:c.url)||""}).filter(c=>Nt(c.url));ga(e.id)||cn();const o=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${Zt({title:`${x(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${h(n.src)}" alt="${h(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(i)} · ${h(e.id)}${e.jersey?" · #"+h(e.jersey):""}</span>
          <h1 class="fullProfileName">${h(x(e.name))}</h1>
          <div class="fullProfileRole">${h(x(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(x(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(x(e.nick))}</p>`:""}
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${h(x(a))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+h(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?h(x(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?h(x(e.bio)):"No bio added yet."}</p>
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
              <strong style="display:block;font-size:0.88rem;">${h(x(c.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(c.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${h(Nt(c.url))}">Open</button>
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
            <span>Best: ${h(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
      </section>
    </div>
    ${nl("player")}
  `}function nf(){if(!mt())return ll();let t="";return S.adminTab==="overview"?t=`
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
            <span class="sectionKicker">APK Admin v${h(ar())} · ${cn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${cn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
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
                  <strong style="display:block;font-size:0.92rem;">${h(x(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(e.id)} · ${h(x(n))}</span>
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
              <strong style="display:block;font-size:0.9rem;">RDM vs ${h(x(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(x(e.matchStatus||e.status||"Match"))} · ${h(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${h(e.ourScore||"0/0")} vs ${h(e.oppScore||"0/0")}`:""}</span>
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
          <h3 class="sectionTitle is-sub">Playing XI (${m.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${m.lineups.length?m.lineups.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(x(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${h(x(e.match||""))}</span>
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
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${m.tournaments.length+m.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...m.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...m.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(x(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${h(e._col)}${e.sub?" · "+h(x(e.sub)):""}</span>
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
        ${[...m.news.map(e=>({...e,_col:"News"})),...m.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${h(x(e.title||"Item"))}</strong>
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
          <h3 class="sectionTitle is-sub">Team Honours (${m.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${m.honours.length?m.honours.map(e=>{const n=e.image||gt(),r=!e.image||n===gt()||n===V.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(n)}" alt="${h(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${h(e.year||"")} · ${h(x(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(x(e.sub||""))}</span>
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
          <h3 class="sectionTitle is-sub">Gallery Photos (${m.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${m.gallery.length?m.gallery.map(e=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${h(x(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(x(e.album||"MEMORIES"))}</span>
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
        ${m.socials.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(x(e.displayName||e.name))}</strong>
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
            <p class="sectionSub">Latest APK: v${h(ar())} (Code ${h(String(m.appVersionCode||ft.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${Zt({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${S.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${nl("admin")}
  `}function rf(){let t="";return S.publicTab==="home"?t=Gh():S.publicTab==="squad"?t=zh():S.publicTab==="matches"?t=Yh():S.publicTab==="gallery"?t=Jh():t=Qh(),`
    ${Zt({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${ir()}
    ${Vh()}
  `}function z(){const t=document.getElementById("appViewport");if(!t)return;let e="";if(S.screen==="playerDetail"?e=Zh():S.screen==="subpage"?e=tf():S.screen==="playerPortal"?e=ef():S.screen==="playerAuth"?e=cl():S.screen==="portalAuth"?e=ll():S.screen==="admin"?e=nf():e=rf(),t.innerHTML=e+Wh(),af(),S.screen==="public"&&S.publicTab==="matches"&&S.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&_h(n,Yo(m.matches))}}function af(){var l,c,d,p,f,u,y,$,g,w,k,v,A,P,N,j,M,C,D,H,_,q,rt,E,B,L,nt,it;const t=b=>document.getElementById(b);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{el()||dt({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{Yt(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",b=>{b.target.id==="drawerOverlay"&&Yt(!1)}),e&&n){let b=0,F=0,O=!1;n.addEventListener("touchstart",Y=>{!S.drawerOpen||Y.touches.length!==1||(b=Y.touches[0].clientX,F=0,O=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",Y=>{if(!O||Y.touches.length!==1)return;const J=Y.touches[0].clientX-b;F=Math.min(0,J),n.style.transform=`translateX(${F}px)`},{passive:!0});const X=()=>{O&&(O=!1,e.classList.remove("dragging"),n.style.transform="",F<=-68&&Yt(!1))};n.addEventListener("touchend",X,{passive:!0}),n.addEventListener("touchcancel",X,{passive:!0})}const r=async()=>{const b=await sn();Ls({perms:b,alerts:kn(),isNative:yt(),onAllowAll:async()=>{Je();const F=await Lr();return await bs(),F},onOpenAppSettings:()=>ms(),onOpenInstallSettings:()=>fa(),onMarkAllRead:()=>{Es(),refreshAlertButtonDot()},onClearAlerts:()=>{Rs(),refreshAlertButtonDot()},onOpenAlertTarget:F=>dt(F)})};(d=t("btnOpenAlerts"))==null||d.addEventListener("click",()=>{r()}),(p=t("btnPickTheme"))==null||p.addEventListener("click",()=>{$r({currentTheme:S.theme,onSelectTheme:en})}),document.querySelectorAll("[data-pick-theme]").forEach(b=>{b.addEventListener("click",()=>{$r({currentTheme:S.theme,onSelectTheme:en})})}),(f=t("btnDrawerTheme"))==null||f.addEventListener("click",()=>{Yt(!1),$r({currentTheme:S.theme,onSelectTheme:en})}),document.querySelectorAll("[data-quick-theme]").forEach(b=>{b.addEventListener("click",()=>en(b.dataset.quickTheme))}),(u=t("btnBrandHome"))==null||u.addEventListener("click",()=>{dt({screen:"public",publicTab:"home"})}),(y=t("btnPortalPublicView"))==null||y.addEventListener("click",()=>{dt({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(b=>{b.addEventListener("click",()=>{dt({screen:"public",publicTab:"home"})})});const a=(b=null)=>{var O;Yt(!1);const F=ce();if(b&&(Ve(b)||mt())){S.portalMode="player",S.portalPlayerId=b,dt({screen:"playerPortal"});return}if(!b&&F){S.portalMode="player",S.portalPlayerId=F,dt({screen:"playerPortal"});return}S.playerLoginError="",S.playerAuthSelectedId=b||S.playerAuthSelectedId||((O=m.players[0])==null?void 0:O.id)||"RDM001",dt({screen:"playerAuth",playerAuthSelectedId:S.playerAuthSelectedId})};($=t("btnOpenPlayerPortal"))==null||$.addEventListener("click",()=>a()),(g=t("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>a()),(w=t("btnDetailPlayerPortal"))==null||w.addEventListener("click",()=>{var F;const b=((F=t("btnDetailPlayerPortal"))==null?void 0:F.dataset.detailLoginPlayer)||S.detailPlayerId;a(b)});const i=()=>{Yt(!1),dt({screen:mt()?"admin":"portalAuth",adminTab:"overview"})};(k=t("btnOpenAdminPortal"))==null||k.addEventListener("click",i),(v=t("btnFooterAdminPortal"))==null||v.addEventListener("click",i),(A=t("btnDownloadLatestApk"))==null||A.addEventListener("click",()=>{const b=dn();if(yt()){hl(b);return}fs(b.apkUrl||rr()),I(`Downloading RDM Official APK v${b.latestVersion}...`)}),(P=t("btnCheckAppUpdate"))==null||P.addEventListener("click",async()=>{var F;I("Checking for latest update...");const b=await Ur();if(z(),(F=b==null?void 0:b.otaResult)!=null&&F.updated){I(`App updated silently to OTA v${b.otaResult.otaVersion||""}`);return}await nn(!0)}),(N=t("btnRetrySync"))==null||N.addEventListener("click",async()=>{await At(),z()}),(j=t("btnInstallWebApp"))==null||j.addEventListener("click",async()=>{await Bl()&&(z(),I("App installed"))});const s=()=>{Ie({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await $s(),S.drawerOpen=!1,S.portalMode="public",S.portalPlayerId=null,S.screen==="playerPortal"?dt({screen:"playerAuth"},{replace:!0}):z(),I("Player profile locked")}})};(M=t("btnPlayerLogout"))==null||M.addEventListener("click",s),(C=t("btnMorePlayerLogout"))==null||C.addEventListener("click",s),(D=t("btnLogout"))==null||D.addEventListener("click",()=>{Ie({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const b=S.portalMode==="admin";await ks(),S.drawerOpen=!1,S.portalMode="public",S.portalPlayerId=null,b?dt({screen:"portalAuth"},{replace:!0}):S.screen==="admin"?dt({screen:"public",publicTab:"home"},{replace:!0}):z(),I("Signed out")}})}),(H=t("btnTogglePw"))==null||H.addEventListener("click",()=>{const b=t("loginPassword"),F=t("btnTogglePw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(_=t("rdmPortalAuthForm"))==null||_.addEventListener("submit",async b=>{var O;b.preventDefault();const F=((O=t("loginPassword"))==null?void 0:O.value)||"";S.loginBusy=!0,S.loginError="",z();try{const X=await oc(F);S.loginBusy=!1,I(X.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),dt({screen:"admin",adminTab:"overview"},{replace:!0})}catch(X){S.loginBusy=!1;const Y=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");Y==="INVALID_ADMIN_PASSWORD"||Y==="PASSWORD_REQUIRED"?S.loginError="Incorrect Admin password. Please enter the correct password.":S.loginError="Unable to unlock Admin Panel. Please try again.",z()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(b=>{b.addEventListener("click",()=>{S.playerAuthTab=b.dataset.playerAuthTab==="firebase"?"firebase":"password",S.playerLoginError="",z()})}),(q=t("playerLoginSelect"))==null||q.addEventListener("change",b=>{const F=String(b.target.value||"RDM001").toUpperCase();S.playerAuthSelectedId=F,S.playerLoginError="";const O=m.players.find(X=>X.id===F);if(O){const X=ze(O.image),Y=t("playerLoginAvatar");Y&&(Y.src=X.src,Y.className=X.cls,Y.alt=O.name);const J=t("playerLoginMeta");J&&(J.textContent=`${Ut[O.id]||O.id} · ${O.id}`);const U=t("playerLoginTitle");U&&(U.textContent=x(O.name));const tt=t("playerLoginRole");tt&&(tt.textContent=x(O.role))}}),(rt=t("btnTogglePlayerPw"))==null||rt.addEventListener("click",()=>{const b=t("playerLoginPassword"),F=t("btnTogglePlayerPw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(E=t("btnTogglePlayerFbPw"))==null||E.addEventListener("click",()=>{const b=t("playerFbPassword"),F=t("btnTogglePlayerFbPw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(B=t("btnPlayerForgotPw"))==null||B.addEventListener("click",()=>{var F,O;const b=((O=(F=t("playerFbEmail"))==null?void 0:F.value)==null?void 0:O.trim())||"";Oe({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:b,required:!0}],submitLabel:"Send Reset Link",onSubmit:async X=>{await uc(X.email),I("Password reset email sent")}})}),(L=t("rdmPlayerPasswordForm"))==null||L.addEventListener("submit",async b=>{var X,Y;b.preventDefault();const F=((X=t("playerLoginSelect"))==null?void 0:X.value)||S.playerAuthSelectedId||"RDM001",O=((Y=t("playerLoginPassword"))==null?void 0:Y.value)||"";S.playerAuthSelectedId=F,S.playerLoginBusy=!0,S.playerLoginError="",z();try{const J=await lc(F,O);S.playerLoginBusy=!1,S.portalMode="player",S.portalPlayerId=J.playerId;const U=m.players.find(tt=>tt.id===J.playerId);I(`${x((U==null?void 0:U.name)||J.playerId)} profile unlocked`),dt({screen:"playerPortal"},{replace:!0})}catch(J){S.playerLoginBusy=!1;const U=String((J==null?void 0:J.code)||(J==null?void 0:J.message)||"");if(U==="INVALID_PLAYER_PASSWORD"||U==="PASSWORD_REQUIRED"){const tt=m.players.find(K=>K.id===F);S.playerLoginError=`Incorrect password for ${x((tt==null?void 0:tt.name)||F)}. Please try again.`}else S.playerLoginError="Unable to unlock player profile. Please try again.";z()}}),(nt=t("rdmPlayerFirebaseForm"))==null||nt.addEventListener("submit",async b=>{var X,Y,J;b.preventDefault();const F=((Y=(X=t("playerFbEmail"))==null?void 0:X.value)==null?void 0:Y.trim())||"",O=((J=t("playerFbPassword"))==null?void 0:J.value)||"";S.playerLoginBusy=!0,S.playerLoginError="",z();try{const U=await cc(F,O);S.playerLoginBusy=!1,S.portalMode="player",S.portalPlayerId=U.playerId;const tt=m.players.find(K=>K.id===U.playerId);I(`Signed in as ${x((tt==null?void 0:tt.name)||U.playerId)}`),dt({screen:"playerPortal"},{replace:!0})}catch(U){S.playerLoginBusy=!1;const tt=String((U==null?void 0:U.message)||(U==null?void 0:U.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(tt)?S.playerLoginError="Invalid email or password. Please check your credentials.":S.playerLoginError=tt||"Unable to sign in with Firebase account.",z()}}),sf(),document.querySelectorAll("[data-public-tab]").forEach(b=>{b.addEventListener("click",()=>{dt({screen:"public",publicTab:b.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(b=>{b.addEventListener("click",()=>{if(b.dataset.openSubpage==="alerts"){Yt(!1),r();return}dt({screen:"subpage",morePage:b.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(b=>{b.addEventListener("click",()=>{b.dataset.openPlayer&&dt({screen:"playerDetail",detailPlayerId:b.dataset.openPlayer})}),b.tagName!=="BUTTON"&&b.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&b.dataset.openPlayer&&(F.preventDefault(),dt({screen:"playerDetail",detailPlayerId:b.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(b=>{b.addEventListener("click",()=>{cf(b.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(b=>{b.addEventListener("click",()=>{pl(b.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(b=>{b.addEventListener("click",()=>{si(b.dataset.openLiveScorer||"")})}),(it=t("btnDownloadDetailCard"))==null||it.addEventListener("click",async()=>{var F;const b=m.players.find(O=>O.id===S.detailPlayerId);if(b)try{const O=m.stats.find(U=>U.playerId===b.id)||null,X=((F=m.availability.find(U=>U.playerId===b.id))==null?void 0:F.status)||"",Y=String(b.name||"").trim().toUpperCase(),J=m.matches.filter(U=>{const tt=String((U==null?void 0:U.potm)||"").trim().toUpperCase();return tt&&(tt===b.id.toUpperCase()||Y&&tt===Y)}).length;await Ns({player:b,stat:O,availability:X,potmCount:J,brandLogo:gt()})}catch{I("Unable to export profile card")}});const o=t("squadSearchInput");o&&o.addEventListener("input",b=>{const F=b.target.selectionStart;S.squadQuery=b.target.value,z();const O=document.getElementById("squadSearchInput");if(O){O.focus();try{O.setSelectionRange(F,F)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(b=>{b.addEventListener("click",()=>{S.squadFilter=b.dataset.squadFilter,z()})}),document.querySelectorAll("[data-matches-sub]").forEach(b=>{b.addEventListener("click",()=>{S.matchesSubTab=b.dataset.matchesSub,z()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(b=>{b.addEventListener("click",()=>{S.matchesStatusFilter=b.dataset.matchesStatusFilter||"ALL",z()})}),document.querySelectorAll("[data-gallery-album]").forEach(b=>{b.addEventListener("click",()=>{S.galleryAlbum=b.dataset.galleryAlbum,z()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(b=>{b.addEventListener("click",()=>{const O=m.gallery.filter(X=>{const Y=String(X.album||"MEMORIES").toUpperCase();return S.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(Y):Y===S.galleryAlbum})[Number(b.dataset.zoomGallery)];O!=null&&O.image&&wi(O.image,x(O.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(b=>{b.addEventListener("click",()=>wi(b.dataset.zoomSrc,b.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(b=>{b.addEventListener("click",()=>ps(b.dataset.extUrl))}),of()}function re(t){Oe({title:`Connect Sync · ${x(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await $a(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await $s(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);z(),I("Cloud sync connected")}})}function sf(){var i,s,o,l,c,d,p,f;const t=S.portalPlayerId||ce();if(S.screen!=="playerPortal"||!t||!Ve(t)&&!mt())return;const e=m.players.find(u=>u.id===t);if(!e)return;const n=u=>document.getElementById(u),r=()=>ka(e.id)?!0:(re(e),!1);(i=n("btnPlayerPortalVerify"))==null||i.addEventListener("click",()=>re(e)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{var u;try{const y=m.stats.find(k=>k.playerId===e.id)||null,$=((u=m.availability.find(k=>k.playerId===e.id))==null?void 0:u.status)||"",g=String(e.name||"").trim().toUpperCase(),w=m.matches.filter(k=>{const v=String((k==null?void 0:k.potm)||"").trim().toUpperCase();return v&&(v===e.id.toUpperCase()||g&&v===g)}).length;await Ns({player:e,stat:y,availability:$,potmCount:w,brandLogo:gt()})}catch{I("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&xc({onSaveDataUrl:async u=>{try{await Ye(e.id,{image:u}),z(),I("Profile photo updated live")}catch(y){if(De(y)){re(e);return}throw y}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;Ie({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Ye(e.id,{image:""}),z(),I("Photo reset to RDM logo")},onPermissionDenied:()=>re(e)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let u=null;Oe({title:`Edit ${x(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async y=>{u={jersey:y.jersey,nick:y.nick,bio:y.bio},await Ye(e.id,u),z(),I("Profile updated live")},onPermissionDenied:()=>re(e)})});const a=async u=>{if(r())try{await xs(e.id,u),z(),I(`Availability: ${u}`)}catch(y){if(De(y)){re(e);return}I((y==null?void 0:y.message)||"Failed to save availability")}};(d=n("btnPortalAvailYes"))==null||d.addEventListener("click",()=>a("AVAILABLE")),(p=n("btnPortalAvailNo"))==null||p.addEventListener("click",()=>a("UNAVAILABLE")),(f=n("btnPortalAddSocial"))==null||f.addEventListener("click",()=>{if(!r())return;const u=Array.isArray(e.socials)?e.socials:[];if(u.length>=3)return I("Maximum 3 social links allowed");Oe({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async y=>{const $=Nt(y.url);if(!$)throw new Error("Valid https:// link required");const g=[...u,{name:y.name,url:$}].slice(0,3);await Ye(e.id,{socials:g}),z(),I("Social link added live")},onPermissionDenied:()=>re(e)})}),document.querySelectorAll("[data-portal-ext]").forEach(u=>{u.addEventListener("click",()=>ps(u.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(u=>{u.addEventListener("click",()=>{if(!r())return;const y=Number(u.dataset.portalDelSocial),$=Array.isArray(e.socials)?[...e.socials]:[];$.splice(y,1),Ie({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Ye(e.id,{socials:$}),z(),I("Social link removed")},onPermissionDenied:()=>re(e)})})})}function of(){var t;mt()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{dt({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>lf(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=m.players.find(r=>r.id===e.dataset.adminEditPlayer);n&&bt({title:`Edit ${x(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const a={...r};r.photo&&(a.image=await be(r.photo,700,.74)),await hc(n.id,a),z(),I("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,r=m.players.find(i=>i.id===n),a=async()=>{await gc(n),z(),I("Player removed")};Ie({title:"Remove Player",message:`Remove ${x((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:a,onPermissionDenied:()=>ge(a)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{ge()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,r=m.players.find(i=>i.id===n),a=m.stats.find(i=>i.playerId===n)||{};bt({title:`Stats · ${x((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:a.matches||0},{name:"runs",label:"Runs",type:"number",value:a.runs||0},{name:"highScore",label:"High Score",type:"number",value:a.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:a.wickets||0},{name:"fours",label:"Fours",type:"number",value:a.fours||0},{name:"sixes",label:"Sixes",type:"number",value:a.sixes||0},{name:"fifties",label:"50s",type:"number",value:a.fifties||0},{name:"hundreds",label:"100s",type:"number",value:a.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:a.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:a.economy||0},{name:"bestBowling",label:"Best Bowling",value:a.bestBowling||""},{name:"season",label:"Season",value:a.season||"2027"}],onSubmit:async i=>{const s=o=>Number(o||0)||0;await wt("PlayerStats",n,{playerId:n,matches:s(i.matches),runs:s(i.runs),highScore:s(i.highScore),wickets:s(i.wickets),fours:s(i.fours),sixes:s(i.sixes),fifties:s(i.fifties),hundreds:s(i.hundreds),strikeRate:s(i.strikeRate),economy:s(i.economy),bestBowling:String(i.bestBowling||"").trim(),season:String(i.season||"2027").trim()}),z(),I("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var a;const n=e.dataset.adminAvail,r=((a=m.availability.find(i=>i.playerId===n))==null?void 0:a.status)||"AVAILABLE";bt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async i=>{await xs(n,i.status),z(),I("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=m.matches.find(r=>r._docId===e.dataset.adminEditMatch);n&&dl(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=m.lineups.find(r=>r._docId===e.dataset.adminEditLineup);n&&bt({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:n.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:n.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(n.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(n.subs||[]).join(",")}],onSubmit:async r=>{const a=o=>[...new Set(String(o||"").split(",").map(l=>l.trim().toUpperCase()).filter(l=>/^RDM\d{3}$/.test(l)))],i=a(r.players).slice(0,11),s=a(r.subs).filter(o=>!i.includes(o));if(i.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await wt("PlayingXI",n._docId,{title:r.title,match:r.match,players:i,subs:s,createdMs:n.createdMs||Date.now()}),z(),I("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(a==="Tournaments"){const s=m.tournaments.find(o=>o._docId===i);if(!s)return;bt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:s.name||"",required:!0},{name:"season",label:"Season / Year",value:s.season||""},{name:"status",label:"Status",type:"select",value:s.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:s.position||""},{name:"venueName",label:"Venue",value:s.venueName||s.venue||""}],onSubmit:async o=>{await wt("Tournaments",s._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:s.createdMs||Date.now()}),z(),I("Tournament updated")}})}else if(a==="TeamRecords"){const s=m.records.find(o=>o._docId===i);if(!s)return;bt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:s.title||"",required:!0},{name:"value",label:"Record Value",value:s.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:s.player||""},{name:"season",label:"Season / Year",value:s.season||""}],onSubmit:async o=>{await wt("TeamRecords",s._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:s.createdMs||Date.now()}),z(),I("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(a==="News"){const s=m.news.find(o=>o._docId===i);if(!s)return;bt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await wt("News",s._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:s.createdMs||Date.now()}),z(),I("News updated")}})}else if(a==="Updates"){const s=m.updates.find(o=>o._docId===i);if(!s)return;bt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:s.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:s.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await wt("Updates",s._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:s.date||new Date().toISOString().slice(0,10),createdMs:s.createdMs||Date.now()}),z(),I("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=m.honours.find(r=>r._docId===e.dataset.adminEditHonour);n&&bt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await be(r.photo,900,.78):n.image||V.logoPath;await wt("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:a,order:n.order||99}),z(),I("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=m.gallery.find(r=>r._docId===e.dataset.adminEditGallery);n&&bt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await be(r.photo,960,.72):n.image;await wt("Gallery",n._docId,{image:a,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),z(),I("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=m.socials.find(r=>r._docId===e.dataset.adminEditSocial);n&&bt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await wt("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),z(),I("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),r=n[0]||"",a=n[1]||"",i=n[2]||"0";if(!r||!a)return;const s=async()=>{await vc(r,a,i==="1"),z(),I(i==="1"?"Pinned to Home":"Unpinned")};try{await s()}catch(o){if(De(o)){ge(s);return}I((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(!a||!i){I("Invalid record identifier");return}const s=async()=>{await yc(a,i),z(),I("Deleted")};Ie({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:s,onPermissionDenied:()=>ge(s)})})}))}function ge(t){Oe({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await dc(e.email,e.password),typeof t=="function"?await t():(z(),I("Firebase Cloud Sync connected"))}})}function bt(t){let e=null;Oe({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>ge(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function dl(t=null){bt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await wt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),z(),I("Match saved")}})}function lf(t){if(t==="liveScorer")return si("");if(t==="addMatch")return dl(null);if(t==="addNews")return bt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await wt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),z(),I("News added")}});if(t==="addUpdate")return bt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await wt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),z(),I("Update saved")}});if(t==="addGallery")return bt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await be(e.photo,960,.72);await wt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),z(),I("Photo uploaded")}});if(t==="addPlayer"){const e=m.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return bt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await be(r.photo,700,.74):"",i=Date.now();await wt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,socials:[],order:m.players.length+1,active:!0,createdMs:i,updatedMs:i}),z(),I("Player added")}})}if(t==="addLineup")return bt({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async e=>{const n=i=>[...new Set(String(i||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(e.players).slice(0,11),a=n(e.subs).filter(i=>!r.includes(i));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await wt("PlayingXI",null,{title:e.title,match:e.match,players:r,subs:a,createdMs:Date.now()}),z(),I("Playing XI published")}});if(t==="addHonour")return bt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await be(e.photo,900,.78):V.logoPath;await wt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:m.honours.length+1}),z(),I("Honour saved")}});if(t==="addTournament")return bt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await wt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),z(),I("Tournament added")}});if(t==="addRecord")return bt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await wt("TeamRecords",null,{...e,createdMs:Date.now()}),z(),I("Record saved")}});if(t==="editAppConfig")return bt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:ar(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(m.appVersionCode||ft.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:m.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:rr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Hh()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!m.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await be(e.logoPhoto,600,.8):"";await fc({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),z(),I("APK update settings synced to all devices")}});if(t==="addSocial")return bt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await wt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:m.socials.length+1}),z(),I("Social channel added")}})}function cf(t=""){const n=ni(m.players,m.stats,m.matches,m.achievements).ranked;if(!n.length){I("No squad players available to compare");return}let r=t&&n.some(s=>s.p.id===t)?t:n[0].p.id,a=(n.find(s=>s.p.id!==r)||n[0]).p.id;const i=()=>{const s=n.find(u=>u.p.id===r)||n[0],o=n.find(u=>u.p.id===a)||n[Math.min(1,n.length-1)]||s,l=vn(s.p.image,gt()),c=vn(o.p.image,gt()),d=u=>n.map(y=>`
      <option value="${h(y.p.id)}" ${y.p.id===u?"selected":""}>${h(x(y.p.name))} (${h(Ut[y.p.id]||y.p.id)})</option>
    `).join(""),f=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([u,y,$,g,w,k])=>{const v=Number(w!==void 0?w:y),A=Number(k!==void 0?k:$);let P=!1,N=!1;return g==="high"||g==="none"&&w!==void 0?v>A?P=!0:A>v&&(N=!0):g==="low"&&v>0&&A>0&&(v<A?P=!0:A<v&&(N=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${P?" is-leader":""}">${h(String(y))}</div>
          <div class="compareMetricLabel">${h(u)}</div>
          <div class="compareVal num${N?" is-leader":""}">${h(String($))}</div>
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
            <strong>${h(x(s.p.name))}</strong>
            <span>${h(x(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${h(c.src)}" alt="${h(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${o.potmCount>0?gn(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(x(o.p.name))}</strong>
            <span>${h(x(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${f}</div>
    `};xa({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:i(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",p=>{r=p.target.value,o.innerHTML=i(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",p=>{a=p.target.value,o.innerHTML=i(),l()})};l()}})}const oa="RDM_SCORER_UNDO_";function Cr(t){if(!t)return[];try{const e=localStorage.getItem(`${oa}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function rs(t,e){if(t)try{localStorage.setItem(`${oa}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${oa}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function as(t){var n,r,a,i;const e=new Set;return m.players.forEach(s=>{s!=null&&s.name&&e.add(x(s.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((i=t==null?void 0:t.bw)==null?void 0:i.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),[...e].map(s=>`<option value="${h(s)}">`).join("")}function df(t,e=new Set){var i,s,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),a=c=>{const d=String(c||"").trim();if(!d)return;const p=d.toLowerCase();r.has(p)||(r.add(p),n.push(d))};return m.players.forEach(c=>a(x((c==null?void 0:c.name)||""))),(((i=t==null?void 0:t.bt)==null?void 0:i.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((s=t==null?void 0:t.bt)==null?void 0:s.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function ul(t,e){const n=Oh(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${x(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),I("Scorecard summary copied to share!")}catch{I("Unable to copy scorecard")}}function pl(t){const e=()=>m.matches.find(s=>s._docId===t),n=e();if(!n){I("Match not found");return}let r="strategy",a="ALL";const i=s=>{const l=Ft(s)==="LIVE",c=x(s.opponent||"Opponent"),d=We(s),p=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),f=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),u=Ph(s.partnerships||""),y=(w,k,v,A)=>!w||!w.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(k)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${w.map(P=>{var M;const N=P.b>0?(P.r/P.b*100).toFixed(1):"0.0",j=l&&((M=d.live)==null?void 0:M.str)&&P.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${h(P.n)}${j?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${h(P.out||"not out")}</div></td><td><strong>${P.r}</strong></td><td>${P.b}</td><td>${P.f4}</td><td>${P.f6}</td><td>${N}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${A} (Wd ${v.wd}, Nb ${v.nb}, B ${v.b}, Lb ${v.lb}${v.p?`, Pen ${v.p}`:""})</div>
        </div>
      `,$=(w,k)=>!w||!w.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(k)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${w.map(v=>{const A=v.b>0?(v.r/(v.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${h(v.n)}</strong></td><td>${Dt(v.b)}</td><td>${v.m}</td><td>${v.r}</td><td><strong>${v.w}</strong></td><td>${A}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const w=d.lastCompletedOver;g=`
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
              <small>${d.bowlerRow?`${Dt(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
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
              Last Over (Ov ${w.o} · ${h(w.b)}): <strong>${w.r} run${w.r===1?"":"s"}</strong>, ${w.w} wkt · Score: <strong>${w.t}/${w.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${d.last6Runs} runs</strong> (${d.last6Wkts} wkt${d.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${d.last12Runs} runs</strong> · Wickets in hand: <strong>${d.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${s.date?`<div><strong>Schedule:</strong> ${h([s.date,s.time,s.venueName||s.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${s.tossWinner&&s.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${h(s.tossWinner)} opted to ${h(s.tossDecision||"bat")}</div>`:""}
          ${s.result?`<div><strong>Result:</strong> ${h(x(`${s.result}${s.margin?" · "+s.margin:""}`))}</div>`:""}
          ${s.potm?`<div><strong>Player of the Match:</strong> ${h(x(s.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const w=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,k=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&k.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const v=k.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${k.map(N=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${N.w}${N.w===1?"st":N.w===2?"nd":N.w===3?"rd":"th"} wkt</strong> · ${h(N.b1)} &amp; ${h(N.b2)}${N.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${N.r} (${N.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",A=d.fow.R.length||d.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${d.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${h(d.fow.R.join(" · "))}</div>`:""}
          ${d.fow.O.length?`<div><strong>${h(c)}:</strong> ${h(d.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",P=w?"":`
        ${s.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.batting)}</pre></div>`:""}
        ${s.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.bowling)}</pre></div>`:""}
        ${u?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(u)}</pre></div>`:""}
        ${s.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.fow)}</pre></div>`:""}
      `;g=w?`${y(d.batters.R,"RDM",d.rSide.x,p)}${$(d.bowlers.O,c)}${y(d.batters.O,c,d.oSide.x,f)}${$(d.bowlers.R,"RDM")}${v}${A}`:P||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=Ih(d,c);else{const w=[...d.recentBalls].reverse().filter(v=>a==="BOUNDARY"?v.code==="4"||v.code==="6":a==="WICKET"?v.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${w.length?`<div class="stackList">${w.map(v=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${sr(v.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${h(v.over)} · ${h(v.text||v.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${h(v.bowler||"")} to ${h(v.batter||"")}</span>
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
        ${mt()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};xa({title:`RDM vs ${x(n.opponent||"Opponent")}`,subtitle:`${Ft(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:i(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var f,u;l.querySelectorAll("[data-live-sc-tab]").forEach(y=>{y.addEventListener("click",()=>{r=y.dataset.liveScTab||"strategy";const $=e();$&&(l.innerHTML=i($),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(y=>{y.addEventListener("click",()=>{a=y.dataset.ballFilter||"ALL";const $=e();$&&(l.innerHTML=i($),c())})}),(f=l.querySelector("[data-sheet-share-scorecard]"))==null||f.addEventListener("click",()=>{const y=e();y&&ul(y,We(y))}),(u=l.querySelector("[data-sheet-open-scorer]"))==null||u.addEventListener("click",()=>{o(),si(t)})};c();const d=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const f=e();f&&(l.innerHTML=i(f),c())};window.addEventListener("rdm-matches-updated",d);const p=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",d),p.disconnect())});p.observe(document.body,{childList:!0})}})}function si(t=""){if(!mt()){I("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,a="",i="",s=!1;const o=()=>m.matches.find(f=>f._docId===e)||null,l=f=>Zo(f)||ia(f),c=(f,u)=>{if(!f||!u)return;const y=Cr(f);y.push(JSON.stringify(u)),rs(f,y)},d=()=>{var $,g;const f=m.matches.filter(w=>Ft(w)!=="CANCELLED"),u=($=m.players[0])!=null&&$.name?x(m.players[0].name):"Rehan Akhtar",y=(g=m.players[2])!=null&&g.name?x(m.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${h(u)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${h(y)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${as(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${f.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${f.slice(0,10).map(w=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${h(x(w.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${h(x(w.matchStatus||w.status||"Match"))} · ${h(w.ourScore||"0/0")} vs ${h(w.oppScore||"0/0")} · ${h(w.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${h(w._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},p=f=>{const u=l(f),y=We(f),$=x(f.opponent||"Opponent"),g=Cr(e).length,w=as(u),k=y.batKey,v=k==="R"?"O":"R",A=(u.bt[k]||[]).filter(_=>_.out==="retired hurt"||_.out==="not out"&&_.n!==u.str&&_.n!==u.nstr),P=(u.bw[v]||[]).map(_=>_.n).filter(_=>_&&_.toLowerCase()!==(u.bwl||"").toLowerCase()),N=new Set((u.bt[k]||[]).filter(_=>_.out&&_.out!=="not out"&&_.out!=="retired hurt").map(_=>_.n)),j=df(u,N),M=n!=="NONE"?`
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
            ${P.slice(0,6).map(_=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${h(_)}">${h(_)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",D=a==="STR"?`Edit / Change Striker (${u.str||"TBA"})`:a==="NSTR"?`Edit / Change Non-Striker (${u.nstr||"TBA"})`:a==="BWL"?`Edit / Change Bowler (${u.bwl||"TBA"})`:"",H=a?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${h(D)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${h(a==="STR"?u.str:a==="NSTR"?u.nstr:u.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${j.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${j.slice(0,8).map(_=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${h(_)}">${h(_)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${u.inn} · ${u.bat==="RDM"?"RDM Batting":`${h($)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${u.ov} Ov${u.tgt>0?` · Target ${u.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${h(y.ourDisplay)}</span>
          <span>${h($)}: ${h(y.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${y.tone==="win"?"is-win":y.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${h(y.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${h(y.crrText)}${y.target>0?` · RRR ${h(y.rrrText)}`:""} · P'ship ${u.pt.r} (${u.pt.b}b)</div>
        </div>
        ${u.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${u.cor||0}r)</span>${u.co.map(sr).join("")}</div>`:""}
      </div>

      ${C}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${a==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${h(u.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${y.strikerRow?`${y.strikerRow.r} (${y.strikerRow.b}) · ${y.strikerRow.f4}×4 ${y.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${h(u.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${y.nonStrikerRow?`${y.nonStrikerRow.r} (${y.nonStrikerRow.b}) · ${y.nonStrikerRow.f4}×4 ${y.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${h(u.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${y.bowlerRow?`${Dt(y.bowlerRow.b)}-${y.bowlerRow.m}-${y.bowlerRow.r}-${y.bowlerRow.w}`:"0.0-0-0-0"}</div>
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
            ${A.length?`<div class="kdmChipRow" style="margin-top:4px;">${A.map(_=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${h(_.n)}">${h(_.n)} (resume)</button>`).join("")}</div>`:""}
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
    `};xa({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?p(o()):d(),onReady:(f,u)=>{const y=f.querySelector(".customSheetBody"),$=()=>{const k=e?o():null;y.innerHTML=k?p(k):d(),w()},g=async(k,v={})=>{if(s||!e)return;const A=o();if(A){s=!0;try{const P=ns(A,k,v);await vi(e,P),z(),$(),v.complete&&I("Match completed & synced live!")}catch(P){De(P)?ge(()=>$()):I((P==null?void 0:P.message)||"Unable to sync ball")}finally{s=!1}}},w=()=>{var P,N,j,M,C,D,H,_,q,rt,E,B,L,nt,it,b,F,O,X,Y,J,U,tt,K;const k=y.querySelector("#liveQuickStartForm");if(k){y.querySelectorAll("[data-qs-overs]").forEach(T=>{T.addEventListener("click",()=>{const W=y.querySelector("#qsOversInput");W&&(W.value=T.dataset.qsOvers)})});const R=()=>{var Z,at;const T=(Z=y.querySelector("#qsTossWinner"))==null?void 0:Z.value,W=(at=y.querySelector("#qsTossDecision"))==null?void 0:at.value,Q=y.querySelector("#qsBattingSide");Q&&T&&W&&(Q.value=T==="RDM"&&W==="BAT"||T==="OPP"&&W==="BOWL"?"RDM":"OPP")};(P=y.querySelector("#qsTossWinner"))==null||P.addEventListener("change",R),(N=y.querySelector("#qsTossDecision"))==null||N.addEventListener("change",R),k.addEventListener("submit",async T=>{if(T.preventDefault(),!s){s=!0;try{const W=new FormData(k),Q=String(W.get("opponent")||"").trim(),Z=Math.max(1,Math.min(50,Number(W.get("overs"))||20)),at=String(W.get("tossWinner")||"RDM"),Et=String(W.get("tossDecision")||"BAT"),pt=String(W.get("battingSide")||"RDM"),xt=String(W.get("venueName")||"Mahuawan Ground").trim(),Rt=String(W.get("striker")||"").trim(),ue=String(W.get("nonStriker")||"").trim(),Ct=String(W.get("bowler")||"").trim(),lt={opponent:Q,overs:Z,tossWinner:at==="OPP"?"OPPONENT":"RDM",tossDecision:Et==="BOWL"?"BOWLING":"BATTING",venueName:xt,venue:xt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},_e=ia(lt,{battingSide:pt,oversLimit:Z,tossWinner:at,tossDecision:Et,striker:Rt,nonStriker:ue,bowler:Ct}),Wt={...lt,...ns(lt,_e)};e=await vi(null,Wt),z(),$(),I("Live match started!")}catch(W){De(W)?ge(()=>$()):I((W==null?void 0:W.message)||"Unable to start live match")}finally{s=!1}}})}y.querySelectorAll("[data-pick-live-match]").forEach(R=>{R.addEventListener("click",()=>{e=R.dataset.pickLiveMatch,$()})});const v=o();if(!v)return;y.querySelectorAll("[data-tap-edit-slot]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.tapEditSlot;a=a===T?"":T,$()})}),(j=y.querySelector("#btnCloseEditSlot"))==null||j.addEventListener("click",()=>{a="",$()}),y.querySelectorAll("[data-fill-edit-name]").forEach(R=>{R.addEventListener("click",()=>{const T=y.querySelector("#inpEditSlotName");T&&(T.value=R.dataset.fillEditName)})});const A=async R=>{var Z,at;const T=(at=(Z=y.querySelector("#inpEditSlotName"))==null?void 0:Z.value)==null?void 0:at.trim();if(!T){I("Enter a player name");return}const W=l(v);c(e,W);const Q=Rr(W,a,T,R);a="",await g(Q),I(R==="RENAME"?"Player renamed":"Player switched")};(M=y.querySelector("#btnEditSlotRename"))==null||M.addEventListener("click",()=>A("RENAME")),(C=y.querySelector("#btnEditSlotReplace"))==null||C.addEventListener("click",()=>A("REPLACE")),y.querySelectorAll("[data-quick-next-bowler]").forEach(R=>{R.addEventListener("click",async()=>{const T=l(v);c(e,T),await g(Rr(T,"BWL",R.dataset.quickNextBowler,"REPLACE")),I(`Bowler: ${R.dataset.quickNextBowler}`)})}),(D=y.querySelector("#btnConfirmNextBowler"))==null||D.addEventListener("click",async()=>{var W,Q;const R=(Q=(W=y.querySelector("#inpNextBowlerPrompt"))==null?void 0:W.value)==null?void 0:Q.trim();if(!R){I("Select next bowler");return}const T=l(v);c(e,T),await g(Rr(T,"BWL",R,"REPLACE"))}),y.querySelectorAll("[data-toggle-extra]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.toggleExtra;n=n===T?"NONE":T,n!=="NB"&&(r=!1),$()})}),(H=y.querySelector("#btnClearExtraMod"))==null||H.addEventListener("click",()=>{n="NONE",r=!1,$()}),(_=y.querySelector("#btnToggleNbBye"))==null||_.addEventListener("click",()=>{r=!r,$()}),y.querySelectorAll("[data-score-runs]").forEach(R=>{R.addEventListener("click",async()=>{const T=Number(R.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&T===0){I("Bye/Leg Bye needs at least 1 run");return}const W=l(v);c(e,W);const Q=Dn(W,{runs:T,extraType:n,nbBye:r});n="NONE",r=!1,await g(Q)})}),(q=y.querySelector("[data-score-custom-5]"))==null||q.addEventListener("click",async()=>{const R=l(v);c(e,R);const T=Dn(R,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(T)}),(rt=y.querySelector("#btnScrSwapStrike"))==null||rt.addEventListener("click",async()=>{const R=l(v);c(e,R),await g(Eh(R))}),(E=y.querySelector("#btnScrUndo"))==null||E.addEventListener("click",async()=>{const R=Cr(e),T=R.pop();T&&(rs(e,R),await g(JSON.parse(T)),I("Undid last action"))}),y.querySelectorAll("[data-close-subpanel]").forEach(R=>{R.addEventListener("click",()=>{i="",$()})}),(B=y.querySelector("#btnScrToggleWicket"))==null||B.addEventListener("click",()=>{i=i==="WICKET"?"":"WICKET",$()}),(L=y.querySelector("#scrDismissal"))==null||L.addEventListener("change",R=>{const T=y.querySelector("#scrOutBatterWrap");T&&(T.style.display=R.target.value==="run out"?"block":"none")}),y.querySelectorAll("[data-fill-next-batter]").forEach(R=>{R.addEventListener("click",()=>{const T=y.querySelector("#scrNextBatter");T&&(T.value=R.dataset.fillNextBatter)})}),(nt=y.querySelector("#btnScrConfirmWicket"))==null||nt.addEventListener("click",async()=>{var xt,Rt,ue,Ct,lt,_e,Wt;const R=l(v),T=((xt=y.querySelector("#scrDismissal"))==null?void 0:xt.value)||"b",W=((Rt=y.querySelector("#scrOutSide"))==null?void 0:Rt.value)||"STR",Q=((Ct=(ue=y.querySelector("#scrFielder"))==null?void 0:ue.value)==null?void 0:Ct.trim())||"",Z=Number((lt=y.querySelector("#scrWicketRuns"))==null?void 0:lt.value)||0,at=((Wt=(_e=y.querySelector("#scrNextBatter"))==null?void 0:_e.value)==null?void 0:Wt.trim())||"";c(e,R),i="";const Et=n;n="NONE",r=!1;const pt=Dn(R,{runs:Z,extraType:Et,isWicket:!0,dismissal:T,fielder:Q,outSide:W,nextBatter:at});await g(pt)}),(it=y.querySelector("#btnScrRetireToggle"))==null||it.addEventListener("click",()=>{i=i==="RETIRE"?"":"RETIRE",$()}),(b=y.querySelector("#btnScrConfirmRetire"))==null||b.addEventListener("click",async()=>{var Q,Z,at;const R=l(v),T=((Q=y.querySelector("#scrRetireWho"))==null?void 0:Q.value)||"STR",W=((at=(Z=y.querySelector("#scrRetireNext"))==null?void 0:Z.value)==null?void 0:at.trim())||"";c(e,R),i="",await g(Rh(R,{who:T,nextBatter:W}))}),(F=y.querySelector("#btnScrPenaltyToggle"))==null||F.addEventListener("click",()=>{i=i==="PENALTY"?"":"PENALTY",$()}),(O=y.querySelector("#btnScrConfirmPenalty"))==null||O.addEventListener("click",async()=>{var Q,Z,at;const R=l(v),T=Math.max(1,Number((Q=y.querySelector("#scrPenaltyRuns"))==null?void 0:Q.value)||5),W=((at=(Z=y.querySelector("#scrPenaltyNote"))==null?void 0:Z.value)==null?void 0:at.trim())||"";c(e,R),i="",await g(Dn(R,{runs:T,extraType:"PEN",commentary:W?`Penalty +${T} (${W})`:""}))}),(X=y.querySelector("#btnScrSwitchInnings"))==null||X.addEventListener("click",()=>{i=i==="INNINGS"?"":"INNINGS",$()}),(Y=y.querySelector("#btnScrConfirmInnings"))==null||Y.addEventListener("click",async()=>{var W,Q,Z,at,Et,pt;const R=l(v);c(e,R),i="";const T=Th(R,{striker:((Q=(W=y.querySelector("#scrInnStriker"))==null?void 0:W.value)==null?void 0:Q.trim())||"",nonStriker:((at=(Z=y.querySelector("#scrInnNonStriker"))==null?void 0:Z.value)==null?void 0:at.trim())||"",bowler:((pt=(Et=y.querySelector("#scrInnBowler"))==null?void 0:Et.value)==null?void 0:pt.trim())||""});await g(T),I("2nd Innings started")}),(J=y.querySelector("#btnScrFinishToggle"))==null||J.addEventListener("click",()=>{i=i==="FINISH"?"":"FINISH",$()}),(U=y.querySelector("#btnScrConfirmFinish"))==null||U.addEventListener("click",async()=>{var Q,Z,at;const R=l(v),T=((Q=y.querySelector("#scrFinishResult"))==null?void 0:Q.value)||"",W=((at=(Z=y.querySelector("#scrFinishPotm"))==null?void 0:Z.value)==null?void 0:at.trim())||"";i="",await g(R,{complete:!0,result:T,potm:W}),u()}),(tt=y.querySelector("#btnScrShare"))==null||tt.addEventListener("click",()=>{ul(v,We(v))}),(K=y.querySelector("#btnScrViewPublic"))==null||K.addEventListener("click",()=>{u(),pl(e)})};w()}})}async function hl(t){const e=yt(),n=e?await Ol():!0;Pc({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>fa(),onSubscribeProgress:r=>ql(r),onDownload:async()=>e?await Ul(t.apkUrl||rr()):(fs(t.apkUrl||rr()),I(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function nn(t=!1){const e=dn();if(!e.hasUpdate)return t&&I(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await Ql({checkResult:e,forcePrompt:t,onPrompt:r=>hl(r)});return!!(n!=null&&n.prompted)}function uf(){if(el())return;const t=Date.now();if(t-S.lastBackPressAt<2e3){Il();return}S.lastBackPressAt=t,I("Press back again to exit RDM Official")}function pf(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:1450)}async function hf(){en(S.theme),pf(),requestAnimationFrame(()=>Rn());try{const i=new URLSearchParams(window.location.search).get("key")||"";if(i.trim()){const s=await Sl(i);(s==null?void 0:s.role)==="admin"?(S.portalMode="admin",S.screen="portalAuth"):(s==null?void 0:s.role)==="player"&&s.playerId&&(S.portalMode="player",S.portalPlayerId=s.playerId,S.screen="playerPortal")}}catch{}const t=tl();ct.length=0,ct.push(t);try{window.history.replaceState({rdmIdx:0},"",Le(t))}catch{}window.addEventListener("popstate",()=>{if(fe()){Cs();try{window.history.pushState({rdmIdx:ct.length-1},"",Le(ct[ct.length-1]))}catch{}return}if(S.drawerOpen){Yt(!1);try{window.history.pushState({rdmIdx:ct.length-1},"",Le(ct[ct.length-1]))}catch{}return}ct.length>1&&(ct.pop(),ii(ct[ct.length-1]))}),await Dl(uf),window.addEventListener("rdm-pwa-ready",()=>{(S.screen==="public"&&S.publicTab==="more"||S.screen==="subpage"&&S.morePage==="download")&&z()}),await At();const e=async()=>{try{if(await bs(),!Sc())return;if((await sn()).allRuntimeGranted){Je();return}if(yt()){Je(),await Lr();return}setTimeout(async()=>{if(fe())return;const s=await sn();if(s.notifications){Je();return}Je(),Ls({perms:s,alerts:kn(),isNative:yt(),onAllowAll:async()=>await Lr(),onOpenAppSettings:()=>ms(),onOpenInstallSettings:()=>fa(),onMarkAllRead:()=>{Es(),n()},onClearAlerts:()=>{Rs(),n()},onOpenAlertTarget:o=>dt(o)})},1800)}catch{}};function n(){const i=document.getElementById("btnOpenAlerts");if(!i)return;const s=Ms();let o=i.querySelector(".topAlertDot");s>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),i.appendChild(o)):s===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),a=!1;Cn(m).catch(()=>{}),e(),Ur().then(i=>{var s;(s=i==null?void 0:i.otaResult)!=null&&s.updated&&I(`Updated silently to v${i.otaResult.otaVersion||""}`),nn(!1)}).catch(()=>{}),Hl(()=>{At().then(()=>{Cn(m).catch(()=>{}),fe()?a=!0:z()}).catch(()=>{});const i=Date.now();i-r<3e4||(r=i,Ur().then(()=>{nn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{At().then(()=>{Cn(m).catch(()=>{}),fe()?a=!0:z()}).catch(()=>{})}),window.addEventListener("rdm-overlay-closed",()=>{a&&!fe()&&(a=!1,z(),nn(!1))}),sc(()=>{Cn(m).catch(()=>{});const i=document.activeElement,s=i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.tagName==="SELECT");!fe()&&!s?(a=!1,z(),nn(!1)):a=!0}),pc(({role:i,playerId:s,verified:o})=>{if(o&&i==="player"&&s&&(S.portalPlayerId=s,S.screen==="playerAuth")){S.portalMode="player",dt({screen:"playerPortal"},{replace:!0}),Rn();return}S.portalMode==="admin"?o&&i==="admin"?dt({screen:"admin",adminTab:"overview"},{replace:!0}):dt({screen:"portalAuth"},{replace:!0}):S.screen==="portalAuth"&&o&&i==="admin"?dt({screen:"admin",adminTab:"overview"},{replace:!0}):S.screen==="admin"&&!(o&&i==="admin")?dt({screen:"portalAuth"},{replace:!0}):S.screen==="playerPortal"&&!(Ve(S.portalPlayerId||ce())||mt())?dt({screen:"playerAuth"},{replace:!0}):z(),Rn()}),setTimeout(()=>Rn(),1200)}hf();export{ua as W};
