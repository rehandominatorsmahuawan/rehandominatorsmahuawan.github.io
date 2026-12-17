(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const St={versionName:"1.3.1",versionCode:6},Ys="https://rehandominatorsmahuawan.github.io/metadata.json",Sc="https://rehandominatorsmahuawan.github.io/version.json",$c="https://rehandominatorsmahuawan.github.io/ota/manifest.json",kc=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],Zi={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Js(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(Zi,n)?Zi[n]:e}function oa(t="0.0.0",e="0.0.0"){const n=i=>String(i||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),a=n(e),s=Math.max(r.length,a.length,3);for(let i=0;i<s;i++){const o=r[i]||0,l=a[i]||0;if(o<l)return-1;if(o>l)return 1}return 0}const j={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:St.versionName,metadataUrl:Ys,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},zt={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},la={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},ie=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=la[t[0]])==null?void 0:n.nick)||"",bio:((r=la[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),Tn=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],Nn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function x(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(s,i,o,l)=>{var p;const c=((p=l.slice(o).match(/^[a-z]+/i))==null?void 0:p[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):i.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,s=>s.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function h(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ot(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function Fe(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function kr(t,e=""){const n=String(t||"").trim();return Fe(n)?e&&!Fe(e)?e:j.logoPath:n}const Va=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],Qs=new Map(Va.map(t=>[t.id,t]));function ja(t){return t==="copper"||t==="leather"||t==="turf"||t==="azure"||t==="alabaster"||t==="daylight"?"crimson":t==="carbon"||t==="night"?"floodlight":Qs.has(t)?t:"crimson"}function Zs(t){return Qs.get(ja(t))||Va[0]}async function Pc(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var je;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(je||(je={}));class qr extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const xc=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Ac=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>e!==null?e.name:xc(t),s=()=>a()!=="web",i=d=>{const u=c.get(d);return!!(u!=null&&u.platforms.has(a())||o(d))},o=d=>{var u;return(u=n.PluginHeaders)===null||u===void 0?void 0:u.find(f=>f.name===d)},l=d=>t.console.error(d),c=new Map,p=(d,u={})=>{const f=c.get(d);if(f)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),f.proxy;const m=a(),v=o(d);let y;const w=async()=>(!y&&m in u?y=typeof u[m]=="function"?y=await u[m]():y=u[m]:e!==null&&!y&&"web"in u&&(y=typeof u.web=="function"?y=await u.web():y=u.web),y),$=(_,E)=>{var B,H;if(v){const M=v==null?void 0:v.methods.find(I=>E===I.name);if(M)return M.rtype==="promise"?I=>n.nativePromise(d,E.toString(),I):(I,Z)=>n.nativeCallback(d,E.toString(),I,Z);if(_)return(B=_[E])===null||B===void 0?void 0:B.bind(_)}else{if(_)return(H=_[E])===null||H===void 0?void 0:H.bind(_);throw new qr(`"${d}" plugin is not implemented on ${m}`,je.Unimplemented)}},S=_=>{let E;const B=(...H)=>{const M=w().then(I=>{const Z=$(I,_);if(Z){const R=Z(...H);return E=R==null?void 0:R.remove,R}else throw new qr(`"${d}.${_}()" is not implemented on ${m}`,je.Unimplemented)});return _==="addListener"&&(M.remove=async()=>E()),M};return B.toString=()=>`${_.toString()}() { [capacitor code] }`,Object.defineProperty(B,"name",{value:_,writable:!1,configurable:!1}),B},P=S("addListener"),A=S("removeListener"),C=(_,E)=>{const B=P({eventName:_},E).then(I=>I),H=async()=>{const I=await B;await A({eventName:_,callbackId:I})},M=new Promise(I=>B.then(()=>I({remove:H})));return M.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},M},q=new Proxy({},{get(_,E){switch(E){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return v?C:P;case"removeListener":return A;default:return S(E)}}});return r[d]=q,c.set(d,{name:d,proxy:q,platforms:new Set([...Object.keys(u),...v?[m]:[]])}),q};return n.convertFileSrc||(n.convertFileSrc=d=>d),n.getPlatform=a,n.handleError=l,n.isNativePlatform=s,n.isPluginAvailable=i,n.registerPlugin=p,n.Exception=qr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},_c=t=>t.Capacitor=Ac(t),Lt=_c(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),ue=Lt.registerPlugin;class Ga{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const s=this.windowListeners[e];s&&!s.registered&&this.addWindowListener(s),r&&this.sendRetainedArgumentsForEvent(e);const i=async()=>this.removeListener(e,n);return Promise.resolve({remove:i})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const a=this.listeners[e];if(!a){if(r){let s=this.retainedEventArguments[e];s||(s=[]),s.push(n),this.retainedEventArguments[e]=s}return}a.forEach(s=>s(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new Lt.Exception(e,je.Unimplemented)}unavailable(e="not available"){return new Lt.Exception(e,je.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[e].splice(a,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const ts=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),es=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Mc extends Ga{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[a,s]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=es(a).trim(),s=es(s).trim(),n[a]=s}),n}async setCookie(e){try{const n=ts(e.key),r=ts(e.value),a=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",s=(e.path||"/").replace("path=",""),i=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${s}; ${i};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}ue("CapacitorCookies",{web:()=>new Mc});const Ec=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;e(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(t)}),Rc=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(a=>a.toLocaleLowerCase()).reduce((a,s,i)=>(a[s]=t[e[i]],a),{})},Cc=(t,e=!0)=>t?Object.entries(t).reduce((r,a)=>{const[s,i]=a;let o,l;return Array.isArray(i)?(l="",i.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${s}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(i):i,l=`${s}=${o}`),`${r}&${l}`},"").substr(1):null,Tc=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),a=Rc(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(a.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[i,o]of Object.entries(t.data||{}))s.set(i,o);n.body=s.toString()}else if(a.includes("multipart/form-data")||t.data instanceof FormData){const s=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{s.append(l,o)});else for(const o of Object.keys(t.data))s.append(o,t.data[o]);n.body=s;const i=new Headers(n.headers);i.delete("content-type"),n.headers=i}else(a.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Nc extends Ga{async request(e){const n=Tc(e,e.webFetchExtra),r=Cc(e.params,e.shouldEncodeUrlParams),a=r?`${e.url}?${r}`:e.url,s=await fetch(a,n),i=s.headers.get("content-type")||"";let{responseType:o="text"}=s.ok?e:{};i.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await s.blob(),l=await Ec(c);break;case"json":l=await s.json();break;case"document":case"text":default:l=await s.text()}const p={};return s.headers.forEach((d,u)=>{p[u]=d}),{data:l,headers:p,status:s.status,url:s.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}ue("CapacitorHttp",{web:()=>new Nc});var ns;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(ns||(ns={}));var rs;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(rs||(rs={}));class Lc extends Ga{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}ue("SystemBars",{web:()=>new Lc});const Bc="modulepreload",Ic=function(t,e){return new URL(t,e).href},as={},za=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){let i=function(p){return Promise.all(p.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=i(n.map(p=>{if(p=Ic(p,r),p in as)return;as[p]=!0;const d=p.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!r)for(let v=o.length-1;v>=0;v--){const y=o[v];if(y.href===p&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${u}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":Bc,d||(m.as="script"),m.crossOrigin="",m.href=p,c&&m.setAttribute("nonce",c),document.head.appendChild(m),d)return new Promise((v,y)=>{m.addEventListener("load",v),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${p}`)))})}))}function s(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return a.then(i=>{for(const o of i||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})},Ka=ue("App",{web:()=>za(()=>import("./web-DDSKQN4q.js"),[],import.meta.url).then(t=>new t.AppWeb)});var tr;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(tr||(tr={}));var is;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(is||(is={}));const Hr=ue("StatusBar"),Dc=ue("SplashScreen",{web:()=>za(()=>import("./web-DG9Grixw.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var ss;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(ss||(ss={}));var os;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(os||(os={}));const ls=ue("Keyboard"),to=ue("Browser",{web:()=>za(()=>import("./web-CO7K4zaG.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),bt=Lt.isNativePlatform()?ue("RdmUpdater"):null;let cs=!1,Ie=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),Ie=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function kt(){return Lt.isNativePlatform()&&Lt.getPlatform()==="android"}function ye(){return Lt.isNativePlatform()}function eo(){return!Lt.isNativePlatform()&&!!Ie}async function Oc(){if(!Ie)return!1;try{await Ie.prompt();const t=await Ie.userChoice;if((t==null?void 0:t.outcome)==="accepted")return Ie=null,!0}catch{}return!1}async function no(t="crimson"){const e=Zs(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Lt.isNativePlatform())try{await Hr.setOverlaysWebView({overlay:!1}),await Hr.setBackgroundColor({color:n}),await Hr.setStyle({style:e.dark?tr.Dark:tr.Light})}catch{}}async function Fc(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await no(e),Lt.isNativePlatform()){try{ls.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),ls.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!cs&&typeof t=="function"){cs=!0;try{Ka.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function Wn(){if(Lt.isNativePlatform())try{await Dc.hide({fadeOutDuration:220})}catch{}}async function Uc(){if(Lt.isNativePlatform())try{await Ka.exitApp()}catch{}}async function Xa(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Lt.isNativePlatform())try{return await to.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function ro(){if(!kt()||!bt)return null;try{return await bt.getVersionInfo()}catch{return null}}async function qc(){if(!kt()||!bt)return!1;try{const t=await bt.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function Ya(){if(!kt()||!bt)return!1;try{const t=await bt.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Hc(t){if(!kt()||!bt)return{updated:!1};try{return await bt.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Wc(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!kt()||!bt)throw new Error("Native APK updater is only available inside the Android app.");return await bt.downloadAndInstallApk({url:e})}function Vc(t){if(!kt()||!bt||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=bt.addListener("apkDownloadProgress",a=>{n||t(a||{})});Promise.resolve(r).then(a=>{var s;if(n)try{(s=a==null?void 0:a.remove)==null||s.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function jc(t){if(!Lt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=Ka.addListener("appStateChange",({isActive:a})=>{a&&!n&&t()});Promise.resolve(r).then(a=>{var s;if(n)try{(s=a==null?void 0:a.remove)==null||s.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function ao(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(kt()&&bt)return await bt.downloadAndInstallApk({url:e});if(Lt.isNativePlatform())try{return await to.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Gc(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function zc(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),a=r?r[1]:e,s=atob(n[1]),i=new Uint8Array(s.length);for(let o=0;o<s.length;o++)i[o]=s.charCodeAt(o);return new Blob([i],{type:a})}catch{return null}}async function io({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var p;const a=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),s=t||(e?await Gc(e):""),i=e||(s?zc(s):null);if(kt()&&bt&&s)try{const d=await bt.saveImageToGallery({dataUrl:s,fileName:a});if(d!=null&&d.saved)return{ok:!0,method:d.shared?"share":"gallery",fileName:d.fileName||a}}catch{}if(typeof window<"u"&&((p=window.RdmAndroidBridge)!=null&&p.saveImageToGallery)&&s)try{if(window.RdmAndroidBridge.saveImageToGallery(s,a))return{ok:!0,method:"gallery",fileName:a}}catch{}if(i&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const d=new File([i],a,{type:i.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[d]}))return await navigator.share({files:[d],title:a,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:a}}catch(d){if(d&&d.name==="AbortError")return{ok:!1,method:"cancelled",fileName:a}}if(Lt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:s,blob:i,fileName:a,playerId:String(r||"").trim()};let o=s||"",l=!1;if(i&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(o=URL.createObjectURL(i),l=!0),!o)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=o,c.download=a,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},1e4),{ok:!0,method:"downloads",fileName:a}}async function bn(){if(kt()&&bt)try{const e=await bt.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function ca(){if(kt()&&bt)try{return await bt.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await bn()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await bn()}async function so(){if(kt()&&bt)try{const t=await bt.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function Kc({title:t,body:e,tag:n="updates",id:r}){var i;const a=String(t||"Rehan Dominators Mahuawan"),s=String(e||"New update available in RDM Official.");if(kt()&&bt)try{const o=await bt.showNotification({title:a,body:s,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((i=navigator.serviceWorker)!=null&&i.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(a,{body:s,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(a,{body:s,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function oo(){if(!kt()||!bt)return!1;try{const t=await bt.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}async function Xc(){if(!kt()||!bt)return!1;try{const t=await bt.getBiometricStatus();return!!(t!=null&&t.available)}catch{return!1}}async function Yc({title:t="Unlock RDM Profile Editing",subtitle:e="Verify with fingerprint, face, or device lock"}={}){if(!kt()||!bt)throw new Error("Biometric unlock requires the native Android APK.");const n=await bt.authenticateBiometric({title:t,subtitle:e});return!!(n!=null&&n.verified)}const yn=Ys;function da(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function gn(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function Jc(t,e){const n=String(t||"").trim()||"0.0.0",r=gn(e);return`rdm-dismiss-update-${n}-${r}`}function Qc(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=gn(n),a=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),s=String(a||"").trim();if(!r&&!s)return null;const i=String(e.versionName||St.versionName).trim(),o=gn(e.versionCode)||St.versionCode;return{versionCode:r||o,versionName:s||i,apkDownloadUrl:da(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||j.apkDownloadUrl),apkReleasesUrl:da(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||j.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function Zc({metadataUrl:t=yn,isNative:e=ye(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const s=da(t,yn),i=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(i("./metadata.json")),o.push(i(s)),[...new Set(o)]}async function lo({metadataUrl:t=yn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=ye(),fallback:a=St}={}){if(typeof e!="function")return null;const s=Zc({metadataUrl:t,isNative:r}),i=typeof AbortController<"u"?new AbortController:null,o=i?setTimeout(()=>i.abort(),n):null;try{for(const l of s)try{const c=await e(l,{cache:"no-store",signal:i==null?void 0:i.signal});if(!c||!c.ok)continue;const p=await c.json(),d=Qc(p,a);if(d)return{...d,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function co({installedVersionCode:t=St.versionCode,installedVersionName:e=St.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(t)||0,s=Number(n)||0;if(s>0&&a>0){if(s>a)return!0;if(s<a)return!1}return r&&e?oa(e,r)<0:!1}async function td({metadataUrl:t=yn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=ro,installedFallback:a=St,isNative:s=ye()}={}){const i=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=gn(i==null?void 0:i.versionCode)||gn(a==null?void 0:a.versionCode)||St.versionCode,l=String((i==null?void 0:i.versionName)||(a==null?void 0:a.versionName)||St.versionName).trim(),c=await lo({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:s,fallback:{versionCode:o,versionName:l,apkDownloadUrl:j.apkDownloadUrl,apkReleasesUrl:j.apkReleasesUrl}});return c?{ok:!0,hasUpdate:co({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||yn}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:j.apkDownloadUrl,releasesUrl:j.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function ed(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=Jc(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function nd({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const s=t||await td(a);return!s||!s.hasUpdate?{prompted:!1,result:s}:!e&&!s.forceUpdate&&ed(s,r)?{prompted:!1,dismissed:!0,result:s}:typeof n=="function"?(await n(s),{prompted:!0,result:s}):{prompted:!1,result:s}}const Pr="rdm_apk_player_edit_pin_v1_",er="rdm_apk_player_pin_attempts_v1_",Ja=900*1e3,ds=5,us=60*1e3,ge=new Map;function Vt(t){return String(t||"").trim().toUpperCase()}function nr(t){return String(t??"").replace(/\D+/g,"").slice(0,4)}function xr(t){return/^\d{4}$/.test(String(t??""))}function rd(t){function e(d,u){return d>>>u|d<<32-u}const n=Math.pow,r=n(2,32);let a="";const s=[],i=t.length*8,o=[],l=[];let c=0;const p={};for(let d=2;c<64;d++)if(!p[d]){for(let u=0;u<313;u+=d)p[u]=d;o[c]=n(d,.5)*r|0,l[c++]=n(d,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let d=0;d<t.length;d++){const u=t.charCodeAt(d);s[d>>2]|=u<<(3-d)%4*8}s[s.length]=i/r|0,s[s.length]=i;for(let d=0;d<s.length;){const u=s.slice(d,d+=16),f=o.slice(0);for(let m=0;m<64;m++){const v=u[m-15],y=u[m-2],w=o[0],$=o[4],S=o[7]+(e($,6)^e($,11)^e($,25))+($&o[5]^~$&o[6])+l[m]+(u[m]=m<16?u[m]:u[m-16]+(e(v,7)^e(v,18)^v>>>3)+u[m-7]+(e(y,17)^e(y,19)^y>>>10)|0),P=(e(w,2)^e(w,13)^e(w,22))+(w&o[1]^w&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+S|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=S+P|0}for(let m=0;m<8;m++)o[m]=o[m]+f[m]|0}for(let d=0;d<8;d++)for(let u=3;u+1;u--){const f=o[d]>>u*8&255;a+=(f<16?0:"")+f.toString(16)}return a}async function ad(t){var r,a;const e=String(t??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const s=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(s),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return rd(n)}function id(t=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const r=new Uint8Array(t);return globalThis.crypto.getRandomValues(r),Array.from(r,a=>a.toString(16).padStart(2,"0")).join("")}}catch{}let e="";for(let r=0;r<t;r++)e+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return e}function vn(t){const e=Vt(t);if(!e)return null;try{const n=localStorage.getItem(Pr+e);if(!n)return null;const r=JSON.parse(n);if(r&&typeof r.salt=="string"&&typeof r.hash=="string"&&r.hash.length===64)return r}catch{}return null}function uo(t){const e=Vt(t);if(!e)return{count:0,lockUntil:0};try{const n=localStorage.getItem(er+e);if(n){const r=JSON.parse(n);return{count:Number(r==null?void 0:r.count)||0,lockUntil:Number(r==null?void 0:r.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function Ue(t,e,n){const r=Vt(t);if(r)try{e<=0&&n<=0?localStorage.removeItem(er+r):localStorage.setItem(er+r,JSON.stringify({count:e,lockUntil:n}))}catch{}}async function po(t,e,n){const r=Vt(t);return ad(`rdm-edit-pin-v1:${r}:${e}:${n}`)}function Qa(t){return!!vn(t)}function Za(t){const e=Vt(t);if(!e)return!1;if(!Qa(e))return!0;const n=ge.get(e);return n?Date.now()>n.expiresAt?(ge.delete(e),!1):!0:!1}function sd(t){const e=Vt(t);return e?Qa(e)&&!Za(e):!1}function od(t){const e=Vt(t);e&&ge.delete(e)}function fo(){ge.clear()}function ua(t){const n=uo(t).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}function ld(t,e){const n=String(t||"").trim(),r=String(e||"").trim();return!n||r.length!==64?"":`epin1:${n}:${r}`}function cd(t){const e=String(t||"").trim();if(!e.startsWith("epin1:"))return null;const n=e.split(":");if(n.length!==3)return null;const r=n[1],a=n[2];return!r||!/^[a-f0-9]{64}$/i.test(a)?null:{v:1,salt:r,hash:a.toLowerCase(),cloudSync:!0}}function dd(t){const e=vn(t);return e?e.cloudSync!==!1:!0}function ud(t,e){const n=Vt(t);if(!n||e===void 0||e===null)return;const r=String(e).trim();if(r.startsWith("epin1:")){const a=cd(r);if(!a)return;const s=vn(n);if(!s||s.hash!==a.hash||s.salt!==a.salt)try{localStorage.setItem(Pr+n,JSON.stringify({v:1,salt:a.salt,hash:a.hash,cloudSync:!0,updatedMs:Date.now()})),Ue(n,0,0)}catch{}}else if(r===""){const a=vn(n);a&&a.cloudSync===!0&&ho(n)}}function pd(t){const e=Vt(t);return e?(Ue(e,0,0),ge.set(e,{expiresAt:Date.now()+Ja}),!0):!1}async function fd(t,e,{cloudSync:n=!0}={}){const r=Vt(t),a=String(e??"").trim();if(!r)throw new Error("PLAYER_ID_REQUIRED");if(!xr(a))throw new Error("INVALID_PIN_FORMAT");const s=id(16),i=await po(r,s,a);return localStorage.setItem(Pr+r,JSON.stringify({v:1,salt:s,hash:i,cloudSync:!!n,updatedMs:Date.now()})),Ue(r,0,0),ge.set(r,{expiresAt:Date.now()+Ja}),n?ld(s,i):""}function ho(t){const e=Vt(t);if(e){try{localStorage.removeItem(Pr+e),localStorage.removeItem(er+e)}catch{}ge.delete(e)}}async function hd(t,e){const n=Vt(t),r=vn(n);if(!r)return{ok:!0,skipped:!0};const a=ua(n);if(a>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:a};const s=String(e??"").trim();if(!xr(s))return{ok:!1,code:"INVALID_FORMAT"};if(await po(n,r.salt,s)===r.hash)return Ue(n,0,0),ge.set(n,{expiresAt:Date.now()+Ja}),{ok:!0};const o=uo(n),l=o.lockUntil>0&&Date.now()>=o.lockUntil?1:o.count+1;if(l>=ds){const c=Date.now()+us;return Ue(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(us/1e3)}}return Ue(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,ds-l)}}const md="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",pa="rdm_apk_admin_unlocked_v1",fa="rdm_apk_player_unlocked_v1",ti={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function bd(t){function e(d,u){return d>>>u|d<<32-u}const n=Math.pow,r=n(2,32);let a="";const s=[],i=t.length*8,o=[],l=[];let c=0;const p={};for(let d=2;c<64;d++)if(!p[d]){for(let u=0;u<313;u+=d)p[u]=d;o[c]=n(d,.5)*r|0,l[c++]=n(d,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let d=0;d<t.length;d++){const u=t.charCodeAt(d);s[d>>2]|=u<<(3-d)%4*8}s[s.length]=i/r|0,s[s.length]=i;for(let d=0;d<s.length;){const u=s.slice(d,d+=16),f=o.slice(0);for(let m=0;m<64;m++){const v=u[m-15],y=u[m-2],w=o[0],$=o[4],S=o[7]+(e($,6)^e($,11)^e($,25))+($&o[5]^~$&o[6])+l[m]+(u[m]=m<16?u[m]:u[m-16]+(e(v,7)^e(v,18)^v>>>3)+u[m-7]+(e(y,17)^e(y,19)^y>>>10)|0),P=(e(w,2)^e(w,13)^e(w,22))+(w&o[1]^w&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+S|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=S+P|0}for(let m=0;m<8;m++)o[m]=o[m]+f[m]|0}for(let d=0;d<8;d++)for(let u=3;u+1;u--){const f=o[d]>>u*8&255;a+=(f<16?0:"")+f.toString(16)}return a}async function wn(t){var r,a;const e=String(t??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const s=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(s),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return bd(n)}function yd(){try{return localStorage.getItem(pa)==="1"}catch{return!1}}function ei(t){try{t?localStorage.setItem(pa,"1"):localStorage.removeItem(pa)}catch{}}function gd(){try{const t=String(localStorage.getItem(fa)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(ti,t)?t:null}catch{return null}}function Ln(t){try{t?localStorage.setItem(fa,String(t).trim().toUpperCase()):localStorage.removeItem(fa)}catch{}}function pe(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function It(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function ni(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const vd=/\s*\[\[RDM_BEST\]\]\s*/g,wd=/\s*\[\[RDM_STATS_SYNCED\]\]\s*/g,Sd={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function ri(t){return String(t??"").replace(vd," ").replace(wd," ").replace(/[ \t]+\n/g,`
`).trim()}function mo(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function vt(t,e,{includeTimestamp:n=!0}={}){const r=mo(e);if(t==="Matches"){const i=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES",o=r.statsSynced===!0||typeof r.note=="string"&&/\[\[RDM_STATS_SYNCED\]\]/.test(r.note);if("isBestMatch"in r||"bestMatch"in r||"statsSynced"in r||typeof r.note=="string"&&(/\[\[RDM_BEST\]\]/.test(r.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(r.note))){let c=ri(r.note||"");i&&(c=`${c}${c?" ":""}[[RDM_BEST]]`),o&&(c=`${c}${c?" ":""}[[RDM_STATS_SYNCED]]`),r.note=c.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,delete r.statsSynced,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const i=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(i)?i:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const a=Sd[t],s={};if(Array.isArray(a))for(const i of a)i in r&&r[i]!==void 0&&r[i]!==null&&(s[i]=r[i]);else Object.assign(s,r);return n&&!("updatedAt"in s)&&(s.updatedAt=ni()),s}function Bt(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function fe(t){if(Bt(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Nt=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&(/\[\[RDM_BEST\]\]/.test(n.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(n.note))&&(/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(n.note)&&(n.statsSynced=!0),n.note=ri(n.note)),n},b={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:yd(),apkPlayerId:gd(),user:null,account:null,role:"guest",playerId:null,brandLogo:j.logoPath,apkDownloadUrl:j.apkDownloadUrl,apkReleasesUrl:j.apkReleasesUrl,appVersion:St.versionName,appVersionCode:St.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:ie.map(t=>({...t})),matches:[],news:[],updates:[],honours:Tn.map(t=>({...t})),gallery:[],socials:Nn.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function Sn(){return!!(b.user&&b.account&&b.account.active===!0&&b.account.role==="admin"&&b.role==="admin")}function Ct(){return!!(Sn()||b.apkAdminUnlocked)}function Ar(t=""){return!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId)?!1:t?b.playerId===t:!0}function le(){return Ar()?b.playerId:b.apkPlayerId?b.apkPlayerId:null}function Me(t=""){const e=le();return e?t?e===t:!0:!1}function bo(){const t=le();return t&&b.players.find(e=>e.id===t)||null}function $d(t,e,n){const r=new Map(ie.map((l,c)=>[l.id,c+1])),a=new Map(ie.map(l=>[l.id,l])),s=l=>{var c,p;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((p=l==null?void 0:l.updatedAt)==null?void 0:p.seconds)=="number"?l.updatedAt.seconds*1e3:0};let i;return t.length>0?(i=t.map(l=>{if("pass"in l)try{ud(l.id,l.pass)}catch{}const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Fe(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:s(l),_docId:l._docId||l.id}}),ie.forEach(l=>{i.some(c=>c.id===l.id)||i.push({...l,_teamUpdatedMs:0})})):i=ie.map(l=>({...l,_teamUpdatedMs:0})),i.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const p=s(l)-s(c);if(p!==0)return p;const d=n&&l._docId===n?1:0,u=n&&c._docId===n?1:0;return d-u}).forEach(l=>{const c=i.find(f=>f.id===l.playerId);if(!c)return;const p=s(l),d=Number(c._teamUpdatedMs||0);p===0||d===0||p>=d?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Fe(l.image)?"":String(l.image))):!c.image&&l.image&&!Fe(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),i.forEach(l=>{const c=la[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),i.filter(l=>l.active!==!1)}let ai=[],ii=[],Be=[];function ha(){var e,n;const t=((n=(e=pe())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";b.players=$d(ai,ii,t)}function kd(t){const e=It();if(!e)return()=>{};Be.forEach(s=>{try{s()}catch{}}),Be=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{b.ready=!0,t()},50))},a=(s,i)=>{try{const o=e.collection(s).onSnapshot(l=>{i(l.docs.map(Nt)),r()},()=>{});Be.push(o)}catch{}};a("TeamPlayers",s=>{ai=s,ha()}),a("PlayerProfiles",s=>{ii=s,ha()}),a("Matches",s=>{if(b.matches=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",s=>{b.news=s.sort((i,o)=>(o.pinned?1:0)-(i.pinned?1:0)||(o.createdMs||0)-(i.createdMs||0))}),a("Honours",s=>{b.honours=s.length?s.sort((i,o)=>(i.order||999)-(o.order||999)):Tn.map(i=>({...i}))}),a("Gallery",s=>{b.gallery=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),a("Socials",s=>{b.socials=s.length?s.sort((i,o)=>(i.order||999)-(o.order||999)):Nn.map(i=>({...i}))}),a("PlayerStats",s=>{b.stats=s}),a("Achievements",s=>{b.achievements=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),a("Availability",s=>{b.availability=s}),a("PlayingXI",s=>{b.lineups=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),a("TeamRecords",s=>{b.records=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),a("Tournaments",s=>{b.tournaments=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),a("Opponents",s=>{b.opponents=s.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),a("Updates",s=>{b.updates=s.filter(i=>i._docId!=="_news_updates_swap_v1").sort((i,o)=>(o.pinned?1:0)-(i.pinned?1:0)||(o.createdMs||0)-(i.createdMs||0))});try{const s=e.collection("BrandSettings").doc("main").onSnapshot(i=>{i.exists&&(So(i.data()||{}),r())},()=>{});Be.push(s)}catch{}return()=>{clearTimeout(n),Be.forEach(s=>{try{s()}catch{}}),Be=[]}}async function Rt(){const t=It();if(!t)return b.loadError="Firebase is unavailable. Check your internet connection and retry.",b.ready=!0,!1;b.loadingData=!0,b.loadError="";try{const[e,n,r,a,s,i,o,l,c,p,d,u,f,m,v]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);ai=e.docs.map(Nt),ii=o.docs.map(Nt),ha(),b.matches=n.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.news=r.docs.map(Nt).sort((y,w)=>(w.pinned?1:0)-(y.pinned?1:0)||(w.createdMs||0)-(y.createdMs||0)),b.honours=a.empty?Tn.map(y=>({...y})):a.docs.map(Nt).sort((y,w)=>(y.order||999)-(w.order||999)),b.gallery=s.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.socials=i.empty?Nn.map(y=>({...y})):i.docs.map(Nt).sort((y,w)=>(y.order||999)-(w.order||999)),b.stats=l.docs.map(Nt),b.achievements=c.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.availability=p.docs.map(Nt),b.lineups=d.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.records=u.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.tournaments=f.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.opponents=m.docs.map(Nt).sort((y,w)=>(w.createdMs||0)-(y.createdMs||0)),b.updates=v.docs.filter(y=>y.id!=="_news_updates_swap_v1").map(Nt).sort((y,w)=>(w.pinned?1:0)-(y.pinned?1:0)||(w.createdMs||0)-(y.createdMs||0));try{const y=await t.collection("BrandSettings").doc("main").get();y.exists&&So(y.data()||{})}catch{b.brandLogo=j.logoPath}return b.ready=!0,!0}catch(e){return console.error("Club data load failed",e),b.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",b.ready=!0,!1}finally{b.loadingData=!1}}async function si(t){var r,a,s,i;const e=pe(),n=It();if(!t||!n)return b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return b.user=t,b.account=l,b.role="admin",b.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(b.players.some(d=>d.id===c)||ie.some(d=>d.id===c))?(b.user=t,b.account=l,b.role="player",b.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function oi(t,e){const n=pe();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=Js(t),a=String(e||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const s=await n.signInWithEmailAndPassword(r,a),i=await si(s.user);if(!i.ok){const o=new Error(i.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=i.reason,o}return await Rt(),i}async function Pd(t){const e=String(t||"");if(!e){const i=new Error("PASSWORD_REQUIRED");throw i.code="PASSWORD_REQUIRED",i}const n=await wn(e);if(!(n?n===md:!1)){const i=new Error("INVALID_ADMIN_PASSWORD");throw i.code="INVALID_ADMIN_PASSWORD",i}b.apkAdminUnlocked=!0,b.role="admin",ei(!0);let a=Sn();const s=pe();if(s&&!a)for(const i of kc)try{const o=await s.signInWithEmailAndPassword(i,e),l=await si(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await Rt()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function xd(t,e){const n=String(t).trim().toUpperCase(),r=ti[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(e||""),s=a.trim();if(!s){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const i=await wn(a),o=s!==a?await wn(s):i;if(!(i===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}b.apkPlayerId=n,Ln(n),Ct()||(b.role="player",b.playerId=n);try{await Rt()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:Ar(n)}}async function Ad(t,e){var o,l,c;const n=String(t||"").trim().toUpperCase(),r=String(e||""),a=r.trim();if(!n||!a)return!1;const s=ti[n];if(s){const p=await wn(r),d=a!==r?await wn(a):p;if(p===s||d===s)return!0}const i=pe();if((o=i==null?void 0:i.currentUser)!=null&&o.email&&Ar(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const p=window.firebase.auth.EmailAuthProvider.credential(i.currentUser.email,r);return await i.currentUser.reauthenticateWithCredential(p),!0}catch{return!1}return!1}async function _d(t,e){const n=await oi(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return b.apkPlayerId=n.playerId,Ln(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function Md(t,e){const n=await oi(t,e);if(n.role!=="admin"){await go();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return b.apkAdminUnlocked=!0,b.role="admin",ei(!0),n}async function Ed(t){const e=pe();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=Js(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function yo(){if(fo(),b.apkPlayerId=null,Ln(null),b.role==="player"||b.account&&b.account.role==="player"){const t=pe();if(t)try{await t.signOut()}catch{}b.user=null,b.account=null}b.apkAdminUnlocked?(b.role="admin",b.playerId=null):(b.role="guest",b.playerId=null)}async function go(){fo(),b.apkAdminUnlocked=!1,b.apkPlayerId=null,ei(!1),Ln(null);const t=pe();if(t)try{await t.signOut()}catch{}b.user=null,b.account=null,b.role="guest",b.playerId=null}function Rd(t){const e=pe();return e?e.onAuthStateChanged(async n=>{if(!n){if(b.user=null,b.account=null,b.apkAdminUnlocked){b.role="admin",b.playerId=null,b.authChecked=!0,t({role:"admin",verified:!0});return}if(b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,b.authChecked=!0,t({role:"player",playerId:b.apkPlayerId,verified:!0});return}b.role="guest",b.playerId=null,b.authChecked=!0,t({role:"guest",verified:!1});return}const r=await si(n);if(b.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(b.apkPlayerId=r.playerId,Ln(r.playerId)),!r.ok&&b.apkAdminUnlocked){b.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,t({role:"player",playerId:b.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(b.authChecked=!0,b.apkAdminUnlocked?(b.role="admin",t({role:"admin",verified:!0})):b.apkPlayerId?(b.role="player",b.playerId=b.apkPlayerId,t({role:"player",playerId:b.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function li(t){return t?Ct()||le()===t?!0:!!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId===t):!1}const ma="rdm_apk_pending_sync_v1";let Wr=!1;function ci(){try{const t=JSON.parse(localStorage.getItem(ma)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function vo(t){try{!Array.isArray(t)||!t.length?localStorage.removeItem(ma):localStorage.setItem(ma,JSON.stringify(t.slice(-40)))}catch{}if(typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-sync-queue-changed"))}catch{}}function ba(){return ci().length}function Wt(t){const e=ci(),n=`${t.type}:${t.collection||""}:${t.docId||t.playerId||""}`,r=n&&!n.endsWith(":")?e.filter(a=>`${a.type}:${a.collection||""}:${a.docId||a.playerId||""}`!==n):e;r.push({...t,queuedAt:Date.now()}),vo(r)}async function di(){var a,s;if(Wr)return{synced:0,remaining:ba()};const t=It();if(!t||typeof navigator<"u"&&navigator.onLine===!1)return{synced:0,remaining:ba()};const e=ci();if(!e.length)return{synced:0,remaining:0};Wr=!0;const n=[];let r=0;try{for(const i of e)try{if(i.type==="profile"&&i.playerId){const o=b.players.find(c=>c.id===i.playerId)||ie.find(c=>c.id===i.playerId),l=i.docId||(o==null?void 0:o._profileUid)||`profile_${i.playerId}`;await t.collection("PlayerProfiles").doc(l).set(vt("PlayerProfiles",i.payload),{merge:!0}),i.teamPatch&&await t.collection("TeamPlayers").doc(i.playerId).set(vt("TeamPlayers",i.teamPatch),{merge:!0}).catch(()=>{}),r++}else if(i.type==="availability"&&i.playerId)await t.collection("Availability").doc(i.playerId).set(vt("Availability",i.payload),{merge:!0}),r++;else if(i.type==="cloudPin"&&i.playerId)await t.collection("TeamPlayers").doc(i.playerId).set(vt("TeamPlayers",{id:i.playerId,pass:String(i.token||""),updatedMs:Date.now()}),{merge:!0}),r++;else if(i.type==="upsert"&&i.collection){const o=vt(i.collection,i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection(i.collection).doc(l).set(o,{merge:!0}):await t.collection(i.collection).add(vt(i.collection,{...i.payload,createdMs:((a=i.payload)==null?void 0:a.createdMs)||Date.now()})),r++}else if(i.type==="match"){const o=vt("Matches",i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection("Matches").doc(l).set(o,{merge:!0}):await t.collection("Matches").add(vt("Matches",{...i.payload,createdMs:((s=i.payload)==null?void 0:s.createdMs)||Date.now()})),r++}else i.type==="player"&&i.playerId&&(await t.collection("TeamPlayers").doc(i.playerId).set(vt("TeamPlayers",i.playerPayload),{merge:!0}),await t.collection("PlayerProfiles").doc(i.profileDocId||`profile_${i.playerId}`).set(vt("PlayerProfiles",i.profPayload),{merge:!0}),r++)}catch(o){Bt(o)||n.push(i)}vo(n),r>0&&await Rt().catch(()=>{})}finally{Wr=!1}return{synced:r,remaining:n.length}}typeof window<"u"&&!window.__rdmApkQueueOnlineBound&&(window.__rdmApkQueueOnlineBound=!0,window.addEventListener("online",()=>{di().catch(()=>{})}));async function Cd(t,e){const n=String(t||"").trim().toUpperCase();if(!n)return!1;const r=It();if(!r||typeof navigator<"u"&&navigator.onLine===!1)return Wt({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0};try{return await r.collection("TeamPlayers").doc(n).set(vt("TeamPlayers",{id:n,pass:String(e||""),updatedMs:Date.now()}),{merge:!0}),!0}catch(a){return Bt(a)?!1:(Wt({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0})}}async function rn(t,e){const n=It();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!li(t))throw new Error("NOT_ALLOWED");const r=b.players.find(l=>l.id===t)||ie.find(l=>l.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${t}`,s=Array.isArray(e.socials)?e.socials.slice(0,3).map(l=>({name:String((l==null?void 0:l.name)||"").trim()||"Social",url:String((l==null?void 0:l.url)||"").trim()})):(r.socials||[]).slice(0,3),i={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:s,updatedMs:Date.now(),updatedAt:ni()};"image"in e&&(i.image=String(e.image||""));const o="jersey"in e||"image"in e?{id:t,jersey:i.jersey,updatedMs:i.updatedMs,..."image"in e?{image:i.image}:{}}:null;if(Object.assign(r,{jersey:i.jersey,nick:i.nick,bio:i.bio,socials:s,..."image"in e?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return Wt({type:"profile",playerId:t,docId:a,payload:i,teamPatch:o}),{queued:!0};try{if(await n.collection("PlayerProfiles").doc(a).set(vt("PlayerProfiles",i),{merge:!0}),o)try{await n.collection("TeamPlayers").doc(t).set(vt("TeamPlayers",o),{merge:!0})}catch{}return await Rt(),!0}catch(l){if(!Bt(l))return Wt({type:"profile",playerId:t,docId:a,payload:i,teamPatch:o}),{queued:!0};throw fe(l)}}async function wo(t,e){const n=It();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!li(t))throw new Error("NOT_ALLOWED");const a=b.availability.findIndex(s=>s.playerId===t);if(a>=0?b.availability[a]={...b.availability[a],status:r}:b.availability.push({playerId:t,status:r,_docId:t}),typeof navigator<"u"&&navigator.onLine===!1)return Wt({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};try{return await n.collection("Availability").doc(t).set(vt("Availability",{playerId:t,status:r}),{merge:!0}),await Rt(),!0}catch(s){if(!Bt(s))return Wt({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};throw fe(s)}}async function xt(t,e,n){const r=It();if(!r||!Ct())throw new Error("ADMIN_REQUIRED");const a=vt(t,n),s=e&&!String(e).startsWith("loc_")?String(e):"";if(typeof navigator<"u"&&navigator.onLine===!1)return Wt({type:"upsert",collection:t,docId:s,payload:n}),{queued:!0};try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?Tn:Nn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==s){const{_docId:p,...d}=c;l.set(r.collection(t).doc(p),vt(t,d),{merge:!0})}}),await l.commit()}return s?await r.collection(t).doc(s).set(a,{merge:!0}):await r.collection(t).add(vt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Rt(),!0}catch(i){if(!Bt(i))return Wt({type:"upsert",collection:t,docId:s,payload:n}),{queued:!0};throw fe(i)}}async function Vr(t,e){const n=It();if(!n||!Ct())throw new Error("ADMIN_REQUIRED");const r=vt("Matches",e),a=t&&!String(t).startsWith("loc_")?String(t):"",s=i=>{const o={...e};typeof o.note=="string"&&(/\[\[RDM_BEST\]\]/.test(o.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(o.note))&&(/\[\[RDM_BEST\]\]/.test(o.note)&&(o.isBestMatch=!0,o.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(o.note)&&(o.statsSynced=!0),o.note=ri(o.note));const l=b.matches.findIndex(c=>c._docId===i||t&&c._docId===t);if(l>=0?b.matches[l]={...b.matches[l],...o,_docId:i}:b.matches.unshift({...o,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}};if(typeof navigator<"u"&&navigator.onLine===!1){const i=t||`loc_${Date.now()}`;return s(i),Wt({type:"match",docId:a,payload:e}),i}try{let i=a;return a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add(vt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id,s(i),i}catch(i){if(!Bt(i)){const o=t||`loc_${Date.now()}`;return s(o),Wt({type:"match",docId:a,payload:e}),o}throw fe(i)}}async function Td(t,e){const n=It();if(!n||!Ct())throw new Error("ADMIN_REQUIRED");const r=Date.now(),a=b.players.find(d=>d.id===t),s=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(a==null?void 0:a.socials)?a.socials.slice(0,3):[],i={id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},o=vt("TeamPlayers",i),l=(a==null?void 0:a._profileUid)||`profile_${t}`,c={playerId:t,name:o.name,role:o.role,detail:o.detail,jersey:o.jersey,nick:String(e.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(e.bio??(a==null?void 0:a.bio)??"").trim(),socials:s,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},p=vt("PlayerProfiles",c);if(a&&Object.assign(a,{name:i.name,role:i.role,detail:i.detail,jersey:i.jersey,nick:c.nick,bio:c.bio,socials:s,..."image"in i?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return Wt({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};try{return await n.collection("TeamPlayers").doc(t).set(o,{merge:!0}),await n.collection("PlayerProfiles").doc(l).set(p,{merge:!0}),await Rt(),!0}catch(d){if(!Bt(d))return Wt({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};throw fe(d)}}async function Nd(t){const e=It();if(!e||!Ct())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=vt("BrandSettings",{appVersion:String(t.appVersion||j.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:b.appVersionCode||St.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||j.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||j.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Rt()}catch(a){throw fe(a)}}function So(t){t&&(t.logo&&!Fe(t.logo)&&(b.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(b.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(b.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(b.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(b.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(b.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(b.forceUpdate=!!t.forceUpdate))}async function Ld(){const t=await ro();return t&&(t.versionName||t.versionCode)&&(b.nativeVersionName=String(t.versionName||St.versionName).trim(),b.nativeVersionCode=Number(t.versionCode)||St.versionCode,b.otaBuild=Number(t.otaBuild)||0,b.otaVersion=String(t.otaVersion||""),b.canInstallPackages=!!t.canInstallPackages),t}function $n(){var s;const t=b.nativeVersionName||St.versionName,e=Number(b.nativeVersionCode)||St.versionCode,n=[];(b.appVersion||b.appVersionCode)&&n.push({versionName:b.appVersion||t,versionCode:Number(b.appVersionCode)||e,apkDownloadUrl:b.apkDownloadUrl||j.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||j.apkReleasesUrl,notes:b.updateNotes||"",forceUpdate:!!b.forceUpdate}),b.remoteVersionInfo&&n.push(b.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:b.apkDownloadUrl||j.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||j.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(i=>{const o=String(i.versionName||"0.0.0").trim(),l=Number(i.versionCode)||0,c=oa(r.versionName,o)<0,p=oa(r.versionName,o)===0&&l>r.versionCode;(c||p||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(i.apkDownloadUrl||""))?String(i.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(i.apkReleasesUrl||""))?String(i.apkReleasesUrl).trim():r.apkReleasesUrl,notes:i.notes||r.notes,forceUpdate:!!(i.forceUpdate||r.forceUpdate)})}),{hasUpdate:co({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(b.otaBuild)||0,otaVersion:b.otaVersion||"",canInstallPackages:!!b.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((s=b.remoteVersionInfo)==null?void 0:s.source)||"metadata.json"}}async function Bd(){await Ld().catch(()=>null);const t=await lo({isNative:ye()}).catch(()=>null);if(t)return b.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},$n();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!ye()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${Sc}?t=${Date.now()}`);for(const a of r)try{const s=await fetch(a,{cache:"no-store",signal:e==null?void 0:e.signal});if(!s.ok)continue;const i=await s.json();if(i&&(i.versionName||i.versionCode)){b.remoteVersionInfo={versionName:String(i.versionName||St.versionName).trim(),versionCode:Number(i.versionCode)||St.versionCode,apkDownloadUrl:String(i.apkDownloadUrl||j.apkDownloadUrl).trim(),apkReleasesUrl:String(i.apkReleasesUrl||j.apkReleasesUrl).trim(),notes:String(i.notes||""),forceUpdate:!!i.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),$n()}async function ya(){const t=await Hc($c).catch(()=>({updated:!1})),e=await Bd();return{otaResult:t,apkUpdate:e}}async function Id(t,e){const n=It();if(!n||!Ct()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const a=t==="Honours"?Tn:Nn,s=n.batch();a.forEach(i=>{if(i._docId&&i._docId!==String(e)){const{_docId:o,...l}=i;s.set(n.collection(t).doc(o),mo({...l,updatedAt:ni()}),{merge:!0})}}),await s.commit(),await Rt();return}await n.collection(t).doc(String(e)).delete(),await Rt()}catch(r){throw fe(r)}}async function Dd(t){const e=It();if(!e||!Ct()||!t)throw new Error("ADMIN_REQUIRED");const n=ie.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(vt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Rt()}catch(r){throw fe(r)}}async function Od(t,e,n){const r=It();if(!r||!Ct()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const a=await r.collection(t).where("pinned","==",!0).get();if(!a.empty){const s=r.batch();a.docs.forEach(i=>{i.id!==e&&s.set(i.ref,vt(t,{pinned:!1}),{merge:!0})}),await s.commit()}}await r.collection(t).doc(e).set(vt(t,{pinned:!!n}),{merge:!0}),await Rt()}catch(a){throw fe(a)}}function Pe(t,e=960,n=.74){return new Promise((r,a)=>{if(!t)return r("");const s=new FileReader;s.onerror=()=>a(new Error("READ_FAILED")),s.onload=()=>{const i=new Image;i.onerror=()=>a(new Error("IMAGE_INVALID")),i.onload=()=>{const o=Math.min(1,e/Math.max(i.width,i.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(i.width*o)),l.height=Math.max(1,Math.round(i.height*o)),l.getContext("2d").drawImage(i,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},i.src=s.result},s.readAsDataURL(t)})}const jr="rdm-notify-baseline-v1",_r="rdm-alerts-history-v1",$o="rdm-perm-prompted-v1",Fd=40;function ko(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function kn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function Ud(){try{return localStorage.getItem($o)!=="1"}catch{return!1}}function on(){try{localStorage.setItem($o,"1")}catch{}}function Bn(){const t=ko(_r,[]);return Array.isArray(t)?t:[]}function Po(){return Bn().filter(t=>!t.read).length}function xo(){const t=Bn().map(e=>({...e,read:!0}));kn(_r,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Ao(){kn(_r,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function qd(t){if(!t.length)return;const e=Bn(),n=[...t,...e].slice(0,Fd);kn(_r,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Hd(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const a=String(n.matchStatus||n.status||n.result||"").trim(),s=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${a}|${s}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||s||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official club notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"subpage",morePage:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function Vn(t){var o,l,c;if(!t||!((o=t.players)!=null&&o.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=Hd(t),n=ko(jr,null);if(!n||!n.initialized){const p={};Object.keys(e).forEach(d=>{p[d]=e[d].sig}),kn(jr,{initialized:!0,signatures:p,updatedAt:Date.now()});return}const r=n.signatures||{},a=[],s=Date.now();Object.entries(e).forEach(([p,d])=>{const u=r[p];u!==d.sig&&(u===void 0||!p.startsWith("player:"))&&a.push({id:`${p}:${s}`,title:d.title,body:d.body,tag:d.tag,target:d.target,timeMs:s,read:!1})});const i={};if(Object.keys(e).forEach(p=>{i[p]=e[p].sig}),kn(jr,{initialized:!0,signatures:i,updatedAt:s}),a.length){qd(a);const p=a.slice(0,3);for(let d=0;d<p.length;d++){const u=p[d];await Kc({title:u.title,body:u.body,tag:u.tag,id:Math.floor(s%1e5+d)})}}}const ga="__rdmPremiumSelectAttached";let Yn=null,Gr=null,va=null,zr=!1;function Wd(t){va=typeof t=="function"?t:null}function he(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Kr(t){const e=String(t||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!e)return"RD";const n=e.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}function _o(t,e){var o;const n=String(t||"").trim(),r=String((e==null?void 0:e.value)??""),a=((o=e==null?void 0:e.getAttribute)==null?void 0:o.call(e,"data-sub"))||"",s=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(s)return{title:s[1].trim(),sub:a||s[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(r)||/\bRDM\d+\b/i.test(n),initials:Kr(s[1])};const i=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return i?{title:i[1].trim(),sub:a||i[2].trim(),isEntity:/\bRDM\d+\b/i.test(r),initials:Kr(i[1])}:{title:n||"Select Option",sub:a,isEntity:/^RDM\d+$/i.test(r),initials:Kr(n)}}function Vd(t){const e=t.getAttribute("data-select-title");if(e)return e.trim();const n=t.getAttribute("aria-label");if(n)return n.trim();const r=t.closest("label");if(r){const a=r.querySelector(":scope > span, :scope > .proLabel");if(a!=null&&a.textContent)return a.textContent.replace(/\*/g,"").trim();const s=r.cloneNode(!0);s.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(o=>o.remove());const i=s.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(i)return i}if(t.id){const a=document.querySelector(`label[for="${CSS.escape(t.id)}"]`);if(a!=null&&a.textContent)return a.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function jd(t){var e;return(e=t==null?void 0:t.options)!=null&&e.length?t.selectedIndex>=0&&t.options[t.selectedIndex]?t.options[t.selectedIndex]:t.options[0]||null:null}function ke(t){if(!t||!t._rdmTrigger)return;const e=t._rdmTrigger,n=t._rdmWrap,r=jd(t),a=r?r.textContent.trim():"Select…",s=_o(a,r),i=e.querySelector(".rdmSelectTriggerValue"),o=e.querySelector(".rdmSelectTriggerMeta");i&&(i.textContent=s.title),o&&(s.sub?(o.textContent=s.sub,o.hidden=!1):(o.textContent="",o.hidden=!0));const l=!!t.disabled;e.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!t.hidden)}function an(t=!0){if(!Yn)return;const{overlay:e,trigger:n,cleanup:r}=Yn;if(Yn=null,r==null||r(),e.classList.remove("is-open"),setTimeout(()=>e.remove(),180),t&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function Xr(t){var v;if(!t||t.disabled||!((v=t.options)!=null&&v.length))return;an(!1);const e=Vd(t),n=Array.from(t.options),r=t.value,a=t.selectedIndex,s=n.length>=7||t.getAttribute("data-searchable")==="true",i=document.createElement("div");i.className="rdmSelectOverlay",i.setAttribute("role","presentation");const o=n.map((y,w)=>{const $=_o(y.textContent,y),S=y.getAttribute("data-avatar")||(va?va(y.value,y):""),P=w===a||a<0&&y.value===r;return{idx:w,value:y.value,disabled:!!y.disabled,rawText:y.textContent.trim(),title:$.title,sub:$.sub,isEntity:$.isEntity||!!S,initials:$.initials,avatarUrl:S||"",selected:P}}),l=y=>y.length?y.map(w=>`
      <button
        type="button"
        class="rdmSelectOption${w.selected?" is-selected":""}"
        role="option"
        aria-selected="${w.selected?"true":"false"}"
        data-opt-idx="${w.idx}"
        ${w.disabled?"disabled":""}
      >
        ${w.isEntity?`
          <span class="rdmSelectAvatar" aria-hidden="true">
            ${w.avatarUrl?`<img src="${he(w.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}
            <span>${he(w.initials)}</span>
          </span>
        `:""}
        <span class="rdmSelectOptionText">
          <span class="rdmSelectOptionTitle">${he(w.title)}</span>
          ${w.sub?`<span class="rdmSelectOptionSub">${he(w.sub)}</span>`:""}
        </span>
        <span class="rdmSelectCheck" aria-hidden="true">
          ${w.selected?'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':""}
        </span>
      </button>
    `).join(""):'<div class="rdmSelectEmpty">No matching option found</div>';i.innerHTML=`
    <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${he(e)}">
      <div class="rdmSelectHandle" aria-hidden="true"></div>
      <div class="rdmSelectHead">
        <div class="rdmSelectHeadText">
          <span class="rdmSelectKicker">Choose Option</span>
          <h3 class="rdmSelectTitle">${he(e)}</h3>
          <span class="rdmSelectCount">${o.length} ${o.length===1?"option":"options"}</span>
        </div>
        <button type="button" class="rdmSelectClose" aria-label="Close selector">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      ${s?`
        <div class="rdmSelectSearchWrap">
          <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" class="rdmSelectSearchInput" placeholder="Search ${he(e.toLowerCase())}..." autocomplete="off">
        </div>
      `:""}
      <div class="rdmSelectList" role="listbox" aria-label="${he(e)}">
        ${l(o)}
      </div>
    </div>
  `,document.body.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-open"));const c=i.querySelector(".rdmSelectList"),p=i.querySelector(".rdmSelectSearchInput"),d=i.querySelector(".rdmSelectClose"),u=t._rdmTrigger;u&&u.setAttribute("aria-expanded","true");const f=y=>{const w=Number(y),$=t.options[w];if(!$||$.disabled)return;const S=t.selectedIndex!==w||t.value!==$.value;t.selectedIndex=w,t.value!==$.value&&(t.value=$.value),ke(t),an(!0),S&&(t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",y=>{const w=y.target.closest(".rdmSelectOption");w&&!w.disabled&&f(w.dataset.optIdx)}),p&&p.addEventListener("input",()=>{const y=p.value.trim().toLowerCase(),w=y?o.filter($=>`${$.rawText} ${$.title} ${$.sub} ${$.value}`.toLowerCase().includes(y)):o;c.innerHTML=l(w)}),d==null||d.addEventListener("click",()=>an(!0)),i.addEventListener("click",y=>{y.target===i&&an(!0)});const m=y=>{var w;if(y.key==="Escape"){y.preventDefault(),y.stopPropagation(),an(!0);return}if(y.key==="ArrowDown"||y.key==="ArrowUp"){const $=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!$.length)return;y.preventDefault();const S=$.findIndex(A=>A===document.activeElement),P=y.key==="ArrowDown"?S<$.length-1?S+1:0:S>0?S-1:$.length-1;(w=$[P])==null||w.focus()}};document.addEventListener("keydown",m,!0),Yn={overlay:i,trigger:u,cleanup:()=>{document.removeEventListener("keydown",m,!0),u&&u.setAttribute("aria-expanded","false")}},setTimeout(()=>{var w,$;const y=c.querySelector(".rdmSelectOption.is-selected");y&&y.scrollIntoView({block:"center",behavior:"instant"}),p&&((w=window.matchMedia)!=null&&w.call(window,"(pointer: fine)").matches)?p.focus({preventScroll:!0}):($=y||c.querySelector(".rdmSelectOption"))==null||$.focus({preventScroll:!0})},45)}function Gd(t){var s;if(!t||t[ga]||t.hasAttribute("data-native-select")||t.multiple)return;t[ga]=!0;const e=document.createElement("div");e.className="rdmSelectWrap",t.className&&(e.dataset.sourceClass=t.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(s=t.parentNode)==null||s.insertBefore(e,t),e.appendChild(n),e.appendChild(t),t.classList.add("rdmNativeSelectHidden"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-hidden","true"),t._rdmTrigger=n,t._rdmWrap=e,n.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),Xr(t)}),n.addEventListener("keydown",i=>{(i.key==="ArrowDown"||i.key==="ArrowUp"||i.key===" "||i.key==="Enter")&&(i.preventDefault(),Xr(t))}),t.addEventListener("change",()=>ke(t)),t.addEventListener("invalid",i=>{i.preventDefault(),n.focus({preventScroll:!1}),Xr(t)});const r=t.form;r&&!r.__rdmSelectResetBound&&(r.__rdmSelectResetBound=!0,r.addEventListener("reset",()=>{requestAnimationFrame(()=>Pn(r))}));try{const i=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),o=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");i!=null&&i.get&&(i!=null&&i.set)&&Object.defineProperty(t,"value",{configurable:!0,get(){return i.get.call(this)},set(l){i.set.call(this,l),ke(this)}}),o!=null&&o.get&&(o!=null&&o.set)&&Object.defineProperty(t,"selectedIndex",{configurable:!0,get(){return o.get.call(this)},set(l){o.set.call(this,l),ke(this)}})}catch{}new MutationObserver(()=>ke(t)).observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),ke(t)}function Pn(t=document){if(!t)return;(t instanceof Element||t instanceof Document?t:document).querySelectorAll("select").forEach(r=>{r[ga]?ke(r):Gd(r)})}function zd(){Pn(document),!(Gr||!document.body)&&(Gr=new MutationObserver(t=>{var e;for(const n of t)if(n.type==="childList"&&((e=n.addedNodes)!=null&&e.length)){zr||(zr=!0,requestAnimationFrame(()=>{zr=!1,Pn(document)}));break}}),Gr.observe(document.body,{childList:!0,subtree:!0}))}const fn=new Uint8Array(512),wa=new Uint8Array(256);(()=>{let t=1;for(let e=0;e<255;e++)fn[e]=t,wa[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)fn[e]=fn[e-255]})();function Mo(t,e){return t===0||e===0?0:fn[wa[t]+wa[e]]}function Kd(t){let e=[1];for(let n=0;n<t;n++){const r=new Array(e.length+1).fill(0),a=fn[n];for(let s=0;s<e.length;s++)r[s]^=e[s],r[s+1]^=Mo(e[s],a);e=r}return e}function Xd(t,e){const n=Kd(e),r=new Uint8Array(t.length+e);r.set(t,0);for(let a=0;a<t.length;a++){const s=r[a];if(s!==0)for(let i=0;i<n.length;i++)r[a+i]^=Mo(n[i],s)}return r.slice(t.length)}const Eo={1:{size:21,cap:17,total:26,ec:7,blocks:1,align:[]},2:{size:25,cap:32,total:44,ec:10,blocks:1,align:[6,18]},3:{size:29,cap:53,total:70,ec:15,blocks:1,align:[6,22]},4:{size:33,cap:78,total:100,ec:20,blocks:1,align:[6,26]},5:{size:37,cap:106,total:134,ec:26,blocks:1,align:[6,30]},6:{size:41,cap:134,total:172,ec:18,blocks:2,align:[6,34]}};function Yd(t){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(t));const e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n)&255);return e}function Jd(t){for(let e=1;e<=6;e++)if(t<=Eo[e].cap)return e;return 6}function Qd(t,e){const n=e.total-e.ec*e.blocks,r=Math.min(t.length,e.cap),a=[],s=(f,m)=>{for(let v=m-1;v>=0;v--)a.push(f>>v&1)};s(4,4),s(r,8);for(let f=0;f<r;f++)s(t[f],8);const i=n*8-a.length;for(let f=0;f<Math.min(4,Math.max(0,i));f++)a.push(0);for(;a.length%8!==0;)a.push(0);const o=[];for(let f=0;f<a.length;f+=8){let m=0;for(let v=0;v<8;v++)m=m<<1|a[f+v];o.push(m)}let l=0;for(;o.length<n;)o.push(l%2===0?236:17),l++;const c=Math.floor(n/e.blocks),p=[],d=[];for(let f=0;f<e.blocks;f++){const m=new Uint8Array(o.slice(f*c,(f+1)*c));p.push(m),d.push(Xd(m,e.ec))}const u=[];for(let f=0;f<c;f++)for(let m=0;m<e.blocks;m++)u.push(p[m][f]);for(let f=0;f<e.ec;f++)for(let m=0;m<e.blocks;m++)u.push(d[m][f]);return u}function Zd(t){const e=8|t&7;let n=e<<10;const r=1335;for(let a=14;a>=10;a--)n>>a&1&&(n^=r<<a-10);return(e<<10|n)^21522}function tu(t){const e=t.size,n=Array.from({length:e},()=>new Int8Array(e).fill(-1)),r=Array.from({length:e},()=>new Uint8Array(e)),a=(o,l,c)=>{o<0||o>=e||l<0||l>=e||(n[o][l]=c?1:0,r[o][l]=1)},s=(o,l)=>{for(let c=-1;c<=7;c++)for(let p=-1;p<=7;p++){const d=o+c,u=l+p;if(d<0||d>=e||u<0||u>=e)continue;const f=c===0||c===6||p===0||p===6,m=c>=2&&c<=4&&p>=2&&p<=4,v=c>=0&&c<=6&&p>=0&&p<=6;a(d,u,v&&(f||m)?1:0)}};s(0,0),s(0,e-7),s(e-7,0);for(let o=8;o<e-8;o++){const l=o%2===0?1:0;r[6][o]||a(6,o,l),r[o][6]||a(o,6,l)}const i=t.align;for(const o of i)for(const l of i)if(!(o===6&&l===6||o===6&&l===e-7||o===e-7&&l===6))for(let c=-2;c<=2;c++)for(let p=-2;p<=2;p++){const d=Math.max(Math.abs(c),Math.abs(p))===2||c===0&&p===0;a(o+c,l+p,d?1:0)}a(e-8,8,1);for(let o=0;o<9;o++)r[8][o]||(r[8][o]=1),r[o][8]||(r[o][8]=1);for(let o=0;o<8;o++)r[8][e-1-o]=1,o<7&&(r[e-1-o][8]=1);return{n:e,grid:n,reserved:r}}function eu(t,e,n){const r=t.n,a=t.grid.map(u=>Int8Array.from(u)),s=t.reserved;let i=0;const o=e.length*8,l=(u,f)=>{switch(n){case 0:return(u+f)%2===0;case 1:return u%2===0;case 2:return f%3===0;case 3:return(u+f)%3===0;case 4:return(Math.floor(u/2)+Math.floor(f/3))%2===0;case 5:return u*f%2+u*f%3===0;case 6:return(u*f%2+u*f%3)%2===0;default:return((u+f)%2+u*f%3)%2===0}};let c=!0;for(let u=r-1;u>0;u-=2){u===6&&u--;for(let f=0;f<r;f++){const m=c?r-1-f:f;for(let v=0;v<2;v++){const y=u-v;if(s[m][y])continue;let w=0;i<o&&(w=e[i>>3]>>7-(i&7)&1,i++),a[m][y]=l(m,y)?w^1:w}}c=!c}const p=Zd(n),d=u=>p>>u&1;for(let u=0;u<=5;u++)a[8][u]=d(14-u);a[8][7]=d(8),a[8][8]=d(7),a[7][8]=d(6);for(let u=0;u<=5;u++)a[5-u][8]=d(u);for(let u=0;u<=7;u++)a[8][r-1-u]=d(u);for(let u=0;u<=6;u++)a[r-1-u][8]=d(14-u);return a}function nu(t){const e=t.length;let n=0;for(let r=0;r<e;r++){let a=1;for(let s=1;s<e;s++)t[r][s]===t[r][s-1]?a++:(a>=5&&(n+=3+(a-5)),a=1);a>=5&&(n+=3+(a-5))}for(let r=0;r<e;r++){let a=1;for(let s=1;s<e;s++)t[s][r]===t[s-1][r]?a++:(a>=5&&(n+=3+(a-5)),a=1);a>=5&&(n+=3+(a-5))}for(let r=0;r<e-1;r++)for(let a=0;a<e-1;a++){const s=t[r][a];s===t[r][a+1]&&s===t[r+1][a]&&s===t[r+1][a+1]&&(n+=3)}return n}function Ro(t){const e=Yd(String(t||"https://rehandominatorsmahuawan.github.io/")),n=Jd(e.length),r=Eo[n],a=Qd(e,r),s=tu(r);let i=null,o=1/0;for(let l=0;l<8;l++){const c=eu(s,a,l),p=nu(c);p<o&&(o=p,i=c)}return i}function Co(t,e,n,r,a,s={}){const i=Ro(e),o=i.length,l=s.quietModules??2,c=o+l*2,p=a/c,d=s.fg||"#0F172A",u=s.bg||"#FFFFFF";t.save(),t.fillStyle=u,t.fillRect(n,r,a,a),t.fillStyle=d;for(let f=0;f<o;f++)for(let m=0;m<o;m++)if(i[f][m]===1){const v=n+(m+l)*p,y=r+(f+l)*p;t.fillRect(v,y,Math.ceil(p*1.02),Math.ceil(p*1.02))}t.restore()}function To(t,e=112,n={}){const r=Ro(t),a=r.length,s=n.quietModules??2,i=a+s*2,o=n.fg||"#0F172A",l=n.bg||"#FFFFFF";let c="";for(let p=0;p<a;p++)for(let d=0;d<a;d++)r[p][d]===1&&(c+=`M${d+s},${p+s}h1v1h-1z`);return`<svg viewBox="0 0 ${i} ${i}" width="${e}" height="${e}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${i}" height="${i}" fill="${l}"/><path d="${c}" fill="${o}"/></svg>`}let hn=[];function T(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function ne(){return!!document.querySelector(".rdmSelectOverlay")||hn.length>0}function No(){const t=document.querySelector(".rdmSelectOverlay");if(t){const n=t.querySelector(".rdmSelectClose");return n?n.click():t.remove(),!0}const e=hn.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function Xt(t){return hn.push(t),()=>{hn=hn.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function Lo(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function Ge({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:s}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
  `,document.body.appendChild(i);const o=Xt(i);i.querySelector("[data-cancel]").onclick=o,i.querySelector("[data-close-sheet]").onclick=o,i.addEventListener("click",l=>{l.target===i&&o()}),i.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(p){if(Lo(p)&&typeof s=="function"){o(),s(p);return}c.disabled=!1,T((p==null?void 0:p.message)||"Action failed")}}}function ze({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:s}){const i=document.createElement("div");i.className="sheetOverlay show";const o=n.map(c=>{const p=c.required?"required":"",d=h(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <textarea name="${h(c.name)}" rows="${c.rows||4}" placeholder="${h(c.placeholder||"")}" ${p}>${d}</textarea>
        </label>
      `;if(c.type==="select"){const u=(c.options||[]).map(f=>{const m=typeof f=="object"?f.value:f,v=typeof f=="object"?f.label:f,y=String(m)===String(c.value??"")?"selected":"";return`<option value="${h(m)}" ${y}>${h(v)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <select name="${h(c.name)}">${u}</select>
        </label>
      `}return c.type==="checkbox"?`
        <label class="checkboxRow">
          <input type="checkbox" name="${h(c.name)}" ${c.checked?"checked":""}>
          <span>${h(c.label)}</span>
        </label>
      `:c.type==="file"?`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <input type="file" name="${h(c.name)}" accept="image/*" ${p}>
        </label>
      `:`
      <label class="fieldBlock">
        <span>${h(c.label)}</span>
        <input type="${h(c.type||"text")}" name="${h(c.name)}" value="${d}" placeholder="${h(c.placeholder||"")}" ${p}>
      </label>
    `}).join("");i.innerHTML=`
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
  `,document.body.appendChild(i),Pn(i);const l=Xt(i);i.querySelector("[data-cancel]").onclick=l,i.querySelector("[data-close-sheet]").onclick=l,i.addEventListener("click",c=>{c.target===i&&l()}),i.querySelector("form").onsubmit=async c=>{c.preventDefault();const p=c.currentTarget,d=p.querySelector('[type="submit"]');d.disabled=!0;try{const u={};n.forEach(f=>{var v;const m=p.elements[f.name];m&&(f.type==="checkbox"?u[f.name]=m.checked:f.type==="file"?u[f.name]=((v=m.files)==null?void 0:v[0])||null:f.type==="textarea"?u[f.name]=String(m.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):u[f.name]=String(m.value??"").trim())}),await a(u),l()}catch(u){if(Lo(u)&&typeof s=="function"){l(),s(u);return}d.disabled=!1,T((u==null?void 0:u.message)||"Save failed")}}}function Yr({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${Va.map(a=>`
          <button type="button" class="themeChoiceRow ${t===a.id?"active":""}" data-pick-theme="${a.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${a.swatches.map(s=>`<span style="background:${s}"></span>`).join("")}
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
  `,document.body.appendChild(n);const r=Xt(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",a=>{a.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{e(a.dataset.pickTheme),r()})})}function ps(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=Xt(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function ru({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var a;const n=(a=e.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const s=new Image;s.onload=()=>{const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
        `,document.body.appendChild(i);const o=Xt(i);i.querySelector("[data-close-sheet]").onclick=o;const l=i.querySelector("#rdmCropCanvas"),c=i.querySelector("#rdmCropZoom"),p=l.getContext("2d"),d={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},u=()=>{p.clearRect(0,0,300,300);const m=Math.max(300/s.width,300/s.height)*d.scale,v=s.width*m,y=s.height*m,w=(300-v)/2+d.x,$=(300-y)/2+d.y;p.save(),p.beginPath(),p.arc(150,150,146,0,Math.PI*2),p.clip(),p.drawImage(s,w,$,v,y),p.restore()};u(),c.oninput=f=>{d.scale=Number(f.target.value)||1,u()},l.onpointerdown=f=>{d.drag=!0,d.lx=f.clientX,d.ly=f.clientY,l.setPointerCapture(f.pointerId)},l.onpointermove=f=>{d.drag&&(d.x+=f.clientX-d.lx,d.y+=f.clientY-d.ly,d.lx=f.clientX,d.ly=f.clientY,u())},l.onpointerup=()=>{d.drag=!1},i.querySelector("[data-cancel]").onclick=o,i.addEventListener("click",f=>{f.target===i&&o()}),i.querySelector("[data-save]").onclick=async f=>{const m=f.currentTarget;m.disabled=!0;try{const v=document.createElement("canvas");v.width=320,v.height=320,v.getContext("2d").drawImage(l,0,0,320,320);const y=v.toDataURL("image/jpeg",.72);await t(y),o()}catch(v){m.disabled=!1,T((v==null?void 0:v.message)||"Photo save failed")}}},s.src=r.result},r.readAsDataURL(n)},e.click()}async function Bo({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:a}){var tt;try{(tt=document.fonts)!=null&&tt.ready&&await Promise.race([document.fonts.ready,new Promise(z=>setTimeout(z,400))])}catch{}const s=1080,o=document.createElement("canvas").getContext("2d"),l=(z,et,W,nt)=>{z.font=nt;const X=String(et||"").replace(/\r/g,"").split(`
`),Q=[];for(const N of X){const U=N.trim();if(!U){Q.length&&Q[Q.length-1]!==""&&Q.push("");continue}const G=U.split(/\s+/);let J="";for(const ot of G){const ht=J?`${J} ${ot}`:ot;if(z.measureText(ht).width<=W)J=ht;else if(J&&Q.push(J),z.measureText(ot).width<=W)J=ot;else{let V="";for(const rt of ot)z.measureText(V+rt).width<=W?V+=rt:(V&&Q.push(V),V=rt);J=V}}J&&Q.push(J)}for(;Q.length&&Q[Q.length-1]==="";)Q.pop();return Q},c=zt[t.id]||t.id,p=x(t.name||"RDM Player"),d=x(t.role||"Squad Member"),u=x(t.detail||""),f=x(t.nick||""),m=x(n||"Squad Member"),v=x(t.bio||""),y=(Array.isArray(t.socials)?t.socials:[]).filter(z=>z&&(typeof z=="string"||z.url||z.name)),w=l(o,p,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),$=u?l(o,u,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],S=v?l(o,v,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],P=Math.max(1,w.length)*56,A=$.length?$.length*32+12:0,C=f?34:0,q=r>0?44:0,_=440+P+A+C+q,E=114,B=386,H=S.length?96+S.length*32:120,M=y.length?Math.ceil(y.length/2):0,I=M?88+M*80:0,Z=148,R=68,L=24;let D=24+_+L+E+L+B+L+H;I&&(D+=L+I),D+=L+Z;const at=Math.max(1520,D+88),lt=document.createElement("canvas");lt.width=s,lt.height=at;const g=lt.getContext("2d"),F=async z=>{const et=String(z||"").trim();if(!et)throw new Error("empty image");const W=nt=>new Promise((X,Q)=>{const N=new Image;!nt.startsWith("data:")&&!nt.startsWith("blob:")&&(N.crossOrigin="anonymous");const U=setTimeout(()=>Q(new Error("image timeout")),6500);N.onload=()=>{clearTimeout(U),X(N)},N.onerror=()=>{clearTimeout(U),Q(new Error("image load failed"))},N.src=nt});if(/^https?:\/\//i.test(et)&&typeof fetch=="function"){const nt=typeof AbortController<"u"?new AbortController:null,X=nt?setTimeout(()=>{try{nt.abort()}catch{}},6e3):null;try{const Q=await fetch(et,{mode:"cors",credentials:"omit",cache:"no-store",signal:nt==null?void 0:nt.signal});if(Q.ok){const N=await Q.blob(),U=URL.createObjectURL(N);return O.push(U),await W(U)}}catch{}finally{X&&clearTimeout(X)}}return await W(et)},O=[];try{const z=(st,pt,wt,_t,Se)=>{const Tt=Math.min(Se,wt/2,_t/2);g.beginPath(),g.moveTo(st+Tt,pt),g.arcTo(st+wt,pt,st+wt,pt+_t,Tt),g.arcTo(st+wt,pt+_t,st,pt+_t,Tt),g.arcTo(st,pt+_t,st,pt,Tt),g.arcTo(st,pt,st+wt,pt,Tt),g.closePath()},et=(st,pt,wt,_t,Se,Tt,Jt,Ur=1.5)=>{z(st,pt,wt,_t,Se),Tt&&(g.fillStyle=Tt,g.fill()),Jt&&(g.strokeStyle=Jt,g.lineWidth=Ur,g.stroke())},W=g.createLinearGradient(0,0,0,at);W.addColorStop(0,"#E9EAF0"),W.addColorStop(.45,"#F5F5F7"),W.addColorStop(1,"#E6E7ED"),g.fillStyle=W,g.fillRect(0,0,s,at);const nt=g.createRadialGradient(s/2,160,40,s/2,160,560);nt.addColorStop(0,"rgba(200, 30, 37, 0.10)"),nt.addColorStop(1,"rgba(200, 30, 37, 0)"),g.fillStyle=nt,g.fillRect(0,0,s,720),g.save(),g.shadowColor="rgba(15, 23, 42, 0.14)",g.shadowBlur=42,g.shadowOffsetY=16,et(44,44,s-88,at-88,44,"#FFFFFF",null),g.restore(),et(44,44,s-88,at-88,44,null,"#DCDCE3",2);const X=68,Q=R,N=s-136;g.save(),z(X,Q,N,_,34),g.clip();const U=g.createLinearGradient(X,Q,X+N,Q+_);U.addColorStop(0,"#101217"),U.addColorStop(.55,"#1D0A10"),U.addColorStop(1,"#2D0D16"),g.fillStyle=U,g.fillRect(X,Q,N,_);const G=g.createRadialGradient(s/2,Q+250,20,s/2,Q+250,340);G.addColorStop(0,"rgba(225, 29, 72, 0.28)"),G.addColorStop(1,"rgba(225, 29, 72, 0)"),g.fillStyle=G,g.fillRect(X,Q,N,_);let J=null;try{J=await F(a||j.logoPath)}catch{try{J=await F(j.logoPath)}catch{}}J?(g.save(),g.beginPath(),g.arc(X+60,Q+56,28,0,Math.PI*2),g.fillStyle="#9E9E9E",g.fill(),g.clip(),g.drawImage(J,X+32,Q+28,56,56),g.restore()):(g.save(),g.beginPath(),g.arc(X+60,Q+56,28,0,Math.PI*2),g.fillStyle="#C81E25",g.fill(),g.fillStyle="#FFFFFF",g.font='700 18px "Outfit", sans-serif',g.textAlign="center",g.fillText("RDM",X+60,Q+62),g.restore()),g.strokeStyle="rgba(255,255,255,0.28)",g.lineWidth=2,g.beginPath(),g.arc(X+60,Q+56,28,0,Math.PI*2),g.stroke(),g.textAlign="left",g.fillStyle="#FFFFFF",g.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',g.fillText("Rehan Dominators Mahuawan",X+102,Q+52),g.fillStyle="rgba(255, 255, 255, 0.68)",g.font='600 15px "Plus Jakarta Sans", sans-serif',g.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",X+102,Q+75);const ot=`${c} · ${t.id}`;g.font='700 16px "JetBrains Mono", monospace';const ht=Math.max(150,g.measureText(ot).width+36);et(X+N-ht-30,Q+34,ht,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),g.textAlign="center",g.fillStyle="#F8FAFC",g.fillText(ot,X+N-ht/2-30,Q+60);let V=null;try{V=await F(kr(t.image,a))}catch{V=J}const rt=Q+236,dt=118;if(g.save(),g.beginPath(),g.arc(s/2,rt,dt,0,Math.PI*2),g.fillStyle="#18181B",g.fill(),g.clip(),V){const st=Math.max(dt*2/V.width,dt*2/V.height);g.drawImage(V,s/2-V.width*st/2,rt-V.height*st/2,V.width*st,V.height*st)}else{const st=p.split(/\s+/).filter(Boolean).slice(0,2).map(pt=>pt[0].toUpperCase()).join("")||"RD";g.fillStyle="#E11D48",g.fillRect(s/2-dt,rt-dt,dt*2,dt*2),g.fillStyle="#FFFFFF",g.font='700 72px "Outfit", sans-serif',g.textAlign="center",g.fillText(st,s/2,rt+24)}g.restore(),g.strokeStyle="#E11D48",g.lineWidth=6,g.beginPath(),g.arc(s/2,rt,dt+5,0,Math.PI*2),g.stroke(),g.strokeStyle="rgba(255,255,255,0.22)",g.lineWidth=2,g.beginPath(),g.arc(s/2,rt,dt+13,0,Math.PI*2),g.stroke(),g.font='700 18px "Plus Jakarta Sans", sans-serif';const mt=Math.min(N-80,Math.max(200,g.measureText(d).width+48));et(s/2-mt/2,Q+372,mt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),g.fillStyle="#FECDD3",g.textAlign="center",g.fillText(d,s/2,Q+397);let ut=Q+462;g.fillStyle="#FFFFFF",g.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const st of w)g.fillText(st,s/2,ut),ut+=56;if(r>0){const st=`★ ${r}× Player of the Match`;g.font='700 17px "Plus Jakarta Sans", sans-serif';const pt=Math.max(210,g.measureText(st).width+40);et(s/2-pt/2,ut-22,pt,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),g.fillStyle="#FDE68A",g.fillText(st,s/2,ut+2),ut+=44}if(f&&(g.fillStyle="rgba(255, 255, 255, 0.78)",g.font='600 19px "Plus Jakarta Sans", sans-serif',g.fillText(`Nickname: "${f}"`,s/2,ut),ut+=34),$.length){g.fillStyle="rgba(255, 255, 255, 0.86)",g.font='500 22px "Plus Jakarta Sans", sans-serif';for(const st of $)g.fillText(st,s/2,ut+6),ut+=32}g.restore(),et(X,Q,N,_,34,null,"rgba(255,255,255,0.12)",1.5);let it=Q+_+L;const jt=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",m]],Ut=(N-36)/4;jt.forEach(([st,pt],wt)=>{const _t=X+wt*(Ut+12);et(_t,it,Ut,E,22,"#F5F5F7","#E4E4EA",1.5),g.textAlign="center",g.fillStyle="#C81E25",g.font='700 13px "Plus Jakarta Sans", sans-serif',g.fillText(st,_t+Ut/2,it+38),g.fillStyle="#0F172A",g.font=pt.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',g.fillText(pt,_t+Ut/2,it+78,Ut-20)}),it+=E+L,et(X,it,N,B,28,"#F5F5F7","#E4E4EA",1.5),g.textAlign="left",g.fillStyle="#C81E25",g.font='700 14px "Plus Jakarta Sans", sans-serif',g.fillText("PERFORMANCE RECORD",X+28,it+38),g.fillStyle="#0F172A",g.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',g.fillText("Verified Career Statistics",X+28,it+70),g.textAlign="right",g.fillStyle="#64748B",g.font='600 15px "JetBrains Mono", monospace',g.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",X+N-28,it+56);const Le=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],Fn=(N-56-36)/4,Un=it+94;Le.forEach(([st,pt],wt)=>{const _t=X+28+wt*(Fn+12);et(_t,Un,Fn,118,20,"#FFFFFF","#E4E4EA",1.5),g.textAlign="center",g.fillStyle="#0F172A",g.font='700 42px "Outfit", sans-serif',g.fillText(pt,_t+Fn/2,Un+62),g.fillStyle="#64748B",g.font='700 13px "Plus Jakarta Sans", sans-serif',g.fillText(st,_t+Fn/2,Un+94)});const yc=[["BALLS FACED",String(Number((e==null?void 0:e.ballsFaced)||0))],["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["RUN OUTS",String(Number((e==null?void 0:e.runOuts)||0))],["POTM AWARDS",String(r)]],Fr=(N-56-36)/4,gc=Un+134;if(yc.forEach(([st,pt],wt)=>{const _t=wt%4,Se=Math.floor(wt/4),Tt=X+28+_t*(Fr+12),Jt=gc+Se*68;et(Tt,Jt,Fr,58,16,"#FFFFFF","#E4E4EA",1.2),g.textAlign="left",g.fillStyle="#64748B",g.font='700 12px "Plus Jakarta Sans", sans-serif',g.fillText(st,Tt+12,Jt+34),g.textAlign="right",g.fillStyle="#0F172A",g.font='700 17px "JetBrains Mono", monospace',g.fillText(pt,Tt+Fr-12,Jt+35)}),it+=B+L,et(X,it,N,H,28,"#F5F5F7","#E4E4EA",1.5),et(X+24,it+26,6,H-52,3,"#C81E25",null),g.textAlign="left",g.fillStyle="#C81E25",g.font='700 14px "Plus Jakarta Sans", sans-serif',g.fillText("ABOUT PLAYER",X+44,it+42),g.fillStyle="#0F172A",g.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',g.fillText("Player Biography & Squad Profile",X+44,it+70),S.length){g.fillStyle="#334155",g.font='500 22px "Plus Jakarta Sans", sans-serif';let st=it+104;for(const pt of S)pt&&g.fillText(pt,X+44,st),st+=32}else g.fillStyle="#475569",g.font='500 21px "Plus Jakarta Sans", sans-serif',g.fillText(`Official squad member of Rehan Dominators Mahuawan (${d}).`,X+44,it+102);if(it+=H+L,I){et(X,it,N,I,28,"#F5F5F7","#E4E4EA",1.5),g.textAlign="left",g.fillStyle="#C81E25",g.font='700 14px "Plus Jakarta Sans", sans-serif',g.fillText("OFFICIAL CONNECTIONS",X+28,it+38),g.fillStyle="#0F172A",g.font='700 22px "Outfit", sans-serif',g.fillText("Verified Social Profiles",X+28,it+66);const st=(N-56-14)/2;y.forEach((pt,wt)=>{const _t=wt%2,Se=Math.floor(wt/2),Tt=X+28+_t*(st+14),Jt=it+84+Se*74,Ur=x(typeof pt=="string"?`Social ${wt+1}`:pt.name||`Social ${wt+1}`),wc=String(typeof pt=="string"?pt:pt.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");et(Tt,Jt,st,64,18,"#FFFFFF","#E4E4EA",1.2),g.textAlign="left",g.fillStyle="#0F172A",g.font='700 17px "Plus Jakarta Sans", sans-serif',g.fillText(Ur,Tt+18,Jt+27,st-36),g.fillStyle="#64748B",g.font='500 14px "JetBrains Mono", monospace',g.fillText(wc||"Verified RDM Link",Tt+18,Jt+49,st-36)}),it+=I+L}g.strokeStyle="#E4E4EA",g.lineWidth=1.5,g.beginPath(),g.moveTo(X,it+4),g.lineTo(X+N,it+4),g.stroke();const vc=`${j.websiteUrl}#player=${encodeURIComponent(t.id||"")}`,qn=104,Yi=X+N-qn-10,Ji=it+18;try{et(Yi-6,Ji-6,qn+12,qn+12,14,"#FFFFFF","#D4D4DD",1.5),Co(g,vc,Yi,Ji,qn,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}g.textAlign="left",g.fillStyle="#B45309",g.font='700 19px "Outfit", "Plus Jakarta Sans", sans-serif',g.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",X+8,it+44),g.fillStyle="#0F172A",g.font='700 15px "JetBrains Mono", monospace',g.fillText("REHAN DOMINATORS MAHUWAN · EST. 2024",X+8,it+74),g.fillStyle="#64748B",g.font='600 14px "Plus Jakarta Sans", sans-serif',g.fillText("Scan QR on right for Live Stats & Official Squad Profile",X+8,it+102);const Qi=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let nn=null;try{nn=await new Promise(st=>{try{lt.toBlob(st,"image/png")}catch{st(null)}})}catch{}let Hn="";try{Hn=lt.toDataURL("image/png")}catch{nn&&typeof FileReader<"u"&&(Hn=await new Promise(pt=>{const wt=new FileReader;wt.onload=()=>pt(String(wt.result||"")),wt.onerror=()=>pt(""),wt.readAsDataURL(nn)}))}const At=await io({dataUrl:Hn,blob:nn,fileName:Qi,playerId:t.id});(At==null?void 0:At.method)==="gallery"?T("Player card saved to Gallery"):(At==null?void 0:At.method)==="share"?T("Choose Photos / Gallery to save card"):(At==null?void 0:At.method)==="downloads"?T("Player card saved to Downloads"):(At==null?void 0:At.method)==="cancelled"?T("Card save cancelled"):(At==null?void 0:At.method)==="preview"?Io({dataUrl:At.dataUrl||Hn,blob:At.blob||nn,fileName:At.fileName||Qi,playerName:p,playerId:At.playerId||t.id}):T("Unable to save card to Gallery")}finally{setTimeout(()=>{O.forEach(z=>{try{URL.revokeObjectURL(z)}catch{}})},4e3)}}async function ui({match:t,liveState:e=null,brandLogo:n=""}){var et,W,nt,X,Q,N,U,G,J,ot,ht;if(!t){T("Match record unavailable");return}try{(et=document.fonts)!=null&&et.ready&&await Promise.race([document.fonts.ready,new Promise(V=>setTimeout(V,450))])}catch{}const r=1080,a=1350,s=document.createElement("canvas");s.width=r,s.height=a;const i=s.getContext("2d"),o=(V,rt,dt,mt,ut)=>{const it=Math.min(ut,dt/2,mt/2);i.beginPath(),i.moveTo(V+it,rt),i.arcTo(V+dt,rt,V+dt,rt+mt,it),i.arcTo(V+dt,rt+mt,V,rt+mt,it),i.arcTo(V,rt+mt,V,rt,it),i.arcTo(V,rt,V+dt,rt,it),i.closePath()},l=(V,rt,dt,mt,ut,it,jt,Ut=1.5)=>{o(V,rt,dt,mt,ut),it&&(i.fillStyle=it,i.fill()),jt&&(i.strokeStyle=jt,i.lineWidth=Ut,i.stroke())},c=V=>new Promise((rt,dt)=>{if(!V)return dt(new Error("empty"));const mt=new Image;!V.startsWith("data:")&&!V.startsWith("blob:")&&(mt.crossOrigin="anonymous");const ut=setTimeout(()=>dt(new Error("timeout")),5e3);mt.onload=()=>{clearTimeout(ut),rt(mt)},mt.onerror=()=>{clearTimeout(ut),dt(new Error("failed"))},mt.src=V}),p=i.createLinearGradient(0,0,0,a);p.addColorStop(0,"#0F1117"),p.addColorStop(.5,"#190B11"),p.addColorStop(1,"#0F1117"),i.fillStyle=p,i.fillRect(0,0,r,a),l(38,38,r-76,a-76,36,"#FFFFFF","#E2E4EB",2);const d=64,u=64,f=r-128,m=420;i.save(),o(d,u,f,m,28),i.clip();const v=i.createLinearGradient(d,u,d+f,u+m);v.addColorStop(0,"#101218"),v.addColorStop(.6,"#230A13"),v.addColorStop(1,"#3D0F1C"),i.fillStyle=v,i.fillRect(d,u,f,m);let y=null;try{y=await c(n||j.logoPath)}catch{try{y=await c(j.logoPath)}catch{}}y&&(i.save(),i.beginPath(),i.arc(d+58,u+54,26,0,Math.PI*2),i.fillStyle="#9E9E9E",i.fill(),i.clip(),i.drawImage(y,d+32,u+28,52,52),i.restore()),i.textAlign="left",i.fillStyle="#FFFFFF",i.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS MAHUAWAN",d+98,u+50),i.fillStyle="rgba(255,255,255,0.72)",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR",d+98,u+72);const w=x(t.tournament||t.matchType||"OFFICIAL MATCH").slice(0,30);i.font='700 14px "JetBrains Mono", monospace';const $=Math.min(340,Math.max(150,i.measureText(w).width+32));l(d+f-$-26,u+34,$,36,18,"rgba(255,255,255,0.12)","rgba(255,255,255,0.25)",1.2),i.textAlign="center",i.fillStyle="#F8FAFC",i.fillText(w,d+f-$/2-26,u+57);const S=[x(t.date||t.matchDate||""),x(t.venueName||t.venue||"Mahuawan Ground")].filter(Boolean).join(" · ");i.fillStyle="#FCA5A5",i.font='700 16px "Plus Jakarta Sans", sans-serif',i.fillText(S.slice(0,68),r/2,u+128);const P=x(t.opponent||"Opponent XI").slice(0,24);i.fillStyle="#FFFFFF",i.font='800 34px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(`RDM  vs  ${P}`,r/2,u+178);const A=(f-76)/2,C=u+206;l(d+26,C,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),l(d+50+A,C,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),i.textAlign="center",i.fillStyle="rgba(255,255,255,0.75)",i.font='700 15px "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS",d+26+A/2,C+34),i.fillText(P.toUpperCase(),d+50+A+A/2,C+34);const q=String(t.ourScore||(e?`${((nt=(W=e.s)==null?void 0:W.R)==null?void 0:nt.r)??0}/${((Q=(X=e.s)==null?void 0:X.R)==null?void 0:Q.w)??0}`:"—")),_=String(t.oppScore||(e?`${((U=(N=e.s)==null?void 0:N.O)==null?void 0:U.r)??0}/${((J=(G=e.s)==null?void 0:G.O)==null?void 0:J.w)??0}`:"—"));i.fillStyle="#FFFFFF",i.font='800 44px "JetBrains Mono", monospace',i.fillText(q,d+26+A/2,C+86),i.fillText(_,d+50+A+A/2,C+86);const E=t.ourOvers?`${t.ourOvers} Ov`:t.overs?`${t.overs} Ov`:"",B=t.oppOvers?`${t.oppOvers} Ov`:t.overs?`${t.overs} Ov`:"";i.fillStyle="rgba(255,255,255,0.68)",i.font='600 15px "JetBrains Mono", monospace',E&&i.fillText(E,d+26+A/2,C+112),B&&i.fillText(B,d+50+A+A/2,C+112);const H=x([t.result,t.margin].filter(Boolean).join(" · ")||t.matchStatus||"Match Result"),M=/won|win|victory|champion/i.test(String(t.result||""));l(d+26,u+352,f-52,48,14,M?"rgba(16, 185, 129, 0.24)":"rgba(225, 29, 72, 0.28)",M?"rgba(52, 211, 153, 0.55)":"rgba(251, 113, 133, 0.5)",1.5),i.fillStyle=M?"#A7F3D0":"#FECDD3",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(H.slice(0,56),r/2,u+383),i.restore();let I=u+m+28;const Z=(f-22)/2,R=440;l(d,I,Z,R,24,"#F6F7FA","#E4E6EE",1.5),l(d+Z+22,I,Z,R,24,"#F6F7FA","#E4E6EE",1.5),i.textAlign="left",i.fillStyle="#C81E25",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("RDM TOP BATTERS",d+24,I+38),i.fillText("RDM TOP BOWLERS",d+Z+46,I+38),i.fillStyle="#0F172A",i.font='700 22px "Outfit", sans-serif',i.fillText("Batting Leaders",d+24,I+68),i.fillText("Bowling Leaders",d+Z+46,I+68);const L=[...((ot=e==null?void 0:e.bt)==null?void 0:ot.R)||[]].filter(V=>V&&V.n).sort((V,rt)=>Number(rt.r||0)-Number(V.r||0)||Number(V.b||0)-Number(rt.b||0)).slice(0,3),D=[...((ht=e==null?void 0:e.bw)==null?void 0:ht.R)||[]].filter(V=>V&&V.n).sort((V,rt)=>Number(rt.w||0)-Number(V.w||0)||Number(V.r||0)-Number(rt.r||0)).slice(0,3);for(let V=0;V<3;V++){const rt=I+94+V*106,dt=L[V];l(d+20,rt,Z-40,92,16,"#FFFFFF","#E4E6EE",1.2),dt?(i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(x(dt.n).slice(0,20),d+36,rt+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${Number(dt.f4||0)}×4 · ${Number(dt.f6||0)}×6`,d+36,rt+66),i.textAlign="right",i.fillStyle="#C81E25",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(dt.r||0)}(${Number(dt.b||0)})`,d+Z-36,rt+54)):V===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.batting?String(t.batting).slice(0,28):"Scorecard summary recorded",d+Z/2,rt+52));const mt=D[V],ut=d+Z+42;if(l(ut,rt,Z-40,92,16,"#FFFFFF","#E4E6EE",1.2),mt){const it=`${Math.floor(Number(mt.b||0)/6)}.${Number(mt.b||0)%6}`;i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(x(mt.n).slice(0,20),ut+16,rt+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${it} Overs · ${Number(mt.m||0)}M`,ut+16,rt+66),i.textAlign="right",i.fillStyle="#0F172A",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(mt.w||0)}/${Number(mt.r||0)}`,ut+Z-56,rt+54)}else V===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.bowling?String(t.bowling).slice(0,28):"Bowling summary recorded",ut+(Z-40)/2,rt+52))}I+=R+26,l(d,I,f,110,22,"#FFFBEB","#FCD34D",1.5),i.textAlign="left",i.fillStyle="#B45309",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("PLAYER OF THE MATCH",d+26,I+38),i.fillStyle="#0F172A",i.font='800 30px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(t.potm?`★ ${x(t.potm)}`:"Team Effort · Rehan Dominators Mahuawan",d+26,I+80),I+=132,i.strokeStyle="#E4E6EE",i.lineWidth=1.5,i.beginPath(),i.moveTo(d,I),i.lineTo(d+f,I),i.stroke();const at=114,lt=d+f-at-6,g=I+18;try{l(lt-6,g-6,at+12,at+12,12,"#FFFFFF","#D4D4DD",1.5),Co(i,`${j.websiteUrl}#matches`,lt,g,at,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}i.textAlign="left",i.fillStyle="#C81E25",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",d+8,I+48),i.fillStyle="#0F172A",i.font='700 15px "JetBrains Mono", monospace',i.fillText("REHAN DOMINATORS MAHUWAN · MATCH POSTER",d+8,I+80),i.fillStyle="#64748B",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("Scan QR for complete ball-by-ball scorecard & league tables",d+8,I+108);const F=`RDM-vs-${String(t.opponent||"Match").replace(/[^a-zA-Z0-9]+/g,"-")}-Poster.png`;let O=null;try{O=await new Promise(V=>{try{s.toBlob(V,"image/png")}catch{V(null)}})}catch{}let tt="";try{tt=s.toDataURL("image/png")}catch{}const z=await io({dataUrl:tt,blob:O,fileName:F,playerId:""});(z==null?void 0:z.method)==="gallery"?T("Match poster saved to Gallery"):(z==null?void 0:z.method)==="share"?T("Choose Photos / Gallery to save poster"):(z==null?void 0:z.method)==="downloads"?T("Match poster downloaded"):(z==null?void 0:z.method)==="preview"&&Io({dataUrl:z.dataUrl||tt,blob:z.blob||O,fileName:z.fileName||F,playerName:`vs ${P}`,playerId:""})}function Io({dataUrl:t,blob:e,fileName:n,playerName:r="Player",playerId:a=""}){var c,p;const s=document.createElement("div");s.className="sheetOverlay show";const i=t||(e&&typeof URL<"u"?URL.createObjectURL(e):""),o=a?`${j.websiteUrl}?downloadCard=${encodeURIComponent(a)}`:j.websiteUrl;s.innerHTML=`
    <div class="sheetCard is-wide" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(r)} · Player Card</h3>
          <p class="sheetSub">Tap Open in Chrome to save PNG immediately, or update the APK once for direct 1-tap Gallery saving.</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="cardPreviewImgWrap">
        <img src="${h(i)}" alt="${h(r)} Card">
      </div>
      <div class="equalBtnGrid">
        <button type="button" class="btnPrimary btnSm" id="btnCardOpenChrome">Open in Chrome &amp; Save</button>
        <button type="button" class="btnSecondary btnSm" id="btnCardPreviewShare">Share / Save via App</button>
      </div>
    </div>
  `,document.body.appendChild(s);const l=Xt(s);s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",d=>{d.target===s&&l()}),(c=s.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await Xa(o)||T("Unable to open browser — check internet connection")}),(p=s.querySelector("#btnCardPreviewShare"))==null||p.addEventListener("click",async()=>{var d;try{if(typeof window<"u"&&((d=window.RdmAndroidBridge)!=null&&d.saveImageToGallery)&&t&&window.RdmAndroidBridge.saveImageToGallery(t,n||"RDM-Player-Card.png")){T("Player card saved to Gallery"),l();return}if(e&&typeof File<"u"&&navigator.share){const u=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[u]})){await navigator.share({files:[u],title:n||"RDM Player Card"}),T("Choose Photos / Gallery to save card"),l();return}}}catch(u){if(u&&u.name==="AbortError")return}T('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function Do({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:a,onOpenInstallSettings:s,onMarkAllRead:i,onClearAlerts:o,onOpenAlertTarget:l}){var f,m,v,y,w;const c=document.createElement("div");c.className="sheetOverlay show";const p=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],d=$=>$.length?`
      <div class="alertList">
        ${$.map((S,P)=>`
          <button type="button" class="alertRow ${S.read?"":"is-unread"}" data-alert-idx="${P}">
            <div class="alertRowTop">
              <strong>${h(x(S.title||"RDM Update"))}</strong>
              <span>${S.timeMs?new Date(S.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${h(x(S.body||""))}</p>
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
        ${p.map($=>`
          <div class="permRow">
            <div class="permCopy">
              <strong>${h($.label)}</strong>
              <span>${h($.desc)}</span>
            </div>
            <span class="permBadge ${$.granted?"is-ok":"is-needed"}">${$.granted?"Allowed":"Needed"}</span>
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
      <div id="rdmAlertsInboxWrap">${d(e)}</div>
    </div>
  `,document.body.appendChild(c);const u=Xt(c);c.querySelector("[data-close-sheet]").onclick=u,c.addEventListener("click",$=>{$.target===c&&u()}),(f=c.querySelector("[data-allow-all]"))==null||f.addEventListener("click",async $=>{const S=$.currentTarget;S.disabled=!0;try{const P=await(r==null?void 0:r());T(P!=null&&P.notifications?"All permissions updated":"Please allow permissions when prompted"),u()}catch{S.disabled=!1}}),(m=c.querySelector("[data-open-settings]"))==null||m.addEventListener("click",()=>{a==null||a()}),(v=c.querySelector("[data-install-perm]"))==null||v.addEventListener("click",()=>{s==null||s()}),(y=c.querySelector("[data-mark-read]"))==null||y.addEventListener("click",()=>{i==null||i(),c.querySelectorAll(".alertRow.is-unread").forEach($=>$.classList.remove("is-unread")),T("All alerts marked read")}),(w=c.querySelector("[data-clear-alerts]"))==null||w.addEventListener("click",()=>{o==null||o();const $=c.querySelector("#rdmAlertsInboxWrap");$&&($.innerHTML=d([])),T("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach($=>{$.addEventListener("click",()=>{const S=e[Number($.dataset.alertIdx)];i==null||i(),u(),S!=null&&S.target&&typeof l=="function"&&l(S.target)})})}function au({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:s=!1,isNative:i=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:p}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const d=document.createElement("div");d.id="rdmUpdateSheetOverlay",d.className="sheetOverlay show";let u=!!(i&&o);const f=i?u?"Allow App Updates Setting":`Update App In-Place (v${h(n)})`:`Download APK v${h(n)}`,m=Number(e)>0?` (Code ${Number(e)})`:"",v=Number(r)>0?` (Code ${Number(r)})`:"",y=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};d.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${i?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
        ${s?"":'<button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${h(t)}${h(m)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${h(n)}${h(v)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${h(a||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${u?"":"display:none;"}">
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
      <div class="sheetActions"${s?' style="grid-template-columns:1fr;"':""}>
        ${s?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${f}</button>
      </div>
    </div>
  `,document.body.appendChild(d);const w=Xt(d),$=d.querySelector("#rdmUpdatePermBox"),S=d.querySelector("#rdmUpdateProgressWrap"),P=d.querySelector("#rdmUpdateStatusText"),A=d.querySelector("#rdmUpdatePercentText"),C=d.querySelector("#rdmUpdateProgressFill"),q=d.querySelector("#rdmUpdateErrorBox"),_=d.querySelector("[data-download]"),E=d.querySelector("[data-later]");let B=()=>{};const H=()=>{B(),w()};typeof p=="function"&&(B=p(({percent:I=0,downloadedBytes:Z=0,totalBytes:R=0})=>{S.style.display="block",q.style.display="none";const L=Math.max(0,Math.min(100,Number(I)||0));C.style.width=`${L}%`,A.textContent=`${L}%`;const D=(Z/(1024*1024)).toFixed(1);if(R>0){const at=(R/1048576).toFixed(1);P.textContent=L>=100?"Verifying & opening Android updater...":`Downloading ${D} / ${at} MB...`}else P.textContent=`Downloading ${D} MB...`}));const M=d.querySelector("[data-close-sheet]");M&&!s&&(M.onclick=()=>{y(),H()}),E&&(E.onclick=()=>{y(),H()}),s||d.addEventListener("click",I=>{I.target===d&&(y(),H())}),_.onclick=async()=>{if(q.style.display="none",i&&u){u=!1,$.style.display="none",_.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!i){typeof l=="function"&&l(),s||H();return}_.disabled=!0,_.textContent="Downloading Update...",S.style.display="block",P.textContent="Starting secure download...";try{const I=await(l==null?void 0:l());if(I&&I.needsPermission){u=!0,$.style.display="flex",S.style.display="none",_.disabled=!1,_.textContent="Allow App Updates Setting";return}P.textContent="Installer ready. Confirm Update on Android prompt.",A.textContent="100%",C.style.width="100%",_.disabled=!1,_.textContent=`Install Update v${n}`,s||setTimeout(()=>H(),900)}catch(I){_.disabled=!1,_.textContent=`Retry Update (v${n})`,q.textContent=(I==null?void 0:I.message)||"Unable to download update. Please check your connection and try again.",q.style.display="block"}}}function Mr({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:a}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
  `,document.body.appendChild(s);const i=Xt(s);return s.querySelector("[data-close-sheet]").onclick=i,s.addEventListener("click",o=>{o.target===s&&i()}),typeof a=="function"&&a(s,i),i}function Sa(t,{label:e="4-Digit Edit PIN",allowReveal:n=!0}={}){return`
    <label class="fieldBlock">
      <span>${h(e)}</span>
      <div class="pinInputRow">
        <div class="pinSlotsWrap" data-pin-wrap="${h(t)}">
          <div class="pinDotsTrack" aria-hidden="true">
            <div class="pinDigitBox is-active" data-pin-slot="0"></div>
            <div class="pinDigitBox" data-pin-slot="1"></div>
            <div class="pinDigitBox" data-pin-slot="2"></div>
            <div class="pinDigitBox" data-pin-slot="3"></div>
          </div>
          <input id="${h(t)}" class="pinSlotsOverlayInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" aria-label="${h(e)}" required>
        </div>
        ${n?`<button type="button" class="btnSecondary btnSm" data-pin-reveal="${h(t)}" style="min-width:68px;flex-shrink:0;">Show</button>`:""}
      </div>
    </label>
  `}function $a(t,e,n){const r=t.querySelector(`#${e}`),a=t.querySelector(`[data-pin-wrap="${e}"]`),s=t.querySelector(`[data-pin-reveal="${e}"]`),i=Array.from((a==null?void 0:a.querySelectorAll("[data-pin-slot]"))||[]);let o=!1;const l=()=>{const c=nr((r==null?void 0:r.value)||"");r&&r.value!==c&&(r.value=c),i.forEach((p,d)=>{const u=c[d]||"";p.textContent=u?o?u:"•":"",p.classList.toggle("is-filled",!!u),p.classList.toggle("is-active",d===Math.min(c.length,3))})};return r==null||r.addEventListener("input",()=>{l(),typeof n=="function"&&n(r.value)}),r==null||r.addEventListener("focus",()=>{a==null||a.classList.add("is-focused"),l()}),r==null||r.addEventListener("blur",()=>{a==null||a.classList.remove("is-focused")}),s==null||s.addEventListener("click",()=>{o=!o,r&&(r.type=o?"text":"password"),s.textContent=o?"Hide":"Show",l(),r==null||r.focus()}),l(),{input:r,syncVisual:l}}function iu({player:t,biometricAvailable:e=!1,onBiometricUnlock:n,onUnlocked:r,onOpenPasswordReset:a}){var w;const s=document.createElement("div");s.className="sheetOverlay show";const i=x((t==null?void 0:t.name)||"Player");s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Edit Security Lock</span>
          <h3>Enter 4-Digit Edit PIN</h3>
          <p class="sheetSub">${h(i)} · Verify PIN before editing profile</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinVerifyForm" class="formStack">
        <div class="pinSecurityShieldRow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>Editing unlocks for 15 minutes during this session and locks automatically on sign-out.</span>
        </div>
        ${Sa("rdmApkPinInput",{label:"4-Digit Profile Edit PIN",allowReveal:!0})}
        <div class="pinErrorBanner" id="rdmApkPinErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary" id="rdmApkPinSubmit">Unlock Editing</button>
          ${e?'<button type="button" class="btnSecondary" id="rdmApkPinBiometric">Use Fingerprint / Face</button>':""}
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
        <button type="button" class="linkInlineBtn" id="rdmApkPinForgot">Forgot PIN? Reset with Player Password</button>
      </form>
    </div>
  `,document.body.appendChild(s);const o=Xt(s);let l=null;const c=()=>{clearInterval(l),o()},p=s.querySelector("#rdmApkPinVerifyForm"),d=s.querySelector("#rdmApkPinErr"),u=s.querySelector("#rdmApkPinSubmit"),f=s.querySelector("#rdmApkPinBiometric"),{input:m,syncVisual:v}=$a(s,"rdmApkPinInput",()=>{ua(t==null?void 0:t.id)<=0&&(d.hidden=!0)}),y=()=>{const $=ua(t==null?void 0:t.id);return $>0?(d.textContent=`Too many wrong attempts. Try again in ${$}s or reset PIN with your Password.`,d.hidden=!1,u.disabled=!0):u.disabled&&!l&&(u.disabled=!1),$};return y()>0&&(l=setInterval(()=>{if(!s.isConnected)return clearInterval(l);y()<=0&&(clearInterval(l),l=null,d.hidden=!0,u.disabled=!1)},1e3)),s.querySelector("[data-close-sheet]").onclick=c,s.querySelector("[data-cancel-pin]").onclick=c,s.addEventListener("click",$=>{$.target===s&&c()}),(w=s.querySelector("#rdmApkPinForgot"))==null||w.addEventListener("click",()=>{c(),typeof a=="function"&&a()}),f==null||f.addEventListener("click",async()=>{if(typeof n=="function"){f.disabled=!0;try{if(await n()){c(),T("Unlocked via biometrics"),typeof r=="function"&&r();return}}catch($){d.textContent=($==null?void 0:$.message)||"Biometric verification cancelled.",d.hidden=!1}f.disabled=!1}}),p==null||p.addEventListener("submit",async $=>{$.preventDefault();const S=nr((m==null?void 0:m.value)||"");if(m&&(m.value=S),v(),!xr(S)){d.textContent="Enter your exact 4-digit numeric PIN.",d.hidden=!1,m==null||m.focus();return}u.disabled=!0;try{const P=await hd(t==null?void 0:t.id,S);if(P.ok){c(),T("Editing unlocked"),typeof r=="function"&&r();return}P.code==="LOCKED_OUT"?(clearInterval(l),y(),l=setInterval(()=>{if(!s.isConnected)return clearInterval(l);y()<=0&&(clearInterval(l),l=null,d.hidden=!0,u.disabled=!1)},1e3)):(d.textContent=`Incorrect PIN. ${P.attemptsLeft} attempt${P.attemptsLeft===1?"":"s"} remaining.`,d.hidden=!1,u.disabled=!1,m&&(m.value=""),v(),m==null||m.focus())}catch(P){d.textContent=(P==null?void 0:P.message)||"Unable to verify PIN right now.",d.hidden=!1,u.disabled=!1}}),setTimeout(()=>m==null?void 0:m.focus(),60),c}function su({player:t,mode:e="setup",cloudSyncDefault:n=!0,verifyPassword:r,onSavePinCloud:a,onChanged:s}){const i=document.createElement("div");i.className="sheetOverlay show";const o=x((t==null?void 0:t.name)||"Player"),l=e==="remove",c={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},p={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};i.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${h(c[e]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${h(c[e]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${h(o)} · ${h(p[e]||"")}</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinManageForm" class="formStack">
        <div class="pinSecurityShieldRow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>Only salted SHA-256 PIN hashes are stored — your plain PIN is never saved or transmitted.</span>
        </div>
        <label class="fieldBlock">
          <span>Player Password (Required)</span>
          <div class="passwordWrap">
            <input id="rdmApkPinPw" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
            <button type="button" class="togglePwBtn" id="rdmApkPinPwToggle">Show</button>
          </div>
        </label>
        ${l?"":`
          ${Sa("rdmApkPinNew",{label:e==="setup"?"New 4-Digit Edit PIN":"New 4-Digit PIN",allowReveal:!0})}
          ${Sa("rdmApkPinConfirm",{label:"Confirm 4-Digit PIN",allowReveal:!1})}
          <label class="checkboxRow">
            <input type="checkbox" id="rdmApkPinCloudSync" ${n?"checked":""}>
            <span>Sync encrypted PIN hash across my devices (Cloud Sync)</span>
          </label>
        `}
        <div class="pinErrorBanner" id="rdmApkPinManageErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary ${l?"btnDanger":""}" id="rdmApkPinManageSubmit">${l?"Remove PIN":"Save 4-Digit PIN"}</button>
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(i);const d=Xt(i);i.querySelector("[data-close-sheet]").onclick=d,i.querySelector("[data-cancel-pin]").onclick=d,i.addEventListener("click",C=>{C.target===i&&d()});const u=i.querySelector("#rdmApkPinManageForm"),f=i.querySelector("#rdmApkPinPw"),m=i.querySelector("#rdmApkPinPwToggle"),v=i.querySelector("#rdmApkPinManageErr"),y=i.querySelector("#rdmApkPinManageSubmit"),w=i.querySelector("#rdmApkPinCloudSync");m==null||m.addEventListener("click",()=>{if(!f)return;const C=f.type==="password";f.type=C?"text":"password",m.textContent=C?"Hide":"Show"});const $=l?null:$a(i,"rdmApkPinNew",()=>{v.hidden=!0}),S=l?null:$a(i,"rdmApkPinConfirm",()=>{v.hidden=!0}),P=$==null?void 0:$.input,A=S==null?void 0:S.input;return u==null||u.addEventListener("submit",async C=>{C.preventDefault(),v.hidden=!0;const q=String((f==null?void 0:f.value)||"");if(!q.trim()){v.textContent="Enter your Player Password to continue.",v.hidden=!1,f==null||f.focus();return}let _="";if(!l){_=nr((P==null?void 0:P.value)||"");const E=nr((A==null?void 0:A.value)||"");if(!xr(_)){v.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",v.hidden=!1,P==null||P.focus();return}if(_!==E){v.textContent="PIN confirmation does not match.",v.hidden=!1,A==null||A.focus();return}}y.disabled=!0;try{if(!await(r==null?void 0:r(t==null?void 0:t.id,q))){v.textContent="Incorrect Player Password.",v.hidden=!1,y.disabled=!1,f==null||f.focus();return}if(l)ho(t==null?void 0:t.id),typeof a=="function"&&await a(t==null?void 0:t.id,"").catch(()=>{}),d(),T("Edit PIN lock removed");else{const B=await fd(t==null?void 0:t.id,_,{cloudSync:!!(w!=null&&w.checked)});w!=null&&w.checked&&typeof a=="function"&&B&&await a(t==null?void 0:t.id,B).catch(()=>{}),d(),T(e==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")}typeof s=="function"&&s()}catch(E){v.textContent=(E==null?void 0:E.message)||"Unable to save PIN settings.",v.hidden=!1,y.disabled=!1}}),setTimeout(()=>f==null?void 0:f.focus(),60),d}function mn(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Oo(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function pi(t){let e,n,r;t.length!==2?(e=mn,n=(o,l)=>mn(t(o),l),r=(o,l)=>t(o)-l):(e=t===mn||t===Oo?t:ou,n=t,r=t);function a(o,l,c=0,p=o.length){if(c<p){if(e(l,l)!==0)return p;do{const d=c+p>>>1;n(o[d],l)<0?c=d+1:p=d}while(c<p)}return c}function s(o,l,c=0,p=o.length){if(c<p){if(e(l,l)!==0)return p;do{const d=c+p>>>1;n(o[d],l)<=0?c=d+1:p=d}while(c<p)}return c}function i(o,l,c=0,p=o.length){const d=a(o,l,c,p-1);return d>c&&r(o[d-1],l)>-r(o[d],l)?d-1:d}return{left:a,center:i,right:s}}function ou(){return 0}function lu(t){return t===null?NaN:+t}const cu=pi(mn),ka=cu.right;pi(lu).center;class Pa extends Map{constructor(e,n=pu){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,a]of e)this.set(r,a)}get(e){return super.get(fs(this,e))}has(e){return super.has(fs(this,e))}set(e,n){return super.set(du(this,e),n)}delete(e){return super.delete(uu(this,e))}}function fs({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function du({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function uu({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function pu(t){return t!==null&&typeof t=="object"?t.valueOf():t}const fu=Math.sqrt(50),hu=Math.sqrt(10),mu=Math.sqrt(2);function rr(t,e,n){const r=(e-t)/Math.max(0,n),a=Math.floor(Math.log10(r)),s=r/Math.pow(10,a),i=s>=fu?10:s>=hu?5:s>=mu?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/i,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,a)*i,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?rr(t,e,n*2):[o,l,c]}function Fo(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[a,s,i]=r?rr(e,t,n):rr(t,e,n);if(!(s>=a))return[];const o=s-a+1,l=new Array(o);if(r)if(i<0)for(let c=0;c<o;++c)l[c]=(s-c)/-i;else for(let c=0;c<o;++c)l[c]=(s-c)*i;else if(i<0)for(let c=0;c<o;++c)l[c]=(a+c)/-i;else for(let c=0;c<o;++c)l[c]=(a+c)*i;return l}function ar(t,e,n){return e=+e,t=+t,n=+n,rr(t,e,n)[2]}function Uo(t,e,n){e=+e,t=+t,n=+n;const r=e<t,a=r?ar(e,t,n):ar(t,e,n);return(r?-1:1)*(a<0?1/-a:a)}function qo(t,e,n){t=+t,e=+e,n=(a=arguments.length)<2?(e=t,t=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((e-t)/n))|0,s=new Array(a);++r<a;)s[r]=t+r*n;return s}function bu(t){return t}var yu=4,hs=1e-6;function gu(t){return"translate(0,"+t+")"}function vu(t){return e=>+t(e)}function wu(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function Su(){return!this.__axis}function $u(t,e){var n=[],r=null,a=null,s=6,i=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,p="x",d=gu;function u(f){var m=r??(e.ticks?e.ticks.apply(e,n):e.domain()),v=a??(e.tickFormat?e.tickFormat.apply(e,n):bu),y=Math.max(s,0)+o,w=e.range(),$=+w[0]+l,S=+w[w.length-1]+l,P=(e.bandwidth?wu:vu)(e.copy(),l),A=f.selection?f.selection():f,C=A.selectAll(".domain").data([null]),q=A.selectAll(".tick").data(m,e).order(),_=q.exit(),E=q.enter().append("g").attr("class","tick"),B=q.select("line"),H=q.select("text");C=C.merge(C.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),q=q.merge(E),B=B.merge(E.append("line").attr("stroke","currentColor").attr(p+"2",c*s)),H=H.merge(E.append("text").attr("fill","currentColor").attr(p,c*y).attr("dy","0.32em")),f!==A&&(C=C.transition(f),q=q.transition(f),B=B.transition(f),H=H.transition(f),_=_.transition(f).attr("opacity",hs).attr("transform",function(M){return isFinite(M=P(M))?d(M+l):this.getAttribute("transform")}),E.attr("opacity",hs).attr("transform",function(M){var I=this.parentNode.__axis;return d((I&&isFinite(I=I(M))?I:P(M))+l)})),_.remove(),C.attr("d",i?"M"+c*i+","+$+"H"+l+"V"+S+"H"+c*i:"M"+l+","+$+"V"+S),q.attr("opacity",1).attr("transform",function(M){return d(P(M)+l)}),B.attr(p+"2",c*s),H.attr(p,c*y).text(v),A.filter(Su).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),A.each(function(){this.__axis=P})}return u.scale=function(f){return arguments.length?(e=f,u):e},u.ticks=function(){return n=Array.from(arguments),u},u.tickArguments=function(f){return arguments.length?(n=f==null?[]:Array.from(f),u):n.slice()},u.tickValues=function(f){return arguments.length?(r=f==null?null:Array.from(f),u):r&&r.slice()},u.tickFormat=function(f){return arguments.length?(a=f,u):a},u.tickSize=function(f){return arguments.length?(s=i=+f,u):s},u.tickSizeInner=function(f){return arguments.length?(s=+f,u):s},u.tickSizeOuter=function(f){return arguments.length?(i=+f,u):i},u.tickPadding=function(f){return arguments.length?(o=+f,u):o},u.offset=function(f){return arguments.length?(l=+f,u):l},u}function Ho(t){return $u(yu,t)}var ku={value:()=>{}};function fi(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Jn(n)}function Jn(t){this._=t}function Pu(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Jn.prototype=fi.prototype={constructor:Jn,on:function(t,e){var n=this._,r=Pu(t+"",n),a,s=-1,i=r.length;if(arguments.length<2){for(;++s<i;)if((a=(t=r[s]).type)&&(a=xu(n[a],t.name)))return a;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++s<i;)if(a=(t=r[s]).type)n[a]=ms(n[a],t.name,e);else if(e==null)for(a in n)n[a]=ms(n[a],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new Jn(t)},call:function(t,e){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,s;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(s=this._[t],r=0,a=s.length;r<a;++r)s[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],a=0,s=r.length;a<s;++a)r[a].value.apply(e,n)}};function xu(t,e){for(var n=0,r=t.length,a;n<r;++n)if((a=t[n]).name===e)return a.value}function ms(t,e,n){for(var r=0,a=t.length;r<a;++r)if(t[r].name===e){t[r]=ku,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var xa="http://www.w3.org/1999/xhtml",Aa={svg:"http://www.w3.org/2000/svg",xhtml:xa,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function In(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),Aa.hasOwnProperty(e)?{space:Aa[e],local:t}:t}function Au(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===xa&&e.documentElement.namespaceURI===xa?e.createElement(t):e.createElementNS(n,t)}}function _u(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function hi(t){var e=In(t);return(e.local?_u:Au)(e)}function Mu(){}function Er(t){return t==null?Mu:function(){return this.querySelector(t)}}function Eu(t){typeof t!="function"&&(t=Er(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var s=e[a],i=s.length,o=r[a]=new Array(i),l,c,p=0;p<i;++p)(l=s[p])&&(c=t.call(l,l.__data__,p,s))&&("__data__"in l&&(c.__data__=l.__data__),o[p]=c);return new Ft(r,this._parents)}function Ru(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Cu(){return[]}function mi(t){return t==null?Cu:function(){return this.querySelectorAll(t)}}function Tu(t){return function(){return Ru(t.apply(this,arguments))}}function Nu(t){typeof t=="function"?t=Tu(t):t=mi(t);for(var e=this._groups,n=e.length,r=[],a=[],s=0;s<n;++s)for(var i=e[s],o=i.length,l,c=0;c<o;++c)(l=i[c])&&(r.push(t.call(l,l.__data__,c,i)),a.push(l));return new Ft(r,a)}function bi(t){return function(){return this.matches(t)}}function Wo(t){return function(e){return e.matches(t)}}var Lu=Array.prototype.find;function Bu(t){return function(){return Lu.call(this.children,t)}}function Iu(){return this.firstElementChild}function Du(t){return this.select(t==null?Iu:Bu(typeof t=="function"?t:Wo(t)))}var Ou=Array.prototype.filter;function Fu(){return Array.from(this.children)}function Uu(t){return function(){return Ou.call(this.children,t)}}function qu(t){return this.selectAll(t==null?Fu:Uu(typeof t=="function"?t:Wo(t)))}function Hu(t){typeof t!="function"&&(t=bi(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var s=e[a],i=s.length,o=r[a]=[],l,c=0;c<i;++c)(l=s[c])&&t.call(l,l.__data__,c,s)&&o.push(l);return new Ft(r,this._parents)}function Vo(t){return new Array(t.length)}function Wu(){return new Ft(this._enter||this._groups.map(Vo),this._parents)}function ir(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}ir.prototype={constructor:ir,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function Vu(t){return function(){return t}}function ju(t,e,n,r,a,s){for(var i=0,o,l=e.length,c=s.length;i<c;++i)(o=e[i])?(o.__data__=s[i],r[i]=o):n[i]=new ir(t,s[i]);for(;i<l;++i)(o=e[i])&&(a[i]=o)}function Gu(t,e,n,r,a,s,i){var o,l,c=new Map,p=e.length,d=s.length,u=new Array(p),f;for(o=0;o<p;++o)(l=e[o])&&(u[o]=f=i.call(l,l.__data__,o,e)+"",c.has(f)?a[o]=l:c.set(f,l));for(o=0;o<d;++o)f=i.call(t,s[o],o,s)+"",(l=c.get(f))?(r[o]=l,l.__data__=s[o],c.delete(f)):n[o]=new ir(t,s[o]);for(o=0;o<p;++o)(l=e[o])&&c.get(u[o])===l&&(a[o]=l)}function zu(t){return t.__data__}function Ku(t,e){if(!arguments.length)return Array.from(this,zu);var n=e?Gu:ju,r=this._parents,a=this._groups;typeof t!="function"&&(t=Vu(t));for(var s=a.length,i=new Array(s),o=new Array(s),l=new Array(s),c=0;c<s;++c){var p=r[c],d=a[c],u=d.length,f=Xu(t.call(p,p&&p.__data__,c,r)),m=f.length,v=o[c]=new Array(m),y=i[c]=new Array(m),w=l[c]=new Array(u);n(p,d,v,y,w,f,e);for(var $=0,S=0,P,A;$<m;++$)if(P=v[$]){for($>=S&&(S=$+1);!(A=y[S])&&++S<m;);P._next=A||null}}return i=new Ft(i,r),i._enter=o,i._exit=l,i}function Xu(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Yu(){return new Ft(this._exit||this._groups.map(Vo),this._parents)}function Ju(t,e,n){var r=this.enter(),a=this,s=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(a=e(a),a&&(a=a.selection())),n==null?s.remove():n(s),r&&a?r.merge(a).order():a}function Qu(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,a=n.length,s=r.length,i=Math.min(a,s),o=new Array(a),l=0;l<i;++l)for(var c=n[l],p=r[l],d=c.length,u=o[l]=new Array(d),f,m=0;m<d;++m)(f=c[m]||p[m])&&(u[m]=f);for(;l<a;++l)o[l]=n[l];return new Ft(o,this._parents)}function Zu(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],a=r.length-1,s=r[a],i;--a>=0;)(i=r[a])&&(s&&i.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(i,s),s=i);return this}function tp(t){t||(t=ep);function e(d,u){return d&&u?t(d.__data__,u.__data__):!d-!u}for(var n=this._groups,r=n.length,a=new Array(r),s=0;s<r;++s){for(var i=n[s],o=i.length,l=a[s]=new Array(o),c,p=0;p<o;++p)(c=i[p])&&(l[p]=c);l.sort(e)}return new Ft(a,this._parents).order()}function ep(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function np(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function rp(){return Array.from(this)}function ap(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,s=r.length;a<s;++a){var i=r[a];if(i)return i}return null}function ip(){let t=0;for(const e of this)++t;return t}function sp(){return!this.node()}function op(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var a=e[n],s=0,i=a.length,o;s<i;++s)(o=a[s])&&t.call(o,o.__data__,s,a);return this}function lp(t){return function(){this.removeAttribute(t)}}function cp(t){return function(){this.removeAttributeNS(t.space,t.local)}}function dp(t,e){return function(){this.setAttribute(t,e)}}function up(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function pp(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function fp(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function hp(t,e){var n=In(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?cp:lp:typeof e=="function"?n.local?fp:pp:n.local?up:dp)(n,e))}function yi(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function mp(t){return function(){this.style.removeProperty(t)}}function bp(t,e,n){return function(){this.style.setProperty(t,e,n)}}function yp(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function gp(t,e,n){return arguments.length>1?this.each((e==null?mp:typeof e=="function"?yp:bp)(t,e,n??"")):Ee(this.node(),t)}function Ee(t,e){return t.style.getPropertyValue(e)||yi(t).getComputedStyle(t,null).getPropertyValue(e)}function vp(t){return function(){delete this[t]}}function wp(t,e){return function(){this[t]=e}}function Sp(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function $p(t,e){return arguments.length>1?this.each((e==null?vp:typeof e=="function"?Sp:wp)(t,e)):this.node()[t]}function jo(t){return t.trim().split(/^|\s+/)}function gi(t){return t.classList||new Go(t)}function Go(t){this._node=t,this._names=jo(t.getAttribute("class")||"")}Go.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function zo(t,e){for(var n=gi(t),r=-1,a=e.length;++r<a;)n.add(e[r])}function Ko(t,e){for(var n=gi(t),r=-1,a=e.length;++r<a;)n.remove(e[r])}function kp(t){return function(){zo(this,t)}}function Pp(t){return function(){Ko(this,t)}}function xp(t,e){return function(){(e.apply(this,arguments)?zo:Ko)(this,t)}}function Ap(t,e){var n=jo(t+"");if(arguments.length<2){for(var r=gi(this.node()),a=-1,s=n.length;++a<s;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof e=="function"?xp:e?kp:Pp)(n,e))}function _p(){this.textContent=""}function Mp(t){return function(){this.textContent=t}}function Ep(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function Rp(t){return arguments.length?this.each(t==null?_p:(typeof t=="function"?Ep:Mp)(t)):this.node().textContent}function Cp(){this.innerHTML=""}function Tp(t){return function(){this.innerHTML=t}}function Np(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function Lp(t){return arguments.length?this.each(t==null?Cp:(typeof t=="function"?Np:Tp)(t)):this.node().innerHTML}function Bp(){this.nextSibling&&this.parentNode.appendChild(this)}function Ip(){return this.each(Bp)}function Dp(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Op(){return this.each(Dp)}function Fp(t){var e=typeof t=="function"?t:hi(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function Up(){return null}function qp(t,e){var n=typeof t=="function"?t:hi(t),r=e==null?Up:typeof e=="function"?e:Er(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Hp(){var t=this.parentNode;t&&t.removeChild(this)}function Wp(){return this.each(Hp)}function Vp(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function jp(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function Gp(t){return this.select(t?jp:Vp)}function zp(t){return arguments.length?this.property("__data__",t):this.node().__data__}function Kp(t){return function(e){t.call(this,e,this.__data__)}}function Xp(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function Yp(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,a=e.length,s;n<a;++n)s=e[n],(!t.type||s.type===t.type)&&s.name===t.name?this.removeEventListener(s.type,s.listener,s.options):e[++r]=s;++r?e.length=r:delete this.__on}}}function Jp(t,e,n){return function(){var r=this.__on,a,s=Kp(e);if(r){for(var i=0,o=r.length;i<o;++i)if((a=r[i]).type===t.type&&a.name===t.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=s,a.options=n),a.value=e;return}}this.addEventListener(t.type,s,n),a={type:t.type,name:t.name,value:e,listener:s,options:n},r?r.push(a):this.__on=[a]}}function Qp(t,e,n){var r=Xp(t+""),a,s=r.length,i;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,p;l<c;++l)for(a=0,p=o[l];a<s;++a)if((i=r[a]).type===p.type&&i.name===p.name)return p.value}return}for(o=e?Jp:Yp,a=0;a<s;++a)this.each(o(r[a],e,n));return this}function Xo(t,e,n){var r=yi(t),a=r.CustomEvent;typeof a=="function"?a=new a(e,n):(a=r.document.createEvent("Event"),n?(a.initEvent(e,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(e,!1,!1)),t.dispatchEvent(a)}function Zp(t,e){return function(){return Xo(this,t,e)}}function tf(t,e){return function(){return Xo(this,t,e.apply(this,arguments))}}function ef(t,e){return this.each((typeof e=="function"?tf:Zp)(t,e))}function*nf(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,s=r.length,i;a<s;++a)(i=r[a])&&(yield i)}var Yo=[null];function Ft(t,e){this._groups=t,this._parents=e}function Ze(){return new Ft([[document.documentElement]],Yo)}function rf(){return this}Ft.prototype=Ze.prototype={constructor:Ft,select:Eu,selectAll:Nu,selectChild:Du,selectChildren:qu,filter:Hu,data:Ku,enter:Wu,exit:Yu,join:Ju,merge:Qu,selection:rf,order:Zu,sort:tp,call:np,nodes:rp,node:ap,size:ip,empty:sp,each:op,attr:hp,style:gp,property:$p,classed:Ap,text:Rp,html:Lp,raise:Ip,lower:Op,append:Fp,insert:qp,remove:Wp,clone:Gp,datum:zp,on:Qp,dispatch:ef,[Symbol.iterator]:nf};function Jo(t){return typeof t=="string"?new Ft([[document.querySelector(t)]],[document.documentElement]):new Ft([[t]],Yo)}var af=0;function bs(){this._="@"+(++af).toString(36)}bs.prototype={constructor:bs,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function tn(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function Dn(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function we(){}var Re=.7,Ke=1/Re,qe="\\s*([+-]?\\d+)\\s*",xn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Qt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",sf=/^#([0-9a-f]{3,8})$/,of=new RegExp(`^rgb\\(${qe},${qe},${qe}\\)$`),lf=new RegExp(`^rgb\\(${Qt},${Qt},${Qt}\\)$`),cf=new RegExp(`^rgba\\(${qe},${qe},${qe},${xn}\\)$`),df=new RegExp(`^rgba\\(${Qt},${Qt},${Qt},${xn}\\)$`),uf=new RegExp(`^hsl\\(${xn},${Qt},${Qt}\\)$`),pf=new RegExp(`^hsla\\(${xn},${Qt},${Qt},${xn}\\)$`),ys={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};tn(we,ve,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:gs,formatHex:gs,formatHex8:ff,formatHsl:hf,formatRgb:vs,toString:vs});function gs(){return this.rgb().formatHex()}function ff(){return this.rgb().formatHex8()}function hf(){return Qo(this).formatHsl()}function vs(){return this.rgb().formatRgb()}function ve(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=sf.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?ws(e):n===3?new Et(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?jn(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?jn(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=of.exec(t))?new Et(e[1],e[2],e[3],1):(e=lf.exec(t))?new Et(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=cf.exec(t))?jn(e[1],e[2],e[3],e[4]):(e=df.exec(t))?jn(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=uf.exec(t))?ks(e[1],e[2]/100,e[3]/100,1):(e=pf.exec(t))?ks(e[1],e[2]/100,e[3]/100,e[4]):ys.hasOwnProperty(t)?ws(ys[t]):t==="transparent"?new Et(NaN,NaN,NaN,0):null}function ws(t){return new Et(t>>16&255,t>>8&255,t&255,1)}function jn(t,e,n,r){return r<=0&&(t=e=n=NaN),new Et(t,e,n,r)}function vi(t){return t instanceof we||(t=ve(t)),t?(t=t.rgb(),new Et(t.r,t.g,t.b,t.opacity)):new Et}function sr(t,e,n,r){return arguments.length===1?vi(t):new Et(t,e,n,r??1)}function Et(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}tn(Et,sr,Dn(we,{brighter(t){return t=t==null?Ke:Math.pow(Ke,t),new Et(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?Re:Math.pow(Re,t),new Et(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new Et(Ae(this.r),Ae(this.g),Ae(this.b),or(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ss,formatHex:Ss,formatHex8:mf,formatRgb:$s,toString:$s}));function Ss(){return`#${xe(this.r)}${xe(this.g)}${xe(this.b)}`}function mf(){return`#${xe(this.r)}${xe(this.g)}${xe(this.b)}${xe((isNaN(this.opacity)?1:this.opacity)*255)}`}function $s(){const t=or(this.opacity);return`${t===1?"rgb(":"rgba("}${Ae(this.r)}, ${Ae(this.g)}, ${Ae(this.b)}${t===1?")":`, ${t})`}`}function or(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Ae(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function xe(t){return t=Ae(t),(t<16?"0":"")+t.toString(16)}function ks(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new Gt(t,e,n,r)}function Qo(t){if(t instanceof Gt)return new Gt(t.h,t.s,t.l,t.opacity);if(t instanceof we||(t=ve(t)),!t)return new Gt;if(t instanceof Gt)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,a=Math.min(e,n,r),s=Math.max(e,n,r),i=NaN,o=s-a,l=(s+a)/2;return o?(e===s?i=(n-r)/o+(n<r)*6:n===s?i=(r-e)/o+2:i=(e-n)/o+4,o/=l<.5?s+a:2-s-a,i*=60):o=l>0&&l<1?0:i,new Gt(i,o,l,t.opacity)}function Zo(t,e,n,r){return arguments.length===1?Qo(t):new Gt(t,e,n,r??1)}function Gt(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}tn(Gt,Zo,Dn(we,{brighter(t){return t=t==null?Ke:Math.pow(Ke,t),new Gt(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Re:Math.pow(Re,t),new Gt(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,a=2*n-r;return new Et(Jr(t>=240?t-240:t+120,a,r),Jr(t,a,r),Jr(t<120?t+240:t-120,a,r),this.opacity)},clamp(){return new Gt(Ps(this.h),Gn(this.s),Gn(this.l),or(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=or(this.opacity);return`${t===1?"hsl(":"hsla("}${Ps(this.h)}, ${Gn(this.s)*100}%, ${Gn(this.l)*100}%${t===1?")":`, ${t})`}`}}));function Ps(t){return t=(t||0)%360,t<0?t+360:t}function Gn(t){return Math.max(0,Math.min(1,t||0))}function Jr(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const tl=Math.PI/180,el=180/Math.PI,lr=18,nl=.96422,rl=1,al=.82521,il=4/29,He=6/29,sl=3*He*He,bf=He*He*He;function ol(t){if(t instanceof Zt)return new Zt(t.l,t.a,t.b,t.opacity);if(t instanceof se)return dl(t);t instanceof Et||(t=vi(t));var e=ea(t.r),n=ea(t.g),r=ea(t.b),a=Qr((.2225045*e+.7168786*n+.0606169*r)/rl),s,i;return e===n&&n===r?s=i=a:(s=Qr((.4360747*e+.3850649*n+.1430804*r)/nl),i=Qr((.0139322*e+.0971045*n+.7141733*r)/al)),new Zt(116*a-16,500*(s-a),200*(a-i),t.opacity)}function ll(t,e,n,r){return arguments.length===1?ol(t):new Zt(t,e,n,r??1)}function Zt(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}tn(Zt,ll,Dn(we,{brighter(t){return new Zt(this.l+lr*(t??1),this.a,this.b,this.opacity)},darker(t){return new Zt(this.l-lr*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=nl*Zr(e),t=rl*Zr(t),n=al*Zr(n),new Et(ta(3.1338561*e-1.6168667*t-.4906146*n),ta(-.9787684*e+1.9161415*t+.033454*n),ta(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function Qr(t){return t>bf?Math.pow(t,1/3):t/sl+il}function Zr(t){return t>He?t*t*t:sl*(t-il)}function ta(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function ea(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function yf(t){if(t instanceof se)return new se(t.h,t.c,t.l,t.opacity);if(t instanceof Zt||(t=ol(t)),t.a===0&&t.b===0)return new se(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*el;return new se(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function cl(t,e,n,r){return arguments.length===1?yf(t):new se(t,e,n,r??1)}function se(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function dl(t){if(isNaN(t.h))return new Zt(t.l,0,0,t.opacity);var e=t.h*tl;return new Zt(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}tn(se,cl,Dn(we,{brighter(t){return new se(this.h,this.c,this.l+lr*(t??1),this.opacity)},darker(t){return new se(this.h,this.c,this.l-lr*(t??1),this.opacity)},rgb(){return dl(this).rgb()}}));var ul=-.14861,wi=1.78277,Si=-.29227,Rr=-.90649,An=1.97294,xs=An*Rr,As=An*wi,_s=wi*Si-Rr*ul;function gf(t){if(t instanceof _e)return new _e(t.h,t.s,t.l,t.opacity);t instanceof Et||(t=vi(t));var e=t.r/255,n=t.g/255,r=t.b/255,a=(_s*r+xs*e-As*n)/(_s+xs-As),s=r-a,i=(An*(n-a)-Si*s)/Rr,o=Math.sqrt(i*i+s*s)/(An*a*(1-a)),l=o?Math.atan2(i,s)*el-120:NaN;return new _e(l<0?l+360:l,o,a,t.opacity)}function cr(t,e,n,r){return arguments.length===1?gf(t):new _e(t,e,n,r??1)}function _e(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}tn(_e,cr,Dn(we,{brighter(t){return t=t==null?Ke:Math.pow(Ke,t),new _e(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Re:Math.pow(Re,t),new _e(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*tl,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),a=Math.sin(t);return new Et(255*(e+n*(ul*r+wi*a)),255*(e+n*(Si*r+Rr*a)),255*(e+n*(An*r)),this.opacity)}}));var Cr=t=>()=>t;function pl(t,e){return function(n){return t+n*e}}function vf(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function wf(t,e){var n=e-t;return n?pl(t,n>180||n<-180?n-360*Math.round(n/360):n):Cr(isNaN(t)?e:t)}function Sf(t){return(t=+t)==1?We:function(e,n){return n-e?vf(e,n,t):Cr(isNaN(e)?n:e)}}function We(t,e){var n=e-t;return n?pl(t,n):Cr(isNaN(t)?e:t)}var _n=(function t(e){var n=Sf(e);function r(a,s){var i=n((a=sr(a)).r,(s=sr(s)).r),o=n(a.g,s.g),l=n(a.b,s.b),c=We(a.opacity,s.opacity);return function(p){return a.r=i(p),a.g=o(p),a.b=l(p),a.opacity=c(p),a+""}}return r.gamma=t,r})(1);function fl(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),a;return function(s){for(a=0;a<n;++a)r[a]=t[a]*(1-s)+e[a]*s;return r}}function $f(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function kf(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,a=new Array(r),s=new Array(n),i;for(i=0;i<r;++i)a[i]=Tr(t[i],e[i]);for(;i<n;++i)s[i]=e[i];return function(o){for(i=0;i<r;++i)s[i]=a[i](o);return s}}function hl(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function qt(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function ml(t,e){var n={},r={},a;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(a in e)a in t?n[a]=Tr(t[a],e[a]):r[a]=e[a];return function(s){for(a in n)r[a]=n[a](s);return r}}var _a=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,na=new RegExp(_a.source,"g");function Pf(t){return function(){return t}}function xf(t){return function(e){return t(e)+""}}function $i(t,e){var n=_a.lastIndex=na.lastIndex=0,r,a,s,i=-1,o=[],l=[];for(t=t+"",e=e+"";(r=_a.exec(t))&&(a=na.exec(e));)(s=a.index)>n&&(s=e.slice(n,s),o[i]?o[i]+=s:o[++i]=s),(r=r[0])===(a=a[0])?o[i]?o[i]+=a:o[++i]=a:(o[++i]=null,l.push({i,x:qt(r,a)})),n=na.lastIndex;return n<e.length&&(s=e.slice(n),o[i]?o[i]+=s:o[++i]=s),o.length<2?l[0]?xf(l[0].x):Pf(e):(e=l.length,function(c){for(var p=0,d;p<e;++p)o[(d=l[p]).i]=d.x(c);return o.join("")})}function Tr(t,e){var n=typeof e,r;return e==null||n==="boolean"?Cr(e):(n==="number"?qt:n==="string"?(r=ve(e))?(e=r,_n):$i:e instanceof ve?_n:e instanceof Date?hl:$f(e)?fl:Array.isArray(e)?kf:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?ml:qt)(t,e)}function bl(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var Ms=180/Math.PI,Ma={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function yl(t,e,n,r,a,s){var i,o,l;return(i=Math.sqrt(t*t+e*e))&&(t/=i,e/=i),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,i=-i),{translateX:a,translateY:s,rotate:Math.atan2(e,t)*Ms,skewX:Math.atan(l)*Ms,scaleX:i,scaleY:o}}var zn;function Af(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?Ma:yl(e.a,e.b,e.c,e.d,e.e,e.f)}function _f(t){return t==null||(zn||(zn=document.createElementNS("http://www.w3.org/2000/svg","g")),zn.setAttribute("transform",t),!(t=zn.transform.baseVal.consolidate()))?Ma:(t=t.matrix,yl(t.a,t.b,t.c,t.d,t.e,t.f))}function gl(t,e,n,r){function a(c){return c.length?c.pop()+" ":""}function s(c,p,d,u,f,m){if(c!==d||p!==u){var v=f.push("translate(",null,e,null,n);m.push({i:v-4,x:qt(c,d)},{i:v-2,x:qt(p,u)})}else(d||u)&&f.push("translate("+d+e+u+n)}function i(c,p,d,u){c!==p?(c-p>180?p+=360:p-c>180&&(c+=360),u.push({i:d.push(a(d)+"rotate(",null,r)-2,x:qt(c,p)})):p&&d.push(a(d)+"rotate("+p+r)}function o(c,p,d,u){c!==p?u.push({i:d.push(a(d)+"skewX(",null,r)-2,x:qt(c,p)}):p&&d.push(a(d)+"skewX("+p+r)}function l(c,p,d,u,f,m){if(c!==d||p!==u){var v=f.push(a(f)+"scale(",null,",",null,")");m.push({i:v-4,x:qt(c,d)},{i:v-2,x:qt(p,u)})}else(d!==1||u!==1)&&f.push(a(f)+"scale("+d+","+u+")")}return function(c,p){var d=[],u=[];return c=t(c),p=t(p),s(c.translateX,c.translateY,p.translateX,p.translateY,d,u),i(c.rotate,p.rotate,d,u),o(c.skewX,p.skewX,d,u),l(c.scaleX,c.scaleY,p.scaleX,p.scaleY,d,u),c=p=null,function(f){for(var m=-1,v=u.length,y;++m<v;)d[(y=u[m]).i]=y.x(f);return d.join("")}}}var vl=gl(Af,"px, ","px)","deg)"),wl=gl(_f,", ",")",")"),Mf=1e-12;function Es(t){return((t=Math.exp(t))+1/t)/2}function Ef(t){return((t=Math.exp(t))-1/t)/2}function Rf(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function a(s,i){var o=s[0],l=s[1],c=s[2],p=i[0],d=i[1],u=i[2],f=p-o,m=d-l,v=f*f+m*m,y,w;if(v<Mf)w=Math.log(u/c)/e,y=function(q){return[o+q*f,l+q*m,c*Math.exp(e*q*w)]};else{var $=Math.sqrt(v),S=(u*u-c*c+r*v)/(2*c*n*$),P=(u*u-c*c-r*v)/(2*u*n*$),A=Math.log(Math.sqrt(S*S+1)-S),C=Math.log(Math.sqrt(P*P+1)-P);w=(C-A)/e,y=function(q){var _=q*w,E=Es(A),B=c/(n*$)*(E*Rf(e*_+A)-Ef(A));return[o+B*f,l+B*m,c*E/Es(e*_+A)]}}return y.duration=Math.abs(w)*1e3*e/Math.SQRT2,y}return a.rho=function(s){var i=Math.max(.001,+s),o=i*i,l=o*o;return t(i,o,l)},a})(Math.SQRT2,2,4);function Sl(t){return(function e(n){n=+n;function r(a,s){var i=t((a=cr(a)).h,(s=cr(s)).h),o=We(a.s,s.s),l=We(a.l,s.l),c=We(a.opacity,s.opacity);return function(p){return a.h=i(p),a.s=o(p),a.l=l(Math.pow(p,n)),a.opacity=c(p),a+""}}return r.gamma=e,r})(1)}Sl(wf);Sl(We);var Xe=0,ln=0,sn=0,$l=1e3,dr,cn,ur=0,Ce=0,Nr=0,Mn=typeof performance=="object"&&performance.now?performance:Date,kl=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function Lr(){return Ce||(kl(Cf),Ce=Mn.now()+Nr)}function Cf(){Ce=0}function pr(){this._call=this._time=this._next=null}pr.prototype=ki.prototype={constructor:pr,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?Lr():+n)+(e==null?0:+e),!this._next&&cn!==this&&(cn?cn._next=this:dr=this,cn=this),this._call=t,this._time=n,Ea()},stop:function(){this._call&&(this._call=null,this._time=1/0,Ea())}};function ki(t,e,n){var r=new pr;return r.restart(t,e,n),r}function Pl(){Lr(),++Xe;for(var t=dr,e;t;)(e=Ce-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Xe}function Rs(){Ce=(ur=Mn.now())+Nr,Xe=ln=0;try{Pl()}finally{Xe=0,Nf(),Ce=0}}function Tf(){var t=Mn.now(),e=t-ur;e>$l&&(Nr-=e,ur=t)}function Nf(){for(var t,e=dr,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:dr=n);cn=t,Ea(r)}function Ea(t){if(!Xe){ln&&(ln=clearTimeout(ln));var e=t-Ce;e>24?(t<1/0&&(ln=setTimeout(Rs,Math.ceil(t-Mn.now()-Nr)+1)),sn&&(sn=clearInterval(sn))):(sn||(ur=Mn.now(),sn=setInterval(Tf,$l)),Xe=1,kl(Rs))}}function Ra(t,e,n){var r=new pr;return e=e==null?0:+e,r.restart(a=>{r.stop(),t(a+e)},e,n),r}function Ca(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var Pi=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(Pi);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(Pi);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(Pi);function fr(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var xi=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(xi);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(xi);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(xi);var Ye=2*Math.PI,Ai=1,_i=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=Ye);function a(s){return e*fr(- --s)*Math.sin((r-s)/n)}return a.amplitude=function(s){return t(s,n*Ye)},a.period=function(s){return t(e,s)},a})(Ai,_i);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=Ye);function a(s){return 1-e*fr(s=+s)*Math.sin((s+r)/n)}return a.amplitude=function(s){return t(s,n*Ye)},a.period=function(s){return t(e,s)},a})(Ai,_i);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=Ye);function a(s){return((s=s*2-1)<0?e*fr(-s)*Math.sin((r-s)/n):2-e*fr(s)*Math.sin((r+s)/n))/2}return a.amplitude=function(s){return t(s,n*Ye)},a.period=function(s){return t(e,s)},a})(Ai,_i);var Lf=fi("start","end","cancel","interrupt"),Bf=[],xl=0,Cs=1,Ta=2,Qn=3,Ts=4,Na=5,Zn=6;function Br(t,e,n,r,a,s){var i=t.__transition;if(!i)t.__transition={};else if(n in i)return;If(t,n,{name:e,index:r,group:a,on:Lf,tween:Bf,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:xl})}function Mi(t,e){var n=Yt(t,e);if(n.state>xl)throw new Error("too late; already scheduled");return n}function te(t,e){var n=Yt(t,e);if(n.state>Qn)throw new Error("too late; already running");return n}function Yt(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function If(t,e,n){var r=t.__transition,a;r[e]=n,n.timer=ki(s,0,n.time);function s(c){n.state=Cs,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var p,d,u,f;if(n.state!==Cs)return l();for(p in r)if(f=r[p],f.name===n.name){if(f.state===Qn)return Ra(i);f.state===Ts?(f.state=Zn,f.timer.stop(),f.on.call("interrupt",t,t.__data__,f.index,f.group),delete r[p]):+p<e&&(f.state=Zn,f.timer.stop(),f.on.call("cancel",t,t.__data__,f.index,f.group),delete r[p])}if(Ra(function(){n.state===Qn&&(n.state=Ts,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Ta,n.on.call("start",t,t.__data__,n.index,n.group),n.state===Ta){for(n.state=Qn,a=new Array(u=n.tween.length),p=0,d=-1;p<u;++p)(f=n.tween[p].value.call(t,t.__data__,n.index,n.group))&&(a[++d]=f);a.length=d+1}}function o(c){for(var p=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Na,1),d=-1,u=a.length;++d<u;)a[d].call(t,p);n.state===Na&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Zn,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function Al(t,e){var n=t.__transition,r,a,s=!0,i;if(n){e=e==null?null:e+"";for(i in n){if((r=n[i]).name!==e){s=!1;continue}a=r.state>Ta&&r.state<Na,r.state=Zn,r.timer.stop(),r.on.call(a?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[i]}s&&delete t.__transition}}function Df(t){return this.each(function(){Al(this,t)})}function Of(t,e){var n,r;return function(){var a=te(this,t),s=a.tween;if(s!==n){r=n=s;for(var i=0,o=r.length;i<o;++i)if(r[i].name===e){r=r.slice(),r.splice(i,1);break}}a.tween=r}}function Ff(t,e,n){var r,a;if(typeof n!="function")throw new Error;return function(){var s=te(this,t),i=s.tween;if(i!==r){a=(r=i).slice();for(var o={name:e,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===e){a[l]=o;break}l===c&&a.push(o)}s.tween=a}}function Uf(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=Yt(this.node(),n).tween,a=0,s=r.length,i;a<s;++a)if((i=r[a]).name===t)return i.value;return null}return this.each((e==null?Of:Ff)(n,t,e))}function Ei(t,e,n){var r=t._id;return t.each(function(){var a=te(this,r);(a.value||(a.value={}))[e]=n.apply(this,arguments)}),function(a){return Yt(a,r).value[e]}}function _l(t,e){var n;return(typeof e=="number"?qt:e instanceof ve?_n:(n=ve(e))?(e=n,_n):$i)(t,e)}function qf(t){return function(){this.removeAttribute(t)}}function Hf(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Wf(t,e,n){var r,a=n+"",s;return function(){var i=this.getAttribute(t);return i===a?null:i===r?s:s=e(r=i,n)}}function Vf(t,e,n){var r,a=n+"",s;return function(){var i=this.getAttributeNS(t.space,t.local);return i===a?null:i===r?s:s=e(r=i,n)}}function jf(t,e,n){var r,a,s;return function(){var i,o=n(this),l;return o==null?void this.removeAttribute(t):(i=this.getAttribute(t),l=o+"",i===l?null:i===r&&l===a?s:(a=l,s=e(r=i,o)))}}function Gf(t,e,n){var r,a,s;return function(){var i,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(i=this.getAttributeNS(t.space,t.local),l=o+"",i===l?null:i===r&&l===a?s:(a=l,s=e(r=i,o)))}}function zf(t,e){var n=In(t),r=n==="transform"?wl:_l;return this.attrTween(t,typeof e=="function"?(n.local?Gf:jf)(n,r,Ei(this,"attr."+t,e)):e==null?(n.local?Hf:qf)(n):(n.local?Vf:Wf)(n,r,e))}function Kf(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function Xf(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function Yf(t,e){var n,r;function a(){var s=e.apply(this,arguments);return s!==r&&(n=(r=s)&&Xf(t,s)),n}return a._value=e,a}function Jf(t,e){var n,r;function a(){var s=e.apply(this,arguments);return s!==r&&(n=(r=s)&&Kf(t,s)),n}return a._value=e,a}function Qf(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=In(t);return this.tween(n,(r.local?Yf:Jf)(r,e))}function Zf(t,e){return function(){Mi(this,t).delay=+e.apply(this,arguments)}}function th(t,e){return e=+e,function(){Mi(this,t).delay=e}}function eh(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Zf:th)(e,t)):Yt(this.node(),e).delay}function nh(t,e){return function(){te(this,t).duration=+e.apply(this,arguments)}}function rh(t,e){return e=+e,function(){te(this,t).duration=e}}function ah(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?nh:rh)(e,t)):Yt(this.node(),e).duration}function ih(t,e){if(typeof e!="function")throw new Error;return function(){te(this,t).ease=e}}function sh(t){var e=this._id;return arguments.length?this.each(ih(e,t)):Yt(this.node(),e).ease}function oh(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;te(this,t).ease=n}}function lh(t){if(typeof t!="function")throw new Error;return this.each(oh(this._id,t))}function ch(t){typeof t!="function"&&(t=bi(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var s=e[a],i=s.length,o=r[a]=[],l,c=0;c<i;++c)(l=s[c])&&t.call(l,l.__data__,c,s)&&o.push(l);return new ce(r,this._parents,this._name,this._id)}function dh(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,a=n.length,s=Math.min(r,a),i=new Array(r),o=0;o<s;++o)for(var l=e[o],c=n[o],p=l.length,d=i[o]=new Array(p),u,f=0;f<p;++f)(u=l[f]||c[f])&&(d[f]=u);for(;o<r;++o)i[o]=e[o];return new ce(i,this._parents,this._name,this._id)}function uh(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function ph(t,e,n){var r,a,s=uh(e)?Mi:te;return function(){var i=s(this,t),o=i.on;o!==r&&(a=(r=o).copy()).on(e,n),i.on=a}}function fh(t,e){var n=this._id;return arguments.length<2?Yt(this.node(),n).on.on(t):this.each(ph(n,t,e))}function hh(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function mh(){return this.on("end.remove",hh(this._id))}function bh(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Er(t));for(var r=this._groups,a=r.length,s=new Array(a),i=0;i<a;++i)for(var o=r[i],l=o.length,c=s[i]=new Array(l),p,d,u=0;u<l;++u)(p=o[u])&&(d=t.call(p,p.__data__,u,o))&&("__data__"in p&&(d.__data__=p.__data__),c[u]=d,Br(c[u],e,n,u,c,Yt(p,n)));return new ce(s,this._parents,e,n)}function yh(t){var e=this._name,n=this._id;typeof t!="function"&&(t=mi(t));for(var r=this._groups,a=r.length,s=[],i=[],o=0;o<a;++o)for(var l=r[o],c=l.length,p,d=0;d<c;++d)if(p=l[d]){for(var u=t.call(p,p.__data__,d,l),f,m=Yt(p,n),v=0,y=u.length;v<y;++v)(f=u[v])&&Br(f,e,n,v,u,m);s.push(u),i.push(p)}return new ce(s,i,e,n)}var gh=Ze.prototype.constructor;function vh(){return new gh(this._groups,this._parents)}function wh(t,e){var n,r,a;return function(){var s=Ee(this,t),i=(this.style.removeProperty(t),Ee(this,t));return s===i?null:s===n&&i===r?a:a=e(n=s,r=i)}}function Ml(t){return function(){this.style.removeProperty(t)}}function Sh(t,e,n){var r,a=n+"",s;return function(){var i=Ee(this,t);return i===a?null:i===r?s:s=e(r=i,n)}}function $h(t,e,n){var r,a,s;return function(){var i=Ee(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),Ee(this,t))),i===l?null:i===r&&l===a?s:(a=l,s=e(r=i,o))}}function kh(t,e){var n,r,a,s="style."+e,i="end."+s,o;return function(){var l=te(this,t),c=l.on,p=l.value[s]==null?o||(o=Ml(e)):void 0;(c!==n||a!==p)&&(r=(n=c).copy()).on(i,a=p),l.on=r}}function Ph(t,e,n){var r=(t+="")=="transform"?vl:_l;return e==null?this.styleTween(t,wh(t,r)).on("end.style."+t,Ml(t)):typeof e=="function"?this.styleTween(t,$h(t,r,Ei(this,"style."+t,e))).each(kh(this._id,t)):this.styleTween(t,Sh(t,r,e),n).on("end.style."+t,null)}function xh(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function Ah(t,e,n){var r,a;function s(){var i=e.apply(this,arguments);return i!==a&&(r=(a=i)&&xh(t,i,n)),r}return s._value=e,s}function _h(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,Ah(t,e,n??""))}function Mh(t){return function(){this.textContent=t}}function Eh(t){return function(){var e=t(this);this.textContent=e??""}}function Rh(t){return this.tween("text",typeof t=="function"?Eh(Ei(this,"text",t)):Mh(t==null?"":t+""))}function Ch(t){return function(e){this.textContent=t.call(this,e)}}function Th(t){var e,n;function r(){var a=t.apply(this,arguments);return a!==n&&(e=(n=a)&&Ch(a)),e}return r._value=t,r}function Nh(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,Th(t))}function Lh(){for(var t=this._name,e=this._id,n=El(),r=this._groups,a=r.length,s=0;s<a;++s)for(var i=r[s],o=i.length,l,c=0;c<o;++c)if(l=i[c]){var p=Yt(l,e);Br(l,t,n,c,i,{time:p.time+p.delay+p.duration,delay:0,duration:p.duration,ease:p.ease})}return new ce(r,this._parents,t,n)}function Bh(){var t,e,n=this,r=n._id,a=n.size();return new Promise(function(s,i){var o={value:i},l={value:function(){--a===0&&s()}};n.each(function(){var c=te(this,r),p=c.on;p!==t&&(e=(t=p).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),a===0&&s()})}var Ih=0;function ce(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function El(){return++Ih}var ee=Ze.prototype;ce.prototype={constructor:ce,select:bh,selectAll:yh,selectChild:ee.selectChild,selectChildren:ee.selectChildren,filter:ch,merge:dh,selection:vh,transition:Lh,call:ee.call,nodes:ee.nodes,node:ee.node,size:ee.size,empty:ee.empty,each:ee.each,on:fh,attr:zf,attrTween:Qf,style:Ph,styleTween:_h,text:Rh,textTween:Nh,remove:mh,tween:Uf,delay:eh,duration:ah,ease:sh,easeVarying:lh,end:Bh,[Symbol.iterator]:ee[Symbol.iterator]};var Dh={time:null,delay:0,duration:250,ease:Ca};function Oh(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function Fh(t){var e,n;t instanceof ce?(e=t._id,t=t._name):(e=El(),(n=Dh).time=Lr(),t=t==null?null:t+"");for(var r=this._groups,a=r.length,s=0;s<a;++s)for(var i=r[s],o=i.length,l,c=0;c<o;++c)(l=i[c])&&Br(l,t,e,c,i,n||Oh(l,e));return new ce(r,this._parents,t,e)}Ze.prototype.interrupt=Df;Ze.prototype.transition=Fh;const dn=Math.PI,La=2*dn,$e=1e-6,Uh=La-$e;function Rl(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function qh(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return Rl;const n=10**e;return function(r){this._+=r[0];for(let a=1,s=r.length;a<s;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function Cl(t,e,n,r){return t===n&&e===r}function Hh(t){const e=Math.floor(t);if(!(e<=15))return Cl;const n=10**e,r=function(a){return Math.round(a*n)};return function(a,s,i,o){return r(a)===r(i)&&r(s)===r(o)}}class Tl{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?Rl:qh(e),this._equal=e==null?Cl:Hh(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,a){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(e,n,r,a,s,i){this._append`C${+e},${+n},${+r},${+a},${this._x1=+s},${this._y1=+i}`}arcTo(e,n,r,a,s){if(e=+e,n=+n,r=+r,a=+a,s=+s,s<0)throw new Error(`negative radius: ${s}`);let i=this._x1,o=this._y1,l=r-e,c=a-n,p=i-e,d=o-n,u=p*p+d*d;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(u>$e)if(!(Math.abs(d*l-c*p)>$e)||!s)this._append`L${this._x1=e},${this._y1=n}`;else{let f=r-i,m=a-o,v=l*l+c*c,y=f*f+m*m,w=Math.sqrt(v),$=Math.sqrt(u),S=s*Math.tan((dn-Math.acos((v+u-y)/(2*w*$)))/2),P=S/$,A=S/w;Math.abs(P-1)>$e&&this._append`L${e+P*p},${n+P*d}`,this._append`A${s},${s},0,0,${+(d*f>p*m)},${this._x1=e+A*l},${this._y1=n+A*c}`}}arc(e,n,r,a,s,i){if(e=+e,n=+n,r=+r,i=!!i,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=e+o,p=n+l,d=1^i,u=i?a-s:s-a;if(this._x1===null?this._append`M${c},${p}`:(Math.abs(this._x1-c)>$e||Math.abs(this._y1-p)>$e)&&this._append`L${c},${p}`,!!r){if(u<0&&(u=u%La+La),u>Uh)this._append`A${r},${r},0,1,${d},${e-o},${n-l}A${r},${r},0,1,${d},${this._x1=c},${this._y1=p}`;else if(u>$e){const f=e+r*Math.cos(s),m=n+r*Math.sin(s);if(u>=dn&&this._equal(c,p,f,m)){u/=2;let v=a+u;this._append`A${r},${r},0,${+(u>=dn)},${d},${e+r*Math.cos(v)},${n+r*Math.sin(v)}`}this._append`A${r},${r},0,${+(u>=dn)},${d},${this._x1=f},${this._y1=m}`}}}rect(e,n,r,a){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function Wh(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function hr(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function Je(t){return t=hr(Math.abs(t)),t?t[1]:NaN}function Vh(t,e){return function(n,r){for(var a=n.length,s=[],i=0,o=t[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),s.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=t[i=(i+1)%t.length];return s.reverse().join(e)}}function jh(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var Gh=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function En(t){if(!(e=Gh.exec(t)))throw new Error("invalid format: "+t);var e;return new Ir({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}En.prototype=Ir.prototype;function Ir(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}Ir.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function zh(t){t:for(var e=t.length,n=1,r=-1,a;n<e;++n)switch(t[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(a+1):t}var mr;function Kh(t,e){var n=hr(t,e);if(!n)return mr=void 0,t.toPrecision(e);var r=n[0],a=n[1],s=a-(mr=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,i=r.length;return s===i?r:s>i?r+new Array(s-i+1).join("0"):s>0?r.slice(0,s)+"."+r.slice(s):"0."+new Array(1-s).join("0")+hr(t,Math.max(0,e+s-1))[0]}function Ns(t,e){var n=hr(t,e);if(!n)return t+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var Ls={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:Wh,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>Ns(t*100,e),r:Ns,s:Kh,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function Bs(t){return t}var Is=Array.prototype.map,Ds=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Nl(t){var e=t.grouping===void 0||t.thousands===void 0?Bs:Vh(Is.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",a=t.decimal===void 0?".":t.decimal+"",s=t.numerals===void 0?Bs:jh(Is.call(t.numerals,String)),i=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(d,u){d=En(d);var f=d.fill,m=d.align,v=d.sign,y=d.symbol,w=d.zero,$=d.width,S=d.comma,P=d.precision,A=d.trim,C=d.type;C==="n"?(S=!0,C="g"):Ls[C]||(P===void 0&&(P=12),A=!0,C="g"),(w||f==="0"&&m==="=")&&(w=!0,f="0",m="=");var q=(u&&u.prefix!==void 0?u.prefix:"")+(y==="$"?n:y==="#"&&/[boxX]/.test(C)?"0"+C.toLowerCase():""),_=(y==="$"?r:/[%p]/.test(C)?i:"")+(u&&u.suffix!==void 0?u.suffix:""),E=Ls[C],B=/[defgprs%]/.test(C);P=P===void 0?6:/[gprs]/.test(C)?Math.max(1,Math.min(21,P)):Math.max(0,Math.min(20,P));function H(M){var I=q,Z=_,R,L,D;if(C==="c")Z=E(M)+Z,M="";else{M=+M;var at=M<0||1/M<0;if(M=isNaN(M)?l:E(Math.abs(M),P),A&&(M=zh(M)),at&&+M==0&&v!=="+"&&(at=!1),I=(at?v==="("?v:o:v==="-"||v==="("?"":v)+I,Z=(C==="s"&&!isNaN(M)&&mr!==void 0?Ds[8+mr/3]:"")+Z+(at&&v==="("?")":""),B){for(R=-1,L=M.length;++R<L;)if(D=M.charCodeAt(R),48>D||D>57){Z=(D===46?a+M.slice(R+1):M.slice(R))+Z,M=M.slice(0,R);break}}}S&&!w&&(M=e(M,1/0));var lt=I.length+M.length+Z.length,g=lt<$?new Array($-lt+1).join(f):"";switch(S&&w&&(M=e(g+M,g.length?$-Z.length:1/0),g=""),m){case"<":M=I+M+Z+g;break;case"=":M=I+g+M+Z;break;case"^":M=g.slice(0,lt=g.length>>1)+I+M+Z+g.slice(lt);break;default:M=g+I+M+Z;break}return s(M)}return H.toString=function(){return d+""},H}function p(d,u){var f=Math.max(-8,Math.min(8,Math.floor(Je(u)/3)))*3,m=Math.pow(10,-f),v=c((d=En(d),d.type="f",d),{suffix:Ds[8+f/3]});return function(y){return v(m*y)}}return{format:c,formatPrefix:p}}var Kn,Ri,Ci;Ll({thousands:",",grouping:[3],currency:["$",""]});function Ll(t){return Kn=Nl(t),Ri=Kn.format,Ci=Kn.formatPrefix,Kn}function Bl(t){return Math.max(0,-Je(Math.abs(t)))}function Il(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Je(e)/3)))*3-Je(Math.abs(t)))}function Dl(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,Je(e)-Je(t))+1}function Ti(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const Ba=Symbol("implicit");function Ni(){var t=new Pa,e=[],n=[],r=Ba;function a(s){let i=t.get(s);if(i===void 0){if(r!==Ba)return r;t.set(s,i=e.push(s)-1)}return n[i%n.length]}return a.domain=function(s){if(!arguments.length)return e.slice();e=[],t=new Pa;for(const i of s)t.has(i)||t.set(i,e.push(i)-1);return a},a.range=function(s){return arguments.length?(n=Array.from(s),a):n.slice()},a.unknown=function(s){return arguments.length?(r=s,a):r},a.copy=function(){return Ni(e,n).unknown(r)},Ti.apply(a,arguments),a}function Li(){var t=Ni().unknown(void 0),e=t.domain,n=t.range,r=0,a=1,s,i,o=!1,l=0,c=0,p=.5;delete t.unknown;function d(){var u=e().length,f=a<r,m=f?a:r,v=f?r:a;s=(v-m)/Math.max(1,u-l+c*2),o&&(s=Math.floor(s)),m+=(v-m-s*(u-l))*p,i=s*(1-l),o&&(m=Math.round(m),i=Math.round(i));var y=qo(u).map(function(w){return m+s*w});return n(f?y.reverse():y)}return t.domain=function(u){return arguments.length?(e(u),d()):e()},t.range=function(u){return arguments.length?([r,a]=u,r=+r,a=+a,d()):[r,a]},t.rangeRound=function(u){return[r,a]=u,r=+r,a=+a,o=!0,d()},t.bandwidth=function(){return i},t.step=function(){return s},t.round=function(u){return arguments.length?(o=!!u,d()):o},t.padding=function(u){return arguments.length?(l=Math.min(1,c=+u),d()):l},t.paddingInner=function(u){return arguments.length?(l=Math.min(1,u),d()):l},t.paddingOuter=function(u){return arguments.length?(c=+u,d()):c},t.align=function(u){return arguments.length?(p=Math.max(0,Math.min(1,u)),d()):p},t.copy=function(){return Li(e(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(p)},Ti.apply(d(),arguments)}function Ol(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return Ol(e())},t}function Ia(){return Ol(Li.apply(null,arguments).paddingInner(1))}function Xh(t){return function(){return t}}function Yh(t){return+t}var Os=[0,1];function De(t){return t}function Da(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:Xh(isNaN(e)?NaN:.5)}function Jh(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function Qh(t,e,n){var r=t[0],a=t[1],s=e[0],i=e[1];return a<r?(r=Da(a,r),s=n(i,s)):(r=Da(r,a),s=n(s,i)),function(o){return s(r(o))}}function Zh(t,e,n){var r=Math.min(t.length,e.length)-1,a=new Array(r),s=new Array(r),i=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++i<r;)a[i]=Da(t[i],t[i+1]),s[i]=n(e[i],e[i+1]);return function(o){var l=ka(t,o,1,r)-1;return s[l](a[l](o))}}function tm(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function em(){var t=Os,e=Os,n=Tr,r,a,s,i=De,o,l,c;function p(){var u=Math.min(t.length,e.length);return i!==De&&(i=Jh(t[0],t[u-1])),o=u>2?Zh:Qh,l=c=null,d}function d(u){return u==null||isNaN(u=+u)?s:(l||(l=o(t.map(r),e,n)))(r(i(u)))}return d.invert=function(u){return i(a((c||(c=o(e,t.map(r),qt)))(u)))},d.domain=function(u){return arguments.length?(t=Array.from(u,Yh),p()):t.slice()},d.range=function(u){return arguments.length?(e=Array.from(u),p()):e.slice()},d.rangeRound=function(u){return e=Array.from(u),n=bl,p()},d.clamp=function(u){return arguments.length?(i=u?!0:De,p()):i!==De},d.interpolate=function(u){return arguments.length?(n=u,p()):n},d.unknown=function(u){return arguments.length?(s=u,d):s},function(u,f){return r=u,a=f,p()}}function nm(){return em()(De,De)}function Fl(t,e,n,r){var a=Uo(t,e,n),s;switch(r=En(r??",f"),r.type){case"s":{var i=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(s=Il(a,i))&&(r.precision=s),Ci(r,i)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(s=Dl(a,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=s-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(s=Bl(a))&&(r.precision=s-(r.type==="%")*2);break}}return Ri(r)}function rm(t){var e=t.domain;return t.ticks=function(n){var r=e();return Fo(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var a=e();return Fl(a[0],a[a.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),a=0,s=r.length-1,i=r[a],o=r[s],l,c,p=10;for(o<i&&(c=i,i=o,o=c,c=a,a=s,s=c);p-- >0;){if(c=ar(i,o,n),c===l)return r[a]=i,r[s]=o,e(r);if(c>0)i=Math.floor(i/c)*c,o=Math.ceil(o/c)*c;else if(c<0)i=Math.ceil(i*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function Bi(){var t=nm();return t.copy=function(){return tm(t,Bi())},Ti.apply(t,arguments),rm(t)}function Mt(t){return function(){return t}}const Fs=1e-12;function Ul(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new Tl(e)}function ql(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Hl(t){this._context=t}Hl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function Ii(t){return new Hl(t)}function Wl(t){return t[0]}function Vl(t){return t[1]}function Di(t,e){var n=Mt(!0),r=null,a=Ii,s=null,i=Ul(o);t=typeof t=="function"?t:t===void 0?Wl:Mt(t),e=typeof e=="function"?e:e===void 0?Vl:Mt(e);function o(l){var c,p=(l=ql(l)).length,d,u=!1,f;for(r==null&&(s=a(f=i())),c=0;c<=p;++c)!(c<p&&n(d=l[c],c,l))===u&&((u=!u)?s.lineStart():s.lineEnd()),u&&s.point(+t(d,c,l),+e(d,c,l));if(f)return s=null,f+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:Mt(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:Mt(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Mt(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(s=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=s=null:s=a(r=l),o):r},o}function jl(t,e,n){var r=null,a=Mt(!0),s=null,i=Ii,o=null,l=Ul(c);t=typeof t=="function"?t:t===void 0?Wl:Mt(+t),e=typeof e=="function"?e:Mt(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?Vl:Mt(+n);function c(d){var u,f,m,v=(d=ql(d)).length,y,w=!1,$,S=new Array(v),P=new Array(v);for(s==null&&(o=i($=l())),u=0;u<=v;++u){if(!(u<v&&a(y=d[u],u,d))===w)if(w=!w)f=u,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),m=u-1;m>=f;--m)o.point(S[m],P[m]);o.lineEnd(),o.areaEnd()}w&&(S[u]=+t(y,u,d),P[u]=+e(y,u,d),o.point(r?+r(y,u,d):S[u],n?+n(y,u,d):P[u]))}if($)return o=null,$+""||null}function p(){return Di().defined(a).curve(i).context(s)}return c.x=function(d){return arguments.length?(t=typeof d=="function"?d:Mt(+d),r=null,c):t},c.x0=function(d){return arguments.length?(t=typeof d=="function"?d:Mt(+d),c):t},c.x1=function(d){return arguments.length?(r=d==null?null:typeof d=="function"?d:Mt(+d),c):r},c.y=function(d){return arguments.length?(e=typeof d=="function"?d:Mt(+d),n=null,c):e},c.y0=function(d){return arguments.length?(e=typeof d=="function"?d:Mt(+d),c):e},c.y1=function(d){return arguments.length?(n=d==null?null:typeof d=="function"?d:Mt(+d),c):n},c.lineX0=c.lineY0=function(){return p().x(t).y(e)},c.lineY1=function(){return p().x(t).y(n)},c.lineX1=function(){return p().x(r).y(e)},c.defined=function(d){return arguments.length?(a=typeof d=="function"?d:Mt(!!d),c):a},c.curve=function(d){return arguments.length?(i=d,s!=null&&(o=i(s)),c):i},c.context=function(d){return arguments.length?(d==null?s=o=null:o=i(s=d),c):s},c}function br(){}function Us(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function Oi(t){this._context=t}Oi.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Us(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Us(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Gl(t,e){this._basis=new Oi(t),this._beta=e}Gl.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],a=e[0],s=t[n]-r,i=e[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*s),this._beta*e[o]+(1-this._beta)*(a+l*i));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new Oi(r):new Gl(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function yr(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function Fi(t,e){this._context=t,this._k=(1-e)/6}Fi.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:yr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:yr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Fi(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Ui(t,e){this._context=t,this._k=(1-e)/6}Ui.prototype={areaStart:br,areaEnd:br,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:yr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Ui(r,e)}return n.tension=function(r){return t(+r)},n})(0);function qi(t,e){this._context=t,this._k=(1-e)/6}qi.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:yr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new qi(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Hi(t,e,n){var r=t._x1,a=t._y1,s=t._x2,i=t._y2;if(t._l01_a>Fs){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,a=(a*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Fs){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,p=3*t._l23_a*(t._l23_a+t._l12_a);s=(s*c+t._x1*t._l23_2a-e*t._l12_2a)/p,i=(i*c+t._y1*t._l23_2a-n*t._l12_2a)/p}t._context.bezierCurveTo(r,a,s,i,t._x2,t._y2)}function zl(t,e){this._context=t,this._alpha=e}zl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:Hi(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new zl(r,e):new Fi(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Kl(t,e){this._context=t,this._alpha=e}Kl.prototype={areaStart:br,areaEnd:br,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Hi(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Kl(r,e):new Ui(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Xl(t,e){this._context=t,this._alpha=e}Xl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Hi(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Xl(r,e):new qi(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function qs(t){return t<0?-1:1}function Hs(t,e,n){var r=t._x1-t._x0,a=e-t._x1,s=(t._y1-t._y0)/(r||a<0&&-0),i=(n-t._y1)/(a||r<0&&-0),o=(s*a+i*r)/(r+a);return(qs(s)+qs(i))*Math.min(Math.abs(s),Math.abs(i),.5*Math.abs(o))||0}function Ws(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function ra(t,e,n){var r=t._x0,a=t._y0,s=t._x1,i=t._y1,o=(s-r)/3;t._context.bezierCurveTo(r+o,a+o*e,s-o,i-o*n,s,i)}function gr(t){this._context=t}gr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:ra(this,this._t0,Ws(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,ra(this,Ws(this,n=Hs(this,t,e)),n);break;default:ra(this,this._t0,n=Hs(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(gr.prototype).point=function(t,e){gr.prototype.point.call(this,e,t)};function Oa(t){return new gr(t)}function Oe(t,e,n){this.k=t,this.x=e,this.y=n}Oe.prototype={constructor:Oe,scale:function(t){return t===1?this:new Oe(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new Oe(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Oe.prototype;const am=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:Ir,InternMap:Pa,Path:Tl,ZoomTransform:Oe,area:jl,ascending:mn,axisLeft:Ho,bisect:ka,bisectRight:ka,bisector:pi,color:ve,creator:hi,cubehelix:cr,curveLinear:Ii,curveMonotoneX:Oa,descending:Oo,dispatch:fi,easeCubic:Ca,easeCubicInOut:Ca,get format(){return Ri},formatDefaultLocale:Ll,formatLocale:Nl,get formatPrefix(){return Ci},formatSpecifier:En,hcl:cl,hsl:Zo,interpolate:Tr,interpolateDate:hl,interpolateNumber:qt,interpolateNumberArray:fl,interpolateObject:ml,interpolateRgb:_n,interpolateRound:bl,interpolateString:$i,interpolateTransformCss:vl,interpolateTransformSvg:wl,interrupt:Al,lab:ll,line:Di,matcher:bi,namespace:In,namespaces:Aa,now:Lr,precisionFixed:Bl,precisionPrefix:Il,precisionRound:Dl,range:qo,rgb:sr,scaleBand:Li,scaleImplicit:Ba,scaleLinear:Bi,scaleOrdinal:Ni,scalePoint:Ia,select:Jo,selection:Ze,selector:Er,selectorAll:mi,style:Ee,tickFormat:Fl,tickIncrement:ar,tickStep:Uo,ticks:Fo,timeout:Ra,timer:ki,timerFlush:Pl,window:yi},Symbol.toStringTag,{value:"Module"}));function ct(t){const e=Number(t);return Number.isFinite(e)?e:0}function Vs(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),a=Number(e[3]||0),s=(e[4]||"").toUpperCase();return s==="PM"&&n<12&&(n+=12),s==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function im(t){var d;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const u=e.toDate();return isNaN((d=u==null?void 0:u.getTime)==null?void 0:d.call(u))?null:u}if(typeof e.seconds=="number"){const u=new Date(e.seconds*1e3);return isNaN(u.getTime())?null:u}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),a=Vs(r),s=Vs(n),i=a||s||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const u=new Date(n);if(!isNaN(u.getTime()))return u}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),i.hh,i.mm,i.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),i.hh,i.mm,i.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,p=new Date(c);return isNaN(p.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?p.setHours(a.hh,a.mm,a.ss,0):!a&&!s&&p.setHours(9,0,0,0),p)}function Dt(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function Te(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Wi(t){if(!t)return null;const e=Dt(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=p=>{const d=String(p||"").trim().toUpperCase();if(!d)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(d))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(d))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(d)||n&&d.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(d)&&!/\bRDM\b/.test(d))return"LOSS";const u=d.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(u){const f=u[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!f||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(f)?"WIN":"LOSS"}return null},a=r(t.result);if(a)return a;const s=r(t.status||t.matchStatus);if(s)return s;const i=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(i);if(o)return o;const l=Te(t.ourScore),c=Te(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Yl(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,s=0,i=0,o=null;const l=[];e.forEach((S,P)=>{var q;const A=Dt(S);A==="LIVE"?n.LIVE++:A==="COMPLETED"?n.COMPLETED++:A==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const C=Wi(S);if(C==="WIN"?r++:C==="LOSS"?a++:C==="TIE"?s++:C==="NO_RESULT"&&i++,C==="WIN"||C==="LOSS"||C==="TIE"||C==="NO_RESULT"){const _=im(S),E=(_==null?void 0:_.getTime())||Number(S.createdMs||0)||e.length-P,B=String(S.date||S.matchDate||"").trim();let H="";if(_&&!isNaN(_.getTime()))H=_.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(B)H=B;else if(S.updatedAt&&typeof S.updatedAt.toDate=="function"){const I=S.updatedAt.toDate();isNaN((q=I==null?void 0:I.getTime)==null?void 0:q.call(I))||(H=I.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(S.createdMs||0)>0&&(H=new Date(Number(S.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const M=C==="WIN"?"W":C==="LOSS"?"L":C==="TIE"?"T":"NR";l.push({code:M,outcome:C,ts:E,date:B,dateLabel:H||"Result logged",opponent:String(S.opponent||"Opponent").trim()||"Opponent",venue:String(S.venueName||S.venue||"").trim(),potm:String(S.potm||"").trim(),ourScore:String(S.ourScore||"").trim(),oppScore:String(S.oppScore||"").trim(),result:String(S.result||S.margin||S.note||"").trim()})}if(A==="COMPLETED"||A==="LIVE"){const _=Te(S.ourScore);_&&_.runs>=0&&String(S.ourScore||"").trim()&&(!o||_.runs>o.runs||_.runs===o.runs&&(_.wickets??99)<(o.wickets??99))&&(o={runs:_.runs,wickets:_.wickets,display:String(S.ourScore).trim(),opponent:S.opponent||"Opponent"})}});const c=n.COMPLETED,p=r+a+s,d=p>0?p:c>i?c-i:0,u=d>0?Math.round(r/d*1e3)/10:null,f=u===null?"—":Number.isInteger(u)?`${u}%`:`${u.toFixed(1)}%`;l.sort((S,P)=>P.ts-S.ts);let m=0;for(const S of l)if(S.outcome!=="NO_RESULT")if(S.outcome==="WIN")m++;else break;const v=l.slice(0,5);let y=0,w=0;const $=[...l.slice(0,8)].reverse().map((S,P)=>{S.outcome==="WIN"?(y++,w++):(S.outcome==="LOSS"||S.outcome==="TIE")&&w++;const A=w>0?Math.round(y/w*1e3)/10:y>0?100:50;return{...S,index:P+1,runningWinPct:A}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:s,noResult:i,decided:p,winStreak:m,winPctNum:u,winPctText:f,highestScore:o,recentForm:v,recentTrend:$}}function Jl(t){const e=(t||[]).filter(s=>{const i=Dt(s);return i==="CANCELLED"?!1:i==="COMPLETED"||!!(s.result||s.ourScore||s.oppScore||s.potm)});if(!e.length)return null;const n=e.find(s=>s.isBestMatch===!0||s.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(s.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const a=e.map((s,i)=>{const o=Te(s.ourScore),l=Te(s.oppScore),p=Wi(s)==="WIN",d=(o==null?void 0:o.runs)||0,u=(l==null?void 0:l.runs)||0,f=d+u,m=o&&l?Math.abs(d-u):null,v=m!==null&&m<=15,y=p&&m!==null&&m>=40;let w=0;p&&(w+=1e3),w+=f,v&&(w+=120),y&&(w+=80),s.potm&&(w+=60),s.batting&&(w+=40),s.bowling&&(w+=40);let $="Top Logged Match Result";return p&&v?$="Thriller Victory · Narrow Margin Contest":p&&y?$="Commanding RDM Victory":p&&d>0?$=`RDM Victory · ${d} Runs Scored`:s.potm?$=`Standout Performance · POTM ${x(s.potm)}`:f>0&&($=`High-Scoring Match · ${f} Combined Runs`),{match:s,pts:w,reason:$,idx:i}}).sort((s,i)=>i.pts-s.pts||s.idx-i.idx)[0];return{match:a.match,reason:a.reason,completedCount:e.length}}function Vi(t,e,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=[...(t||[]).map(l=>{const c=(e||[]).filter(w=>w.playerId===l.id).reduce((w,$)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(P=>{w[P]=ct(w[P])+ct($[P])}),w.highScore=Math.max(ct(w.highScore),ct($.highScore)),w.strikeRate=Math.max(ct(w.strikeRate),ct($.strikeRate));const S=ct($.economy);return S>0&&(w.economy=w.economy>0?Math.min(w.economy,S):S),$.bestBowling&&(w.bestBowling=$.bestBowling),w},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),p=a(l.name),d=a(l.id),u=(n||[]).filter(w=>{const $=a(w.potm);return $&&(p&&$.includes(p)||d&&$.includes(d))}).length,f=(r||[]).filter(w=>{if(!/player of the match|potm/i.test(`${w.title||""} ${w.detail||""}`))return!1;const $=a(w.playerName);return $&&(p&&$.includes(p)||d&&$.includes(d))}).length,m=Math.max(u,f),v=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+m*30,y=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||m>0;return{p:l,s:c,potmCount:m,mvpPoints:v,hasPerformance:y}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:i,bestPlayer:(o=i[0])!=null&&o.hasPerformance?i[0]:null}}function Ql(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const s=e.find(o=>r(o.id)===a||r(o.name)===a);if(s)return s;const i=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return i.sort((o,l)=>r(l.name).length-r(o.name).length),i[0]||null}function Rn(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${h(e)}" aria-label="${h(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${h(String(t))}×</span>`:""}</span>`}function ji(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${h(t)}</span>`}function Cn(t,e=""){const n=kr(t,e),r=n===e||n===j.logoPath;return{src:n,isCrest:r}}function sm(t,e){if(!t||!am)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=Jo(t);r.selectAll("svg.matchTrendSvg").remove();const a=680,s=168,i={top:20,right:24,bottom:32,left:42},o=a-i.left-i.right,l=s-i.top-i.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${s}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),p=c.append("defs"),d="rdmTrendAreaGrad",u=p.append("linearGradient").attr("id",d).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");u.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),u.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),u.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const f=c.append("g").attr("transform",`translate(${i.left},${i.top})`),m=Bi().domain([0,100]).range([l,0]);f.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",R=>R===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",R=>m(R)).attr("y2",R=>m(R));const v=Ho(m).tickValues([0,50,100]).tickFormat(R=>`${R}%`).tickSize(0).tickPadding(8);if(f.append("g").attr("class","rdmD3Axis").call(v).select(".domain").remove(),!n.length){const R=["M1","M2","M3","M4","M5"],L=Ia().domain(R).range([28,o-28]);f.selectAll("text.rdmD3XLabel").data(R).join("text").attr("class","rdmD3XLabel").attr("x",D=>L(D)).attr("y",l+20).attr("text-anchor","middle").text(D=>D),f.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",m(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const w=n.map((R,L)=>L),$=Ia().domain(w).range(n.length===1?[o/2,o/2]:[30,o-30]),S=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),P=R=>R.code==="W"?l*.86:R.code==="T"?l*.52:R.code==="NR"?l*.36:l*.24,A=R=>R.code==="W"?"is-win":R.code==="L"?"is-loss":R.code==="T"?"is-tie":"is-nr";if(f.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",R=>`rdmD3Stem ${A(R)}`).attr("x",(R,L)=>$(L)-S/2).attr("y",R=>l-P(R)).attr("width",S).attr("height",R=>P(R)).attr("rx",5),n.length>1){const R=jl().x((D,at)=>$(at)).y0(l).y1(D=>m(D.runningWinPct)).curve(Oa);f.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${d})`).attr("d",R);const L=Di().x((D,at)=>$(at)).y(D=>m(D.runningWinPct)).curve(Oa);f.append("path").datum(n).attr("class","rdmD3Line").attr("d",L)}const C=R=>{const L=x(R||"Opp");return L.length>10?L.slice(0,9)+"…":L};f.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(R,L)=>`rdmD3XLabel${L===n.length-1?" is-latest":""}`).attr("x",(R,L)=>$(L)).attr("y",l+20).attr("text-anchor","middle").text((R,L)=>`M${L+1} · ${C(R.opponent)}`);const q=f.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),_=t.querySelector(".matchTrendTooltip"),E=R=>{if(f.selectAll("rect.rdmD3Stem").classed("is-hovered",(L,D)=>D===R),f.selectAll("g.rdmD3Node").classed("is-hovered",(L,D)=>D===R),R>=0&&R<n.length){const L=$(R);q.attr("x1",L).attr("x2",L).style("opacity",1)}else q.style("opacity",0)},B=(R,L)=>{if(!_)return;E(L);const D=x(R.opponent||"Opponent"),at=R.dateLabel||R.date||"Result logged",lt=R.venue?x(R.venue):"",g=R.ourScore||R.oppScore?`RDM ${R.ourScore||"—"} vs ${R.oppScore||"—"}`:"",F=R.code==="W"?"WIN":R.code==="L"?"LOSS":R.code==="T"?"TIE":"NR",O=R.result?x(R.result):R.code==="W"?"RDM Won":R.code==="L"?"RDM Lost":R.code==="T"?"Match Tied":"No Result",tt=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${h(D)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${h(at)}</strong></div>`];lt&&tt.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${h(lt)}</strong></div>`),g&&tt.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${h(g)}</strong></div>`);const z=R.potm?`<span>POTM: <b>${h(x(R.potm))}</b></span>`:"";_.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${A(R)}">${h(F)}</b><span class="matchTrendTipMatchNum">Match ${L+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${tt.join("")}</div><div class="matchTrendTipMeta">${h(O)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${h(String(R.runningWinPct))}%</b></span>${z}</div>`,_.hidden=!1;const et=(i.left+$(L))/a*100,W=(i.top+m(R.runningWinPct))/s*100,nt=W<50;_.classList.toggle("is-below",nt),_.style.left=`${Math.min(78,Math.max(22,et))}%`,_.style.top=nt?`${Math.min(84,W+11)}%`:`${Math.max(14,W-9)}%`},H=()=>{E(-1),_&&(_.hidden=!0,_.classList.remove("is-below"))},M=n.length>1?(o-60)/(n.length-1):o,I=n.length>1?Math.max(44,M):o;f.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(R,L)=>$(L)-I/2).attr("y",0).attr("width",I).attr("height",l).on("mouseenter",function(R,L){B(L,n.indexOf(L))}).on("click",function(R,L){const D=n.indexOf(L);_&&!_.hidden&&_.dataset.activeIdx===String(D)?(H(),delete _.dataset.activeIdx):(_&&(_.dataset.activeIdx=String(D)),B(L,D))});const Z=f.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(R,L)=>`rdmD3Node ${A(R)}${L===n.length-1?" is-latest":""}`).attr("transform",(R,L)=>`translate(${$(L)},${m(R.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(R,L)=>`Match ${L+1}, Opponent ${x(R.opponent)}, Date ${R.dateLabel||"logged date"}, Result ${R.code}, running win rate ${R.runningWinPct}%`);Z.append("circle").attr("class","rdmD3Hit").attr("r",16),Z.append("circle").attr("class","rdmD3Dot").attr("r",(R,L)=>L===n.length-1?7:5.5),Z.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(R=>R.code),Z.on("mouseenter focus",function(R,L){B(L,n.indexOf(L))}).on("click",function(R,L){const D=n.indexOf(L);_&&!_.hidden&&_.dataset.activeIdx===String(D)?(H(),delete _.dataset.activeIdx):(_&&(_.dataset.activeIdx=String(D)),B(L,D))}).on("blur",()=>{_&&delete _.dataset.activeIdx,H()}),c.on("mouseleave",()=>{_&&delete _.dataset.activeIdx,H()})}function Gi(t){return String(t||"").split(/[\s,|/]+/).map(e=>e.trim()).filter(Boolean).slice(-5)}function Zl({stat:t,potmCount:e=0}={}){const n=t||{},r=[],a=ct(n.runs),s=ct(n.highScore),i=ct(n.ballsFaced),o=ct(n.fours),l=ct(n.sixes),c=ct(n.fifties),p=ct(n.hundreds),d=ct(n.wickets),u=ct(n.economy),f=ct(n.strikeRate)||(i>0?Math.round(a/i*1e3)/10:0),m=ct(e);return p>0||s>=100?r.push({label:"100+ Club",tone:"gold"}):(c>0||s>=50)&&r.push({label:`${Math.max(c,1)}× 50+ Knock`,tone:"gold"}),d>=5?r.push({label:`${d} Wicket Haul`,tone:"gold"}):d>=3&&r.push({label:`${d} Wickets`,tone:"accent"}),m>0&&r.push({label:`${m}× POTM Winner`,tone:"gold"}),f>=150&&(a>=20||i>=10)&&r.push({label:`SR ${f} Blaster`,tone:"accent"}),o+l>=8&&r.push({label:`Boundary Blitz (${o}×4 / ${l}×6)`,tone:"neutral"}),u>0&&u<=6.5&&d>=1&&r.push({label:`Economical (${u})`,tone:"accent"}),ct(n.runOuts)>=2&&r.push({label:`${ct(n.runOuts)} Run Outs`,tone:"neutral"}),r}function tc(t,e){const n=new Map;return(Array.isArray(t)?t:[]).forEach(r=>{const a=String(e(r)||"").trim();if(!a)return;const s=a.toLowerCase(),i=Dt(r);if(i==="CANCELLED")return;const o=Wi(r),l=n.get(s)||{name:a,played:0,won:0,lost:0,tied:0,nr:0,runsFor:0,runsAgainst:0};a.length>l.name.length&&(l.name=a),(i==="COMPLETED"||o)&&(l.played++,o==="WIN"?l.won++:o==="LOSS"?l.lost++:o==="TIE"?l.tied++:o==="NO_RESULT"&&l.nr++);const c=Te(r.ourScore),p=Te(r.oppScore);c&&(l.runsFor+=c.runs),p&&(l.runsAgainst+=p.runs),n.set(s,l)}),Array.from(n.values()).filter(r=>r.played>0).map(r=>{const a=r.won+r.lost+r.tied,s=a>0?Math.round(r.won/a*1e3)/10:0;return{...r,winPct:s}}).sort((r,a)=>a.played-r.played||a.won-r.won||r.name.localeCompare(a.name))}function om(t){return tc(t,e=>e.opponent||"")}function lm(t){return tc(t,e=>e.venueName||e.venue||"")}function cm({match:t={},liveState:e=null,stats:n=[],players:r=[]}={}){var f,m;const a=v=>String(v||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=v=>{const y=a(v);return y&&((r||[]).find(w=>a(w.id)===y||a(w.name)===y)||(r||[]).find(w=>y.includes(a(w.name))||a(w.name).includes(y)))||null},i=v=>(n||[]).find(y=>y.playerId===v)||{},o=new Map,l=v=>{if(!v)return null;if(!o.has(v.id)){const y=i(v.id);o.set(v.id,{player:v,prev:y,matchRuns:0,matchBalls:0,matchFours:0,matchSixes:0,matchWkts:0,matchBowlBalls:0,matchBowlRuns:0,batted:!1,bowled:!1})}return o.get(v.id)};(Array.isArray((f=e==null?void 0:e.bt)==null?void 0:f.R)?e.bt.R:[]).forEach(v=>{const y=s(v==null?void 0:v.n),w=l(y);w&&(w.batted=!0,w.matchRuns+=ct(v.r),w.matchBalls+=ct(v.b),w.matchFours+=ct(v.f4),w.matchSixes+=ct(v.f6))}),(Array.isArray((m=e==null?void 0:e.bw)==null?void 0:m.R)?e.bw.R:[]).forEach(v=>{const y=s(v==null?void 0:v.n),w=l(y);w&&(w.bowled=!0,w.matchWkts+=ct(v.w),w.matchBowlBalls+=ct(v.b),w.matchBowlRuns+=ct(v.r))});const d=v=>{const y=String(v||"").match(/(\d+)\s*[\/\-]\s*(\d+)/);return y?{w:Number(y[1])||0,r:Number(y[2])||0}:null},u=[];return o.forEach(v=>{if(!v.batted&&!v.bowled)return;const y=v.prev||{},w=ct(y.matches)+1,$=ct(y.runs)+v.matchRuns,S=ct(y.ballsFaced)+v.matchBalls,P=ct(y.fours)+v.matchFours,A=ct(y.sixes)+v.matchSixes,C=ct(y.wickets)+v.matchWkts,q=ct(y.fifties)+(v.matchRuns>=50&&v.matchRuns<100?1:0),_=ct(y.hundreds)+(v.matchRuns>=100?1:0),E=Math.max(ct(y.highScore),v.matchRuns),B=S>0?Math.round($/S*1e3)/10:ct(y.strikeRate);let H=String(y.bestBowling||"").trim();if(v.bowled){const L=d(H);(!L||v.matchWkts>L.w||v.matchWkts===L.w&&v.matchBowlRuns<L.r)&&(H=`${v.matchWkts}/${v.matchBowlRuns}`)}let M=ct(y.economy);if(v.bowled&&v.matchBowlBalls>0){const L=Math.round(v.matchBowlRuns/(v.matchBowlBalls/6)*100)/100;M=M>0?Math.round((M+L)/2*100)/100:L}const I=Gi(y.last5),Z=v.batted?v.matchWkts>0?`${v.matchRuns}r/${v.matchWkts}w`:String(v.matchRuns):`${v.matchWkts}/${v.matchBowlRuns}`,R=[...I,Z].slice(-5).join(", ");u.push({playerId:v.player.id,playerName:v.player.name,summary:`${v.batted?`${v.matchRuns}(${v.matchBalls})`:""}${v.batted&&v.bowled?" · ":""}${v.bowled?`${v.matchWkts}/${v.matchBowlRuns}`:""}`,payload:{playerId:v.player.id,matches:w,runs:$,ballsFaced:S,highScore:E,fours:P,sixes:A,fifties:q,hundreds:_,wickets:C,runOuts:ct(y.runOuts),strikeRate:B,economy:M,bestBowling:H,last5:R,season:String(y.season||t.season||new Date().getFullYear()),updatedMs:Date.now()}})}),u}const ec=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function ft(t,e=""){return String(t??e).trim()}function Y(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function dm(t=""){return String(t||"").replace(ec,"").trim()}function Ht(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function Fa(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function Ua(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function Kt(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function On(t){return t==="R"?"O":"R"}function Ne(t){return JSON.parse(JSON.stringify(t))}function js(t="",e="",n=0,r=0){const a=Ua(t,n),s=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:Fa(e),x:{wd:s,nb:0,b:0,lb:0,p:0}}}function Gs(t){return!t||!t.n?null:{n:ft(t.n),r:Y(t.r),b:Y(t.b),f4:Y(t.f4),f6:Y(t.f6),out:ft(t.out,"not out")}}function zs(t){return!t||!t.n?null:{n:ft(t.n),b:Y(t.b),m:Y(t.m),r:Y(t.r),w:Y(t.w)}}function um(t){return!t||typeof t!="object"?null:{i:Y(t.i,1)===2?2:1,k:Kt(t.k||"R"),w:Math.max(1,Y(t.w,1)),b1:ft(t.b1,"Batter 1"),b2:ft(t.b2,"Batter 2"),r:Math.max(0,Y(t.r)),b:Math.max(0,Y(t.b))}}function pm(t){return!t||typeof t!="object"?null:{i:Y(t.i,1)===2?2:1,k:Kt(t.k||"R"),o:Math.max(1,Y(t.o,1)),b:ft(t.b,"Bowler"),r:Math.max(0,Y(t.r)),w:Math.max(0,Y(t.w)),m:t.m?1:0,t:Math.max(0,Y(t.t)),wt:Math.max(0,Y(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function qa(t={},e={}){const n=Math.max(1,Math.min(50,Y(e.oversLimit??t.overs,20)||20)),r=ft(t.opponent,"Opponent");let a=ft(e.battingSide);const s=ft(e.tossWinner??t.tossWinner).toUpperCase(),i=ft(e.tossDecision??t.tossDecision).toUpperCase();a||(s==="RDM"&&(i==="BOWL"||i==="BOWLING")||(s==="OPPONENT"||s==="OPP")&&(i==="BAT"||i==="BATTING")?a="OPP":a="RDM");const o=Kt(a),l=js(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=js(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),p=Y(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,d=Y(e.target,p===2?o==="R"?c.r+1:l.r+1:0),u=ft(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),f=ft(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),m=ft(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),v={R:[],O:[]},y={R:[],O:[]};u&&v[o].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"}),f&&f.toLowerCase()!==u.toLowerCase()&&v[o].push({n:f,r:0,b:0,f4:0,f6:0,out:"not out"});const w=On(o);return m&&y[w].push({n:m,b:0,m:0,r:0,w:0}),{v:2,inn:p,bat:o==="R"?"RDM":"OPP",ov:n,tgt:d,tw:s==="OPPONENT"?"OPP":s==="RDM"||s==="OPP"?s:"",td:i.startsWith("BOWL")?"BOWL":i.startsWith("BAT")?"BAT":"",str:u,nstr:f,bwl:m,s:{R:l,O:c},pt:{r:0,b:0,b1:u,b2:f},co:[],cor:0,cow:0,rb:[],bt:v,bw:y,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:ft(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Dr(t={}){var r,a,s,i,o,l,c,p,d,u,f,m,v,y,w,$,S,P,A,C,q,_;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(ec);if(!n)return null;try{const E=JSON.parse(n[1]);if(!E||typeof E!="object")return null;const B=qa(t,{innings:E.inn,battingSide:E.bat,oversLimit:E.ov??t.overs,target:E.tgt,tossWinner:E.tw,tossDecision:E.td,striker:E.str,nonStriker:E.nstr,bowler:E.bwl,lastEvent:E.ev}),H=((r=E.s)==null?void 0:r.R)||{},M=((a=E.s)==null?void 0:a.O)||{};return B.s={R:{r:Y(H.r,B.s.R.r),w:Y(H.w,B.s.R.w),b:Y(H.b,B.s.R.b),x:{wd:Y((s=H.x)==null?void 0:s.wd),nb:Y((i=H.x)==null?void 0:i.nb),b:Y((o=H.x)==null?void 0:o.b),lb:Y((l=H.x)==null?void 0:l.lb),p:Y((c=H.x)==null?void 0:c.p)}},O:{r:Y(M.r,B.s.O.r),w:Y(M.w,B.s.O.w),b:Y(M.b,B.s.O.b),x:{wd:Y((p=M.x)==null?void 0:p.wd),nb:Y((d=M.x)==null?void 0:d.nb),b:Y((u=M.x)==null?void 0:u.b),lb:Y((f=M.x)==null?void 0:f.lb),p:Y((m=M.x)==null?void 0:m.p)}}},B.pt={r:Y((v=E.pt)==null?void 0:v.r),b:Y((y=E.pt)==null?void 0:y.b),b1:ft((w=E.pt)==null?void 0:w.b1,B.str),b2:ft(($=E.pt)==null?void 0:$.b2,B.nstr)},B.co=Array.isArray(E.co)?E.co.map(String).slice(-14):[],B.cor=Y(E.cor),B.cow=Y(E.cow),B.rb=Array.isArray(E.rb)?E.rb.map(String).slice(-30):[],B.bt={R:Array.isArray((S=E.bt)==null?void 0:S.R)?E.bt.R.map(Gs).filter(Boolean).slice(0,12):B.bt.R,O:Array.isArray((P=E.bt)==null?void 0:P.O)?E.bt.O.map(Gs).filter(Boolean).slice(0,12):B.bt.O},B.bw={R:Array.isArray((A=E.bw)==null?void 0:A.R)?E.bw.R.map(zs).filter(Boolean).slice(0,10):B.bw.R,O:Array.isArray((C=E.bw)==null?void 0:C.O)?E.bw.O.map(zs).filter(Boolean).slice(0,10):B.bw.O},B.fw={R:Array.isArray((q=E.fw)==null?void 0:q.R)?E.fw.R.map(String).slice(0,10):[],O:Array.isArray((_=E.fw)==null?void 0:_.O)?E.fw.O.map(String).slice(0,10):[]},B.ph=Array.isArray(E.ph)?E.ph.map(um).filter(Boolean).slice(0,20):[],B.oh=Array.isArray(E.oh)?E.oh.map(pm).filter(Boolean).slice(0,100):[],B.oc=E.oc?1:0,B.ts=Y(E.ts,Date.now()),B}catch{return null}}function be(t,e,n){const r=ft(n);if(!r)return null;const a=t.bt[e];let s=a.find(i=>i.n.toLowerCase()===r.toLowerCase());return s?s.out==="retired hurt"&&(s.out="not out"):(s={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(s)),s}function zi(t,e,n){const r=ft(n);if(!r)return null;const a=t.bw[e];let s=a.find(i=>i.n.toLowerCase()===r.toLowerCase());return s||(s={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(s)),s}function fm(t){const e=Ne(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function aa(t,e,n,r="RENAME"){var c,p;const a=ft(n);if(!a)return Ne(t);const s=Ne(t),i=Kt(s.bat),o=On(i),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const d=l==="STR"?s.str:s.nstr;if(r==="RENAME"&&d){const u=s.bt[i].find(f=>f.n.toLowerCase()===d.toLowerCase());u&&(u.n=a),(c=s.pt)!=null&&c.b1&&s.pt.b1.toLowerCase()===d.toLowerCase()&&(s.pt.b1=a),(p=s.pt)!=null&&p.b2&&s.pt.b2.toLowerCase()===d.toLowerCase()&&(s.pt.b2=a),(s.ph||[]).forEach(f=>{f.k===i&&f.b1.toLowerCase()===d.toLowerCase()&&(f.b1=a),f.k===i&&f.b2.toLowerCase()===d.toLowerCase()&&(f.b2=a)})}l==="STR"?s.str=a:s.nstr=a,be(s,i,a),r!=="RENAME"&&(l==="STR"?s.pt.b1=a:s.pt.b2=a)}else if(l==="BWL"){const d=s.bwl;if(r==="RENAME"&&d){const u=s.bw[o].find(f=>f.n.toLowerCase()===d.toLowerCase());u&&(u.n=a),(s.oh||[]).forEach(f=>{f.k===i&&f.b.toLowerCase()===d.toLowerCase()&&(f.b=a)})}s.bwl=a,zi(s,o,a),s.oc=0}return s.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,s.ts=Date.now(),s}function hm(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=Ne(t),s=Kt(a.bat),i=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=i==="STR"?a.str:a.nstr;if(o){const c=a.bt[s].find(p=>p.n.toLowerCase()===o.toLowerCase());c&&(c.out=ft(r,"retired hurt"))}const l=ft(n);return l&&be(a,s,l),i==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function mm(t,e,n){const r=Math.max(0,Y(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Xn(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:s="b",fielder:i="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:p="",nonStriker:d="",commentary:u=""}={}){const f=Ne(t),m=Kt(f.bat),v=On(m);p&&(f.str=ft(p)),d&&(f.nstr=ft(d)),c&&(f.bwl=ft(c));const y=f.s[m],w=be(f,m,f.str),$=be(f,m,f.nstr),S=zi(f,v,f.bwl),P=String(n||"NONE").toUpperCase(),A=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),C=P==="WD",q=P==="NB",_=P==="B",E=P==="LB",B=P==="PEN",H=!C&&!q&&!B;let M=A,I=0,Z=0,R=0,L=0;if(B){const W=Math.max(1,A||5);M=W,y.x.p=Y(y.x.p)+W}else if(C)L=1+A,M=L,R=L,y.x.wd+=L;else if(q)L=1,M=1+A,I=r?0:A,Z=1,R=1+(r?0:A),y.x.nb+=1,r&&A>0&&(y.x.b+=A);else if(_){const W=Math.max(1,A);M=W,Z=1,y.x.b+=W}else if(E){const W=Math.max(1,A);M=W,Z=1,y.x.lb+=W}else M=A,I=A,Z=1,R=A;y.r+=M,H&&(y.b+=1),f.pt.r+=M,H&&(f.pt.b+=1),f.pt.b1||(f.pt.b1=f.str),f.pt.b2||(f.pt.b2=f.nstr),w&&(w.r+=I,w.b+=Z,I===4&&(w.f4+=1),I===6&&(w.f6+=1)),S&&(S.r+=R,H&&(S.b+=1));const D=_||E?Math.max(1,A):B?Math.max(1,A||5):A,at=mm(D,P,a);f.co.push(at),f.cor=Y(f.cor)+M,a&&(f.cow=Y(f.cow)+1),f.oc=0;const lt=Ht(y.b),g=f.str||"Batter",F=f.nstr||"Batter 2",O=f.bwl||"Bowler",tt=ft(i);let z=g;if(a){y.w=Math.min(10,y.w+1);const W=ft(s,"b").toLowerCase(),nt=/run\s*out/i.test(W),X=/retire/i.test(W),Q=nt&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";z=Q==="NSTR"?F:g;const N=Q==="NSTR"?$:w;S&&!nt&&!X&&(S.w+=1),N&&(X?N.out="retired out":nt?N.out=tt?`run out (${tt})`:"run out":W==="c&b"||/c\s*&\s*b/i.test(W)?N.out=`c & b ${O}`:/caught|^c$/i.test(W)?N.out=tt?`c ${tt} b ${O}`:`c sub b ${O}`:/lbw/i.test(W)?N.out=`lbw b ${O}`:/stump|^st$/i.test(W)?N.out=tt?`st ${tt} b ${O}`:`st b ${O}`:/hit/i.test(W)?N.out=`hit wicket b ${O}`:N.out=`b ${O}`),f.fw[m].push(`${y.r}-${y.w} (${z}, ${lt} ov)`),f.ph=f.ph||[],f.ph.push({i:f.inn,k:m,w:y.w,b1:f.pt.b1||g,b2:f.pt.b2||F,r:f.pt.r,b:f.pt.b});const U=ft(l);if(Q==="NSTR"?(f.nstr=U,U&&be(f,m,U)):(f.str=U,U&&be(f,m,U)),A%2===1&&f.str&&f.nstr){const G=f.str;f.str=f.nstr,f.nstr=G}f.pt={r:0,b:0,b1:f.str||"Batter 1",b2:f.nstr||"Batter 2"}}else if(A%2===1&&f.str&&f.nstr){const W=f.str;f.str=f.nstr,f.nstr=W}const et=u?ft(u):a?`WICKET! ${z} out (${lt} ov)`:B?`Penalty +${M} runs`:C?`Wide ball${A>0?` + ${A}`:""} (${L} extra${L>1?"s":""})`:q?`No ball + ${A} run${A===1?"":"s"}`:_?`${D} Bye${D>1?"s":""}`:E?`${D} Leg Bye${D>1?"s":""}`:A===6?`SIX! ${g} hits 6 off ${O}`:A===4?`FOUR! ${g} hits 4 off ${O}`:A===0?`Dot ball · ${O} to ${g}`:`${A} run${A===1?"":"s"} · ${g}`;if(f.rb.push(`${lt}|${at}|${g}|${O}|${et.slice(0,60)}`),f.rb.length>30&&(f.rb=f.rb.slice(-30)),f.ev=`${lt} · ${et}`,H&&y.b>0&&y.b%6===0){const W=Math.floor(y.b/6),nt=f.co.slice(),X=nt.length>=6&&Y(f.cor)===0;if(X&&S&&(S.m+=1),f.oh=f.oh||[],f.oh.push({i:f.inn,k:m,o:W,b:O,r:Y(f.cor),w:Y(f.cow),m:X?1:0,t:y.r,wt:y.w,c:nt.slice(0,14)}),f.str&&f.nstr){const Q=f.str;f.str=f.nstr,f.nstr=Q}f.co=[],f.cor=0,f.cow=0,f.oc=1}return f.ts=Date.now(),f}function bm(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const a=Ne(t),s=Kt(a.bat),i=a.s[s];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:s,w:i.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:s,o:Math.floor(i.b/6)+1,b:a.bwl||"Bowler",r:Y(a.cor),w:Y(a.cow),m:0,t:i.r,wt:i.w,c:a.co.slice(0,14)}));const o=On(s),l=i.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=ft(e),a.nstr=ft(n),a.bwl=ft(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&be(a,o,a.str),a.nstr&&be(a,o,a.nstr),a.bwl&&zi(a,s,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function Ha(t){return Y(t==null?void 0:t.wd)+Y(t==null?void 0:t.nb)+Y(t==null?void 0:t.b)+Y(t==null?void 0:t.lb)+Y(t==null?void 0:t.p)}function ym(t,e="Opponent"){const n=[],r=(a,s)=>{const i=t.bt[a]||[],o=t.s[a];if(!(i.length>0||o.r>0||o.b>0))return;const c=Kt(t.bat),p=i.map(f=>{const m=f.b>0?(f.r/f.b*100).toFixed(1):"0.0",v=c===a&&t.str&&f.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${f.n}${v} — ${f.r} (${f.b}b, ${f.f4}×4, ${f.f6}×6, SR ${m}) [${f.out}]`}),d=Ha(o.x),u=o.x.p?`, Pen ${o.x.p}`:"";p.push(`Extras: ${d} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${u})`),n.push(`[${s} BATTING]
${p.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function gm(t,e="Opponent"){const n=[],r=(a,s)=>{const i=t.bw[a]||[];if(!i.length)return;const o=i.map(l=>{const c=Ht(l.b),p=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${p})`});n.push(`[${s} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function vm(t,e="Opponent"){var r,a;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(a=t.fw.O)!=null&&a.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function wm(t){var s,i,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=Ne(t);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((s=r.oh)==null?void 0:s.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(i=r.oh[l])==null?void 0:i.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function ia(t={},e,{complete:n=!1,result:r="",margin:a="",potm:s=""}={}){const i=ft(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=Ha(o.x),p=Ha(l.x),d={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:Ht(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:Ht(l.b),oppWickets:l.w,oppExtras:p,batting:ym(e,i),bowling:gm(e,i),fow:vm(e,i),partnerships:wm(e),updatedMs:Date.now()};if(e.tw&&(d.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(d.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let u=ft(r),f=ft(a);u||(o.r>l.r?(u="RDM WON",f||(f=Kt(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(u="RDM LOST",f||(f=Kt(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):u="TIE"),d.result=u,f&&(d.margin=f),s!==void 0&&(d.potm=ft(s))}return d}function Qe(t={}){var W,nt,X,Q,N,U;const e=ft(t.opponent,"Opponent"),n=Dr(t),r=Math.max(1,Y((n==null?void 0:n.ov)??t.overs,20)||20),a=r*6,s=Ua(t.ourScore,t.ourWickets),i=Ua(t.oppScore,t.oppWickets),o=n?n.s.R:{r:s.runs,w:s.wickets,b:Fa(t.ourOvers),x:{wd:Y(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:i.runs,w:i.wickets,b:Fa(t.oppOvers),x:{wd:Y(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?Kt(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",p=c==="R"?o:l,d=c==="R"?l:o,u=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),f=(n==null?void 0:n.tgt)||(u===2&&d.r>0?d.r+1:0),m=c==="R"?"RDM":e,v=c==="R"?e:"RDM",y=p.b>0?p.r/(p.b/6):0,w=Math.max(0,a-p.b),$=Math.max(0,10-p.w);let S=0,P=0,A="",C="",q="neutral",_=50,E=p.b>0?Math.round(y*r):r*8;E=Math.max(p.r,E);const B=a>0?p.b/a:0,H=B<=.3?"Powerplay":B<=.75?"Middle Overs":"Death Overs";if(u===2&&f>0)if(S=Math.max(0,f-p.r),P=w>0?S/(w/6):S>0?99.99:0,S===0)A=`${m} reached the target of ${f}!`,C=`${m} Winning Target Achieved`,q=c==="R"?"win":"loss",_=c==="R"?98:2;else if(w===0||$===0)A=`${v} defend ${f-1} · Short by ${S} run${S===1?"":"s"}`,C=`${v} Ahead at Close`,q=c==="R"?"loss":"win",_=c==="R"?5:95;else{A=`${m} need ${S} run${S===1?"":"s"} from ${w} ball${w===1?"":"s"} · RRR ${P.toFixed(2)}`;const G=(y||P)-P,J=($-5)*4.5,ot=Math.max(6,Math.min(94,Math.round(50+G*9+J)));_=c==="R"?ot:100-ot,P<=6.5&&$>=5?(C=`${m} in Control · Easy Chase`,q=c==="R"?"win":"loss"):G>=.75&&$>=4?(C=`${m} Ahead of Required Rate`,q=c==="R"?"win":"loss"):P>12||$<=2?(C=`${v} on Top · Steep Ask (${P.toFixed(2)} RPO)`,q=c==="R"?"loss":"win"):(C=`Tight Finish · ${P.toFixed(2)} RPO Required`,q="neutral")}else{A=`${m} ${p.r}/${p.w} (${Ht(p.b)} / ${r} ov) · Proj ${E}`;const J=(y||0)-7.5,ot=Math.max(15,Math.min(85,Math.round(50+J*5+($-6)*3)));_=c==="R"?ot:100-ot,y>=9&&$>=5?(C=`${H} Acceleration · Projected ${E}`,q=c==="R"?"win":"loss"):p.w>=5&&B<.6?(C=`Rebuilding Under Pressure · ${$} wkts left`,q=c==="R"?"loss":"win"):(C=`${H} · Current Rate ${y.toFixed(2)} RPO`,q="neutral")}const M=((n==null?void 0:n.rb)||[]).map(G=>{const J=String(G).split("|");return{over:J[0]||"",code:J[1]||"",batter:J[2]||"",bowler:J[3]||"",text:J[4]||""}}),I=G=>{const ot=String(G||"").toLowerCase().match(/(\d+)/);return ot?Number(ot[1]):0},Z=M.slice(-6),R=M.slice(-12),L=Z.reduce((G,J)=>G+I(J.code),0),D=R.reduce((G,J)=>G+I(J.code),0),at=Z.filter(G=>G.code.startsWith("W")).length,lt=((nt=(W=n==null?void 0:n.bt)==null?void 0:W[c])==null?void 0:nt.find(G=>G.n.toLowerCase()===(n.str||"").toLowerCase()))||null,g=((Q=(X=n==null?void 0:n.bt)==null?void 0:X[c])==null?void 0:Q.find(G=>G.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,F=On(c),O=((U=(N=n==null?void 0:n.bw)==null?void 0:N[F])==null?void 0:U.find(G=>G.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,tt=(n==null?void 0:n.oh)||[],z=tt.length?tt[tt.length-1]:null,et=!!(n&&n.oc&&p.b>0&&p.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:u,batKey:c,battingTeam:m,bowlingTeam:v,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${Ht(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${Ht(l.b)} ov)`,crr:y,crrText:y.toFixed(2),rrr:P,rrrText:P>0?P.toFixed(2):"—",target:f,runsNeeded:S,ballsRemaining:w,wicketsInHand:$,projectedScore:E,phase:H,equation:A,verdict:C,tone:q,rdmMomentumPct:_,oppMomentumPct:100-_,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:et,lastCompletedOver:z,overHistory:tt,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:M,last6Runs:L,last6Wkts:at,last12Runs:D,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:lt,nonStrikerRow:g,bowlerRow:O,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Sm(t,e="Opponent"){var L;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,a=(t==null?void 0:t.batKey)||"R",s=a==="R"?t.rSide:t.oSide,i=n.map(D=>({...D}));r&&((L=r.co)!=null&&L.length)&&i.push({i:r.inn,k:a,o:Math.floor(s.b/6)+1,b:r.bwl||"Bowler",r:Y(r.cor),w:Y(r.cow),m:0,t:s.r,wt:s.w,c:r.co});const o=i.filter(D=>D.k==="R").sort((D,at)=>D.o-at.o),l=i.filter(D=>D.k==="O").sort((D,at)=>D.o-at.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,p=c===o?"RDM":e,d=Math.max(12,...c.map(D=>D.r)),u=520,f=158,m=28,v=24,y=16,w=u-m-12,$=f-v-y,S=Math.max(12,Math.min(34,w/Math.max(1,c.length))),P=Math.max(3,Math.min(8,S*.22)),A=Math.max(8,S-P),C=c.map((D,at)=>{const lt=m+at*S+P*.5,g=Math.max(2,D.r/d*$),F=y+$-g,O=D.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",tt=D.w>0?`<circle cx="${(lt+A/2).toFixed(1)}" cy="${Math.max(7,F-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(lt+A/2).toFixed(1)}" y="${Math.max(10,F-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${D.w}</text>`:"";return`
      <rect x="${lt.toFixed(1)}" y="${F.toFixed(1)}" width="${A.toFixed(1)}" height="${g.toFixed(1)}" rx="3" fill="${O}" opacity="0.9"></rect>
      <text x="${(lt+A/2).toFixed(1)}" y="${(y+$+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${D.o}</text>
      ${tt}
    `}).join(""),q=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${p})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${u} ${f}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${m}" y1="${y}" x2="${m}" y2="${y+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${y+$}" x2="${u-8}" y2="${y+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${y+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${d}</text>
        <text x="${m-4}" y="${y+$*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(d/2)}</text>
        <text x="${m-4}" y="${y+$}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${C}
      </svg>
    </div>
  `,_=Math.max(1,...o.map(D=>D.o),...l.map(D=>D.o)),E=Math.max(20,...o.map(D=>D.t),...l.map(D=>D.t)),B=D=>{if(!D.length)return"";const at=[[m,y+$]];return D.forEach(lt=>{const g=m+lt.o/_*(w-8),F=y+$-lt.t/E*$;at.push([g,F])}),at.map(lt=>`${lt[0].toFixed(1)},${lt[1].toFixed(1)}`).join(" ")},H=B(o),M=B(l),I=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${u} ${f}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${m}" y1="${y}" x2="${m}" y2="${y+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${y+$}" x2="${u-8}" y2="${y+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${y+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${E}</text>
        <text x="${m-4}" y="${y+$*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(E/2)}</text>
        <text x="${m-4}" y="${y+$}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${H?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${H}"/>`:""}
        ${M?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${H?"5 3":""}" points="${M}"/>`:""}
      </svg>
    </div>
  `,R=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...i].reverse().map(D=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${D.k==="R"?"RDM":e} · Ov ${D.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${D.b||"Bowler"} · ${D.r}r, ${D.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(D.c||[]).map(at=>`<span class="ballChip ${at.startsWith("W")?"is-wicket":at==="4"?"is-four":at==="6"?"is-six":/wd|nb|b|lb|pen/i.test(at)?"is-extra":""}">${at}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${D.t}/${D.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${q}${I}${R}`}function $m(t={},e=null){const n=e||Qe(t),r=ft(t.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((p,d)=>d.r-p.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(p=>`${p.n} ${p.r}(${p.b})`).join(" · "))},i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((p,d)=>d.w-p.w||p.r-d.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(p=>`${p.n} ${p.w}/${p.r} (${Ht(p.b)})`).join(" · "))};return s(n.batters.R,"RDM"),i(n.bowlers.O,r),s(n.batters.O,r),i(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const k={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:Pm(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,biometricAvailable:!1,lastBackPressAt:0},gt=[];function nc(){return{screen:k.screen,publicTab:k.publicTab,matchesSubTab:k.matchesSubTab,detailPlayerId:k.detailPlayerId,morePage:k.morePage,adminTab:k.adminTab,playerAuthSelectedId:k.playerAuthSelectedId}}function km(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function Ve(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&k.portalPlayerId?`#portal-${k.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function Ki(t){k.screen=t.screen,k.publicTab=t.publicTab||"home",k.matchesSubTab=t.matchesSubTab||"fixtures",k.detailPlayerId=t.detailPlayerId||null,k.morePage=t.morePage||"news",k.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(k.playerAuthSelectedId=t.playerAuthSelectedId),k.drawerOpen=!1,K(),window.scrollTo({top:0,behavior:"auto"})}function yt(t,{push:e=!0,replace:n=!1}={}){if(t.screen==="admin"&&(Ct()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const s=t.portalPlayerId||k.portalPlayerId||le();!s||!Me(s)?t={screen:"playerAuth",playerAuthSelectedId:s||k.playerAuthSelectedId||"RDM001"}:(k.portalMode="player",k.portalPlayerId=s)}t.screen,t.screen;const r={...nc(),...t},a=gt[gt.length-1];if(!km(a,r)){if(n&&gt.length>0){gt[gt.length-1]=r;try{window.history.replaceState({rdmIdx:gt.length-1},"",Ve(r))}catch{}}else if(e||gt.length===0){gt.push(r),gt.length>24&&gt.shift();try{window.history.pushState({rdmIdx:gt.length-1},"",Ve(r))}catch{}}}Ki(r)}function re(t){k.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",k.drawerOpen),e.setAttribute("aria-hidden",k.drawerOpen?"false":"true")}else K()}function rc(){if(ne())return No(),!0;if(k.drawerOpen)return re(!1),!0;if(gt.length>1){gt.pop();const t=gt[gt.length-1];try{window.history.replaceState({rdmIdx:gt.length-1},"",Ve(t))}catch{}return Ki(t),!0}return!1}function Pm(){try{const t=localStorage.getItem("rdm-app-theme")||"crimson",e=ja(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"crimson"}}function xm(t){return Zs(t).label}function un(t){const e=ja(t);k.theme=e,document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("rdm-app-theme",e)}catch{}no(e),K()}function $t(){return b.brandLogo||j.logoPath}function vr(){return Ot(b.apkDownloadUrl)||j.apkDownloadUrl}function Am(){return Ot(b.apkReleasesUrl)||j.apkReleasesUrl}function wr(){return String(b.nativeVersionName||b.appVersion||St.versionName||j.appVersion||"1.3.1").replace(/^v/i,"")}function en(t){const e=kr(t,$t()),n=e===$t()||e===j.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function ae(t){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[t]||""}function Or(t){return{home:ae("home"),squad:ae("squad"),matches:ae("matches"),gallery:ae("gallery"),more:ae("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[t]||""}function de({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],s=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${Po()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,c=r?`${o}${r}`:`${o}<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${s}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${h($t())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            <span class="topBrandText">${h(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${a.map(([p,d])=>`
              <button type="button" class="topNavLink ${k.screen==="public"&&k.publicTab===p?"active":""}" data-public-tab="${p}">${d}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${c?`<div class="topBarActions">${c}</div>`:""}
      </div>
    </header>
  `}function _m(){const t=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],e=bo(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${h(x(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Ct()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${k.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${k.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${h($t())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${t.map(([a,s])=>`
            <button type="button" class="drawerNavBtn ${k.screen==="subpage"&&k.morePage===a?"active":""}" data-open-subpage="${a}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${Or(a)}</span>
                <span>${s}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${h(xm(k.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Sr(){const t=bo();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${h($t())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
          <div>
            <strong>${h(x(j.orgName))}</strong>
            <span>${h(j.location)} · Est. ${h(j.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${h(j.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function ac(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${h($t())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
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
  `}function Mm(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${k.screen==="public"&&k.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${k.screen==="public"&&k.publicTab===e?"page":"false"}">
            <span class="navIconPill">${ae(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function ic(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(x).join(" · "),a=[n.result,n.margin].filter(Boolean).map(x).join(" · ")||x(n.note||"Completed Match"),s=n.potm?Ql(n.potm,b.players):null,i=x(s?s.name:n.potm||""),o=Cn((s==null?void 0:s.image)||"",$t()),l=n.potm?`
    <div class="spotlightPotmRow${s?" is-clickable":""}"${s?` role="button" tabindex="0" data-open-player="${h(s.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
        ${Rn(1,`Player of the Match: ${i}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ji("Player of the Match")}
        <strong>${h(i)}</strong>
        ${s!=null&&s.role?`<small>${h(x(s.role))}</small>`:""}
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
  `}function Em(){const t=Jl(b.matches),n=Vi(b.players,b.stats,b.matches,b.achievements).bestPlayer;let r="";if(n){const a=Cn(n.p.image,$t()),s=n.potmCount>0?Rn(n.potmCount,`${n.potmCount}× Player of the Match`):"",i=n.potmCount>0?ji(`${n.potmCount}× Player of the Match`):"",o=zt[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${h(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${h(a.src)}" alt="${h(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            ${s}
          </div>
          <div class="mvpIdentity">
            <small class="num">${h(n.p.id)} · ${h(o)} · ${h(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${h(x(n.p.name))}</h3>
            <b>${h(x(n.p.role))}</b>
            ${i}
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
        ${ic(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Rm(){const t=b.matches.find(u=>Dt(u)==="LIVE"),e=t||b.matches.find(u=>Dt(u)==="UPCOMING"),n=b.matches.find(u=>Dt(u)==="COMPLETED"),r=t||e||n,a=b.updates.find(u=>u.pinned)||b.updates[0],s=b.news.find(u=>u.pinned)||b.news[0],i=a||s,o=b.players.find(u=>u.id==="RDM001")||b.players[0],l=b.players.find(u=>u.id==="RDM003"),c=b.players.find(u=>u.id==="RDM006"),p=[o,l,c].filter(Boolean),d=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${h(r.date||"Scheduled")}${r.time?" · "+h(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${h(x(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${h(x(r.venueName||r.venue||j.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${b.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${h(x(j.motto))}</div>
      <div class="heroTicketBottom">
        <span>${h(j.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${b.loadError?`<div class="infoBanner"><span>${h(b.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${h(j.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${h($t())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${h(j.founded)}</span>
              <h1 class="heroDisplayTitle">${h(x(j.orgName))}</h1>
              <p>${h(j.locationLabel)} · Limited Overs &amp; T20</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroToolbarActions">
              <button type="button" class="heroPrimaryBtn" data-public-tab="squad">Explore Squad</button>
              <button type="button" class="heroGhostBtn" data-public-tab="matches">Match Centre</button>
            </div>
          </div>
        </div>
        ${d}
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn is-featured" data-public-tab="squad">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${ae("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Or("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${ae("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${ae("gallery")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.gallery.length}</strong>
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
          ${e||n?sc(e||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${i?h(x(i.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${i?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(i.text||""))}</p>
            ${i.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${h(i.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${a!=null&&a.url&&Ot(a.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${h(Ot(a.url))}">Open Link</button>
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
        ${p.map(u=>{const f=en(u.image),m=zt[u.id]||u.id;return`
            <button type="button" class="leaderCard" data-open-player="${h(u.id)}">
              <div class="leaderCardTop">
                <img class="${f.cls}" src="${h(f.src)}" alt="${h(u.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
                <span class="metaCode">${h(u.jersey?"#"+u.jersey:m)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${h(x(u.role))}</div>
                <div class="leaderCardTitle">${h(x(u.name))}</div>
                ${u.detail?`<div class="leaderCardSub">${h(x(u.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${Em()}
  `}function $r(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${h(e)}</span>`}function sc(t){var f,m,v,y,w,$;const e=Dt(t),n=e==="LIVE",r=x(t.matchStatus||t.status||"Match"),a=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(x).join(" · "),s=t.potm?Ql(t.potm,b.players):null,i=x(s?s.name:t.potm||""),o=s?Cn(s.image,$t()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?Qe(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),p=!!(Ct()&&t._docId&&(n||e==="UPCOMING")),d=!!(t._docId&&(e==="COMPLETED"||!n&&(t.ourScore||t.oppScore))),u=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${h(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${h(l.crrText)}${l.target>0?` · RRR ${h(l.rrrText)}`:` · ${h(l.phase)}`} · ${h(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${h(((f=l.live)==null?void 0:f.str)||((m=l.strikerRow)==null?void 0:m.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${h(((v=l.live)==null?void 0:v.nstr)||((y=l.nonStrikerRow)==null?void 0:y.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${h(((w=l.live)==null?void 0:w.bwl)||(($=l.bowlerRow)==null?void 0:$.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${Ht(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map($r).join("")}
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
      ${u}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${h(x(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?s?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${h(s.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            ${Rn(1,`Player of the Match: ${i}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${ji("Player of the Match")}
            <strong>${h(i)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${h(i)}</p>`:""}
      ${c||p||d?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${h(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-match-poster="${h(t._docId)}">Result Poster</button>`:""}
          ${p?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${h(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function Cm(){const t=k.squadQuery.trim().toLowerCase(),e=b.players.filter(n=>{const r=String(n.role||"").toUpperCase();return k.squadFilter==="ALL"||k.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||k.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||k.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${zt[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Official Roster</span>
        <h2 class="sectionTitle">RDM Squad</h2>
        <p class="sectionSub"><span class="num">${b.players.length}</span> registered players</p>
      </div>
      <button type="button" class="btnSecondary btnSm" data-compare-players="">Compare Players</button>
    </div>

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${h(k.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${k.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=zt[n.id]||n.id,a=en(n.image);return`
            <button type="button" class="playerCard" data-open-player="${h(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${h(a.src)}" alt="${h(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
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
  `}function Tm(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${t.losses} Lost`];t.ties>0&&a.push(`${t.ties} Tied`),t.noResult>0&&a.push(`${t.noResult} NR`);const s=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",i=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",p=t.highestScore?t.highestScore.display:"—",d=t.highestScore?`vs ${x(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",u=t.recentTrend,f=u.filter(P=>P.code==="W").length,m=u.filter(P=>P.code==="L").length,v=u.filter(P=>P.code==="T").length,y=u.length?`Win / Loss Trend · Last ${u.length} Match${u.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",w=u.length?`${f}W · ${m}L${v?` · ${v}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",$=t.winStreak>0?"is-hot":"is-neutral",S=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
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
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${i}%"></i></div>
        <small class="matchSummarySub">${h(s)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${h(o)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${h(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${h(p)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${h(d)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${h(y)}</span>
            <small class="matchSummarySub">${h(w)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${$}" title="Current consecutive RDM wins from latest completed matches">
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
  `}function Nm(){let t="";if(k.matchesSubTab==="fixtures"){const e=Yl(b.matches),n=Jl(b.matches),r=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],a=b.matches.filter(s=>{const i=Dt(s);return k.matchesStatusFilter==="ALL"||i===k.matchesStatusFilter});t=`
      ${Tm(e)}
      ${n?`<div style="margin-bottom:4px;">${ic(n,{compact:!1})}</div>`:""}
      ${b.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([s,i,o])=>`<button type="button" class="segTab ${k.matchesStatusFilter===s?"active":""}" data-matches-status-filter="${s}">${i} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(s=>`<article class="surfaceCard">${sc(s)}</article>`).join("")}</div>`:`<div class="emptyState">${b.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else k.matchesSubTab==="xi"?t=oc():t=lc();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([e,n])=>`<button type="button" class="segTab ${k.matchesSubTab===e?"active":""}" data-matches-sub="${e}">${n}</button>`).join("")}
    </div>
    ${t}
  `}function oc(){return b.lineups.length?`<div class="stackList">${b.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${h(x(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${h(x(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const r=b.players.find(s=>s.id===e),a=`${n+1}. ${x((r==null?void 0:r.name)||e)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${h(e)}">${h(a)}</button>`:`<div style="padding:6px 8px;">${h(a)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return h(x(((n=b.players.find(r=>r.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function lc(){return b.tournaments.length>0||b.records.length>0||b.opponents.length>0?`
    <div class="stackList">
      ${b.tournaments.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(x(e.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(x(e.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[e.season,e.position,e.venueName||e.venue].filter(Boolean).map(x).join(" · ")}</p>
          ${e.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${h(e.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${b.records.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(x(e.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(x(e.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(x(e.value||""))}${e.player?" · "+h(x(e.player)):""}</p>
        </article>
      `).join("")}
      ${b.opponents.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${h(x(e.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(e.played||0)} Played · ${Number(e.won||0)} Won · ${Number(e.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Lm(){return`
    <div class="honoursGrid">
      ${b.honours.map(t=>{const e=t.image||$t(),n=!t.image||e===$t()||e===j.logoPath||/rdm-logo/i.test(e);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${h(e)}" data-zoom-cap="${h(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${n?"is-crest":""}" src="${h(e)}" alt="${h(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}';this.classList.add('is-crest')">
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
  `}function Bm(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=b.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return k.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===k.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${k.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${h(n==="ALL"?"All Photos":x(n))}</button>`).join("")}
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
        <span class="moreQuickIcon" aria-hidden="true">${Or("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${b.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function cc(){const t=a=>{const s=String(a||"").toLowerCase();return s.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':s.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':s.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':s.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':s.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=Ot(j.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${j.captainPhoneDisplay}`,actionLabel:"Message",url:e})),b.socials.forEach(a=>{const s=Ot(a.url);if(!s||n.has(s.toLowerCase()))return;n.add(s.toLowerCase());const i=x(a.displayName||a.name||"Official Channel"),o=x(a.name||""),l=o&&o.toLowerCase()!==i.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${a.name||""} ${i}`,label:i,sub:l,actionLabel:"Open",url:s})}),`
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
  `}function Im(){const t=eo();return`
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
            <span class="moreQuickIcon" aria-hidden="true">${Or(n)}</span>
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
      ${cc()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${h(wr())}${b.otaBuild?` · OTA #${b.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${ye()?`Installed Build v${h(b.nativeVersionName||St.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates</button>
          ${t?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Dm(){const t=b.players.find(u=>u.id===k.detailPlayerId);if(!t)return`
      ${de({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Sr()}
    `;const e=en(t.image),n=b.stats.find(u=>u.playerId===t.id),r=b.availability.find(u=>u.playerId===t.id),a=zt[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).filter(u=>Ot((u==null?void 0:u.url)||u)),i=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0),o=String(t.name||"").trim().toUpperCase(),l=b.matches.filter(u=>{const f=String((u==null?void 0:u.potm)||"").trim().toUpperCase();return f&&(f===t.id.toUpperCase()||o&&f===o)}).length,c=Zl({stat:n,potmCount:l}),p=Gi(n==null?void 0:n.last5),d=`${j.websiteUrl}#player=${encodeURIComponent(t.id||"")}`;return`
    ${de({title:x(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${e.cls}" src="${h(e.src)}" alt="${h(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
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
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${h(t.id)}">${Me(t.id)?"Edit My Profile":"Player Login"}</button>`}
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
        ${i?`
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(n.matches||0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(n.runs||0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(n.highScore||0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(n.wickets||0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>Balls: ${Number(n.ballsFaced||0)}</span>
            <span>4s/6s: ${Number(n.fours||0)}/${Number(n.sixes||0)}</span>
            <span>50s/100s: ${Number(n.fifties||0)}/${Number(n.hundreds||0)}</span>
            <span>SR: ${Number(n.strikeRate||0)}</span>
            <span>Econ: ${Number(n.economy||0)}</span>
            <span>Best: ${h(n.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">No verified career statistics recorded for this player yet.</p>'}
        ${c.length?`
          <div class="rdmMilestonesStrip">
            ${c.map(u=>`<span class="rdmMilestoneTag${u.tone==="gold"?" is-gold":u.tone==="accent"?" is-brand":""}">${h(u.label)}</span>`).join("")}
          </div>
        `:""}
        ${p.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${p.map(u=>`<span class="rdmFormBadge">${h(u)}</span>`).join("")}
          </div>
        `:""}
      </section>

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${To(d,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${h(x(t.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${h(a)} · ${h(t.id)})</span>
          </div>
        </div>
      </section>

      ${s.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${s.map((u,f)=>{const m=Ot(typeof u=="string"?u:u.url),v=typeof u=="string"?`Social ${f+1}`:u.name||`Social ${f+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${h(m)}">${h(x(v))}</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${Sr()}
  `}function Om(){var r;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[k.morePage]||"Team Info";let n="";if(k.morePage==="news")n=b.news.length?`<div class="stackList">${b.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(x(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(k.morePage==="updates")n=b.updates.length?`<div class="stackList">${b.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(x(a.category||"Official Update"))}${a.date?" · "+h(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(x(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(a.text||""))}</p>
            ${a.url&&Ot(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${h(Ot(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(k.morePage==="xi")n=oc();else if(k.morePage==="records"){const s=Vi(b.players,b.stats,b.matches,b.achievements).bestPlayer,i=om(b.matches),o=lm(b.matches),l=(d,u,f)=>`
      <div class="surfaceCard">
        <span class="sectionKicker">${h(u)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${h(d)}</h3>
        ${f.length?`
          <div class="rdmBreakdownTableWrap">
            <table class="rdmBreakdownTable num">
              <thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead>
              <tbody>
                ${f.map(m=>`<tr><td><strong>${h(x(m.name))}</strong></td><td class="num">${m.played}</td><td class="num">${m.won}</td><td class="num">${m.lost}</td><td class="num"><strong>${m.winPct}%</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        `:'<p class="sectionSub" style="margin:0;">No completed matches recorded yet.</p>'}
      </div>
    `,c=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(((r=s==null?void 0:s.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${s?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${h(x(s.p.name))}</strong> · ${s.mvpPoints} MVP Pts (${s.s.runs} Runs, ${s.s.wickets} Wkts, ${s.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `,p=i.length||o.length?`
      <div class="rdmBreakdownGrid" style="margin-top:12px;">
        ${l("Opponent Breakdown","Head-to-Head Summary",i)}
        ${l("Ground Breakdown","Venue Form Summary",o)}
      </div>
    `:"";n=c+(b.records.length?`<div class="stackList">${b.records.map(d=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(x(d.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${h(x(d.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(x(d.value||""))}${d.player?" · "+h(x(d.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')+p}else if(k.morePage==="tournaments")n=lc();else if(k.morePage==="honours")n=Lm();else if(k.morePage==="socials")n=cc();else if(k.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${h($t())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${h(j.founded)} · ${h(j.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${h(x(j.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${h(j.motto)}</p>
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
    `;else{const a=eo(),s=$n(),i=s.otaBuild?` · OTA #${s.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${h(s.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${ye()?`You are running the native RDM Official Android App (v${h(s.currentVersion)}${h(i)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${s.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${h(s.latestVersion)} ready — ${h(s.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${ye()?`Installed: v${h(s.currentVersion)} (Code ${Number(s.currentCode)||St.versionCode})${h(i)}`:`Web Version: v${h(s.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${h(s.latestVersion)} (Code ${Number(s.latestCode)||St.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${kt()?s.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${h(s.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${h(s.latestVersion)})</button>`}
          <button type="button" class="${kt()&&!s.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${de({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${h(e)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${Sr()}
  `}function dc(){return`
    ${de({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${h($t())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${k.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(k.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${k.loginBusy?"disabled":""}>
            ${k.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function uc(){const t=b.players.length?b.players:[],e=t.find(i=>i.id===k.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||k.playerAuthSelectedId||"RDM001",r=en(e==null?void 0:e.image),a=zt[n]||n,s=k.playerAuthTab!=="firebase";return`
    ${de({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${h(r.src)}" alt="${h((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${h(a)} · ${h(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?h(x(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?h(x(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${s?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${s?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${s?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${s?"false":"true"}">Firebase Account</button>
        </div>

        ${k.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(k.playerLoginError)}</div>`:""}

        ${s?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(i=>{const o=zt[i.id]||i.id;return`<option value="${h(i.id)}" ${i.id===n?"selected":""}>${h(x(i.name))} · ${h(i.id)} (${h(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${k.playerLoginBusy?"disabled":""}>
              ${k.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${k.playerLoginBusy?"disabled":""}>
              ${k.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function Fm(){var v;const t=k.portalPlayerId||le();if(!t||!Me(t))return uc();const e=b.players.find(y=>y.id===t);if(!e)return`
      ${de({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=en(e.image),r=b.stats.find(y=>y.playerId===e.id),a=((v=b.availability.find(y=>y.playerId===e.id))==null?void 0:v.status)||"NOT SET",s=zt[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).map((y,w)=>typeof y=="string"?{name:`Social ${w+1}`,url:y}:{name:(y==null?void 0:y.name)||`Social ${w+1}`,url:(y==null?void 0:y.url)||""}).filter(y=>Ot(y.url));Ar(e.id)||Sn();const o=Qa(e.id),l=Za(e.id),c=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.ballsFaced)>0||Number(r.wickets)>0||Number(r.highScore)>0),p=String(e.name||"").trim().toUpperCase(),d=b.matches.filter(y=>{const w=String((y==null?void 0:y.potm)||"").trim().toUpperCase();return w&&(w===e.id.toUpperCase()||p&&w===p)}).length,u=Zl({stat:r,potmCount:d}),f=Gi(r==null?void 0:r.last5),m=`${j.websiteUrl}#player=${encodeURIComponent(e.id||"")}`;return`
    ${de({title:`${x(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${h(n.src)}" alt="${h(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(s)} · ${h(e.id)}${e.jersey?" · #"+h(e.jersey):""}</span>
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
        <div class="pinSecurityHead">
          <div>
            <span class="sectionKicker">Edit Security Lock</span>
            <h2 class="sectionTitle is-sub">4-Digit Profile Edit PIN</h2>
            <p class="sectionSub">${o?l?"Editing unlocked for this session — lock anytime.":"Locked — 4-digit PIN required before any profile edit.":"Add an extra 4-digit numeric PIN alongside your Player Password."}</p>
          </div>
          <span class="pinBadge ${o?l?"is-unlocked":"is-locked":"is-off"}">${o?l?"PIN Unlocked":"PIN Locked":"PIN Off"}</span>
        </div>
        <div class="equalBtnGrid pinSecurityActions">
          ${o?`
            <button type="button" class="btnPrimary btnSm" id="btnPortalTogglePinLock">${l?"Lock Editing":"Unlock Editing"}</button>
            <button type="button" class="btnSecondary btnSm" id="btnPortalChangePin">Change PIN</button>
            <button type="button" class="btnDanger btnSm" id="btnPortalRemovePin">Remove PIN</button>
          `:`
            <button type="button" class="btnPrimary btnSm" id="btnPortalSetupPin">Set 4-Digit Edit PIN</button>
          `}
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
          ${i.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${i.length?i.map((y,w)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(x(y.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(y.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${h(Ot(y.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${w}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
      </section>

      <section class="surfaceCard">
        <span class="sectionKicker">Verified Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Career Statistics</h2>
        ${c?`
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(r.matches||0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(r.runs||0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(r.highScore||0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(r.wickets||0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>Balls: ${Number(r.ballsFaced||0)}</span>
            <span>4s/6s: ${Number(r.fours||0)}/${Number(r.sixes||0)}</span>
            <span>50s/100s: ${Number(r.fifties||0)}/${Number(r.hundreds||0)}</span>
            <span>SR: ${Number(r.strikeRate||0)}</span>
            <span>Econ: ${Number(r.economy||0)}</span>
            <span>Best: ${h(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
        ${u.length?`
          <div class="rdmMilestonesStrip">
            ${u.map(y=>`<span class="rdmMilestoneTag${y.tone==="gold"?" is-gold":y.tone==="accent"?" is-brand":""}">${h(y.label)}</span>`).join("")}
          </div>
        `:""}
        ${f.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${f.map(y=>`<span class="rdmFormBadge">${h(y)}</span>`).join("")}
          </div>
        `:""}
      </section>

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${To(m,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${h(x(e.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${h(s)} · ${h(e.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${ac("player")}
  `}function Um(){if(!Ct())return dc();let t="";return k.adminTab==="overview"?t=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${b.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${b.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${b.news.length+b.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${b.gallery.length}</strong><span>Gallery Photos</span></div>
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
            <span class="sectionKicker">APK Admin v${h(wr())} · ${Sn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${Sn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>
    `:k.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${b.players.map(e=>{var r;const n=((r=b.availability.find(a=>a.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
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
    `:k.adminTab==="matches"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${b.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${b.matches.length?b.matches.map(e=>`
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
          <h3 class="sectionTitle is-sub">Playing XI (${b.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${b.lineups.length?b.lineups.map(e=>`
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
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${b.tournaments.length+b.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...b.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...b.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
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
        ${[...b.news.map(e=>({...e,_col:"News"})),...b.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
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
          <h3 class="sectionTitle is-sub">Team Honours (${b.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${b.honours.length?b.honours.map(e=>{const n=e.image||$t(),r=!e.image||n===$t()||n===j.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(n)}" alt="${h(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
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
          <h3 class="sectionTitle is-sub">Gallery Photos (${b.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${b.gallery.length?b.gallery.map(e=>`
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
        ${b.socials.map(e=>`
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
            <p class="sectionSub">Latest APK: v${h(wr())} (Code ${h(String(b.appVersionCode||St.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${de({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${k.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${ac("admin")}
  `}function qm(){let t="";return k.publicTab==="home"?t=Rm():k.publicTab==="squad"?t=Cm():k.publicTab==="matches"?t=Nm():k.publicTab==="gallery"?t=Bm():t=Im(),`
    ${de({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Sr()}
    ${Mm()}
  `}function Hm(){const t=typeof navigator<"u"&&navigator.onLine===!1,e=ba();if(!t&&e<=0)return null;const n=document.createElement("div");n.className=`offlineSyncBar${t?" is-offline":""}`;const r=t?e>0?`Offline Mode · ${e} pending change${e===1?"":"s"} queued`:"Offline Mode · Using cached team records":`Pending Cloud Sync (${e})`;n.innerHTML=`<span>${h(r)}</span>${!t&&e>0?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>':""}`;const a=n.querySelector("#btnApkOfflineSyncNow");return a==null||a.addEventListener("click",async()=>{a.disabled=!0,a.textContent="Syncing…";const s=await di();s.remaining===0?T(s.synced>0?`Synced ${s.synced} queued update${s.synced===1?"":"s"}`:"All data up to date"):T(`${s.remaining} update${s.remaining===1?"":"s"} still waiting`),K()}),n}function K(){const t=document.getElementById("appViewport");if(!t)return;let e="";k.screen==="playerDetail"?e=Dm():k.screen==="subpage"?e=Om():k.screen==="playerPortal"?e=Fm():k.screen==="playerAuth"?e=uc():k.screen==="portalAuth"?e=dc():k.screen==="admin"?e=Um():e=qm(),t.innerHTML=e+_m();const n=t.querySelector(".tabContent");if(n){const r=Hm();r&&n.prepend(r)}if(Wm(),Pn(t),k.screen==="public"&&k.publicTab==="matches"&&k.matchesSubTab==="fixtures"){const r=document.getElementById("androidMatchTrendWrap");r&&sm(r,Yl(b.matches))}}function Wm(){var l,c,p,d,u,f,m,v,y,w,$,S,P,A,C,q,_,E,B,H,M,I,Z,R,L,D,at,lt;const t=g=>document.getElementById(g);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{rc()||yt({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{re(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",g=>{g.target.id==="drawerOverlay"&&re(!1)}),e&&n){let g=0,F=0,O=!1;n.addEventListener("touchstart",z=>{!k.drawerOpen||z.touches.length!==1||(g=z.touches[0].clientX,F=0,O=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",z=>{if(!O||z.touches.length!==1)return;const et=z.touches[0].clientX-g;F=Math.min(0,et),n.style.transform=`translateX(${F}px)`},{passive:!0});const tt=()=>{O&&(O=!1,e.classList.remove("dragging"),n.style.transform="",F<=-68&&re(!1))};n.addEventListener("touchend",tt,{passive:!0}),n.addEventListener("touchcancel",tt,{passive:!0})}const r=async()=>{const g=await bn();Do({perms:g,alerts:Bn(),isNative:kt(),onAllowAll:async()=>{on();const F=await ca();return await oo(),F},onOpenAppSettings:()=>so(),onOpenInstallSettings:()=>Ya(),onMarkAllRead:()=>{xo(),refreshAlertButtonDot()},onClearAlerts:()=>{Ao(),refreshAlertButtonDot()},onOpenAlertTarget:F=>yt(F)})};(p=t("btnOpenAlerts"))==null||p.addEventListener("click",()=>{r()}),(d=t("btnPickTheme"))==null||d.addEventListener("click",()=>{Yr({currentTheme:k.theme,onSelectTheme:un})}),document.querySelectorAll("[data-pick-theme]").forEach(g=>{g.addEventListener("click",()=>{Yr({currentTheme:k.theme,onSelectTheme:un})})}),(u=t("btnDrawerTheme"))==null||u.addEventListener("click",()=>{re(!1),Yr({currentTheme:k.theme,onSelectTheme:un})}),document.querySelectorAll("[data-quick-theme]").forEach(g=>{g.addEventListener("click",()=>un(g.dataset.quickTheme))}),(f=t("btnBrandHome"))==null||f.addEventListener("click",()=>{yt({screen:"public",publicTab:"home"})}),(m=t("btnPortalPublicView"))==null||m.addEventListener("click",()=>{yt({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(g=>{g.addEventListener("click",()=>{yt({screen:"public",publicTab:"home"})})});const a=(g=null)=>{var O;re(!1);const F=le();if(g){if(Me(g)){k.portalMode="player",k.portalPlayerId=g,yt({screen:"playerPortal"});return}k.playerLoginError="",k.playerAuthSelectedId=g,yt({screen:"playerAuth",playerAuthSelectedId:g});return}if(F&&Me(F)){k.portalMode="player",k.portalPlayerId=F,yt({screen:"playerPortal"});return}k.playerLoginError="",k.playerAuthSelectedId=k.playerAuthSelectedId||((O=b.players[0])==null?void 0:O.id)||"RDM001",yt({screen:"playerAuth",playerAuthSelectedId:k.playerAuthSelectedId})};(v=t("btnOpenPlayerPortal"))==null||v.addEventListener("click",()=>a()),(y=t("btnFooterPlayerPortal"))==null||y.addEventListener("click",()=>a()),(w=t("btnDetailPlayerPortal"))==null||w.addEventListener("click",()=>{var F;const g=((F=t("btnDetailPlayerPortal"))==null?void 0:F.dataset.detailLoginPlayer)||k.detailPlayerId;a(g)});const s=()=>{re(!1),yt({screen:Ct()?"admin":"portalAuth",adminTab:"overview"})};($=t("btnOpenAdminPortal"))==null||$.addEventListener("click",s),(S=t("btnFooterAdminPortal"))==null||S.addEventListener("click",s),(P=t("btnDownloadLatestApk"))==null||P.addEventListener("click",()=>{const g=$n();if(kt()){bc(g);return}ao(g.apkUrl||vr()),T(`Downloading RDM Official APK v${g.latestVersion}...`)}),(A=t("btnCheckAppUpdate"))==null||A.addEventListener("click",async()=>{var F;T("Checking for latest update...");const g=await ya();if(K(),(F=g==null?void 0:g.otaResult)!=null&&F.updated){T(`App updated silently to OTA v${g.otaResult.otaVersion||""}`);return}await pn(!0)}),(C=t("btnRetrySync"))==null||C.addEventListener("click",async()=>{await Rt(),K()}),(q=t("btnInstallWebApp"))==null||q.addEventListener("click",async()=>{await Oc()&&(K(),T("App installed"))});const i=()=>{Ge({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await yo(),k.drawerOpen=!1,k.portalMode="public",k.portalPlayerId=null,k.screen==="playerPortal"?yt({screen:"playerAuth"},{replace:!0}):K(),T("Player profile locked")}})};(_=t("btnPlayerLogout"))==null||_.addEventListener("click",i),(E=t("btnMorePlayerLogout"))==null||E.addEventListener("click",i),(B=t("btnLogout"))==null||B.addEventListener("click",()=>{Ge({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const g=k.portalMode==="admin";await go(),k.drawerOpen=!1,k.portalMode="public",k.portalPlayerId=null,g?yt({screen:"portalAuth"},{replace:!0}):k.screen==="admin"?yt({screen:"public",publicTab:"home"},{replace:!0}):K(),T("Signed out")}})}),(H=t("btnTogglePw"))==null||H.addEventListener("click",()=>{const g=t("loginPassword"),F=t("btnTogglePw");if(!g||!F)return;const O=g.type==="password";g.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(M=t("rdmPortalAuthForm"))==null||M.addEventListener("submit",async g=>{var O;g.preventDefault();const F=((O=t("loginPassword"))==null?void 0:O.value)||"";k.loginBusy=!0,k.loginError="",K();try{const tt=await Pd(F);k.loginBusy=!1,T(tt.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),yt({screen:"admin",adminTab:"overview"},{replace:!0})}catch(tt){k.loginBusy=!1;const z=String((tt==null?void 0:tt.code)||(tt==null?void 0:tt.message)||"");z==="INVALID_ADMIN_PASSWORD"||z==="PASSWORD_REQUIRED"?k.loginError="Incorrect Admin password. Please enter the correct password.":k.loginError="Unable to unlock Admin Panel. Please try again.",K()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(g=>{g.addEventListener("click",()=>{k.playerAuthTab=g.dataset.playerAuthTab==="firebase"?"firebase":"password",k.playerLoginError="",K()})}),(I=t("playerLoginSelect"))==null||I.addEventListener("change",g=>{const F=String(g.target.value||"RDM001").toUpperCase();k.playerAuthSelectedId=F,k.playerLoginError="";const O=b.players.find(tt=>tt.id===F);if(O){const tt=en(O.image),z=t("playerLoginAvatar");z&&(z.src=tt.src,z.className=tt.cls,z.alt=O.name);const et=t("playerLoginMeta");et&&(et.textContent=`${zt[O.id]||O.id} · ${O.id}`);const W=t("playerLoginTitle");W&&(W.textContent=x(O.name));const nt=t("playerLoginRole");nt&&(nt.textContent=x(O.role))}}),(Z=t("btnTogglePlayerPw"))==null||Z.addEventListener("click",()=>{const g=t("playerLoginPassword"),F=t("btnTogglePlayerPw");if(!g||!F)return;const O=g.type==="password";g.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(R=t("btnTogglePlayerFbPw"))==null||R.addEventListener("click",()=>{const g=t("playerFbPassword"),F=t("btnTogglePlayerFbPw");if(!g||!F)return;const O=g.type==="password";g.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(L=t("btnPlayerForgotPw"))==null||L.addEventListener("click",()=>{var F,O;const g=((O=(F=t("playerFbEmail"))==null?void 0:F.value)==null?void 0:O.trim())||"";ze({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:g,required:!0}],submitLabel:"Send Reset Link",onSubmit:async tt=>{await Ed(tt.email),T("Password reset email sent")}})}),(D=t("rdmPlayerPasswordForm"))==null||D.addEventListener("submit",async g=>{var tt,z;g.preventDefault();const F=((tt=t("playerLoginSelect"))==null?void 0:tt.value)||k.playerAuthSelectedId||"RDM001",O=((z=t("playerLoginPassword"))==null?void 0:z.value)||"";k.playerAuthSelectedId=F,k.playerLoginBusy=!0,k.playerLoginError="",K();try{const et=await xd(F,O);k.playerLoginBusy=!1,k.portalMode="player",k.portalPlayerId=et.playerId;const W=b.players.find(nt=>nt.id===et.playerId);T(`${x((W==null?void 0:W.name)||et.playerId)} profile unlocked`),yt({screen:"playerPortal"},{replace:!0})}catch(et){k.playerLoginBusy=!1;const W=String((et==null?void 0:et.code)||(et==null?void 0:et.message)||"");if(W==="INVALID_PLAYER_PASSWORD"||W==="PASSWORD_REQUIRED"){const nt=b.players.find(X=>X.id===F);k.playerLoginError=`Incorrect password for ${x((nt==null?void 0:nt.name)||F)}. Please try again.`}else k.playerLoginError="Unable to unlock player profile. Please try again.";K()}}),(at=t("rdmPlayerFirebaseForm"))==null||at.addEventListener("submit",async g=>{var tt,z,et;g.preventDefault();const F=((z=(tt=t("playerFbEmail"))==null?void 0:tt.value)==null?void 0:z.trim())||"",O=((et=t("playerFbPassword"))==null?void 0:et.value)||"";k.playerLoginBusy=!0,k.playerLoginError="",K();try{const W=await _d(F,O);k.playerLoginBusy=!1,k.portalMode="player",k.portalPlayerId=W.playerId;const nt=b.players.find(X=>X.id===W.playerId);T(`Signed in as ${x((nt==null?void 0:nt.name)||W.playerId)}`),yt({screen:"playerPortal"},{replace:!0})}catch(W){k.playerLoginBusy=!1;const nt=String((W==null?void 0:W.message)||(W==null?void 0:W.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(nt)?k.playerLoginError="Invalid email or password. Please check your credentials.":k.playerLoginError=nt||"Unable to sign in with Firebase account.",K()}}),Vm(),document.querySelectorAll("[data-public-tab]").forEach(g=>{g.addEventListener("click",()=>{yt({screen:"public",publicTab:g.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(g=>{g.addEventListener("click",()=>{if(g.dataset.openSubpage==="alerts"){re(!1),r();return}yt({screen:"subpage",morePage:g.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(g=>{g.addEventListener("click",()=>{g.dataset.openPlayer&&yt({screen:"playerDetail",detailPlayerId:g.dataset.openPlayer})}),g.tagName!=="BUTTON"&&g.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&g.dataset.openPlayer&&(F.preventDefault(),yt({screen:"playerDetail",detailPlayerId:g.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(g=>{g.addEventListener("click",()=>{zm(g.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(g=>{g.addEventListener("click",()=>{mc(g.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(g=>{g.addEventListener("click",()=>{Xi(g.dataset.openLiveScorer||"")})}),document.querySelectorAll("[data-match-poster]").forEach(g=>{g.addEventListener("click",async()=>{const F=b.matches.find(O=>O._docId===g.dataset.matchPoster);if(F)try{await ui({match:F,liveState:Dr(F),brandLogo:$t()})}catch{T("Unable to export match poster")}})}),(lt=t("btnDownloadDetailCard"))==null||lt.addEventListener("click",async()=>{var F;const g=b.players.find(O=>O.id===k.detailPlayerId);if(g)try{const O=b.stats.find(W=>W.playerId===g.id)||null,tt=((F=b.availability.find(W=>W.playerId===g.id))==null?void 0:F.status)||"",z=String(g.name||"").trim().toUpperCase(),et=b.matches.filter(W=>{const nt=String((W==null?void 0:W.potm)||"").trim().toUpperCase();return nt&&(nt===g.id.toUpperCase()||z&&nt===z)}).length;await Bo({player:g,stat:O,availability:tt,potmCount:et,brandLogo:$t()})}catch{T("Unable to export profile card")}});const o=t("squadSearchInput");o&&o.addEventListener("input",g=>{const F=g.target.selectionStart;k.squadQuery=g.target.value,K();const O=document.getElementById("squadSearchInput");if(O){O.focus();try{O.setSelectionRange(F,F)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(g=>{g.addEventListener("click",()=>{k.squadFilter=g.dataset.squadFilter,K()})}),document.querySelectorAll("[data-matches-sub]").forEach(g=>{g.addEventListener("click",()=>{k.matchesSubTab=g.dataset.matchesSub,K()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(g=>{g.addEventListener("click",()=>{k.matchesStatusFilter=g.dataset.matchesStatusFilter||"ALL",K()})}),document.querySelectorAll("[data-gallery-album]").forEach(g=>{g.addEventListener("click",()=>{k.galleryAlbum=g.dataset.galleryAlbum,K()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(g=>{g.addEventListener("click",()=>{const O=b.gallery.filter(tt=>{const z=String(tt.album||"MEMORIES").toUpperCase();return k.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(z):z===k.galleryAlbum})[Number(g.dataset.zoomGallery)];O!=null&&O.image&&ps(O.image,x(O.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(g=>{g.addEventListener("click",()=>ps(g.dataset.zoomSrc,g.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(g=>{g.addEventListener("click",()=>Xa(g.dataset.extUrl))}),jm()}function me(t){ze({title:`Connect Sync · ${x(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await oi(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await yo(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);K(),T("Cloud sync connected")}})}function Vm(){var o,l,c,p,d,u,f,m,v,y,w,$;const t=k.portalPlayerId||le();if(k.screen!=="playerPortal"||!t||!Me(t))return;const e=b.players.find(S=>S.id===t);if(!e)return;const n=S=>document.getElementById(S),r=()=>li(e.id)?!0:(me(e),!1),a=S=>{su({player:e,mode:S,cloudSyncDefault:dd(e.id),verifyPassword:Ad,onSavePinCloud:Cd,onChanged:()=>K()})},s=S=>{if(!sd(e.id))return S();iu({player:e,biometricAvailable:k.biometricAvailable,onBiometricUnlock:async()=>(await Yc({title:"Unlock Profile Editing",subtitle:`${x(e.name)} · Verify Biometrics`}),pd(e.id),K(),!0),onUnlocked:()=>{K(),S()},onOpenPasswordReset:()=>a("reset")})};(o=n("btnPlayerPortalVerify"))==null||o.addEventListener("click",()=>me(e)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>a("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>a("change")),(p=n("btnPortalRemovePin"))==null||p.addEventListener("click",()=>a("remove")),(d=n("btnPortalTogglePinLock"))==null||d.addEventListener("click",()=>{Za(e.id)?(od(e.id),K(),T("Profile editing locked with 4-digit PIN")):s(()=>{})}),(u=n("btnDownloadPortalCard"))==null||u.addEventListener("click",async()=>{var S;try{const P=b.stats.find(_=>_.playerId===e.id)||null,A=((S=b.availability.find(_=>_.playerId===e.id))==null?void 0:S.status)||"",C=String(e.name||"").trim().toUpperCase(),q=b.matches.filter(_=>{const E=String((_==null?void 0:_.potm)||"").trim().toUpperCase();return E&&(E===e.id.toUpperCase()||C&&E===C)}).length;await Bo({player:e,stat:P,availability:A,potmCount:q,brandLogo:$t()})}catch{T("Unable to export profile card")}}),(f=n("btnPortalPhoto"))==null||f.addEventListener("click",()=>{r()&&s(()=>{ru({onSaveDataUrl:async S=>{try{await rn(e.id,{image:S}),K(),T("Profile photo updated live")}catch(P){if(Bt(P)){me(e);return}throw P}}})})}),(m=n("btnPortalResetPhoto"))==null||m.addEventListener("click",()=>{r()&&s(()=>{Ge({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await rn(e.id,{image:""}),K(),T("Photo reset to RDM logo")},onPermissionDenied:()=>me(e)})})}),(v=n("btnPortalEditProfile"))==null||v.addEventListener("click",()=>{r()&&s(()=>{let S=null;ze({title:`Edit ${x(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async P=>{S={jersey:P.jersey,nick:P.nick,bio:P.bio},await rn(e.id,S),K(),T("Profile updated live")},onPermissionDenied:()=>me(e)})})});const i=S=>{r()&&s(async()=>{try{await wo(e.id,S),K(),T(`Availability: ${S}`)}catch(P){if(Bt(P)){me(e);return}T((P==null?void 0:P.message)||"Failed to save availability")}})};(y=n("btnPortalAvailYes"))==null||y.addEventListener("click",()=>i("AVAILABLE")),(w=n("btnPortalAvailNo"))==null||w.addEventListener("click",()=>i("UNAVAILABLE")),($=n("btnPortalAddSocial"))==null||$.addEventListener("click",()=>{r()&&s(()=>{const S=Array.isArray(e.socials)?e.socials:[];if(S.length>=3)return T("Maximum 3 social links allowed");ze({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async P=>{const A=Ot(P.url);if(!A)throw new Error("Valid https:// link required");const C=[...S,{name:P.name,url:A}].slice(0,3);await rn(e.id,{socials:C}),K(),T("Social link added live")},onPermissionDenied:()=>me(e)})})}),document.querySelectorAll("[data-portal-ext]").forEach(S=>{S.addEventListener("click",()=>Xa(S.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(S=>{S.addEventListener("click",()=>{r()&&s(()=>{const P=Number(S.dataset.portalDelSocial),A=Array.isArray(e.socials)?[...e.socials]:[];A.splice(P,1),Ge({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await rn(e.id,{socials:A}),K(),T("Social link removed")},onPermissionDenied:()=>me(e)})})})})}function jm(){var t;Ct()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{yt({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>Gm(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=b.players.find(r=>r.id===e.dataset.adminEditPlayer);n&&Pt({title:`Edit ${x(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const a={...r};r.photo&&(a.image=await Pe(r.photo,700,.74)),await Td(n.id,a),K(),T("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,r=b.players.find(s=>s.id===n),a=async()=>{await Dd(n),K(),T("Player removed")};Ge({title:"Remove Player",message:`Remove ${x((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:a,onPermissionDenied:()=>oe(a)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{oe()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,r=b.players.find(s=>s.id===n),a=b.stats.find(s=>s.playerId===n)||{};Pt({title:`Stats · ${x((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:a.matches||0},{name:"runs",label:"Runs",type:"number",value:a.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:a.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:a.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:a.wickets||0},{name:"fours",label:"Fours",type:"number",value:a.fours||0},{name:"sixes",label:"Sixes",type:"number",value:a.sixes||0},{name:"fifties",label:"50s",type:"number",value:a.fifties||0},{name:"hundreds",label:"100s",type:"number",value:a.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:a.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:a.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:a.economy||0},{name:"bestBowling",label:"Best Bowling",value:a.bestBowling||""},{name:"season",label:"Season",value:a.season||"2027"}],onSubmit:async s=>{const i=o=>Number(o||0)||0;await xt("PlayerStats",n,{playerId:n,matches:i(s.matches),runs:i(s.runs),ballsFaced:i(s.ballsFaced),highScore:i(s.highScore),wickets:i(s.wickets),fours:i(s.fours),sixes:i(s.sixes),fifties:i(s.fifties),hundreds:i(s.hundreds),runOuts:i(s.runOuts),strikeRate:i(s.strikeRate),economy:i(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),K(),T("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var a;const n=e.dataset.adminAvail,r=((a=b.availability.find(s=>s.playerId===n))==null?void 0:a.status)||"AVAILABLE";Pt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await wo(n,s.status),K(),T("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=b.matches.find(r=>r._docId===e.dataset.adminEditMatch);n&&fc(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=b.lineups.find(r=>r._docId===e.dataset.adminEditLineup);n&&pc(n)})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",s=r>0?n.slice(r+1):"";if(a==="Tournaments"){const i=b.tournaments.find(o=>o._docId===s);if(!i)return;Pt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:i.name||"",required:!0},{name:"season",label:"Season / Year",value:i.season||""},{name:"status",label:"Status",type:"select",value:i.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:i.position||""},{name:"venueName",label:"Venue",value:i.venueName||i.venue||""}],onSubmit:async o=>{await xt("Tournaments",i._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:i.createdMs||Date.now()}),K(),T("Tournament updated")}})}else if(a==="TeamRecords"){const i=b.records.find(o=>o._docId===s);if(!i)return;Pt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:i.title||"",required:!0},{name:"value",label:"Record Value",value:i.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:i.player||""},{name:"season",label:"Season / Year",value:i.season||""}],onSubmit:async o=>{await xt("TeamRecords",i._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:i.createdMs||Date.now()}),K(),T("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",s=r>0?n.slice(r+1):"";if(a==="News"){const i=b.news.find(o=>o._docId===s);if(!i)return;Pt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!i.pinned}],onSubmit:async o=>{await xt("News",i._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:i.createdMs||Date.now()}),K(),T("News updated")}})}else if(a==="Updates"){const i=b.updates.find(o=>o._docId===s);if(!i)return;Pt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:i.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:i.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!i.pinned}],onSubmit:async o=>{await xt("Updates",i._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:i.date||new Date().toISOString().slice(0,10),createdMs:i.createdMs||Date.now()}),K(),T("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=b.honours.find(r=>r._docId===e.dataset.adminEditHonour);n&&Pt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await Pe(r.photo,900,.78):n.image||j.logoPath;await xt("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:a,order:n.order||99}),K(),T("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=b.gallery.find(r=>r._docId===e.dataset.adminEditGallery);n&&Pt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await Pe(r.photo,960,.72):n.image;await xt("Gallery",n._docId,{image:a,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),K(),T("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=b.socials.find(r=>r._docId===e.dataset.adminEditSocial);n&&Pt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await xt("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),K(),T("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),r=n[0]||"",a=n[1]||"",s=n[2]||"0";if(!r||!a)return;const i=async()=>{await Od(r,a,s==="1"),K(),T(s==="1"?"Pinned to Home":"Unpinned")};try{await i()}catch(o){if(Bt(o)){oe(i);return}T((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",s=r>0?n.slice(r+1):"";if(!a||!s){T("Invalid record identifier");return}const i=async()=>{await Id(a,s),K(),T("Deleted")};Ge({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:i,onPermissionDenied:()=>oe(i)})})}))}function oe(t){ze({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await Md(e.email,e.password),typeof t=="function"?await t():(K(),T("Firebase Cloud Sync connected"))}})}function Pt(t){let e=null;ze({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>oe(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function pc(t=null){const e=new Map((b.availability||[]).map(p=>[p.playerId,String(p.status||"").toUpperCase()])),n=p=>{const d=e.get(p)||"";return d==="AVAILABLE"?0:d==="UNAVAILABLE"?2:1},r=[...b.players].sort((p,d)=>{const u=n(p.id)-n(d.id);return u!==0?u:Number(p.order||999)-Number(d.order||999)}),a=new Set(Array.isArray(t==null?void 0:t.players)?t.players:[]),s=new Set(Array.isArray(t==null?void 0:t.subs)?t.subs.filter(p=>!a.has(p)):[]);!t&&!a.size&&(r.filter(p=>e.get(p.id)!=="UNAVAILABLE").slice(0,11).forEach(p=>a.add(p.id)),r.filter(p=>!a.has(p.id)&&e.get(p.id)!=="UNAVAILABLE").slice(0,4).forEach(p=>s.add(p.id)));let i=(t==null?void 0:t.title)||"Playing XI",o=(t==null?void 0:t.match)||"",l=!1;const c=()=>`
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${h(i)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${h(o)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${a.size}/11 · Subs: ${s.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${r.map(p=>{const d=e.get(p.id)||"NOT SET",u=a.has(p.id),f=s.has(p.id),m=d==="AVAILABLE"?"Available":d==="UNAVAILABLE"?"Unavailable":"Not Set";return`
            <div class="rdmSmartXiRow${u?" is-xi":f?" is-sub":""}">
              <div class="rdmSmartXiInfo">
                <strong>${h(x(p.name))} <span style="font-weight:500;color:var(--ink-muted);">(${h(p.id)})</span></strong>
                <small>${h(x(p.role))} · ${h(m)}</small>
              </div>
              <div class="rdmSmartXiPicks">
                <button type="button" class="rdmXiToggleBtn${u?" is-active":""}" data-smart-xi="${h(p.id)}">XI</button>
                <button type="button" class="rdmXiToggleBtn${f?" is-sub-active":""}" data-smart-sub="${h(p.id)}">Sub</button>
              </div>
            </div>
          `}).join("")}
      </div>
      <div class="equalBtnGrid" style="margin-top:8px;">
        <button type="button" class="btnPrimary btnSm" id="btnSmartXiSave">${t?"Update Playing XI":"Publish Playing XI"}</button>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiCancel">Cancel</button>
      </div>
    </div>
  `;Mr({title:t?"Smart Playing XI · Edit":"Smart Playing XI Selector",subtitle:"Players sorted by Match Availability — pick 11 XI + up to 4 Subs",wide:!0,bodyHtml:c(),onReady:(p,d)=>{const u=p.querySelector(".customSheetBody"),f=()=>{var v,y;i=((v=u.querySelector("#smartXiTitle"))==null?void 0:v.value)??i,o=((y=u.querySelector("#smartXiMatch"))==null?void 0:y.value)??o,u.innerHTML=c(),m()},m=()=>{var v,y,w;(v=u.querySelector("#btnSmartXiAutoFill"))==null||v.addEventListener("click",()=>{a.clear(),s.clear(),r.filter($=>e.get($.id)!=="UNAVAILABLE").slice(0,11).forEach($=>a.add($.id)),r.filter($=>!a.has($.id)&&e.get($.id)!=="UNAVAILABLE").slice(0,4).forEach($=>s.add($.id)),f()}),u.querySelectorAll("[data-smart-xi]").forEach($=>{$.addEventListener("click",()=>{const S=$.dataset.smartXi;if(a.has(S))a.delete(S);else{if(a.size>=11){T("Playing XI already has 11 players");return}s.delete(S),a.add(S)}f()})}),u.querySelectorAll("[data-smart-sub]").forEach($=>{$.addEventListener("click",()=>{const S=$.dataset.smartSub;if(s.has(S))s.delete(S);else{if(s.size>=4){T("Maximum 4 substitutes allowed");return}a.delete(S),s.add(S)}f()})}),(y=u.querySelector("#btnSmartXiCancel"))==null||y.addEventListener("click",d),(w=u.querySelector("#btnSmartXiSave"))==null||w.addEventListener("click",async()=>{var C,q;if(l)return;const $=String(((C=u.querySelector("#smartXiTitle"))==null?void 0:C.value)||"Playing XI").trim()||"Playing XI",S=String(((q=u.querySelector("#smartXiMatch"))==null?void 0:q.value)||"").trim(),P=r.map(_=>_.id).filter(_=>a.has(_)).slice(0,11),A=r.map(_=>_.id).filter(_=>s.has(_)&&!P.includes(_)).slice(0,4);if(P.length!==11){T(`Select 11 players for Playing XI (${P.length}/11 selected)`);return}l=!0;try{await xt("PlayingXI",(t==null?void 0:t._docId)||null,{title:$,match:S,players:P,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),d(),K(),T(t?"Playing XI updated":"Playing XI published")}catch(_){Bt(_)?oe(async()=>{await xt("PlayingXI",(t==null?void 0:t._docId)||null,{title:$,match:S,players:P,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),d(),K(),T(t?"Playing XI updated":"Playing XI published")}):T((_==null?void 0:_.message)||"Unable to save Playing XI")}finally{l=!1}})};m()}})}function fc(t=null){Pt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await xt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),K(),T("Match saved")}})}function Gm(t){if(t==="liveScorer")return Xi("");if(t==="addMatch")return fc(null);if(t==="addNews")return Pt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await xt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),K(),T("News added")}});if(t==="addUpdate")return Pt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await xt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),K(),T("Update saved")}});if(t==="addGallery")return Pt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await Pe(e.photo,960,.72);await xt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),K(),T("Photo uploaded")}});if(t==="addPlayer"){const e=b.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return Pt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await Pe(r.photo,700,.74):"",s=Date.now();await xt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,socials:[],order:b.players.length+1,active:!0,createdMs:s,updatedMs:s}),K(),T("Player added")}})}if(t==="addLineup")return pc(null);if(t==="addHonour")return Pt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await Pe(e.photo,900,.78):j.logoPath;await xt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:b.honours.length+1}),K(),T("Honour saved")}});if(t==="addTournament")return Pt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await xt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),K(),T("Tournament added")}});if(t==="addRecord")return Pt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await xt("TeamRecords",null,{...e,createdMs:Date.now()}),K(),T("Record saved")}});if(t==="editAppConfig")return Pt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:wr(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(b.appVersionCode||St.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:b.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:vr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Am()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!b.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await Pe(e.logoPhoto,600,.8):"";await Nd({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),K(),T("APK update settings synced to all devices")}});if(t==="addSocial")return Pt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await xt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:b.socials.length+1}),K(),T("Social channel added")}})}function zm(t=""){const n=Vi(b.players,b.stats,b.matches,b.achievements).ranked;if(!n.length){T("No squad players available to compare");return}let r=t&&n.some(i=>i.p.id===t)?t:n[0].p.id,a=(n.find(i=>i.p.id!==r)||n[0]).p.id;const s=()=>{const i=n.find(f=>f.p.id===r)||n[0],o=n.find(f=>f.p.id===a)||n[Math.min(1,n.length-1)]||i,l=Cn(i.p.image,$t()),c=Cn(o.p.image,$t()),p=f=>n.map(m=>`
      <option value="${h(m.p.id)}" ${m.p.id===f?"selected":""}>${h(x(m.p.name))} (${h(zt[m.p.id]||m.p.id)})</option>
    `).join(""),u=[["MVP Points",i.mvpPoints,o.mvpPoints,"high"],["Matches",i.s.matches,o.s.matches,"high"],["Runs",i.s.runs,o.s.runs,"high"],["Balls Faced",i.s.ballsFaced||0,o.s.ballsFaced||0,"high"],["High Score",i.s.highScore,o.s.highScore,"high"],["Wickets",i.s.wickets,o.s.wickets,"high"],["4s / 6s",`${i.s.fours}/${i.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",i.s.fours+i.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${i.s.fifties}/${i.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",i.s.fifties+i.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",i.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",i.s.economy||"—",o.s.economy||"—",i.s.economy>0&&o.s.economy>0?"low":"none",i.s.economy||0,o.s.economy||0],["Best Bowling",i.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",i.potmCount,o.potmCount,"high"]].map(([f,m,v,y,w,$])=>{const S=Number(w!==void 0?w:m),P=Number($!==void 0?$:v);let A=!1,C=!1;return y==="high"||y==="none"&&w!==void 0?S>P?A=!0:P>S&&(C=!0):y==="low"&&S>0&&P>0&&(S<P?A=!0:P<S&&(C=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${A?" is-leader":""}">${h(String(m))}</div>
          <div class="compareMetricLabel">${h(f)}</div>
          <div class="compareVal num${C?" is-leader":""}">${h(String(v))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${p(i.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${p(o.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${h(l.src)}" alt="${h(i.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            ${i.potmCount>0?Rn(i.potmCount,`${i.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(x(i.p.name))}</strong>
            <span>${h(x(i.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${h(c.src)}" alt="${h(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${j.logoPath}'">
            ${o.potmCount>0?Rn(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(x(o.p.name))}</strong>
            <span>${h(x(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${u}</div>
    `};Mr({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:s(),onReady:i=>{const o=i.querySelector(".customSheetBody"),l=()=>{var c,p;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",d=>{r=d.target.value,o.innerHTML=s(),l()}),(p=o.querySelector("#cmpSelectB"))==null||p.addEventListener("change",d=>{a=d.target.value,o.innerHTML=s(),l()})};l()}})}const Wa="RDM_SCORER_UNDO_";function sa(t){if(!t)return[];try{const e=localStorage.getItem(`${Wa}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Ks(t,e){if(t)try{localStorage.setItem(`${Wa}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${Wa}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function Xs(t){var n,r,a,s;const e=new Set;return b.players.forEach(i=>{i!=null&&i.name&&e.add(x(i.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((s=t==null?void 0:t.bw)==null?void 0:s.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),[...e].map(i=>`<option value="${h(i)}">`).join("")}function Km(t,e=new Set){var s,i,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),a=c=>{const p=String(c||"").trim();if(!p)return;const d=p.toLowerCase();r.has(d)||(r.add(d),n.push(p))};return b.players.forEach(c=>a(x((c==null?void 0:c.name)||""))),(((s=t==null?void 0:t.bt)==null?void 0:s.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((i=t==null?void 0:t.bt)==null?void 0:i.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function hc(t,e){const n=$m(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${x(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),T("Scorecard summary copied to share!")}catch{T("Unable to copy scorecard")}}function mc(t){const e=()=>b.matches.find(i=>i._docId===t),n=e();if(!n){T("Match not found");return}let r="strategy",a="ALL";const s=i=>{const l=Dt(i)==="LIVE",c=x(i.opponent||"Opponent"),p=Qe(i),d=p.rSide.x.wd+p.rSide.x.nb+p.rSide.x.b+p.rSide.x.lb+(p.rSide.x.p||0),u=p.oSide.x.wd+p.oSide.x.nb+p.oSide.x.b+p.oSide.x.lb+(p.oSide.x.p||0),f=dm(i.partnerships||""),m=(w,$,S,P)=>!w||!w.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h($)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${w.map(A=>{var _;const C=A.b>0?(A.r/A.b*100).toFixed(1):"0.0",q=l&&((_=p.live)==null?void 0:_.str)&&A.n.toLowerCase()===p.live.str.toLowerCase();return`<tr><td><strong>${h(A.n)}${q?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${h(A.out||"not out")}</div></td><td><strong>${A.r}</strong></td><td>${A.b}</td><td>${A.f4}</td><td>${A.f6}</td><td>${C}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${P} (Wd ${S.wd}, Nb ${S.nb}, B ${S.b}, Lb ${S.lb}${S.p?`, Pen ${S.p}`:""})</div>
        </div>
      `,v=(w,$)=>!w||!w.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h($)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${w.map(S=>{const P=S.b>0?(S.r/(S.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${h(S.n)}</strong></td><td>${Ht(S.b)}</td><td>${S.m}</td><td>${S.r}</td><td><strong>${S.w}</strong></td><td>${P}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let y="";if(r==="strategy"){const w=p.lastCompletedOver;y=`
        <div class="liveStrategyBanner ${p.tone==="win"?"is-win":p.tone==="loss"?"is-loss":""}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${h(p.equation)}</div>
          <div class="liveStrategyVerdict">${h(p.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${p.rdmMomentumPct}%</span>
            <span>Match Momentum · ${h(p.phase)}</span>
            <span>${h(c)} ${p.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${p.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${p.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${h(p.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${h(p.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${p.target>0?p.target:p.projectedScore}</strong><span>${p.target>0?"Target":"Projected"}</span></div>
          <div class="statCell"><strong class="num">${p.partnership.r} (${p.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${p.hasLiveState?`
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${h(p.live.str||"TBA")}</strong>
              <small>${p.strikerRow?`${p.strikerRow.r} (${p.strikerRow.b}b, ${p.strikerRow.f4}×4, ${p.strikerRow.f6}×6)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${h(p.live.nstr||"TBA")}</strong>
              <small>${p.nonStrikerRow?`${p.nonStrikerRow.r} (${p.nonStrikerRow.b}b)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${h(p.live.bwl||"TBA")}</strong>
              <small>${p.bowlerRow?`${Ht(p.bowlerRow.b)}-${p.bowlerRow.m}-${p.bowlerRow.r}-${p.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${p.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${p.thisOverRuns}r)</span>
              ${p.thisOver.map($r).join("")}
            </div>
          `:""}
          ${w?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${w.o} · ${h(w.b)}): <strong>${w.r} run${w.r===1?"":"s"}</strong>, ${w.w} wkt · Score: <strong>${w.t}/${w.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${p.last6Runs} runs</strong> (${p.last6Wkts} wkt${p.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${p.last12Runs} runs</strong> · Wickets in hand: <strong>${p.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${i.date?`<div><strong>Schedule:</strong> ${h([i.date,i.time,i.venueName||i.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${i.tossWinner&&i.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${h(i.tossWinner)} opted to ${h(i.tossDecision||"bat")}</div>`:""}
          ${i.result?`<div><strong>Result:</strong> ${h(x(`${i.result}${i.margin?" · "+i.margin:""}`))}</div>`:""}
          ${i.potm?`<div><strong>Player of the Match:</strong> ${h(x(i.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const w=p.batters.R.length||p.batters.O.length||p.bowlers.R.length||p.bowlers.O.length,$=[...p.partnershipsHistory||[]];p.hasLiveState&&(p.partnership.r>0||p.partnership.b>0)&&$.push({k:p.batKey,w:(p.batKey==="R"?p.rSide.w:p.oSide.w)+1,b1:p.live.str||"Batter 1",b2:p.live.nstr||"Batter 2",r:p.partnership.r,b:p.partnership.b,active:!0});const S=$.length?`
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
      `:"",P=p.fow.R.length||p.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${p.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${h(p.fow.R.join(" · "))}</div>`:""}
          ${p.fow.O.length?`<div><strong>${h(c)}:</strong> ${h(p.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",A=w?"":`
        ${i.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(i.batting)}</pre></div>`:""}
        ${i.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(i.bowling)}</pre></div>`:""}
        ${f?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(f)}</pre></div>`:""}
        ${i.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(i.fow)}</pre></div>`:""}
      `;y=w?`${m(p.batters.R,"RDM",p.rSide.x,d)}${v(p.bowlers.O,c)}${m(p.batters.O,c,p.oSide.x,u)}${v(p.bowlers.R,"RDM")}${S}${P}`:A||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")y=Sm(p,c);else{const w=[...p.recentBalls].reverse().filter(S=>a==="BOUNDARY"?S.code==="4"||S.code==="6":a==="WICKET"?S.code.startsWith("W"):!0);y=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${p.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${w.length?`<div class="stackList">${w.map(S=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${$r(S.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${h(S.over)} · ${h(S.text||S.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${h(S.bowler||"")} to ${h(S.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${h(p.ourDisplay)}</span>
        <span>${h(c)}: ${h(p.oppDisplay)}</span>
      </div>
      <div class="filterRow filterRowAuto" style="margin-bottom:10px;">
        <button type="button" class="segTab ${r==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${r==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${r==="graphs"?"active":""}" data-live-sc-tab="graphs">Overs &amp; Stats</button>
        <button type="button" class="segTab ${r==="balls"?"active":""}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${y}
      <div class="liveActionBar" style="margin-top:12px;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${Dt(i)==="COMPLETED"||i.ourScore||i.oppScore?'<button type="button" class="btnSecondary btnSm" data-sheet-match-poster>Result Poster</button>':""}
        ${Ct()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};Mr({title:`RDM vs ${x(n.opponent||"Opponent")}`,subtitle:`${Dt(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:s(n),onReady:(i,o)=>{const l=i.querySelector(".customSheetBody"),c=()=>{var u,f,m;l.querySelectorAll("[data-live-sc-tab]").forEach(v=>{v.addEventListener("click",()=>{r=v.dataset.liveScTab||"strategy";const y=e();y&&(l.innerHTML=s(y),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(v=>{v.addEventListener("click",()=>{a=v.dataset.ballFilter||"ALL";const y=e();y&&(l.innerHTML=s(y),c())})}),(u=l.querySelector("[data-sheet-share-scorecard]"))==null||u.addEventListener("click",()=>{const v=e();v&&hc(v,Qe(v))}),(f=l.querySelector("[data-sheet-match-poster]"))==null||f.addEventListener("click",async()=>{const v=e();if(v)try{await ui({match:v,liveState:Dr(v),brandLogo:$t()})}catch{T("Unable to export match poster")}}),(m=l.querySelector("[data-sheet-open-scorer]"))==null||m.addEventListener("click",()=>{o(),Xi(t)})};c();const p=()=>{if(!i.isConnected){window.removeEventListener("rdm-matches-updated",p);return}const u=e();u&&(l.innerHTML=s(u),c())};window.addEventListener("rdm-matches-updated",p);const d=new MutationObserver(()=>{i.isConnected||(window.removeEventListener("rdm-matches-updated",p),d.disconnect())});d.observe(document.body,{childList:!0})}})}function Xi(t=""){if(!Ct()){T("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,a="",s="",i=!1;const o=()=>b.matches.find(u=>u._docId===e)||null,l=u=>Dr(u)||qa(u),c=(u,f)=>{if(!u||!f)return;const m=sa(u);m.push(JSON.stringify(f)),Ks(u,m)},p=()=>{var v,y;const u=b.matches.filter(w=>Dt(w)!=="CANCELLED"),f=(v=b.players[0])!=null&&v.name?x(b.players[0].name):"Rehan Akhtar",m=(y=b.players[2])!=null&&y.name?x(b.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${h(f)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${h(m)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${Xs(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${u.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${u.slice(0,10).map(w=>`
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
    `},d=u=>{const f=l(u),m=Qe(u),v=x(u.opponent||"Opponent"),y=sa(e).length,w=Xs(f),$=m.batKey,S=$==="R"?"O":"R",P=(f.bt[$]||[]).filter(M=>M.out==="retired hurt"||M.out==="not out"&&M.n!==f.str&&M.n!==f.nstr),A=(f.bw[S]||[]).map(M=>M.n).filter(M=>M&&M.toLowerCase()!==(f.bwl||"").toLowerCase()),C=new Set((f.bt[$]||[]).filter(M=>M.out&&M.out!=="not out"&&M.out!=="retired hurt").map(M=>M.n)),q=Km(f,C),_=n!=="NONE"?`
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
    `:"",E=m.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${A.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${A.slice(0,6).map(M=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${h(M)}">${h(M)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",B=a==="STR"?`Edit / Change Striker (${f.str||"TBA"})`:a==="NSTR"?`Edit / Change Non-Striker (${f.nstr||"TBA"})`:a==="BWL"?`Edit / Change Bowler (${f.bwl||"TBA"})`:"",H=a?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${h(B)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${h(a==="STR"?f.str:a==="NSTR"?f.nstr:f.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${q.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${q.slice(0,8).map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${h(M)}">${h(M)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${f.inn} · ${f.bat==="RDM"?"RDM Batting":`${h(v)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${f.ov} Ov${f.tgt>0?` · Target ${f.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${h(m.ourDisplay)}</span>
          <span>${h(v)}: ${h(m.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${m.tone==="win"?"is-win":m.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${h(m.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${h(m.crrText)}${m.target>0?` · RRR ${h(m.rrrText)}`:""} · P'ship ${f.pt.r} (${f.pt.b}b)</div>
        </div>
        ${f.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${f.cor||0}r)</span>${f.co.map($r).join("")}</div>`:""}
      </div>

      ${E}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${a==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${h(f.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${m.strikerRow?`${m.strikerRow.r} (${m.strikerRow.b}) · ${m.strikerRow.f4}×4 ${m.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${h(f.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${m.nonStrikerRow?`${m.nonStrikerRow.r} (${m.nonStrikerRow.b}) · ${m.nonStrikerRow.f4}×4 ${m.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${h(f.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${m.bowlerRow?`${Ht(m.bowlerRow.b)}-${m.bowlerRow.m}-${m.bowlerRow.r}-${m.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${H}
      ${_}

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
        <button type="button" class="scorerBtn is-extra" id="btnScrUndo" ${y?"":"disabled"}>↶ Undo (${y})</button>
      </div>

      <div class="kdmUtilityRow">
        <button type="button" class="btnSecondary btnSm" id="btnScrSwapStrike">⇄ Swap</button>
        <button type="button" class="btnSecondary btnSm" id="btnScrRetireToggle">Retire Hurt</button>
        <button type="button" class="btnSecondary btnSm" id="btnScrPenaltyToggle">+5 Penalty</button>
        <button type="button" class="btnSecondary btnSm" data-score-custom-5>5 Runs</button>
      </div>

      ${s==="WICKET"?`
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
                <option value="STR">Striker (${h(f.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${h(f.nstr||"Non-Striker")})</option>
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
            ${P.length?`<div class="kdmChipRow" style="margin-top:4px;">${P.map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${h(M.n)}">${h(M.n)} (resume)</button>`).join("")}</div>`:""}
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnDanger btnSm" id="btnScrConfirmWicket">Confirm Wicket</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      ${s==="RETIRE"?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Retire Hurt (No Wicket Lost)</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Retiring Batter</span>
              <select id="scrRetireWho">
                <option value="STR">Striker (${h(f.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${h(f.nstr||"Non-Striker")})</option>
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

      ${s==="PENALTY"?`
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

      ${s==="INNINGS"?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Start 2nd Innings (Target ${(f.bat==="RDM"?f.s.R.r:f.s.O.r)+1})</strong>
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

      ${s==="FINISH"?`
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${h(u.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          ${u.statsSynced||(()=>{try{return localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"}catch{return!1}})()?'<p class="sectionSub" style="margin:8px 0;color:var(--success-text);font-weight:700;">Career stats already synced for this match.</p>':`
            <label class="checkboxField" style="margin:10px 0 8px;">
              <input type="checkbox" id="scrFinishAutoSync" checked>
              <span>Auto-Sync Batting &amp; Bowling Stats to PlayerStats</span>
            </label>
          `}
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmFinish">Save &amp; Finish Match</button>
            <button type="button" class="btnSecondary btnSm" id="btnScrFinishPoster">Result Poster</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      <div class="liveActionBar" style="justify-content:space-between;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${f.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `};Mr({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?d(o()):p(),onReady:(u,f)=>{const m=u.querySelector(".customSheetBody"),v=()=>{const $=e?o():null;m.innerHTML=$?d($):p(),w()},y=async($,S={})=>{if(i||!e)return;const P=o();if(P){i=!0;try{const A=ia(P,$,S);await Vr(e,A),K(),v(),S.complete&&T("Match completed & synced live!")}catch(A){Bt(A)?oe(()=>v()):T((A==null?void 0:A.message)||"Unable to sync ball")}finally{i=!1}}},w=()=>{var A,C,q,_,E,B,H,M,I,Z,R,L,D,at,lt,g,F,O,tt,z,et,W,nt,X,Q;const $=m.querySelector("#liveQuickStartForm");if($){m.querySelectorAll("[data-qs-overs]").forEach(U=>{U.addEventListener("click",()=>{const G=m.querySelector("#qsOversInput");G&&(G.value=U.dataset.qsOvers)})});const N=()=>{var ot,ht;const U=(ot=m.querySelector("#qsTossWinner"))==null?void 0:ot.value,G=(ht=m.querySelector("#qsTossDecision"))==null?void 0:ht.value,J=m.querySelector("#qsBattingSide");J&&U&&G&&(J.value=U==="RDM"&&G==="BAT"||U==="OPP"&&G==="BOWL"?"RDM":"OPP")};(A=m.querySelector("#qsTossWinner"))==null||A.addEventListener("change",N),(C=m.querySelector("#qsTossDecision"))==null||C.addEventListener("change",N),$.addEventListener("submit",async U=>{if(U.preventDefault(),!i){i=!0;try{const G=new FormData($),J=String(G.get("opponent")||"").trim(),ot=Math.max(1,Math.min(50,Number(G.get("overs"))||20)),ht=String(G.get("tossWinner")||"RDM"),V=String(G.get("tossDecision")||"BAT"),rt=String(G.get("battingSide")||"RDM"),dt=String(G.get("venueName")||"Mahuawan Ground").trim(),mt=String(G.get("striker")||"").trim(),ut=String(G.get("nonStriker")||"").trim(),it=String(G.get("bowler")||"").trim(),jt={opponent:J,overs:ot,tossWinner:ht==="OPP"?"OPPONENT":"RDM",tossDecision:V==="BOWL"?"BOWLING":"BATTING",venueName:dt,venue:dt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},Ut=qa(jt,{battingSide:rt,oversLimit:ot,tossWinner:ht,tossDecision:V,striker:mt,nonStriker:ut,bowler:it}),Le={...jt,...ia(jt,Ut)};e=await Vr(null,Le),K(),v(),T("Live match started!")}catch(G){Bt(G)?oe(()=>v()):T((G==null?void 0:G.message)||"Unable to start live match")}finally{i=!1}}})}m.querySelectorAll("[data-pick-live-match]").forEach(N=>{N.addEventListener("click",()=>{e=N.dataset.pickLiveMatch,v()})});const S=o();if(!S)return;m.querySelectorAll("[data-tap-edit-slot]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.tapEditSlot;a=a===U?"":U,v()})}),(q=m.querySelector("#btnCloseEditSlot"))==null||q.addEventListener("click",()=>{a="",v()}),m.querySelectorAll("[data-fill-edit-name]").forEach(N=>{N.addEventListener("click",()=>{const U=m.querySelector("#inpEditSlotName");U&&(U.value=N.dataset.fillEditName)})});const P=async N=>{var ot,ht;const U=(ht=(ot=m.querySelector("#inpEditSlotName"))==null?void 0:ot.value)==null?void 0:ht.trim();if(!U){T("Enter a player name");return}const G=l(S);c(e,G);const J=aa(G,a,U,N);a="",await y(J),T(N==="RENAME"?"Player renamed":"Player switched")};(_=m.querySelector("#btnEditSlotRename"))==null||_.addEventListener("click",()=>P("RENAME")),(E=m.querySelector("#btnEditSlotReplace"))==null||E.addEventListener("click",()=>P("REPLACE")),m.querySelectorAll("[data-quick-next-bowler]").forEach(N=>{N.addEventListener("click",async()=>{const U=l(S);c(e,U),await y(aa(U,"BWL",N.dataset.quickNextBowler,"REPLACE")),T(`Bowler: ${N.dataset.quickNextBowler}`)})}),(B=m.querySelector("#btnConfirmNextBowler"))==null||B.addEventListener("click",async()=>{var G,J;const N=(J=(G=m.querySelector("#inpNextBowlerPrompt"))==null?void 0:G.value)==null?void 0:J.trim();if(!N){T("Select next bowler");return}const U=l(S);c(e,U),await y(aa(U,"BWL",N,"REPLACE"))}),m.querySelectorAll("[data-toggle-extra]").forEach(N=>{N.addEventListener("click",()=>{const U=N.dataset.toggleExtra;n=n===U?"NONE":U,n!=="NB"&&(r=!1),v()})}),(H=m.querySelector("#btnClearExtraMod"))==null||H.addEventListener("click",()=>{n="NONE",r=!1,v()}),(M=m.querySelector("#btnToggleNbBye"))==null||M.addEventListener("click",()=>{r=!r,v()}),m.querySelectorAll("[data-score-runs]").forEach(N=>{N.addEventListener("click",async()=>{const U=Number(N.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&U===0){T("Bye/Leg Bye needs at least 1 run");return}const G=l(S);c(e,G);const J=Xn(G,{runs:U,extraType:n,nbBye:r});n="NONE",r=!1,await y(J)})}),(I=m.querySelector("[data-score-custom-5]"))==null||I.addEventListener("click",async()=>{const N=l(S);c(e,N);const U=Xn(N,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await y(U)}),(Z=m.querySelector("#btnScrSwapStrike"))==null||Z.addEventListener("click",async()=>{const N=l(S);c(e,N),await y(fm(N))}),(R=m.querySelector("#btnScrUndo"))==null||R.addEventListener("click",async()=>{const N=sa(e),U=N.pop();U&&(Ks(e,N),await y(JSON.parse(U)),T("Undid last action"))}),m.querySelectorAll("[data-close-subpanel]").forEach(N=>{N.addEventListener("click",()=>{s="",v()})}),(L=m.querySelector("#btnScrToggleWicket"))==null||L.addEventListener("click",()=>{s=s==="WICKET"?"":"WICKET",v()}),(D=m.querySelector("#scrDismissal"))==null||D.addEventListener("change",N=>{const U=m.querySelector("#scrOutBatterWrap");U&&(U.style.display=N.target.value==="run out"?"block":"none")}),m.querySelectorAll("[data-fill-next-batter]").forEach(N=>{N.addEventListener("click",()=>{const U=m.querySelector("#scrNextBatter");U&&(U.value=N.dataset.fillNextBatter)})}),(at=m.querySelector("#btnScrConfirmWicket"))==null||at.addEventListener("click",async()=>{var dt,mt,ut,it,jt,Ut,Le;const N=l(S),U=((dt=m.querySelector("#scrDismissal"))==null?void 0:dt.value)||"b",G=((mt=m.querySelector("#scrOutSide"))==null?void 0:mt.value)||"STR",J=((it=(ut=m.querySelector("#scrFielder"))==null?void 0:ut.value)==null?void 0:it.trim())||"",ot=Number((jt=m.querySelector("#scrWicketRuns"))==null?void 0:jt.value)||0,ht=((Le=(Ut=m.querySelector("#scrNextBatter"))==null?void 0:Ut.value)==null?void 0:Le.trim())||"";c(e,N),s="";const V=n;n="NONE",r=!1;const rt=Xn(N,{runs:ot,extraType:V,isWicket:!0,dismissal:U,fielder:J,outSide:G,nextBatter:ht});await y(rt)}),(lt=m.querySelector("#btnScrRetireToggle"))==null||lt.addEventListener("click",()=>{s=s==="RETIRE"?"":"RETIRE",v()}),(g=m.querySelector("#btnScrConfirmRetire"))==null||g.addEventListener("click",async()=>{var J,ot,ht;const N=l(S),U=((J=m.querySelector("#scrRetireWho"))==null?void 0:J.value)||"STR",G=((ht=(ot=m.querySelector("#scrRetireNext"))==null?void 0:ot.value)==null?void 0:ht.trim())||"";c(e,N),s="",await y(hm(N,{who:U,nextBatter:G}))}),(F=m.querySelector("#btnScrPenaltyToggle"))==null||F.addEventListener("click",()=>{s=s==="PENALTY"?"":"PENALTY",v()}),(O=m.querySelector("#btnScrConfirmPenalty"))==null||O.addEventListener("click",async()=>{var J,ot,ht;const N=l(S),U=Math.max(1,Number((J=m.querySelector("#scrPenaltyRuns"))==null?void 0:J.value)||5),G=((ht=(ot=m.querySelector("#scrPenaltyNote"))==null?void 0:ot.value)==null?void 0:ht.trim())||"";c(e,N),s="",await y(Xn(N,{runs:U,extraType:"PEN",commentary:G?`Penalty +${U} (${G})`:""}))}),(tt=m.querySelector("#btnScrSwitchInnings"))==null||tt.addEventListener("click",()=>{s=s==="INNINGS"?"":"INNINGS",v()}),(z=m.querySelector("#btnScrConfirmInnings"))==null||z.addEventListener("click",async()=>{var G,J,ot,ht,V,rt;const N=l(S);c(e,N),s="";const U=bm(N,{striker:((J=(G=m.querySelector("#scrInnStriker"))==null?void 0:G.value)==null?void 0:J.trim())||"",nonStriker:((ht=(ot=m.querySelector("#scrInnNonStriker"))==null?void 0:ot.value)==null?void 0:ht.trim())||"",bowler:((rt=(V=m.querySelector("#scrInnBowler"))==null?void 0:V.value)==null?void 0:rt.trim())||""});await y(U),T("2nd Innings started")}),(et=m.querySelector("#btnScrFinishToggle"))==null||et.addEventListener("click",()=>{s=s==="FINISH"?"":"FINISH",v()}),(W=m.querySelector("#btnScrFinishPoster"))==null||W.addEventListener("click",async()=>{try{await ui({match:S,liveState:l(S),brandLogo:$t()})}catch{T("Unable to export match poster")}}),(nt=m.querySelector("#btnScrConfirmFinish"))==null||nt.addEventListener("click",async()=>{var V,rt,dt,mt;const N=l(S),U=((V=m.querySelector("#scrFinishResult"))==null?void 0:V.value)||"",G=((dt=(rt=m.querySelector("#scrFinishPotm"))==null?void 0:rt.value)==null?void 0:dt.trim())||"",J=!!((mt=m.querySelector("#scrFinishAutoSync"))!=null&&mt.checked);let ot=!!S.statsSynced;try{!ot&&localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"&&(ot=!0)}catch{}s="";const ht=ia(S,N,{complete:!0,result:U,potm:G});J&&!ot&&(ht.statsSynced=!0,ht.note=S.note||"");try{if(await Vr(e,ht),J&&!ot){const ut=cm({match:S,liveState:N,players:b.players,stats:b.stats});for(const it of ut)await xt("PlayerStats",it.playerId,it.payload);try{localStorage.setItem(`rdm_apk_stats_synced_${e}`,"1")}catch{}ut.length?T(`Match finished · ${ut.length} player stats synced!`):T("Match completed & synced live!")}else T("Match completed & synced live!");K(),f()}catch(ut){Bt(ut)?oe(()=>v()):T((ut==null?void 0:ut.message)||"Unable to finish match")}}),(X=m.querySelector("#btnScrShare"))==null||X.addEventListener("click",()=>{hc(S,Qe(S))}),(Q=m.querySelector("#btnScrViewPublic"))==null||Q.addEventListener("click",()=>{f(),mc(e)})};w()}})}async function bc(t){const e=kt(),n=e?await qc():!0;au({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>Ya(),onSubscribeProgress:r=>Vc(r),onDownload:async()=>e?await Wc(t.apkUrl||vr()):(ao(t.apkUrl||vr()),T(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function pn(t=!1){const e=$n();if(!e.hasUpdate)return t&&T(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await nd({checkResult:e,forcePrompt:t,onPrompt:r=>bc(r)});return!!(n!=null&&n.prompted)}function Xm(){if(rc())return;const t=Date.now();if(t-k.lastBackPressAt<2e3){Uc();return}k.lastBackPressAt=t,T("Press back again to exit RDM Official")}function Ym(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:1450)}async function Jm(){un(k.theme),Wd(s=>{const i=(b.players||[]).find(o=>String((o==null?void 0:o.id)||"")===String(s||"").trim());return i!=null&&i.image?kr(i.image):""}),zd(),Ym(),requestAnimationFrame(()=>Wn());try{const s=new URLSearchParams(window.location.search).get("key")||"";if(s.trim()){const i=await Pc(s);(i==null?void 0:i.role)==="admin"?(k.portalMode="admin",k.screen="portalAuth"):(i==null?void 0:i.role)==="player"&&i.playerId&&(k.portalMode="player",k.portalPlayerId=i.playerId,k.screen="playerPortal")}}catch{}const t=nc();gt.length=0,gt.push(t);try{window.history.replaceState({rdmIdx:0},"",Ve(t))}catch{}window.addEventListener("popstate",()=>{if(ne()){No();try{window.history.pushState({rdmIdx:gt.length-1},"",Ve(gt[gt.length-1]))}catch{}return}if(k.drawerOpen){re(!1);try{window.history.pushState({rdmIdx:gt.length-1},"",Ve(gt[gt.length-1]))}catch{}return}gt.length>1&&(gt.pop(),Ki(gt[gt.length-1]))}),await Fc(Xm),Xc().then(s=>{k.biometricAvailable=!!s}).catch(()=>{}),window.addEventListener("rdm-pwa-ready",()=>{(k.screen==="public"&&k.publicTab==="more"||k.screen==="subpage"&&k.morePage==="download")&&K()}),await Rt();const e=async()=>{try{if(await oo(),!Ud())return;if((await bn()).allRuntimeGranted){on();return}if(kt()){on(),await ca();return}setTimeout(async()=>{if(ne())return;const i=await bn();if(i.notifications){on();return}on(),Do({perms:i,alerts:Bn(),isNative:kt(),onAllowAll:async()=>await ca(),onOpenAppSettings:()=>so(),onOpenInstallSettings:()=>Ya(),onMarkAllRead:()=>{xo(),n()},onClearAlerts:()=>{Ao(),n()},onOpenAlertTarget:o=>yt(o)})},1800)}catch{}};function n(){const s=document.getElementById("btnOpenAlerts");if(!s)return;const i=Po();let o=s.querySelector(".topAlertDot");i>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),s.appendChild(o)):i===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),a=!1;Vn(b).catch(()=>{}),e(),ya().then(s=>{var i;(i=s==null?void 0:s.otaResult)!=null&&i.updated&&T(`Updated silently to v${s.otaResult.otaVersion||""}`),pn(!1)}).catch(()=>{}),jc(()=>{Rt().then(()=>{Vn(b).catch(()=>{}),ne()?a=!0:K()}).catch(()=>{});const s=Date.now();s-r<3e4||(r=s,ya().then(()=>{pn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{di().catch(()=>{}),Rt().then(()=>{Vn(b).catch(()=>{}),ne()?a=!0:K()}).catch(()=>{})}),window.addEventListener("offline",()=>{ne()||K()}),window.addEventListener("rdm-sync-queue-changed",()=>{ne()||K()}),window.addEventListener("rdm-overlay-closed",()=>{a&&!ne()&&(a=!1,K(),pn(!1))}),kd(()=>{Vn(b).catch(()=>{});const s=document.activeElement,i=s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT");!ne()&&!i?(a=!1,K(),pn(!1)):a=!0}),Rd(({role:s,playerId:i,verified:o})=>{if(o&&s==="player"&&i&&(k.portalPlayerId=i,k.screen==="playerAuth")){k.portalMode="player",yt({screen:"playerPortal"},{replace:!0}),Wn();return}k.portalMode==="admin"?o&&s==="admin"?yt({screen:"admin",adminTab:"overview"},{replace:!0}):yt({screen:"portalAuth"},{replace:!0}):k.screen==="portalAuth"&&o&&s==="admin"?yt({screen:"admin",adminTab:"overview"},{replace:!0}):k.screen==="admin"&&!(o&&s==="admin")?yt({screen:"portalAuth"},{replace:!0}):k.screen==="playerPortal"&&!Me(k.portalPlayerId||le())?yt({screen:"playerAuth",playerAuthSelectedId:k.portalPlayerId||le()||"RDM001"},{replace:!0}):K(),Wn()}),setTimeout(()=>Wn(),1200)}Jm();export{Ga as W};
