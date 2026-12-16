(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const fe={versionName:"1.3.1",versionCode:6},Cs="https://rehandominatorsmahuawan.github.io/metadata.json",Kl="https://rehandominatorsmahuawan.github.io/version.json",zl="https://rehandominatorsmahuawan.github.io/ota/manifest.json",Yl=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],Ri={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Rs(e=""){const t=String(e||"").trim();if(!t)return"";const n=t.toLowerCase();return Object.prototype.hasOwnProperty.call(Ri,n)?Ri[n]:t}function Xr(e="0.0.0",t="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(e),a=n(t),i=Math.max(r.length,a.length,3);for(let s=0;s<i;s++){const o=r[s]||0,l=a[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const W={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:fe.versionName,metadataUrl:Cs,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Ue={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Jr={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},lt=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((e,t)=>{var n,r;return{id:e[0],name:e[1],role:e[2],detail:e[3],jersey:e[4],image:"",nick:((n=Jr[e[0]])==null?void 0:n.nick)||"",bio:((r=Jr[e[0]])==null?void 0:r.bio)||"",socials:[],order:t+1,_docId:e[0]}}),Mn=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],En=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function P(e=""){const t=String(e??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!t)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=t.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(i,s,o,l)=>{var u;const c=((u=l.slice(o).match(/^[a-z]+/i))==null?void 0:u[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,i=>i.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function f(e=""){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Ne(e=""){const t=String(e||"").trim();return/^https?:\/\//i.test(t)?t:""}function It(e=""){const t=String(e||"").trim();return!!(!t||/^data:image\/svg\+xml/i.test(t)||/^data:image\//i.test(t)&&t.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(t))}function gr(e,t=""){const n=String(e||"").trim();return It(n)?t&&!It(t)?t:W.logoPath:n}const Ma=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],Ts=new Map(Ma.map(e=>[e.id,e]));function Ea(e){return e==="copper"||e==="leather"||e==="turf"||e==="azure"||e==="alabaster"||e==="daylight"?"crimson":e==="carbon"||e==="night"?"floodlight":Ts.has(e)?e:"crimson"}function Ns(e){return Ts.get(Ea(e))||Ma[0]}async function Xl(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Ut;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Ut||(Ut={}));class Nr extends Error{constructor(t,n,r){super(t),this.message=t,this.code=n,this.data=r}}const Jl=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Ql=e=>{const t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>t!==null?t.name:Jl(e),i=()=>a()!=="web",s=d=>{const p=c.get(d);return!!(p!=null&&p.platforms.has(a())||o(d))},o=d=>{var p;return(p=n.PluginHeaders)===null||p===void 0?void 0:p.find(h=>h.name===d)},l=d=>e.console.error(d),c=new Map,u=(d,p={})=>{const h=c.get(d);if(h)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),h.proxy;const m=a(),$=o(d);let g;const v=async()=>(!g&&m in p?g=typeof p[m]=="function"?g=await p[m]():g=p[m]:t!==null&&!g&&"web"in p&&(g=typeof p.web=="function"?g=await p.web():g=p.web),g),S=(A,R)=>{var D,H;if($){const M=$==null?void 0:$.methods.find(q=>R===q.name);if(M)return M.rtype==="promise"?q=>n.nativePromise(d,R.toString(),q):(q,re)=>n.nativeCallback(d,R.toString(),q,re);if(A)return(D=A[R])===null||D===void 0?void 0:D.bind(A)}else{if(A)return(H=A[R])===null||H===void 0?void 0:H.bind(A);throw new Nr(`"${d}" plugin is not implemented on ${m}`,Ut.Unimplemented)}},w=A=>{let R;const D=(...H)=>{const M=v().then(q=>{const re=S(q,A);if(re){const E=re(...H);return R=E==null?void 0:E.remove,E}else throw new Nr(`"${d}.${A}()" is not implemented on ${m}`,Ut.Unimplemented)});return A==="addListener"&&(M.remove=async()=>R()),M};return D.toString=()=>`${A.toString()}() { [capacitor code] }`,Object.defineProperty(D,"name",{value:A,writable:!1,configurable:!1}),D},x=w("addListener"),_=w("removeListener"),T=(A,R)=>{const D=x({eventName:A},R).then(q=>q),H=async()=>{const q=await D;await _({eventName:A,callbackId:q})},M=new Promise(q=>D.then(()=>q({remove:H})));return M.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},M},V=new Proxy({},{get(A,R){switch(R){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return $?T:x;case"removeListener":return _;default:return w(R)}}});return r[d]=V,c.set(d,{name:d,proxy:V,platforms:new Set([...Object.keys(p),...$?[m]:[]])}),V};return n.convertFileSrc||(n.convertFileSrc=d=>d),n.getPlatform=a,n.handleError=l,n.isNativePlatform=i,n.isPluginAvailable=s,n.registerPlugin=u,n.Exception=Nr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Zl=e=>e.Capacitor=Ql(e),Me=Zl(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),rt=Me.registerPlugin;class Ca{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,n){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(n);const i=this.windowListeners[t];i&&!i.registered&&this.addWindowListener(i),r&&this.sendRetainedArgumentsForEvent(t);const s=async()=>this.removeListener(t,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,r){const a=this.listeners[t];if(!a){if(r){let i=this.retainedEventArguments[t];i||(i=[]),i.push(n),this.retainedEventArguments[t]=i}return}a.forEach(i=>i(n))}hasListeners(t){var n;return!!(!((n=this.listeners[t])===null||n===void 0)&&n.length)}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(t="not implemented"){return new Me.Exception(t,Ut.Unimplemented)}unavailable(t="not available"){return new Me.Exception(t,Ut.Unavailable)}async removeListener(t,n){const r=this.listeners[t];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(r=>{this.notifyListeners(t,r)}))}}const Ti=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ni=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class ec extends Ca{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[a,i]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=Ni(a).trim(),i=Ni(i).trim(),n[a]=i}),n}async setCookie(t){try{const n=Ti(t.key),r=Ti(t.value),a=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",i=(t.path||"/").replace("path=",""),s=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${i}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}rt("CapacitorCookies",{web:()=>new ec});const tc=async e=>new Promise((t,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(e)}),nc=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,i,s)=>(a[i]=e[t[s]],a),{})},rc=(e,t=!0)=>e?Object.entries(e).reduce((r,a)=>{const[i,s]=a;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(s):s,l=`${i}=${o}`),`${r}&${l}`},"").substr(1):null,ac=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=nc(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[s,o]of Object.entries(e.data||{}))i.set(s,o);n.body=i.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const i=new FormData;if(e.data instanceof FormData)e.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(e.data))i.append(o,e.data[o]);n.body=i;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class ic extends Ca{async request(t){const n=ac(t,t.webFetchExtra),r=rc(t.params,t.shouldEncodeUrlParams),a=r?`${t.url}?${r}`:t.url,i=await fetch(a,n),s=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?t:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await i.blob(),l=await tc(c);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const u={};return i.headers.forEach((d,p)=>{u[p]=d}),{data:l,headers:u,status:i.status,url:i.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}rt("CapacitorHttp",{web:()=>new ic});var Li;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Li||(Li={}));var Ii;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(Ii||(Ii={}));class sc extends Ca{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}rt("SystemBars",{web:()=>new sc});const oc="modulepreload",lc=function(e,t){return new URL(e,t).href},Bi={},Ra=function(t,n,r){let a=Promise.resolve();if(n&&n.length>0){let s=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=s(n.map(u=>{if(u=lc(u,r),u in Bi)return;Bi[u]=!0;const d=u.endsWith(".css"),p=d?'[rel="stylesheet"]':"";if(!!r)for(let $=o.length-1;$>=0;$--){const g=o[$];if(g.href===u&&(!d||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${p}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":oc,d||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),d)return new Promise(($,g)=>{m.addEventListener("load",$),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&i(o.reason);return t().catch(i)})},Ta=rt("App",{web:()=>Ra(()=>import("./web-C1jtqSfl.js"),[],import.meta.url).then(e=>new e.AppWeb)});var Xn;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Xn||(Xn={}));var Di;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Di||(Di={}));const Lr=rt("StatusBar"),cc=rt("SplashScreen",{web:()=>Ra(()=>import("./web-D9XhxfR2.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var Oi;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Oi||(Oi={}));var Fi;(function(e){e.Body="body",e.Ionic="ionic",e.Native="native",e.None="none"})(Fi||(Fi={}));const Ui=rt("Keyboard"),Ls=rt("Browser",{web:()=>Ra(()=>import("./web-CALEojS-.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),ue=Me.isNativePlatform()?rt("RdmUpdater"):null;let qi=!1,Tt=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Tt=e,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function be(){return Me.isNativePlatform()&&Me.getPlatform()==="android"}function dt(){return Me.isNativePlatform()}function Is(){return!Me.isNativePlatform()&&!!Tt}async function dc(){if(!Tt)return!1;try{await Tt.prompt();const e=await Tt.userChoice;if((e==null?void 0:e.outcome)==="accepted")return Tt=null,!0}catch{}return!1}async function Bs(e="crimson"){const t=Ns(e),n=t.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Me.isNativePlatform())try{await Lr.setOverlaysWebView({overlay:!1}),await Lr.setBackgroundColor({color:n}),await Lr.setStyle({style:t.dark?Xn.Dark:Xn.Light})}catch{}}async function uc(e){const t=localStorage.getItem("rdm-app-theme")||"crimson";if(await Bs(t),Me.isNativePlatform()){try{Ui.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),Ui.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!qi&&typeof e=="function"){qi=!0;try{Ta.addListener("backButton",({canGoBack:n})=>{e({canGoBack:n})})}catch{}}}}async function On(){if(Me.isNativePlatform())try{await cc.hide({fadeOutDuration:220})}catch{}}async function pc(){if(Me.isNativePlatform())try{await Ta.exitApp()}catch{}}async function Na(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(Me.isNativePlatform())try{return await Ls.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Ds(){if(!be()||!ue)return null;try{return await ue.getVersionInfo()}catch{return null}}async function hc(){if(!be()||!ue)return!1;try{const e=await ue.canInstallPackages();return!!(e!=null&&e.allowed)}catch{return!1}}async function La(){if(!be()||!ue)return!1;try{const e=await ue.openInstallPermissionSettings();return!!(e!=null&&e.opened)}catch{return!1}}async function fc(e){if(!be()||!ue)return{updated:!1};try{return await ue.checkAndApplyOta({manifestUrl:e})}catch(t){return{updated:!1,error:(t==null?void 0:t.message)||"OTA check failed"}}}async function mc(e){const t=String(e).trim();if(!/^https:\/\//i.test(t))throw new Error("HTTPS APK download URL is required.");if(!be()||!ue)throw new Error("Native APK updater is only available inside the Android app.");return await ue.downloadAndInstallApk({url:t})}function bc(e){if(!be()||!ue||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=ue.addListener("apkDownloadProgress",a=>{n||e(a||{})});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else t=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}function yc(e){if(!Me.isNativePlatform()||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=Ta.addListener("appStateChange",({isActive:a})=>{a&&!n&&e()});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else t=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}async function Os(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(be()&&ue)return await ue.downloadAndInstallApk({url:t});if(Me.isNativePlatform())try{return await Ls.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function gc(e){return new Promise(t=>{if(!e||typeof FileReader>"u")return t("");try{const n=new FileReader;n.onload=()=>t(String(n.result||"")),n.onerror=()=>t(""),n.readAsDataURL(e)}catch{t("")}})}function vc(e,t="image/png"){try{const n=String(e||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),a=r?r[1]:t,i=atob(n[1]),s=new Uint8Array(i.length);for(let o=0;o<i.length;o++)s[o]=i.charCodeAt(o);return new Blob([s],{type:a})}catch{return null}}async function wc({dataUrl:e,blob:t=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var u;const a=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),i=e||(t?await gc(t):""),s=t||(i?vc(i):null);if(be()&&ue&&i)try{const d=await ue.saveImageToGallery({dataUrl:i,fileName:a});if(d!=null&&d.saved)return{ok:!0,method:d.shared?"share":"gallery",fileName:d.fileName||a}}catch{}if(typeof window<"u"&&((u=window.RdmAndroidBridge)!=null&&u.saveImageToGallery)&&i)try{if(window.RdmAndroidBridge.saveImageToGallery(i,a))return{ok:!0,method:"gallery",fileName:a}}catch{}if(s&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const d=new File([s],a,{type:s.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[d]}))return await navigator.share({files:[d],title:a,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:a}}catch(d){if(d&&d.name==="AbortError")return{ok:!1,method:"cancelled",fileName:a}}if(Me.isNativePlatform())return{ok:!1,method:"preview",dataUrl:i,blob:s,fileName:a,playerId:String(r||"").trim()};let o=i||"",l=!1;if(s&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(o=URL.createObjectURL(s),l=!0),!o)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=o,c.download=a,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},1e4),{ok:!0,method:"downloads",fileName:a}}async function pn(){if(be()&&ue)try{const t=await ue.getPermissionStates();return{notifications:!!(t!=null&&t.notifications),media:!!(t!=null&&t.media),camera:!!(t!=null&&t.camera),installUpdates:!!(t!=null&&t.installUpdates),allRuntimeGranted:!!(t!=null&&t.allRuntimeGranted),native:!0}}catch{}const e=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:e==="granted",notificationState:e,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:e==="granted",native:!1}}async function Qr(){if(be()&&ue)try{return await ue.requestRdmPermissions(),await new Promise(e=>setTimeout(e,350)),await pn()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await pn()}async function Fs(){if(be()&&ue)try{const e=await ue.openAppSettings();return!!(e!=null&&e.opened)}catch{}return!1}async function Sc({title:e,body:t,tag:n="updates",id:r}){var s;const a=String(e||"Rehan Dominators Mahuawan"),i=String(t||"New update available in RDM Official.");if(be()&&ue)try{const o=await ue.showNotification({title:a,body:i,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((s=navigator.serviceWorker)!=null&&s.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(a,{body:i,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(a,{body:i,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function Us(){if(!be()||!ue)return!1;try{const e=await ue.syncNotificationBaseline();return!!(e!=null&&e.scheduled)}catch{return!1}}const hn=Cs;function Zr(e,t){const n=String(e||"").trim();return/^https?:\/\//i.test(n)?n:t}function fn(e){const t=Number(e);return Number.isInteger(t)&&t>0?t:0}function $c(e,t){const n=String(e||"").trim()||"0.0.0",r=fn(t);return`rdm-dismiss-update-${n}-${r}`}function kc(e,t={}){var l,c;if(!e||typeof e!="object")return null;const n=e.versionCode??e.apkVersionCode??e.androidVersionCode??e.appVersionCode??((l=e.version)==null?void 0:l.versionCode),r=fn(n),a=e.versionName??e.apkVersionName??e.appVersion??((c=e.version)==null?void 0:c.versionName),i=String(a||"").trim();if(!r&&!i)return null;const s=String(t.versionName||fe.versionName).trim(),o=fn(t.versionCode)||fe.versionCode;return{versionCode:r||o,versionName:i||s,apkDownloadUrl:Zr(e.apkDownloadUrl||e.downloadUrl||e.apkUrl,t.apkDownloadUrl||W.apkDownloadUrl),apkReleasesUrl:Zr(e.apkReleasesUrl||e.releasesUrl,t.apkReleasesUrl||W.apkReleasesUrl),notes:String(e.notes||e.updateNotes||"").trim(),forceUpdate:!!e.forceUpdate,source:"metadata.json"}}function Pc({metadataUrl:e=hn,isNative:t=dt(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const i=Zr(e,hn),s=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(t||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||t&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(i)),[...new Set(o)]}async function qs({metadataUrl:e=hn,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=dt(),fallback:a=fe}={}){if(typeof t!="function")return null;const i=Pc({metadataUrl:e,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of i)try{const c=await t(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const u=await c.json(),d=kc(u,a);if(d)return{...d,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Hs({installedVersionCode:e=fe.versionCode,installedVersionName:t=fe.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(e)||0,i=Number(n)||0;if(i>0&&a>0){if(i>a)return!0;if(i<a)return!1}return r&&t?Xr(t,r)<0:!1}async function xc({metadataUrl:e=hn,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=Ds,installedFallback:a=fe,isNative:i=dt()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=fn(s==null?void 0:s.versionCode)||fn(a==null?void 0:a.versionCode)||fe.versionCode,l=String((s==null?void 0:s.versionName)||(a==null?void 0:a.versionName)||fe.versionName).trim(),c=await qs({metadataUrl:e,fetchImpl:t,timeoutMs:n,isNative:i,fallback:{versionCode:o,versionName:l,apkDownloadUrl:W.apkDownloadUrl,apkReleasesUrl:W.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Hs({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||hn}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:W.apkDownloadUrl,releasesUrl:W.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function _c(e,t=typeof sessionStorage<"u"?sessionStorage:null){if(!e||!t)return!1;try{const n=$c(e.latestVersion||e.latestVersionName,e.latestCode||e.latestVersionCode),r=`rdm-dismiss-update-${e.latestVersion||e.latestVersionName}`;return t.getItem(n)==="1"||t.getItem(r)==="1"}catch{return!1}}async function Ac({checkResult:e=null,forcePrompt:t=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const i=e||await xc(a);return!i||!i.hasUpdate?{prompted:!1,result:i}:!t&&!i.forceUpdate&&_c(i,r)?{prompted:!1,dismissed:!0,result:i}:typeof n=="function"?(await n(i),{prompted:!0,result:i}):{prompted:!1,result:i}}const Ia="rdm_apk_player_edit_pin_v1_",Jn="rdm_apk_player_pin_attempts_v1_",Ws=900*1e3,Hi=5,Wi=60*1e3,Pt=new Map;function ze(e){return String(e||"").trim().toUpperCase()}function cn(e){return String(e??"").replace(/\D+/g,"").slice(0,4)}function vr(e){return/^\d{4}$/.test(String(e??""))}function Mc(e){function t(d,p){return d>>>p|d<<32-p}const n=Math.pow,r=n(2,32);let a="";const i=[],s=e.length*8,o=[],l=[];let c=0;const u={};for(let d=2;c<64;d++)if(!u[d]){for(let p=0;p<313;p+=d)u[p]=d;o[c]=n(d,.5)*r|0,l[c++]=n(d,1/3)*r|0}for(e+="";e.length%64-56;)e+="\0";for(let d=0;d<e.length;d++){const p=e.charCodeAt(d);i[d>>2]|=p<<(3-d)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let d=0;d<i.length;){const p=i.slice(d,d+=16),h=o.slice(0);for(let m=0;m<64;m++){const $=p[m-15],g=p[m-2],v=o[0],S=o[4],w=o[7]+(t(S,6)^t(S,11)^t(S,25))+(S&o[5]^~S&o[6])+l[m]+(p[m]=m<16?p[m]:p[m-16]+(t($,7)^t($,18)^$>>>3)+p[m-7]+(t(g,17)^t(g,19)^g>>>10)|0),x=(t(v,2)^t(v,13)^t(v,22))+(v&o[1]^v&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+w|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=w+x|0}for(let m=0;m<8;m++)o[m]=o[m]+h[m]|0}for(let d=0;d<8;d++)for(let p=3;p+1;p--){const h=o[d]>>p*8&255;a+=(h<16?0:"")+h.toString(16)}return a}async function Ec(e){var r,a;const t=String(e??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(t));return Mc(n)}function Cc(e=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const r=new Uint8Array(e);return globalThis.crypto.getRandomValues(r),Array.from(r,a=>a.toString(16).padStart(2,"0")).join("")}}catch{}let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return t}function Vs(e){const t=ze(e);if(!t)return null;try{const n=localStorage.getItem(Ia+t);if(!n)return null;const r=JSON.parse(n);if(r&&typeof r.salt=="string"&&typeof r.hash=="string"&&r.hash.length===64)return r}catch{}return null}function js(e){const t=ze(e);if(!t)return{count:0,lockUntil:0};try{const n=localStorage.getItem(Jn+t);if(n){const r=JSON.parse(n);return{count:Number(r==null?void 0:r.count)||0,lockUntil:Number(r==null?void 0:r.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function jn(e,t,n){const r=ze(e);if(r)try{t<=0&&n<=0?localStorage.removeItem(Jn+r):localStorage.setItem(Jn+r,JSON.stringify({count:t,lockUntil:n}))}catch{}}async function Gs(e,t,n){const r=ze(e);return Ec(`rdm-edit-pin-v1:${r}:${t}:${n}`)}function Ba(e){return!!Vs(e)}function Da(e){const t=ze(e);if(!t)return!1;if(!Ba(t))return!0;const n=Pt.get(t);return n?Date.now()>n.expiresAt?(Pt.delete(t),!1):!0:!1}function Rc(e){const t=ze(e);return t?Ba(t)&&!Da(t):!1}function Tc(e){const t=ze(e);t&&Pt.delete(t)}function Ks(){Pt.clear()}function ea(e){const n=js(e).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}async function Nc(e,t){const n=ze(e),r=String(t??"").trim();if(!n)throw new Error("PLAYER_ID_REQUIRED");if(!vr(r))throw new Error("INVALID_PIN_FORMAT");const a=Cc(16),i=await Gs(n,a,r);return localStorage.setItem(Ia+n,JSON.stringify({v:1,salt:a,hash:i,updatedMs:Date.now()})),jn(n,0,0),Pt.set(n,{expiresAt:Date.now()+Ws}),!0}function Lc(e){const t=ze(e);if(t){try{localStorage.removeItem(Ia+t),localStorage.removeItem(Jn+t)}catch{}Pt.delete(t)}}async function Ic(e,t){const n=ze(e),r=Vs(n);if(!r)return{ok:!0,skipped:!0};const a=ea(n);if(a>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:a};const i=String(t??"").trim();if(!vr(i))return{ok:!1,code:"INVALID_FORMAT"};if(await Gs(n,r.salt,i)===r.hash)return jn(n,0,0),Pt.set(n,{expiresAt:Date.now()+Ws}),{ok:!0};const o=js(n),l=o.lockUntil>0&&Date.now()>=o.lockUntil?1:o.count+1;if(l>=Hi){const c=Date.now()+Wi;return jn(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(Wi/1e3)}}return jn(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,Hi-l)}}const Bc="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",ta="rdm_apk_admin_unlocked_v1",na="rdm_apk_player_unlocked_v1",Oa={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function Dc(e){function t(d,p){return d>>>p|d<<32-p}const n=Math.pow,r=n(2,32);let a="";const i=[],s=e.length*8,o=[],l=[];let c=0;const u={};for(let d=2;c<64;d++)if(!u[d]){for(let p=0;p<313;p+=d)u[p]=d;o[c]=n(d,.5)*r|0,l[c++]=n(d,1/3)*r|0}for(e+="";e.length%64-56;)e+="\0";for(let d=0;d<e.length;d++){const p=e.charCodeAt(d);i[d>>2]|=p<<(3-d)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let d=0;d<i.length;){const p=i.slice(d,d+=16),h=o.slice(0);for(let m=0;m<64;m++){const $=p[m-15],g=p[m-2],v=o[0],S=o[4],w=o[7]+(t(S,6)^t(S,11)^t(S,25))+(S&o[5]^~S&o[6])+l[m]+(p[m]=m<16?p[m]:p[m-16]+(t($,7)^t($,18)^$>>>3)+p[m-7]+(t(g,17)^t(g,19)^g>>>10)|0),x=(t(v,2)^t(v,13)^t(v,22))+(v&o[1]^v&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+w|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=w+x|0}for(let m=0;m<8;m++)o[m]=o[m]+h[m]|0}for(let d=0;d<8;d++)for(let p=3;p+1;p--){const h=o[d]>>p*8&255;a+=(h<16?0:"")+h.toString(16)}return a}async function mn(e){var r,a;const t=String(e??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(t));return Dc(n)}function Oc(){try{return localStorage.getItem(ta)==="1"}catch{return!1}}function Fa(e){try{e?localStorage.setItem(ta,"1"):localStorage.removeItem(ta)}catch{}}function Fc(){try{const e=String(localStorage.getItem(na)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Oa,e)?e:null}catch{return null}}function Cn(e){try{e?localStorage.setItem(na,String(e).trim().toUpperCase()):localStorage.removeItem(na)}catch{}}function at(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function De(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function Ua(){var e,t,n,r;return((r=(n=(t=(e=window.firebase)==null?void 0:e.firestore)==null?void 0:t.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const Uc=/\s*\[\[RDM_BEST\]\]\s*/g,qc={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function qa(e){return String(e??"").replace(Uc," ").replace(/[ \t]+\n/g,`
`).trim()}function zs(e){const t={};if(!e||typeof e!="object")return t;for(const[n,r]of Object.entries(e))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(t[n]=r));return t}function Te(e,t,{includeTimestamp:n=!0}={}){const r=zs(t);if(e==="Matches"){const s=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES";if("isBestMatch"in r||"bestMatch"in r||typeof r.note=="string"&&/\[\[RDM_BEST\]\]/.test(r.note)){const l=qa(r.note||"");r.note=s?`${l}${l?" ":""}[[RDM_BEST]]`.slice(0,4e3):l.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(e==="Availability"){const s=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(s)?s:"AVAILABLE"}e==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),e==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const a=qc[e],i={};if(Array.isArray(a))for(const s of a)s in r&&r[s]!==void 0&&r[s]!==null&&(i[s]=r[s]);else Object.assign(i,r);return n&&!("updatedAt"in i)&&(i.updatedAt=Ua()),i}function qt(e){const t=String((e==null?void 0:e.code)||""),n=String((e==null?void 0:e.message)||"");return t==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function it(e){if(qt(e)){const t=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return t.code="permission-denied",t}return e instanceof Error?e:new Error(String((e==null?void 0:e.message)||"Sync failed"))}const _e=e=>{const n={...e.data()||{},_docId:e.id};return typeof n.note=="string"&&/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0,n.note=qa(n.note)),n},b={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Oc(),apkPlayerId:Fc(),user:null,account:null,role:"guest",playerId:null,brandLogo:W.logoPath,apkDownloadUrl:W.apkDownloadUrl,apkReleasesUrl:W.apkReleasesUrl,appVersion:fe.versionName,appVersionCode:fe.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:lt.map(e=>({...e})),matches:[],news:[],updates:[],honours:Mn.map(e=>({...e})),gallery:[],socials:En.map(e=>({...e})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function bn(){return!!(b.user&&b.account&&b.account.active===!0&&b.account.role==="admin"&&b.role==="admin")}function ke(){return!!(bn()||b.apkAdminUnlocked)}function wr(e=""){return!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId)?!1:e?b.playerId===e:!0}function et(){return wr()?b.playerId:b.apkPlayerId?b.apkPlayerId:null}function xt(e=""){const t=et();return t?e?t===e:!0:!1}function Ys(){const e=et();return e&&b.players.find(t=>t.id===e)||null}function Hc(e,t,n){const r=new Map(lt.map((l,c)=>[l.id,c+1])),a=new Map(lt.map(l=>[l.id,l])),i=l=>{var c,u;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((u=l==null?void 0:l.updatedAt)==null?void 0:u.seconds)=="number"?l.updatedAt.seconds*1e3:0};let s;return e.length>0?(s=e.map(l=>{const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:It(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:i(l),_docId:l._docId||l.id}}),lt.forEach(l=>{s.some(c=>c.id===l.id)||s.push({...l,_teamUpdatedMs:0})})):s=lt.map(l=>({...l,_teamUpdatedMs:0})),s.sort((l,c)=>(l.order||999)-(c.order||999)),[...t].sort((l,c)=>{const u=i(l)-i(c);if(u!==0)return u;const d=n&&l._docId===n?1:0,p=n&&c._docId===n?1:0;return d-p}).forEach(l=>{const c=s.find(h=>h.id===l.playerId);if(!c)return;const u=i(l),d=Number(c._teamUpdatedMs||0);u===0||d===0||u>=d?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=It(l.image)?"":String(l.image))):!c.image&&l.image&&!It(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),s.forEach(l=>{const c=Jr[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),s.filter(l=>l.active!==!1)}let Ha=[],Wa=[],Rt=[];function ra(){var t,n;const e=((n=(t=at())==null?void 0:t.currentUser)==null?void 0:n.uid)||"";b.players=Hc(Ha,Wa,e)}function Wc(e){const t=De();if(!t)return()=>{};Rt.forEach(i=>{try{i()}catch{}}),Rt=[];let n=null;const r=()=>{typeof e=="function"&&(clearTimeout(n),n=setTimeout(()=>{b.ready=!0,e()},50))},a=(i,s)=>{try{const o=t.collection(i).onSnapshot(l=>{s(l.docs.map(_e)),r()},()=>{});Rt.push(o)}catch{}};a("TeamPlayers",i=>{Ha=i,ra()}),a("PlayerProfiles",i=>{Wa=i,ra()}),a("Matches",i=>{if(b.matches=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",i=>{b.news=i.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),a("Honours",i=>{b.honours=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):Mn.map(s=>({...s}))}),a("Gallery",i=>{b.gallery=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Socials",i=>{b.socials=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):En.map(s=>({...s}))}),a("PlayerStats",i=>{b.stats=i}),a("Achievements",i=>{b.achievements=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Availability",i=>{b.availability=i}),a("PlayingXI",i=>{b.lineups=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("TeamRecords",i=>{b.records=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Tournaments",i=>{b.tournaments=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Opponents",i=>{b.opponents=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Updates",i=>{b.updates=i.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const i=t.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(Zs(s.data()||{}),r())},()=>{});Rt.push(i)}catch{}return()=>{clearTimeout(n),Rt.forEach(i=>{try{i()}catch{}}),Rt=[]}}async function Ae(){const e=De();if(!e)return b.loadError="Firebase is unavailable. Check your internet connection and retry.",b.ready=!0,!1;b.loadingData=!0,b.loadError="";try{const[t,n,r,a,i,s,o,l,c,u,d,p,h,m,$]=await Promise.all([e.collection("TeamPlayers").get(),e.collection("Matches").get(),e.collection("News").get(),e.collection("Honours").get(),e.collection("Gallery").get(),e.collection("Socials").get(),e.collection("PlayerProfiles").get(),e.collection("PlayerStats").get(),e.collection("Achievements").get(),e.collection("Availability").get(),e.collection("PlayingXI").get(),e.collection("TeamRecords").get(),e.collection("Tournaments").get(),e.collection("Opponents").get(),e.collection("Updates").get()]);Ha=t.docs.map(_e),Wa=o.docs.map(_e),ra(),b.matches=n.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.news=r.docs.map(_e).sort((g,v)=>(v.pinned?1:0)-(g.pinned?1:0)||(v.createdMs||0)-(g.createdMs||0)),b.honours=a.empty?Mn.map(g=>({...g})):a.docs.map(_e).sort((g,v)=>(g.order||999)-(v.order||999)),b.gallery=i.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.socials=s.empty?En.map(g=>({...g})):s.docs.map(_e).sort((g,v)=>(g.order||999)-(v.order||999)),b.stats=l.docs.map(_e),b.achievements=c.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.availability=u.docs.map(_e),b.lineups=d.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.records=p.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.tournaments=h.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.opponents=m.docs.map(_e).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),b.updates=$.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(_e).sort((g,v)=>(v.pinned?1:0)-(g.pinned?1:0)||(v.createdMs||0)-(g.createdMs||0));try{const g=await e.collection("BrandSettings").doc("main").get();g.exists&&Zs(g.data()||{})}catch{b.brandLogo=W.logoPath}return b.ready=!0,!0}catch(t){return console.error("Club data load failed",t),b.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",b.ready=!0,!1}finally{b.loadingData=!1}}async function Va(e){var r,a,i,s;const t=at(),n=De();if(!e||!n)return b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(e.uid).get();if(!o.exists)return await((r=t==null?void 0:t.signOut)==null?void 0:r.call(t)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=t==null?void 0:t.signOut)==null?void 0:a.call(t)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return b.user=e,b.account=l,b.role="admin",b.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(b.players.some(d=>d.id===c)||lt.some(d=>d.id===c))?(b.user=e,b.account=l,b.role="player",b.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((i=t==null?void 0:t.signOut)==null?void 0:i.call(t)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=t==null?void 0:t.signOut)==null?void 0:s.call(t)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function ja(e,t){const n=at();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=Rs(e),a=String(t||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const i=await n.signInWithEmailAndPassword(r,a),s=await Va(i.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await Ae(),s}async function Vc(e){const t=String(e||"");if(!t){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await mn(t);if(!(n?n===Bc:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}b.apkAdminUnlocked=!0,b.role="admin",Fa(!0);let a=bn();const i=at();if(i&&!a)for(const s of Yl)try{const o=await i.signInWithEmailAndPassword(s,t),l=await Va(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await Ae()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function jc(e,t){const n=String(e).trim().toUpperCase(),r=Oa[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(t||""),i=a.trim();if(!i){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await mn(a),o=i!==a?await mn(i):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}b.apkPlayerId=n,Cn(n),ke()||(b.role="player",b.playerId=n);try{await Ae()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:wr(n)}}async function Gc(e,t){var o,l,c;const n=String(e||"").trim().toUpperCase(),r=String(t||""),a=r.trim();if(!n||!a)return!1;const i=Oa[n];if(i){const u=await mn(r),d=a!==r?await mn(a):u;if(u===i||d===i)return!0}const s=at();if((o=s==null?void 0:s.currentUser)!=null&&o.email&&wr(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const u=window.firebase.auth.EmailAuthProvider.credential(s.currentUser.email,r);return await s.currentUser.reauthenticateWithCredential(u),!0}catch{return!1}return!1}async function Kc(e,t){const n=await ja(e,t);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return b.apkPlayerId=n.playerId,Cn(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function zc(e,t){const n=await ja(e,t);if(n.role!=="admin"){await Js();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return b.apkAdminUnlocked=!0,b.role="admin",Fa(!0),n}async function Yc(e){const t=at();if(!t)throw new Error("FIREBASE_UNAVAILABLE");const n=Rs(e);if(!n)throw new Error("EMAIL_REQUIRED");await t.sendPasswordResetEmail(n)}async function Xs(){if(Ks(),b.apkPlayerId=null,Cn(null),b.role==="player"||b.account&&b.account.role==="player"){const e=at();if(e)try{await e.signOut()}catch{}b.user=null,b.account=null}b.apkAdminUnlocked?(b.role="admin",b.playerId=null):(b.role="guest",b.playerId=null)}async function Js(){Ks(),b.apkAdminUnlocked=!1,b.apkPlayerId=null,Fa(!1),Cn(null);const e=at();if(e)try{await e.signOut()}catch{}b.user=null,b.account=null,b.role="guest",b.playerId=null}function Xc(e){const t=at();return t?t.onAuthStateChanged(async n=>{if(!n){if(b.user=null,b.account=null,b.apkAdminUnlocked){b.role="admin",b.playerId=null,b.authChecked=!0,e({role:"admin",verified:!0});return}if(b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,b.authChecked=!0,e({role:"player",playerId:b.apkPlayerId,verified:!0});return}b.role="guest",b.playerId=null,b.authChecked=!0,e({role:"guest",verified:!1});return}const r=await Va(n);if(b.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(b.apkPlayerId=r.playerId,Cn(r.playerId)),!r.ok&&b.apkAdminUnlocked){b.role="admin",e({role:"admin",verified:!0});return}if(!r.ok&&b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,e({role:"player",playerId:b.apkPlayerId,verified:!0});return}e({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(b.authChecked=!0,b.apkAdminUnlocked?(b.role="admin",e({role:"admin",verified:!0})):b.apkPlayerId?(b.role="player",b.playerId=b.apkPlayerId,e({role:"player",playerId:b.apkPlayerId,verified:!0})):e({role:"guest",verified:!1}),()=>{})}function Ga(e){return e?ke()||et()===e?!0:!!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId===e):!1}async function Zt(e,t){const n=De();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Ga(e))throw new Error("NOT_ALLOWED");const r=b.players.find(o=>o.id===e)||lt.find(o=>o.id===e);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${e}`,i=Array.isArray(t.socials)?t.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:e,jersey:String(t.jersey??r.jersey??"").trim(),nick:String(t.nick??r.nick??"").trim(),bio:String(t.bio??r.bio??"").trim(),socials:i,updatedMs:Date.now(),updatedAt:Ua()};"image"in t&&(s.image=String(t.image||""));try{if(await n.collection("PlayerProfiles").doc(a).set(Te("PlayerProfiles",s),{merge:!0}),"jersey"in t||"image"in t){const o=Te("TeamPlayers",{id:e,jersey:s.jersey,updatedMs:s.updatedMs,..."image"in t?{image:s.image}:{}});try{await n.collection("TeamPlayers").doc(e).set(o,{merge:!0})}catch{}}await Ae()}catch(o){throw it(o)}}async function Qs(e,t){const n=De();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(t||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!Ga(e))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(e).set(Te("Availability",{playerId:e,status:r}),{merge:!0}),await Ae()}catch(a){throw it(a)}}async function we(e,t,n){const r=De();if(!r||!ke())throw new Error("ADMIN_REQUIRED");const a=Te(e,n),i=t&&!String(t).startsWith("loc_")?String(t):"";try{if((e==="Honours"||e==="Socials")&&(await r.collection(e).limit(1).get()).empty){const o=e==="Honours"?Mn:En,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==i){const{_docId:u,...d}=c;l.set(r.collection(e).doc(u),Te(e,d),{merge:!0})}}),await l.commit()}i?await r.collection(e).doc(i).set(a,{merge:!0}):await r.collection(e).add(Te(e,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Ae()}catch(s){throw it(s)}}async function Vi(e,t){const n=De();if(!n||!ke())throw new Error("ADMIN_REQUIRED");const r=Te("Matches",t),a=e&&!String(e).startsWith("loc_")?String(e):"";try{let i=a;a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add(Te("Matches",{...t,createdMs:(t==null?void 0:t.createdMs)||Date.now()}))).id;const s={...t};typeof s.note=="string"&&/\[\[RDM_BEST\]\]/.test(s.note)&&(s.isBestMatch=!0,s.bestMatch=!0,s.note=qa(s.note));const o=b.matches.findIndex(l=>l._docId===i||e&&l._docId===e);if(o>=0?b.matches[o]={...b.matches[o],...s,_docId:i}:b.matches.unshift({...s,_docId:i,createdMs:t.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return i}catch(i){throw it(i)}}async function Jc(e,t){const n=De();if(!n||!ke())throw new Error("ADMIN_REQUIRED");const r=Date.now(),a=b.players.find(c=>c.id===e),i=Array.isArray(t.socials)?t.socials.slice(0,3):Array.isArray(a==null?void 0:a.socials)?a.socials.slice(0,3):[],s=Te("TeamPlayers",{id:e,name:String(t.name||"").trim(),role:String(t.role||"").trim(),detail:String(t.detail||"").trim(),jersey:String(t.jersey||"").trim(),active:!0,updatedMs:r,..."image"in t&&t.image!==void 0&&t.image!==null?{image:String(t.image)}:{}}),o=(a==null?void 0:a._profileUid)||`profile_${e}`,l=Te("PlayerProfiles",{playerId:e,name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:String(t.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(t.bio??(a==null?void 0:a.bio)??"").trim(),socials:i,updatedMs:r,..."image"in t&&t.image!==void 0&&t.image!==null?{image:String(t.image)}:{}});try{await n.collection("TeamPlayers").doc(e).set(s,{merge:!0}),await n.collection("PlayerProfiles").doc(o).set(l,{merge:!0}),await Ae()}catch(c){throw it(c)}}async function Qc(e){const t=De();if(!t||!ke())throw new Error("ADMIN_REQUIRED");const n=Number(e.appVersionCode),r=Te("BrandSettings",{appVersion:String(e.appVersion||W.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:b.appVersionCode||fe.versionCode,updateNotes:String(e.updateNotes??"").trim(),forceUpdate:!!e.forceUpdate,apkDownloadUrl:String(e.apkDownloadUrl||W.apkDownloadUrl).trim(),apkReleasesUrl:String(e.apkReleasesUrl||W.apkReleasesUrl).trim(),updatedMs:Date.now(),...e.logo?{logo:String(e.logo)}:{}});try{await t.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Ae()}catch(a){throw it(a)}}function Zs(e){e&&(e.logo&&!It(e.logo)&&(b.brandLogo=e.logo),e.apkDownloadUrl&&/^https?:\/\//i.test(String(e.apkDownloadUrl).trim())&&(b.apkDownloadUrl=String(e.apkDownloadUrl).trim()),e.apkReleasesUrl&&/^https?:\/\//i.test(String(e.apkReleasesUrl).trim())&&(b.apkReleasesUrl=String(e.apkReleasesUrl).trim()),e.appVersion&&(b.appVersion=String(e.appVersion).trim()),Number.isFinite(Number(e.appVersionCode))&&(b.appVersionCode=Number(e.appVersionCode)),"updateNotes"in e&&(b.updateNotes=String(e.updateNotes||"")),"forceUpdate"in e&&(b.forceUpdate=!!e.forceUpdate))}async function Zc(){const e=await Ds();return e&&(e.versionName||e.versionCode)&&(b.nativeVersionName=String(e.versionName||fe.versionName).trim(),b.nativeVersionCode=Number(e.versionCode)||fe.versionCode,b.otaBuild=Number(e.otaBuild)||0,b.otaVersion=String(e.otaVersion||""),b.canInstallPackages=!!e.canInstallPackages),e}function yn(){var i;const e=b.nativeVersionName||fe.versionName,t=Number(b.nativeVersionCode)||fe.versionCode,n=[];(b.appVersion||b.appVersionCode)&&n.push({versionName:b.appVersion||e,versionCode:Number(b.appVersionCode)||t,apkDownloadUrl:b.apkDownloadUrl||W.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||W.apkReleasesUrl,notes:b.updateNotes||"",forceUpdate:!!b.forceUpdate}),b.remoteVersionInfo&&n.push(b.remoteVersionInfo);let r={versionName:e,versionCode:t,apkDownloadUrl:b.apkDownloadUrl||W.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||W.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Xr(r.versionName,o)<0,u=Xr(r.versionName,o)===0&&l>r.versionCode;(c||u||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:Hs({installedVersionCode:t,installedVersionName:e,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:e,currentCode:t,otaBuild:Number(b.otaBuild)||0,otaVersion:b.otaVersion||"",canInstallPackages:!!b.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((i=b.remoteVersionInfo)==null?void 0:i.source)||"metadata.json"}}async function ed(){await Zc().catch(()=>null);const e=await qs({isNative:dt()}).catch(()=>null);if(e)return b.remoteVersionInfo={versionName:e.versionName,versionCode:e.versionCode,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,notes:e.notes,forceUpdate:!!e.forceUpdate,source:"metadata.json"},yn();const t=typeof AbortController<"u"?new AbortController:null,n=t?setTimeout(()=>t.abort(),5e3):null,r=[];!dt()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${Kl}?t=${Date.now()}`);for(const a of r)try{const i=await fetch(a,{cache:"no-store",signal:t==null?void 0:t.signal});if(!i.ok)continue;const s=await i.json();if(s&&(s.versionName||s.versionCode)){b.remoteVersionInfo={versionName:String(s.versionName||fe.versionName).trim(),versionCode:Number(s.versionCode)||fe.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||W.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||W.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),yn()}async function aa(){const e=await fc(zl).catch(()=>({updated:!1})),t=await ed();return{otaResult:e,apkUpdate:t}}async function td(e,t){const n=De();if(!n||!ke()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if((e==="Honours"||e==="Socials")&&(await n.collection(e).limit(1).get()).empty){const a=e==="Honours"?Mn:En,i=n.batch();a.forEach(s=>{if(s._docId&&s._docId!==String(t)){const{_docId:o,...l}=s;i.set(n.collection(e).doc(o),zs({...l,updatedAt:Ua()}),{merge:!0})}}),await i.commit(),await Ae();return}await n.collection(e).doc(String(t)).delete(),await Ae()}catch(r){throw it(r)}}async function nd(e){const t=De();if(!t||!ke()||!e)throw new Error("ADMIN_REQUIRED");const n=lt.some(r=>r.id===e);try{n?await t.collection("TeamPlayers").doc(e).set(Te("TeamPlayers",{id:e,active:!1,updatedMs:Date.now()}),{merge:!0}):await t.collection("TeamPlayers").doc(e).delete(),await Ae()}catch(r){throw it(r)}}async function rd(e,t,n){const r=De();if(!r||!ke()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if(n){const a=await r.collection(e).where("pinned","==",!0).get();if(!a.empty){const i=r.batch();a.docs.forEach(s=>{s.id!==t&&i.set(s.ref,Te(e,{pinned:!1}),{merge:!0})}),await i.commit()}}await r.collection(e).doc(t).set(Te(e,{pinned:!!n}),{merge:!0}),await Ae()}catch(a){throw it(a)}}function vt(e,t=960,n=.74){return new Promise((r,a)=>{if(!e)return r("");const i=new FileReader;i.onerror=()=>a(new Error("READ_FAILED")),i.onload=()=>{const s=new Image;s.onerror=()=>a(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,t/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=i.result},i.readAsDataURL(e)})}const Ir="rdm-notify-baseline-v1",Sr="rdm-alerts-history-v1",eo="rdm-perm-prompted-v1",ad=40;function to(e,t){try{const n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function gn(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function id(){try{return localStorage.getItem(eo)!=="1"}catch{return!1}}function nn(){try{localStorage.setItem(eo,"1")}catch{}}function Rn(){const e=to(Sr,[]);return Array.isArray(e)?e:[]}function no(){return Rn().filter(e=>!e.read).length}function ro(){const e=Rn().map(t=>({...t,read:!0}));gn(Sr,e),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function ao(){gn(Sr,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function sd(e){if(!e.length)return;const t=Rn(),n=[...e,...t].slice(0,ad);gn(Sr,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function od(e){const t={};return(e.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const a=String(n.matchStatus||n.status||n.result||"").trim(),i=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");t[`match:${r}`]={sig:`${n.opponent||""}|${a}|${i}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||i||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(e.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(e.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official club notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(e.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(e.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"subpage",morePage:"xi"}})}),(e.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(t[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(e.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(t[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(e.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(t[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(e.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(t[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),t}async function Fn(e){var o,l,c;if(!e||!((o=e.players)!=null&&o.length)&&!((l=e.matches)!=null&&l.length)&&!((c=e.news)!=null&&c.length))return;const t=od(e),n=to(Ir,null);if(!n||!n.initialized){const u={};Object.keys(t).forEach(d=>{u[d]=t[d].sig}),gn(Ir,{initialized:!0,signatures:u,updatedAt:Date.now()});return}const r=n.signatures||{},a=[],i=Date.now();Object.entries(t).forEach(([u,d])=>{const p=r[u];p!==d.sig&&(p===void 0||!u.startsWith("player:"))&&a.push({id:`${u}:${i}`,title:d.title,body:d.body,tag:d.tag,target:d.target,timeMs:i,read:!1})});const s={};if(Object.keys(t).forEach(u=>{s[u]=t[u].sig}),gn(Ir,{initialized:!0,signatures:s,updatedAt:i}),a.length){sd(a);const u=a.slice(0,3);for(let d=0;d<u.length;d++){const p=u[d];await Sc({title:p.title,body:p.body,tag:p.tag,id:Math.floor(i%1e5+d)})}}}const ia="__rdmPremiumSelectAttached";let Gn=null,Br=null,sa=null,Dr=!1;function ld(e){sa=typeof e=="function"?e:null}function st(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Or(e){const t=String(e||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!t)return"RD";const n=t.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():t.slice(0,2).toUpperCase()}function io(e,t){var o;const n=String(e||"").trim(),r=String((t==null?void 0:t.value)??""),a=((o=t==null?void 0:t.getAttribute)==null?void 0:o.call(t,"data-sub"))||"",i=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(i)return{title:i[1].trim(),sub:a||i[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(r)||/\bRDM\d+\b/i.test(n),initials:Or(i[1])};const s=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return s?{title:s[1].trim(),sub:a||s[2].trim(),isEntity:/\bRDM\d+\b/i.test(r),initials:Or(s[1])}:{title:n||"Select Option",sub:a,isEntity:/^RDM\d+$/i.test(r),initials:Or(n)}}function cd(e){const t=e.getAttribute("data-select-title");if(t)return t.trim();const n=e.getAttribute("aria-label");if(n)return n.trim();const r=e.closest("label");if(r){const a=r.querySelector(":scope > span, :scope > .proLabel");if(a!=null&&a.textContent)return a.textContent.replace(/\*/g,"").trim();const i=r.cloneNode(!0);i.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(o=>o.remove());const s=i.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(s)return s}if(e.id){const a=document.querySelector(`label[for="${CSS.escape(e.id)}"]`);if(a!=null&&a.textContent)return a.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function dd(e){var t;return(t=e==null?void 0:e.options)!=null&&t.length?e.selectedIndex>=0&&e.options[e.selectedIndex]?e.options[e.selectedIndex]:e.options[0]||null:null}function gt(e){if(!e||!e._rdmTrigger)return;const t=e._rdmTrigger,n=e._rdmWrap,r=dd(e),a=r?r.textContent.trim():"Select…",i=io(a,r),s=t.querySelector(".rdmSelectTriggerValue"),o=t.querySelector(".rdmSelectTriggerMeta");s&&(s.textContent=i.title),o&&(i.sub?(o.textContent=i.sub,o.hidden=!1):(o.textContent="",o.hidden=!0));const l=!!e.disabled;t.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!e.hidden)}function en(e=!0){if(!Gn)return;const{overlay:t,trigger:n,cleanup:r}=Gn;if(Gn=null,r==null||r(),t.classList.remove("is-open"),setTimeout(()=>t.remove(),180),e&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function Fr(e){var $;if(!e||e.disabled||!(($=e.options)!=null&&$.length))return;en(!1);const t=cd(e),n=Array.from(e.options),r=e.value,a=e.selectedIndex,i=n.length>=7||e.getAttribute("data-searchable")==="true",s=document.createElement("div");s.className="rdmSelectOverlay",s.setAttribute("role","presentation");const o=n.map((g,v)=>{const S=io(g.textContent,g),w=g.getAttribute("data-avatar")||(sa?sa(g.value,g):""),x=v===a||a<0&&g.value===r;return{idx:v,value:g.value,disabled:!!g.disabled,rawText:g.textContent.trim(),title:S.title,sub:S.sub,isEntity:S.isEntity||!!w,initials:S.initials,avatarUrl:w||"",selected:x}}),l=g=>g.length?g.map(v=>`
      <button
        type="button"
        class="rdmSelectOption${v.selected?" is-selected":""}"
        role="option"
        aria-selected="${v.selected?"true":"false"}"
        data-opt-idx="${v.idx}"
        ${v.disabled?"disabled":""}
      >
        ${v.isEntity?`
          <span class="rdmSelectAvatar" aria-hidden="true">
            ${v.avatarUrl?`<img src="${st(v.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}
            <span>${st(v.initials)}</span>
          </span>
        `:""}
        <span class="rdmSelectOptionText">
          <span class="rdmSelectOptionTitle">${st(v.title)}</span>
          ${v.sub?`<span class="rdmSelectOptionSub">${st(v.sub)}</span>`:""}
        </span>
        <span class="rdmSelectCheck" aria-hidden="true">
          ${v.selected?'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':""}
        </span>
      </button>
    `).join(""):'<div class="rdmSelectEmpty">No matching option found</div>';s.innerHTML=`
    <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${st(t)}">
      <div class="rdmSelectHandle" aria-hidden="true"></div>
      <div class="rdmSelectHead">
        <div class="rdmSelectHeadText">
          <span class="rdmSelectKicker">Choose Option</span>
          <h3 class="rdmSelectTitle">${st(t)}</h3>
          <span class="rdmSelectCount">${o.length} ${o.length===1?"option":"options"}</span>
        </div>
        <button type="button" class="rdmSelectClose" aria-label="Close selector">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      ${i?`
        <div class="rdmSelectSearchWrap">
          <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" class="rdmSelectSearchInput" placeholder="Search ${st(t.toLowerCase())}..." autocomplete="off">
        </div>
      `:""}
      <div class="rdmSelectList" role="listbox" aria-label="${st(t)}">
        ${l(o)}
      </div>
    </div>
  `,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-open"));const c=s.querySelector(".rdmSelectList"),u=s.querySelector(".rdmSelectSearchInput"),d=s.querySelector(".rdmSelectClose"),p=e._rdmTrigger;p&&p.setAttribute("aria-expanded","true");const h=g=>{const v=Number(g),S=e.options[v];if(!S||S.disabled)return;const w=e.selectedIndex!==v||e.value!==S.value;e.selectedIndex=v,e.value!==S.value&&(e.value=S.value),gt(e),en(!0),w&&(e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",g=>{const v=g.target.closest(".rdmSelectOption");v&&!v.disabled&&h(v.dataset.optIdx)}),u&&u.addEventListener("input",()=>{const g=u.value.trim().toLowerCase(),v=g?o.filter(S=>`${S.rawText} ${S.title} ${S.sub} ${S.value}`.toLowerCase().includes(g)):o;c.innerHTML=l(v)}),d==null||d.addEventListener("click",()=>en(!0)),s.addEventListener("click",g=>{g.target===s&&en(!0)});const m=g=>{var v;if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),en(!0);return}if(g.key==="ArrowDown"||g.key==="ArrowUp"){const S=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!S.length)return;g.preventDefault();const w=S.findIndex(_=>_===document.activeElement),x=g.key==="ArrowDown"?w<S.length-1?w+1:0:w>0?w-1:S.length-1;(v=S[x])==null||v.focus()}};document.addEventListener("keydown",m,!0),Gn={overlay:s,trigger:p,cleanup:()=>{document.removeEventListener("keydown",m,!0),p&&p.setAttribute("aria-expanded","false")}},setTimeout(()=>{var v,S;const g=c.querySelector(".rdmSelectOption.is-selected");g&&g.scrollIntoView({block:"center",behavior:"instant"}),u&&((v=window.matchMedia)!=null&&v.call(window,"(pointer: fine)").matches)?u.focus({preventScroll:!0}):(S=g||c.querySelector(".rdmSelectOption"))==null||S.focus({preventScroll:!0})},45)}function ud(e){var i;if(!e||e[ia]||e.hasAttribute("data-native-select")||e.multiple)return;e[ia]=!0;const t=document.createElement("div");t.className="rdmSelectWrap",e.className&&(t.dataset.sourceClass=e.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(i=e.parentNode)==null||i.insertBefore(t,e),t.appendChild(n),t.appendChild(e),e.classList.add("rdmNativeSelectHidden"),e.setAttribute("tabindex","-1"),e.setAttribute("aria-hidden","true"),e._rdmTrigger=n,e._rdmWrap=t,n.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation(),Fr(e)}),n.addEventListener("keydown",s=>{(s.key==="ArrowDown"||s.key==="ArrowUp"||s.key===" "||s.key==="Enter")&&(s.preventDefault(),Fr(e))}),e.addEventListener("change",()=>gt(e)),e.addEventListener("invalid",s=>{s.preventDefault(),n.focus({preventScroll:!1}),Fr(e)});const r=e.form;r&&!r.__rdmSelectResetBound&&(r.__rdmSelectResetBound=!0,r.addEventListener("reset",()=>{requestAnimationFrame(()=>vn(r))}));try{const s=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),o=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");s!=null&&s.get&&(s!=null&&s.set)&&Object.defineProperty(e,"value",{configurable:!0,get(){return s.get.call(this)},set(l){s.set.call(this,l),gt(this)}}),o!=null&&o.get&&(o!=null&&o.set)&&Object.defineProperty(e,"selectedIndex",{configurable:!0,get(){return o.get.call(this)},set(l){o.set.call(this,l),gt(this)}})}catch{}new MutationObserver(()=>gt(e)).observe(e,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),gt(e)}function vn(e=document){if(!e)return;(e instanceof Element||e instanceof Document?e:document).querySelectorAll("select").forEach(r=>{r[ia]?gt(r):ud(r)})}function pd(){vn(document),!(Br||!document.body)&&(Br=new MutationObserver(e=>{var t;for(const n of e)if(n.type==="childList"&&((t=n.addedNodes)!=null&&t.length)){Dr||(Dr=!0,requestAnimationFrame(()=>{Dr=!1,vn(document)}));break}}),Br.observe(document.body,{childList:!0,subtree:!0}))}let dn=[];function L(e){const t=document.getElementById("rdmToast");t&&(t.textContent=String(e||""),t.classList.add("show"),clearTimeout(t._timer),t._timer=setTimeout(()=>t.classList.remove("show"),2200))}function bt(){return!!document.querySelector(".rdmSelectOverlay")||dn.length>0}function so(){const e=document.querySelector(".rdmSelectOverlay");if(e){const n=e.querySelector(".rdmSelectClose");return n?n.click():e.remove(),!0}const t=dn.pop();return t&&t.isConnected?(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function He(e){return dn.push(e),()=>{dn=dn.filter(t=>t!==e),e.isConnected&&(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function oo(e){return(e==null?void 0:e.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((e==null?void 0:e.message)||""))}function Ht({title:e,message:t,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
  `,document.body.appendChild(s);const o=He(s);s.querySelector("[data-cancel]").onclick=o,s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(u){if(oo(u)&&typeof i=="function"){o(),i(u);return}c.disabled=!1,L((u==null?void 0:u.message)||"Action failed")}}}function Wt({title:e,subtitle:t="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const u=c.required?"required":"",d=f(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <textarea name="${f(c.name)}" rows="${c.rows||4}" placeholder="${f(c.placeholder||"")}" ${u}>${d}</textarea>
        </label>
      `;if(c.type==="select"){const p=(c.options||[]).map(h=>{const m=typeof h=="object"?h.value:h,$=typeof h=="object"?h.label:h,g=String(m)===String(c.value??"")?"selected":"";return`<option value="${f(m)}" ${g}>${f($)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <select name="${f(c.name)}">${p}</select>
        </label>
      `}return c.type==="checkbox"?`
        <label class="checkboxRow">
          <input type="checkbox" name="${f(c.name)}" ${c.checked?"checked":""}>
          <span>${f(c.label)}</span>
        </label>
      `:c.type==="file"?`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <input type="file" name="${f(c.name)}" accept="image/*" ${u}>
        </label>
      `:`
      <label class="fieldBlock">
        <span>${f(c.label)}</span>
        <input type="${f(c.type||"text")}" name="${f(c.name)}" value="${d}" placeholder="${f(c.placeholder||"")}" ${u}>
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
  `,document.body.appendChild(s),vn(s);const l=He(s);s.querySelector("[data-cancel]").onclick=l,s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const u=c.currentTarget,d=u.querySelector('[type="submit"]');d.disabled=!0;try{const p={};n.forEach(h=>{var $;const m=u.elements[h.name];m&&(h.type==="checkbox"?p[h.name]=m.checked:h.type==="file"?p[h.name]=(($=m.files)==null?void 0:$[0])||null:h.type==="textarea"?p[h.name]=String(m.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):p[h.name]=String(m.value??"").trim())}),await a(p),l()}catch(p){if(oo(p)&&typeof i=="function"){l(),i(p);return}d.disabled=!1,L((p==null?void 0:p.message)||"Save failed")}}}function Ur({currentTheme:e,onSelectTheme:t}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${Ma.map(a=>`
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
  `,document.body.appendChild(n);const r=He(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",a=>{a.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{t(a.dataset.pickTheme),r()})})}function ji(e,t=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=He(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function hd({onSaveDataUrl:e}){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=He(s);s.querySelector("[data-close-sheet]").onclick=o;const l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),u=l.getContext("2d"),d={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},p=()=>{u.clearRect(0,0,300,300);const m=Math.max(300/i.width,300/i.height)*d.scale,$=i.width*m,g=i.height*m,v=(300-$)/2+d.x,S=(300-g)/2+d.y;u.save(),u.beginPath(),u.arc(150,150,146,0,Math.PI*2),u.clip(),u.drawImage(i,v,S,$,g),u.restore()};p(),c.oninput=h=>{d.scale=Number(h.target.value)||1,p()},l.onpointerdown=h=>{d.drag=!0,d.lx=h.clientX,d.ly=h.clientY,l.setPointerCapture(h.pointerId)},l.onpointermove=h=>{d.drag&&(d.x+=h.clientX-d.lx,d.y+=h.clientY-d.ly,d.lx=h.clientX,d.ly=h.clientY,p())},l.onpointerup=()=>{d.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",h=>{h.target===s&&o()}),s.querySelector("[data-save]").onclick=async h=>{const m=h.currentTarget;m.disabled=!0;try{const $=document.createElement("canvas");$.width=320,$.height=320,$.getContext("2d").drawImage(l,0,0,320,320);const g=$.toDataURL("image/jpeg",.72);await e(g),o()}catch($){m.disabled=!1,L(($==null?void 0:$.message)||"Photo save failed")}}},i.src=r.result},r.readAsDataURL(n)},t.click()}async function lo({player:e,stat:t=null,availability:n="",potmCount:r=0,brandLogo:a}){var X;try{(X=document.fonts)!=null&&X.ready&&await Promise.race([document.fonts.ready,new Promise(Y=>setTimeout(Y,400))])}catch{}const i=1080,o=document.createElement("canvas").getContext("2d"),l=(Y,J,U,ee)=>{Y.font=ee;const z=String(J||"").replace(/\r/g,"").split(`
`),C=[];for(const N of z){const j=N.trim();if(!j){C.length&&C[C.length-1]!==""&&C.push("");continue}const Q=j.split(/\s+/);let Z="";for(const ae of Q){const Ee=Z?`${Z} ${ae}`:ae;if(Y.measureText(Ee).width<=U)Z=Ee;else if(Z&&C.push(Z),Y.measureText(ae).width<=U)Z=ae;else{let pe="";for(const Pe of ae)Y.measureText(pe+Pe).width<=U?pe+=Pe:(pe&&C.push(pe),pe=Pe);Z=pe}}Z&&C.push(Z)}for(;C.length&&C[C.length-1]==="";)C.pop();return C},c=Ue[e.id]||e.id,u=P(e.name||"RDM Player"),d=P(e.role||"Squad Member"),p=P(e.detail||""),h=P(e.nick||""),m=P(n||"Squad Member"),$=P(e.bio||""),g=(Array.isArray(e.socials)?e.socials:[]).filter(Y=>Y&&(typeof Y=="string"||Y.url||Y.name)),v=l(o,u,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),S=p?l(o,p,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],w=$?l(o,$,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],x=Math.max(1,v.length)*56,_=S.length?S.length*32+12:0,T=h?34:0,V=r>0?44:0,A=440+x+_+T+V,R=114,D=386,H=w.length?96+w.length*32:120,M=g.length?Math.ceil(g.length/2):0,q=M?88+M*80:0,re=110,E=68,B=24;let I=24+A+B+R+B+D+B+H;q&&(I+=B+q),I+=B+re;const ne=Math.max(1520,I+88),ie=document.createElement("canvas");ie.width=i,ie.height=ne;const y=ie.getContext("2d"),F=async Y=>{const J=String(Y||"").trim();if(!J)throw new Error("empty image");const U=ee=>new Promise((z,C)=>{const N=new Image;!ee.startsWith("data:")&&!ee.startsWith("blob:")&&(N.crossOrigin="anonymous");const j=setTimeout(()=>C(new Error("image timeout")),6500);N.onload=()=>{clearTimeout(j),z(N)},N.onerror=()=>{clearTimeout(j),C(new Error("image load failed"))},N.src=ee});if(/^https?:\/\//i.test(J)&&typeof fetch=="function"){const ee=typeof AbortController<"u"?new AbortController:null,z=ee?setTimeout(()=>{try{ee.abort()}catch{}},6e3):null;try{const C=await fetch(J,{mode:"cors",credentials:"omit",cache:"no-store",signal:ee==null?void 0:ee.signal});if(C.ok){const N=await C.blob(),j=URL.createObjectURL(N);return O.push(j),await U(j)}}catch{}finally{z&&clearTimeout(z)}}return await U(J)},O=[];try{const Y=(te,se,he,ve,ft)=>{const xe=Math.min(ft,he/2,ve/2);y.beginPath(),y.moveTo(te+xe,se),y.arcTo(te+he,se,te+he,se+ve,xe),y.arcTo(te+he,se+ve,te,se+ve,xe),y.arcTo(te,se+ve,te,se,xe),y.arcTo(te,se,te+he,se,xe),y.closePath()},J=(te,se,he,ve,ft,xe,je,Tr=1.5)=>{Y(te,se,he,ve,ft),xe&&(y.fillStyle=xe,y.fill()),je&&(y.strokeStyle=je,y.lineWidth=Tr,y.stroke())},U=y.createLinearGradient(0,0,0,ne);U.addColorStop(0,"#E9EAF0"),U.addColorStop(.45,"#F5F5F7"),U.addColorStop(1,"#E6E7ED"),y.fillStyle=U,y.fillRect(0,0,i,ne);const ee=y.createRadialGradient(i/2,160,40,i/2,160,560);ee.addColorStop(0,"rgba(200, 30, 37, 0.10)"),ee.addColorStop(1,"rgba(200, 30, 37, 0)"),y.fillStyle=ee,y.fillRect(0,0,i,720),y.save(),y.shadowColor="rgba(15, 23, 42, 0.14)",y.shadowBlur=42,y.shadowOffsetY=16,J(44,44,i-88,ne-88,44,"#FFFFFF",null),y.restore(),J(44,44,i-88,ne-88,44,null,"#DCDCE3",2);const z=68,C=E,N=i-136;y.save(),Y(z,C,N,A,34),y.clip();const j=y.createLinearGradient(z,C,z+N,C+A);j.addColorStop(0,"#101217"),j.addColorStop(.55,"#1D0A10"),j.addColorStop(1,"#2D0D16"),y.fillStyle=j,y.fillRect(z,C,N,A);const Q=y.createRadialGradient(i/2,C+250,20,i/2,C+250,340);Q.addColorStop(0,"rgba(225, 29, 72, 0.28)"),Q.addColorStop(1,"rgba(225, 29, 72, 0)"),y.fillStyle=Q,y.fillRect(z,C,N,A);let Z=null;try{Z=await F(a||W.logoPath)}catch{try{Z=await F(W.logoPath)}catch{}}Z?(y.save(),y.beginPath(),y.arc(z+60,C+56,28,0,Math.PI*2),y.fillStyle="#9E9E9E",y.fill(),y.clip(),y.drawImage(Z,z+32,C+28,56,56),y.restore()):(y.save(),y.beginPath(),y.arc(z+60,C+56,28,0,Math.PI*2),y.fillStyle="#C81E25",y.fill(),y.fillStyle="#FFFFFF",y.font='700 18px "Outfit", sans-serif',y.textAlign="center",y.fillText("RDM",z+60,C+62),y.restore()),y.strokeStyle="rgba(255,255,255,0.28)",y.lineWidth=2,y.beginPath(),y.arc(z+60,C+56,28,0,Math.PI*2),y.stroke(),y.textAlign="left",y.fillStyle="#FFFFFF",y.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Rehan Dominators Mahuawan",z+102,C+52),y.fillStyle="rgba(255, 255, 255, 0.68)",y.font='600 15px "Plus Jakarta Sans", sans-serif',y.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",z+102,C+75);const ae=`${c} · ${e.id}`;y.font='700 16px "JetBrains Mono", monospace';const Ee=Math.max(150,y.measureText(ae).width+36);J(z+N-Ee-30,C+34,Ee,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),y.textAlign="center",y.fillStyle="#F8FAFC",y.fillText(ae,z+N-Ee/2-30,C+60);let pe=null;try{pe=await F(gr(e.image,a))}catch{pe=Z}const Pe=C+236,Ce=118;if(y.save(),y.beginPath(),y.arc(i/2,Pe,Ce,0,Math.PI*2),y.fillStyle="#18181B",y.fill(),y.clip(),pe){const te=Math.max(Ce*2/pe.width,Ce*2/pe.height);y.drawImage(pe,i/2-pe.width*te/2,Pe-pe.height*te/2,pe.width*te,pe.height*te)}else{const te=u.split(/\s+/).filter(Boolean).slice(0,2).map(se=>se[0].toUpperCase()).join("")||"RD";y.fillStyle="#E11D48",y.fillRect(i/2-Ce,Pe-Ce,Ce*2,Ce*2),y.fillStyle="#FFFFFF",y.font='700 72px "Outfit", sans-serif',y.textAlign="center",y.fillText(te,i/2,Pe+24)}y.restore(),y.strokeStyle="#E11D48",y.lineWidth=6,y.beginPath(),y.arc(i/2,Pe,Ce+5,0,Math.PI*2),y.stroke(),y.strokeStyle="rgba(255,255,255,0.22)",y.lineWidth=2,y.beginPath(),y.arc(i/2,Pe,Ce+13,0,Math.PI*2),y.stroke(),y.font='700 18px "Plus Jakarta Sans", sans-serif';const ht=Math.min(N-80,Math.max(200,y.measureText(d).width+48));J(i/2-ht/2,C+372,ht,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),y.fillStyle="#FECDD3",y.textAlign="center",y.fillText(d,i/2,C+397);let Re=C+462;y.fillStyle="#FFFFFF",y.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const te of v)y.fillText(te,i/2,Re),Re+=56;if(r>0){const te=`★ ${r}× Player of the Match`;y.font='700 17px "Plus Jakarta Sans", sans-serif';const se=Math.max(210,y.measureText(te).width+40);J(i/2-se/2,Re-22,se,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),y.fillStyle="#FDE68A",y.fillText(te,i/2,Re+2),Re+=44}if(h&&(y.fillStyle="rgba(255, 255, 255, 0.78)",y.font='600 19px "Plus Jakarta Sans", sans-serif',y.fillText(`Nickname: "${h}"`,i/2,Re),Re+=34),S.length){y.fillStyle="rgba(255, 255, 255, 0.86)",y.font='500 22px "Plus Jakarta Sans", sans-serif';for(const te of S)y.fillText(te,i/2,Re+6),Re+=32}y.restore(),J(z,C,N,A,34,null,"rgba(255,255,255,0.12)",1.5);let le=C+A+B;const Ct=[["PLAYER CODE",c],["SQUAD ID",e.id||"—"],["JERSEY NO",e.jersey?`#${e.jersey}`:"—"],["MATCH STATUS",m]],Ve=(N-36)/4;Ct.forEach(([te,se],he)=>{const ve=z+he*(Ve+12);J(ve,le,Ve,R,22,"#F5F5F7","#E4E4EA",1.5),y.textAlign="center",y.fillStyle="#C81E25",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(te,ve+Ve/2,le+38),y.fillStyle="#0F172A",y.font=se.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',y.fillText(se,ve+Ve/2,le+78,Ve-20)}),le+=R+B,J(z,le,N,D,28,"#F5F5F7","#E4E4EA",1.5),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("PERFORMANCE RECORD",z+28,le+38),y.fillStyle="#0F172A",y.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Verified Career Statistics",z+28,le+70),y.textAlign="right",y.fillStyle="#64748B",y.font='600 15px "JetBrains Mono", monospace',y.fillText(t?"OFFICIAL MATCH STATS":"SEASON LOG READY",z+N-28,le+56);const Wl=[["MATCHES",String(Number((t==null?void 0:t.matches)||0))],["RUNS SCORED",String(Number((t==null?void 0:t.runs)||0))],["HIGH SCORE",String(Number((t==null?void 0:t.highScore)||0))],["WICKETS",String(Number((t==null?void 0:t.wickets)||0))]],In=(N-56-36)/4,Bn=le+94;Wl.forEach(([te,se],he)=>{const ve=z+28+he*(In+12);J(ve,Bn,In,118,20,"#FFFFFF","#E4E4EA",1.5),y.textAlign="center",y.fillStyle="#0F172A",y.font='700 42px "Outfit", sans-serif',y.fillText(se,ve+In/2,Bn+62),y.fillStyle="#64748B",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(te,ve+In/2,Bn+94)});const Vl=[["BALLS FACED",String(Number((t==null?void 0:t.ballsFaced)||0))],["4s / 6s",`${Number((t==null?void 0:t.fours)||0)} / ${Number((t==null?void 0:t.sixes)||0)}`],["50s / 100s",`${Number((t==null?void 0:t.fifties)||0)} / ${Number((t==null?void 0:t.hundreds)||0)}`],["STRIKE RATE",String(Number((t==null?void 0:t.strikeRate)||0))],["ECONOMY",String(Number((t==null?void 0:t.economy)||0))],["BEST BOWLING",String((t==null?void 0:t.bestBowling)||"—")],["RUN OUTS",String(Number((t==null?void 0:t.runOuts)||0))],["POTM AWARDS",String(r)]],Rr=(N-56-36)/4,jl=Bn+134;if(Vl.forEach(([te,se],he)=>{const ve=he%4,ft=Math.floor(he/4),xe=z+28+ve*(Rr+12),je=jl+ft*68;J(xe,je,Rr,58,16,"#FFFFFF","#E4E4EA",1.2),y.textAlign="left",y.fillStyle="#64748B",y.font='700 12px "Plus Jakarta Sans", sans-serif',y.fillText(te,xe+12,je+34),y.textAlign="right",y.fillStyle="#0F172A",y.font='700 17px "JetBrains Mono", monospace',y.fillText(se,xe+Rr-12,je+35)}),le+=D+B,J(z,le,N,H,28,"#F5F5F7","#E4E4EA",1.5),J(z+24,le+26,6,H-52,3,"#C81E25",null),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("ABOUT PLAYER",z+44,le+42),y.fillStyle="#0F172A",y.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Player Biography & Squad Profile",z+44,le+70),w.length){y.fillStyle="#334155",y.font='500 22px "Plus Jakarta Sans", sans-serif';let te=le+104;for(const se of w)se&&y.fillText(se,z+44,te),te+=32}else y.fillStyle="#475569",y.font='500 21px "Plus Jakarta Sans", sans-serif',y.fillText(`Official squad member of Rehan Dominators Mahuawan (${d}).`,z+44,le+102);if(le+=H+B,q){J(z,le,N,q,28,"#F5F5F7","#E4E4EA",1.5),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("OFFICIAL CONNECTIONS",z+28,le+38),y.fillStyle="#0F172A",y.font='700 22px "Outfit", sans-serif',y.fillText("Verified Social Profiles",z+28,le+66);const te=(N-56-14)/2;g.forEach((se,he)=>{const ve=he%2,ft=Math.floor(he/2),xe=z+28+ve*(te+14),je=le+84+ft*74,Tr=P(typeof se=="string"?`Social ${he+1}`:se.name||`Social ${he+1}`),Gl=String(typeof se=="string"?se:se.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");J(xe,je,te,64,18,"#FFFFFF","#E4E4EA",1.2),y.textAlign="left",y.fillStyle="#0F172A",y.font='700 17px "Plus Jakarta Sans", sans-serif',y.fillText(Tr,xe+18,je+27,te-36),y.fillStyle="#64748B",y.font='500 14px "JetBrains Mono", monospace',y.fillText(Gl||"Verified RDM Link",xe+18,je+49,te-36)}),le+=q+B}y.strokeStyle="#E4E4EA",y.lineWidth=1.5,y.beginPath(),y.moveTo(z,le+4),y.lineTo(z+N,le+4),y.stroke(),y.textAlign="center",y.fillStyle="#B45309",y.font='700 18px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",i/2,le+44),y.fillStyle="#64748B",y.font='600 14px "JetBrains Mono", monospace',y.fillText("REHAN DOMINATORS MAHUWAN · OFFICIAL PLAYER IDENTITY CARD · EST. 2024",i/2,le+74);const Ci=`${e.id}-${String(e.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let Qt=null;try{Qt=await new Promise(te=>{try{ie.toBlob(te,"image/png")}catch{te(null)}})}catch{}let Dn="";try{Dn=ie.toDataURL("image/png")}catch{Qt&&typeof FileReader<"u"&&(Dn=await new Promise(se=>{const he=new FileReader;he.onload=()=>se(String(he.result||"")),he.onerror=()=>se(""),he.readAsDataURL(Qt)}))}const ge=await wc({dataUrl:Dn,blob:Qt,fileName:Ci,playerId:e.id});(ge==null?void 0:ge.method)==="gallery"?L("Player card saved to Gallery"):(ge==null?void 0:ge.method)==="share"?L("Choose Photos / Gallery to save card"):(ge==null?void 0:ge.method)==="downloads"?L("Player card saved to Downloads"):(ge==null?void 0:ge.method)==="cancelled"?L("Card save cancelled"):(ge==null?void 0:ge.method)==="preview"?fd({dataUrl:ge.dataUrl||Dn,blob:ge.blob||Qt,fileName:ge.fileName||Ci,playerName:u,playerId:ge.playerId||e.id}):L("Unable to save card to Gallery")}finally{setTimeout(()=>{O.forEach(Y=>{try{URL.revokeObjectURL(Y)}catch{}})},4e3)}}function fd({dataUrl:e,blob:t,fileName:n,playerName:r="Player",playerId:a=""}){var c,u;const i=document.createElement("div");i.className="sheetOverlay show";const s=e||(t&&typeof URL<"u"?URL.createObjectURL(t):""),o=a?`${W.websiteUrl}?downloadCard=${encodeURIComponent(a)}`:W.websiteUrl;i.innerHTML=`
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
  `,document.body.appendChild(i);const l=He(i);i.querySelector("[data-close-sheet]").onclick=l,i.addEventListener("click",d=>{d.target===i&&l()}),(c=i.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await Na(o)||L("Unable to open browser — check internet connection")}),(u=i.querySelector("#btnCardPreviewShare"))==null||u.addEventListener("click",async()=>{var d;try{if(typeof window<"u"&&((d=window.RdmAndroidBridge)!=null&&d.saveImageToGallery)&&e&&window.RdmAndroidBridge.saveImageToGallery(e,n||"RDM-Player-Card.png")){L("Player card saved to Gallery"),l();return}if(t&&typeof File<"u"&&navigator.share){const p=new File([t],n||"RDM-Player-Card.png",{type:t.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[p]})){await navigator.share({files:[p],title:n||"RDM Player Card"}),L("Choose Photos / Gallery to save card"),l();return}}}catch(p){if(p&&p.name==="AbortError")return}L('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function co({perms:e={},alerts:t=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:a,onOpenInstallSettings:i,onMarkAllRead:s,onClearAlerts:o,onOpenAlertTarget:l}){var h,m,$,g,v;const c=document.createElement("div");c.className="sheetOverlay show";const u=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!e.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!e.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!e.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!e.installUpdates}]:[]],d=S=>S.length?`
      <div class="alertList">
        ${S.map((w,x)=>`
          <button type="button" class="alertRow ${w.read?"":"is-unread"}" data-alert-idx="${x}">
            <div class="alertRowTop">
              <strong>${f(P(w.title||"RDM Update"))}</strong>
              <span>${w.timeMs?new Date(w.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${f(P(w.body||""))}</p>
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
        ${u.map(S=>`
          <div class="permRow">
            <div class="permCopy">
              <strong>${f(S.label)}</strong>
              <span>${f(S.desc)}</span>
            </div>
            <span class="permBadge ${S.granted?"is-ok":"is-needed"}">${S.granted?"Allowed":"Needed"}</span>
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
      <div id="rdmAlertsInboxWrap">${d(t)}</div>
    </div>
  `,document.body.appendChild(c);const p=He(c);c.querySelector("[data-close-sheet]").onclick=p,c.addEventListener("click",S=>{S.target===c&&p()}),(h=c.querySelector("[data-allow-all]"))==null||h.addEventListener("click",async S=>{const w=S.currentTarget;w.disabled=!0;try{const x=await(r==null?void 0:r());L(x!=null&&x.notifications?"All permissions updated":"Please allow permissions when prompted"),p()}catch{w.disabled=!1}}),(m=c.querySelector("[data-open-settings]"))==null||m.addEventListener("click",()=>{a==null||a()}),($=c.querySelector("[data-install-perm]"))==null||$.addEventListener("click",()=>{i==null||i()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{s==null||s(),c.querySelectorAll(".alertRow.is-unread").forEach(S=>S.classList.remove("is-unread")),L("All alerts marked read")}),(v=c.querySelector("[data-clear-alerts]"))==null||v.addEventListener("click",()=>{o==null||o();const S=c.querySelector("#rdmAlertsInboxWrap");S&&(S.innerHTML=d([])),L("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(S=>{S.addEventListener("click",()=>{const w=t[Number(S.dataset.alertIdx)];s==null||s(),p(),w!=null&&w.target&&typeof l=="function"&&l(w.target)})})}function md({currentVersion:e,currentCode:t=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:i=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:u}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const d=document.createElement("div");d.id="rdmUpdateSheetOverlay",d.className="sheetOverlay show";let p=!!(s&&o);const h=s?p?"Allow App Updates Setting":`Update App In-Place (v${f(n)})`:`Download APK v${f(n)}`,m=Number(t)>0?` (Code ${Number(t)})`:"",$=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};d.innerHTML=`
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
        <span class="metaCode">Installed: v${f(e)}${f(m)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${f(n)}${f($)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${f(a||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${p?"":"display:none;"}">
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
        <button type="button" class="btnPrimary" data-download>${h}</button>
      </div>
    </div>
  `,document.body.appendChild(d);const v=He(d),S=d.querySelector("#rdmUpdatePermBox"),w=d.querySelector("#rdmUpdateProgressWrap"),x=d.querySelector("#rdmUpdateStatusText"),_=d.querySelector("#rdmUpdatePercentText"),T=d.querySelector("#rdmUpdateProgressFill"),V=d.querySelector("#rdmUpdateErrorBox"),A=d.querySelector("[data-download]"),R=d.querySelector("[data-later]");let D=()=>{};const H=()=>{D(),v()};typeof u=="function"&&(D=u(({percent:q=0,downloadedBytes:re=0,totalBytes:E=0})=>{w.style.display="block",V.style.display="none";const B=Math.max(0,Math.min(100,Number(q)||0));T.style.width=`${B}%`,_.textContent=`${B}%`;const I=(re/(1024*1024)).toFixed(1);if(E>0){const ne=(E/1048576).toFixed(1);x.textContent=B>=100?"Verifying & opening Android updater...":`Downloading ${I} / ${ne} MB...`}else x.textContent=`Downloading ${I} MB...`}));const M=d.querySelector("[data-close-sheet]");M&&!i&&(M.onclick=()=>{g(),H()}),R&&(R.onclick=()=>{g(),H()}),i||d.addEventListener("click",q=>{q.target===d&&(g(),H())}),A.onclick=async()=>{if(V.style.display="none",s&&p){p=!1,S.style.display="none",A.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),i||H();return}A.disabled=!0,A.textContent="Downloading Update...",w.style.display="block",x.textContent="Starting secure download...";try{const q=await(l==null?void 0:l());if(q&&q.needsPermission){p=!0,S.style.display="flex",w.style.display="none",A.disabled=!1,A.textContent="Allow App Updates Setting";return}x.textContent="Installer ready. Confirm Update on Android prompt.",_.textContent="100%",T.style.width="100%",A.disabled=!1,A.textContent=`Install Update v${n}`,i||setTimeout(()=>H(),900)}catch(q){A.disabled=!1,A.textContent=`Retry Update (v${n})`,V.textContent=(q==null?void 0:q.message)||"Unable to download update. Please check your connection and try again.",V.style.display="block"}}}function Ka({title:e,subtitle:t="",bodyHtml:n="",wide:r=!1,onReady:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
  `,document.body.appendChild(i);const s=He(i);return i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",o=>{o.target===i&&s()}),typeof a=="function"&&a(i,s),s}function bd({player:e,onUnlocked:t,onOpenPasswordReset:n}){var m;const r=document.createElement("div");r.className="sheetOverlay show";const a=P((e==null?void 0:e.name)||"Player");r.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>Edit Security PIN</h3>
          <p class="sheetSub">${f(a)} · Enter 4-digit PIN to edit profile</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinVerifyForm" class="sheetFormBody">
        <div class="fieldGroup">
          <label class="fieldLabel" for="rdmApkPinInput">4-Digit Profile Edit PIN</label>
          <div class="pinInputRow">
            <input id="rdmApkPinInput" class="fieldInput pinCodeInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="••••" required>
            <button type="button" class="btnSecondary btnSm" id="rdmApkPinToggle">Show</button>
          </div>
        </div>
        <div class="pinErrorBanner" id="rdmApkPinErr" hidden></div>
        <div class="sheetActions">
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
          <button type="submit" class="btnPrimary" id="rdmApkPinSubmit">Unlock Editing</button>
        </div>
        <button type="button" class="linkInlineBtn" id="rdmApkPinForgot">Forgot PIN? Reset with Password</button>
      </form>
    </div>
  `,document.body.appendChild(r);const i=He(r);let s=null;const o=()=>{clearInterval(s),i()},l=r.querySelector("#rdmApkPinVerifyForm"),c=r.querySelector("#rdmApkPinInput"),u=r.querySelector("#rdmApkPinToggle"),d=r.querySelector("#rdmApkPinErr"),p=r.querySelector("#rdmApkPinSubmit"),h=()=>{const $=ea(e==null?void 0:e.id);return $>0?(d.textContent=`Too many wrong attempts. Try again in ${$}s or reset PIN with your Password.`,d.hidden=!1,p.disabled=!0):p.disabled&&!s&&(p.disabled=!1),$};return h()>0&&(s=setInterval(()=>{if(!r.isConnected)return clearInterval(s);h()<=0&&(clearInterval(s),s=null,d.hidden=!0,p.disabled=!1)},1e3)),r.querySelector("[data-close-sheet]").onclick=o,r.querySelector("[data-cancel-pin]").onclick=o,r.addEventListener("click",$=>{$.target===r&&o()}),c==null||c.addEventListener("input",()=>{c.value=cn(c.value),ea(e==null?void 0:e.id)<=0&&(d.hidden=!0)}),u==null||u.addEventListener("click",()=>{const $=c.type==="password";c.type=$?"text":"password",u.textContent=$?"Hide":"Show"}),(m=r.querySelector("#rdmApkPinForgot"))==null||m.addEventListener("click",()=>{o(),typeof n=="function"&&n()}),l==null||l.addEventListener("submit",async $=>{$.preventDefault();const g=cn((c==null?void 0:c.value)||"");if(c.value=g,!vr(g)){d.textContent="Enter your exact 4-digit numeric PIN.",d.hidden=!1,c.focus();return}p.disabled=!0;try{const v=await Ic(e==null?void 0:e.id,g);if(v.ok){o(),L("Editing unlocked"),typeof t=="function"&&t();return}v.code==="LOCKED_OUT"?(clearInterval(s),h(),s=setInterval(()=>{if(!r.isConnected)return clearInterval(s);h()<=0&&(clearInterval(s),s=null,d.hidden=!0,p.disabled=!1)},1e3)):(d.textContent=`Incorrect PIN. ${v.attemptsLeft} attempt${v.attemptsLeft===1?"":"s"} remaining.`,d.hidden=!1,p.disabled=!1,c.value="",c.focus())}catch(v){d.textContent=(v==null?void 0:v.message)||"Unable to verify PIN right now.",d.hidden=!1,p.disabled=!1}}),setTimeout(()=>c==null?void 0:c.focus(),60),o}function yd({player:e,mode:t="setup",verifyPassword:n,onChanged:r}){const a=document.createElement("div");a.className="sheetOverlay show";const i=P((e==null?void 0:e.name)||"Player"),s=t==="remove",o={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},l={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};a.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${f(o[t]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${f(o[t]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${f(i)} · ${f(l[t]||"")}</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinManageForm" class="sheetFormBody">
        <div class="fieldGroup">
          <label class="fieldLabel" for="rdmApkPinPw">Player Password (Required)</label>
          <input id="rdmApkPinPw" class="fieldInput" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
        </div>
        ${s?"":`
          <div class="fieldGroup">
            <label class="fieldLabel" for="rdmApkPinNew">${t==="setup"?"New 4-Digit Edit PIN":"New 4-Digit PIN"}</label>
            <input id="rdmApkPinNew" class="fieldInput pinCodeInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="••••" required>
          </div>
          <div class="fieldGroup">
            <label class="fieldLabel" for="rdmApkPinConfirm">Confirm 4-Digit PIN</label>
            <input id="rdmApkPinConfirm" class="fieldInput pinCodeInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="••••" required>
          </div>
        `}
        <div class="pinErrorBanner" id="rdmApkPinManageErr" hidden></div>
        <div class="sheetActions">
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
          <button type="submit" class="btnPrimary ${s?"btnDanger":""}" id="rdmApkPinManageSubmit">${s?"Remove PIN":"Save 4-Digit PIN"}</button>
        </div>
      </form>
    </div>
  `,document.body.appendChild(a);const c=He(a);a.querySelector("[data-close-sheet]").onclick=c,a.querySelector("[data-cancel-pin]").onclick=c,a.addEventListener("click",g=>{g.target===a&&c()});const u=a.querySelector("#rdmApkPinManageForm"),d=a.querySelector("#rdmApkPinPw"),p=a.querySelector("#rdmApkPinNew"),h=a.querySelector("#rdmApkPinConfirm"),m=a.querySelector("#rdmApkPinManageErr"),$=a.querySelector("#rdmApkPinManageSubmit");return[p,h].forEach(g=>{g==null||g.addEventListener("input",()=>{g.value=cn(g.value),m.hidden=!0})}),u==null||u.addEventListener("submit",async g=>{g.preventDefault(),m.hidden=!0;const v=String((d==null?void 0:d.value)||"");if(!v.trim()){m.textContent="Enter your Player Password to continue.",m.hidden=!1,d==null||d.focus();return}let S="";if(!s){S=cn((p==null?void 0:p.value)||"");const w=cn((h==null?void 0:h.value)||"");if(!vr(S)){m.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",m.hidden=!1,p==null||p.focus();return}if(S!==w){m.textContent="PIN confirmation does not match.",m.hidden=!1,h==null||h.focus();return}}$.disabled=!0;try{if(!await(n==null?void 0:n(e==null?void 0:e.id,v))){m.textContent="Incorrect Player Password.",m.hidden=!1,$.disabled=!1,d==null||d.focus();return}s?(Lc(e==null?void 0:e.id),c(),L("Edit PIN lock removed")):(await Nc(e==null?void 0:e.id,S),c(),L(t==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")),typeof r=="function"&&r()}catch(w){m.textContent=(w==null?void 0:w.message)||"Unable to save PIN settings.",m.hidden=!1,$.disabled=!1}}),setTimeout(()=>d==null?void 0:d.focus(),60),c}function un(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function uo(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function za(e){let t,n,r;e.length!==2?(t=un,n=(o,l)=>un(e(o),l),r=(o,l)=>e(o)-l):(t=e===un||e===uo?e:gd,n=e,r=e);function a(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const d=c+u>>>1;n(o[d],l)<0?c=d+1:u=d}while(c<u)}return c}function i(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const d=c+u>>>1;n(o[d],l)<=0?c=d+1:u=d}while(c<u)}return c}function s(o,l,c=0,u=o.length){const d=a(o,l,c,u-1);return d>c&&r(o[d-1],l)>-r(o[d],l)?d-1:d}return{left:a,center:s,right:i}}function gd(){return 0}function vd(e){return e===null?NaN:+e}const wd=za(un),oa=wd.right;za(vd).center;class la extends Map{constructor(t,n=kd){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,a]of t)this.set(r,a)}get(t){return super.get(Gi(this,t))}has(t){return super.has(Gi(this,t))}set(t,n){return super.set(Sd(this,t),n)}delete(t){return super.delete($d(this,t))}}function Gi({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function Sd({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function $d({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function kd(e){return e!==null&&typeof e=="object"?e.valueOf():e}const Pd=Math.sqrt(50),xd=Math.sqrt(10),_d=Math.sqrt(2);function Qn(e,t,n){const r=(t-e)/Math.max(0,n),a=Math.floor(Math.log10(r)),i=r/Math.pow(10,a),s=i>=Pd?10:i>=xd?5:i>=_d?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/s,o=Math.round(e*c),l=Math.round(t*c),o/c<e&&++o,l/c>t&&--l,c=-c):(c=Math.pow(10,a)*s,o=Math.round(e/c),l=Math.round(t/c),o*c<e&&++o,l*c>t&&--l),l<o&&.5<=n&&n<2?Qn(e,t,n*2):[o,l,c]}function po(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[a,i,s]=r?Qn(t,e,n):Qn(e,t,n);if(!(i>=a))return[];const o=i-a+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(i-c)/-s;else for(let c=0;c<o;++c)l[c]=(i-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(a+c)/-s;else for(let c=0;c<o;++c)l[c]=(a+c)*s;return l}function Zn(e,t,n){return t=+t,e=+e,n=+n,Qn(e,t,n)[2]}function ho(e,t,n){t=+t,e=+e,n=+n;const r=t<e,a=r?Zn(t,e,n):Zn(e,t,n);return(r?-1:1)*(a<0?1/-a:a)}function fo(e,t,n){e=+e,t=+t,n=(a=arguments.length)<2?(t=e,e=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((t-e)/n))|0,i=new Array(a);++r<a;)i[r]=e+r*n;return i}function Ad(e){return e}var Md=4,Ki=1e-6;function Ed(e){return"translate(0,"+e+")"}function Cd(e){return t=>+e(t)}function Rd(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function Td(){return!this.__axis}function Nd(e,t){var n=[],r=null,a=null,i=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,u="x",d=Ed;function p(h){var m=r??(t.ticks?t.ticks.apply(t,n):t.domain()),$=a??(t.tickFormat?t.tickFormat.apply(t,n):Ad),g=Math.max(i,0)+o,v=t.range(),S=+v[0]+l,w=+v[v.length-1]+l,x=(t.bandwidth?Rd:Cd)(t.copy(),l),_=h.selection?h.selection():h,T=_.selectAll(".domain").data([null]),V=_.selectAll(".tick").data(m,t).order(),A=V.exit(),R=V.enter().append("g").attr("class","tick"),D=V.select("line"),H=V.select("text");T=T.merge(T.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),V=V.merge(R),D=D.merge(R.append("line").attr("stroke","currentColor").attr(u+"2",c*i)),H=H.merge(R.append("text").attr("fill","currentColor").attr(u,c*g).attr("dy","0.32em")),h!==_&&(T=T.transition(h),V=V.transition(h),D=D.transition(h),H=H.transition(h),A=A.transition(h).attr("opacity",Ki).attr("transform",function(M){return isFinite(M=x(M))?d(M+l):this.getAttribute("transform")}),R.attr("opacity",Ki).attr("transform",function(M){var q=this.parentNode.__axis;return d((q&&isFinite(q=q(M))?q:x(M))+l)})),A.remove(),T.attr("d",s?"M"+c*s+","+S+"H"+l+"V"+w+"H"+c*s:"M"+l+","+S+"V"+w),V.attr("opacity",1).attr("transform",function(M){return d(x(M)+l)}),D.attr(u+"2",c*i),H.attr(u,c*g).text($),_.filter(Td).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),_.each(function(){this.__axis=x})}return p.scale=function(h){return arguments.length?(t=h,p):t},p.ticks=function(){return n=Array.from(arguments),p},p.tickArguments=function(h){return arguments.length?(n=h==null?[]:Array.from(h),p):n.slice()},p.tickValues=function(h){return arguments.length?(r=h==null?null:Array.from(h),p):r&&r.slice()},p.tickFormat=function(h){return arguments.length?(a=h,p):a},p.tickSize=function(h){return arguments.length?(i=s=+h,p):i},p.tickSizeInner=function(h){return arguments.length?(i=+h,p):i},p.tickSizeOuter=function(h){return arguments.length?(s=+h,p):s},p.tickPadding=function(h){return arguments.length?(o=+h,p):o},p.offset=function(h){return arguments.length?(l=+h,p):l},p}function mo(e){return Nd(Md,e)}var Ld={value:()=>{}};function Ya(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Kn(n)}function Kn(e){this._=e}function Id(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Kn.prototype=Ya.prototype={constructor:Kn,on:function(e,t){var n=this._,r=Id(e+"",n),a,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((a=(e=r[i]).type)&&(a=Bd(n[a],e.name)))return a;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(a=(e=r[i]).type)n[a]=zi(n[a],e.name,t);else if(t==null)for(a in n)n[a]=zi(n[a],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Kn(e)},call:function(e,t){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,i;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,a=i.length;r<a;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],a=0,i=r.length;a<i;++a)r[a].value.apply(t,n)}};function Bd(e,t){for(var n=0,r=e.length,a;n<r;++n)if((a=e[n]).name===t)return a.value}function zi(e,t,n){for(var r=0,a=e.length;r<a;++r)if(e[r].name===t){e[r]=Ld,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var ca="http://www.w3.org/1999/xhtml",da={svg:"http://www.w3.org/2000/svg",xhtml:ca,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Tn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),da.hasOwnProperty(t)?{space:da[t],local:e}:e}function Dd(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===ca&&t.documentElement.namespaceURI===ca?t.createElement(e):t.createElementNS(n,e)}}function Od(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Xa(e){var t=Tn(e);return(t.local?Od:Dd)(t)}function Fd(){}function $r(e){return e==null?Fd:function(){return this.querySelector(e)}}function Ud(e){typeof e!="function"&&(e=$r(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=new Array(s),l,c,u=0;u<s;++u)(l=i[u])&&(c=e.call(l,l.__data__,u,i))&&("__data__"in l&&(c.__data__=l.__data__),o[u]=c);return new Le(r,this._parents)}function qd(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Hd(){return[]}function Ja(e){return e==null?Hd:function(){return this.querySelectorAll(e)}}function Wd(e){return function(){return qd(e.apply(this,arguments))}}function Vd(e){typeof e=="function"?e=Wd(e):e=Ja(e);for(var t=this._groups,n=t.length,r=[],a=[],i=0;i<n;++i)for(var s=t[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(e.call(l,l.__data__,c,s)),a.push(l));return new Le(r,a)}function Qa(e){return function(){return this.matches(e)}}function bo(e){return function(t){return t.matches(e)}}var jd=Array.prototype.find;function Gd(e){return function(){return jd.call(this.children,e)}}function Kd(){return this.firstElementChild}function zd(e){return this.select(e==null?Kd:Gd(typeof e=="function"?e:bo(e)))}var Yd=Array.prototype.filter;function Xd(){return Array.from(this.children)}function Jd(e){return function(){return Yd.call(this.children,e)}}function Qd(e){return this.selectAll(e==null?Xd:Jd(typeof e=="function"?e:bo(e)))}function Zd(e){typeof e!="function"&&(e=Qa(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&o.push(l);return new Le(r,this._parents)}function yo(e){return new Array(e.length)}function eu(){return new Le(this._enter||this._groups.map(yo),this._parents)}function er(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}er.prototype={constructor:er,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function tu(e){return function(){return e}}function nu(e,t,n,r,a,i){for(var s=0,o,l=t.length,c=i.length;s<c;++s)(o=t[s])?(o.__data__=i[s],r[s]=o):n[s]=new er(e,i[s]);for(;s<l;++s)(o=t[s])&&(a[s]=o)}function ru(e,t,n,r,a,i,s){var o,l,c=new Map,u=t.length,d=i.length,p=new Array(u),h;for(o=0;o<u;++o)(l=t[o])&&(p[o]=h=s.call(l,l.__data__,o,t)+"",c.has(h)?a[o]=l:c.set(h,l));for(o=0;o<d;++o)h=s.call(e,i[o],o,i)+"",(l=c.get(h))?(r[o]=l,l.__data__=i[o],c.delete(h)):n[o]=new er(e,i[o]);for(o=0;o<u;++o)(l=t[o])&&c.get(p[o])===l&&(a[o]=l)}function au(e){return e.__data__}function iu(e,t){if(!arguments.length)return Array.from(this,au);var n=t?ru:nu,r=this._parents,a=this._groups;typeof e!="function"&&(e=tu(e));for(var i=a.length,s=new Array(i),o=new Array(i),l=new Array(i),c=0;c<i;++c){var u=r[c],d=a[c],p=d.length,h=su(e.call(u,u&&u.__data__,c,r)),m=h.length,$=o[c]=new Array(m),g=s[c]=new Array(m),v=l[c]=new Array(p);n(u,d,$,g,v,h,t);for(var S=0,w=0,x,_;S<m;++S)if(x=$[S]){for(S>=w&&(w=S+1);!(_=g[w])&&++w<m;);x._next=_||null}}return s=new Le(s,r),s._enter=o,s._exit=l,s}function su(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function ou(){return new Le(this._exit||this._groups.map(yo),this._parents)}function lu(e,t,n){var r=this.enter(),a=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(a=t(a),a&&(a=a.selection())),n==null?i.remove():n(i),r&&a?r.merge(a).order():a}function cu(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,a=n.length,i=r.length,s=Math.min(a,i),o=new Array(a),l=0;l<s;++l)for(var c=n[l],u=r[l],d=c.length,p=o[l]=new Array(d),h,m=0;m<d;++m)(h=c[m]||u[m])&&(p[m]=h);for(;l<a;++l)o[l]=n[l];return new Le(o,this._parents)}function du(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],a=r.length-1,i=r[a],s;--a>=0;)(s=r[a])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function uu(e){e||(e=pu);function t(d,p){return d&&p?e(d.__data__,p.__data__):!d-!p}for(var n=this._groups,r=n.length,a=new Array(r),i=0;i<r;++i){for(var s=n[i],o=s.length,l=a[i]=new Array(o),c,u=0;u<o;++u)(c=s[u])&&(l[u]=c);l.sort(t)}return new Le(a,this._parents).order()}function pu(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function hu(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function fu(){return Array.from(this)}function mu(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],a=0,i=r.length;a<i;++a){var s=r[a];if(s)return s}return null}function bu(){let e=0;for(const t of this)++e;return e}function yu(){return!this.node()}function gu(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var a=t[n],i=0,s=a.length,o;i<s;++i)(o=a[i])&&e.call(o,o.__data__,i,a);return this}function vu(e){return function(){this.removeAttribute(e)}}function wu(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Su(e,t){return function(){this.setAttribute(e,t)}}function $u(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function ku(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Pu(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function xu(e,t){var n=Tn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?wu:vu:typeof t=="function"?n.local?Pu:ku:n.local?$u:Su)(n,t))}function Za(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function _u(e){return function(){this.style.removeProperty(e)}}function Au(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Mu(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Eu(e,t,n){return arguments.length>1?this.each((t==null?_u:typeof t=="function"?Mu:Au)(e,t,n??"")):_t(this.node(),e)}function _t(e,t){return e.style.getPropertyValue(t)||Za(e).getComputedStyle(e,null).getPropertyValue(t)}function Cu(e){return function(){delete this[e]}}function Ru(e,t){return function(){this[e]=t}}function Tu(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Nu(e,t){return arguments.length>1?this.each((t==null?Cu:typeof t=="function"?Tu:Ru)(e,t)):this.node()[e]}function go(e){return e.trim().split(/^|\s+/)}function ei(e){return e.classList||new vo(e)}function vo(e){this._node=e,this._names=go(e.getAttribute("class")||"")}vo.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function wo(e,t){for(var n=ei(e),r=-1,a=t.length;++r<a;)n.add(t[r])}function So(e,t){for(var n=ei(e),r=-1,a=t.length;++r<a;)n.remove(t[r])}function Lu(e){return function(){wo(this,e)}}function Iu(e){return function(){So(this,e)}}function Bu(e,t){return function(){(t.apply(this,arguments)?wo:So)(this,e)}}function Du(e,t){var n=go(e+"");if(arguments.length<2){for(var r=ei(this.node()),a=-1,i=n.length;++a<i;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof t=="function"?Bu:t?Lu:Iu)(n,t))}function Ou(){this.textContent=""}function Fu(e){return function(){this.textContent=e}}function Uu(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function qu(e){return arguments.length?this.each(e==null?Ou:(typeof e=="function"?Uu:Fu)(e)):this.node().textContent}function Hu(){this.innerHTML=""}function Wu(e){return function(){this.innerHTML=e}}function Vu(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function ju(e){return arguments.length?this.each(e==null?Hu:(typeof e=="function"?Vu:Wu)(e)):this.node().innerHTML}function Gu(){this.nextSibling&&this.parentNode.appendChild(this)}function Ku(){return this.each(Gu)}function zu(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Yu(){return this.each(zu)}function Xu(e){var t=typeof e=="function"?e:Xa(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Ju(){return null}function Qu(e,t){var n=typeof e=="function"?e:Xa(e),r=t==null?Ju:typeof t=="function"?t:$r(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Zu(){var e=this.parentNode;e&&e.removeChild(this)}function ep(){return this.each(Zu)}function tp(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function np(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function rp(e){return this.select(e?np:tp)}function ap(e){return arguments.length?this.property("__data__",e):this.node().__data__}function ip(e){return function(t){e.call(this,t,this.__data__)}}function sp(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function op(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,a=t.length,i;n<a;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function lp(e,t,n){return function(){var r=this.__on,a,i=ip(t);if(r){for(var s=0,o=r.length;s<o;++s)if((a=r[s]).type===e.type&&a.name===e.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=i,a.options=n),a.value=t;return}}this.addEventListener(e.type,i,n),a={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(a):this.__on=[a]}}function cp(e,t,n){var r=sp(e+""),a,i=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,u;l<c;++l)for(a=0,u=o[l];a<i;++a)if((s=r[a]).type===u.type&&s.name===u.name)return u.value}return}for(o=t?lp:op,a=0;a<i;++a)this.each(o(r[a],t,n));return this}function $o(e,t,n){var r=Za(e),a=r.CustomEvent;typeof a=="function"?a=new a(t,n):(a=r.document.createEvent("Event"),n?(a.initEvent(t,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(t,!1,!1)),e.dispatchEvent(a)}function dp(e,t){return function(){return $o(this,e,t)}}function up(e,t){return function(){return $o(this,e,t.apply(this,arguments))}}function pp(e,t){return this.each((typeof t=="function"?up:dp)(e,t))}function*hp(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],a=0,i=r.length,s;a<i;++a)(s=r[a])&&(yield s)}var ko=[null];function Le(e,t){this._groups=e,this._parents=t}function Yt(){return new Le([[document.documentElement]],ko)}function fp(){return this}Le.prototype=Yt.prototype={constructor:Le,select:Ud,selectAll:Vd,selectChild:zd,selectChildren:Qd,filter:Zd,data:iu,enter:eu,exit:ou,join:lu,merge:cu,selection:fp,order:du,sort:uu,call:hu,nodes:fu,node:mu,size:bu,empty:yu,each:gu,attr:xu,style:Eu,property:Nu,classed:Du,text:qu,html:ju,raise:Ku,lower:Yu,append:Xu,insert:Qu,remove:ep,clone:rp,datum:ap,on:cp,dispatch:pp,[Symbol.iterator]:hp};function Po(e){return typeof e=="string"?new Le([[document.querySelector(e)]],[document.documentElement]):new Le([[e]],ko)}var mp=0;function Yi(){this._="@"+(++mp).toString(36)}Yi.prototype={constructor:Yi,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Xt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Nn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function pt(){}var At=.7,Vt=1/At,Bt="\\s*([+-]?\\d+)\\s*",wn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ge="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",bp=/^#([0-9a-f]{3,8})$/,yp=new RegExp(`^rgb\\(${Bt},${Bt},${Bt}\\)$`),gp=new RegExp(`^rgb\\(${Ge},${Ge},${Ge}\\)$`),vp=new RegExp(`^rgba\\(${Bt},${Bt},${Bt},${wn}\\)$`),wp=new RegExp(`^rgba\\(${Ge},${Ge},${Ge},${wn}\\)$`),Sp=new RegExp(`^hsl\\(${wn},${Ge},${Ge}\\)$`),$p=new RegExp(`^hsla\\(${wn},${Ge},${Ge},${wn}\\)$`),Xi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Xt(pt,ut,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ji,formatHex:Ji,formatHex8:kp,formatHsl:Pp,formatRgb:Qi,toString:Qi});function Ji(){return this.rgb().formatHex()}function kp(){return this.rgb().formatHex8()}function Pp(){return xo(this).formatHsl()}function Qi(){return this.rgb().formatRgb()}function ut(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=bp.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Zi(t):n===3?new $e(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Un(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Un(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=yp.exec(e))?new $e(t[1],t[2],t[3],1):(t=gp.exec(e))?new $e(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=vp.exec(e))?Un(t[1],t[2],t[3],t[4]):(t=wp.exec(e))?Un(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Sp.exec(e))?ns(t[1],t[2]/100,t[3]/100,1):(t=$p.exec(e))?ns(t[1],t[2]/100,t[3]/100,t[4]):Xi.hasOwnProperty(e)?Zi(Xi[e]):e==="transparent"?new $e(NaN,NaN,NaN,0):null}function Zi(e){return new $e(e>>16&255,e>>8&255,e&255,1)}function Un(e,t,n,r){return r<=0&&(e=t=n=NaN),new $e(e,t,n,r)}function ti(e){return e instanceof pt||(e=ut(e)),e?(e=e.rgb(),new $e(e.r,e.g,e.b,e.opacity)):new $e}function tr(e,t,n,r){return arguments.length===1?ti(e):new $e(e,t,n,r??1)}function $e(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Xt($e,tr,Nn(pt,{brighter(e){return e=e==null?Vt:Math.pow(Vt,e),new $e(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?At:Math.pow(At,e),new $e(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new $e($t(this.r),$t(this.g),$t(this.b),nr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:es,formatHex:es,formatHex8:xp,formatRgb:ts,toString:ts}));function es(){return`#${wt(this.r)}${wt(this.g)}${wt(this.b)}`}function xp(){return`#${wt(this.r)}${wt(this.g)}${wt(this.b)}${wt((isNaN(this.opacity)?1:this.opacity)*255)}`}function ts(){const e=nr(this.opacity);return`${e===1?"rgb(":"rgba("}${$t(this.r)}, ${$t(this.g)}, ${$t(this.b)}${e===1?")":`, ${e})`}`}function nr(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function $t(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function wt(e){return e=$t(e),(e<16?"0":"")+e.toString(16)}function ns(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Oe(e,t,n,r)}function xo(e){if(e instanceof Oe)return new Oe(e.h,e.s,e.l,e.opacity);if(e instanceof pt||(e=ut(e)),!e)return new Oe;if(e instanceof Oe)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,a=Math.min(t,n,r),i=Math.max(t,n,r),s=NaN,o=i-a,l=(i+a)/2;return o?(t===i?s=(n-r)/o+(n<r)*6:n===i?s=(r-t)/o+2:s=(t-n)/o+4,o/=l<.5?i+a:2-i-a,s*=60):o=l>0&&l<1?0:s,new Oe(s,o,l,e.opacity)}function _o(e,t,n,r){return arguments.length===1?xo(e):new Oe(e,t,n,r??1)}function Oe(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(Oe,_o,Nn(pt,{brighter(e){return e=e==null?Vt:Math.pow(Vt,e),new Oe(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?At:Math.pow(At,e),new Oe(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,a=2*n-r;return new $e(qr(e>=240?e-240:e+120,a,r),qr(e,a,r),qr(e<120?e+240:e-120,a,r),this.opacity)},clamp(){return new Oe(rs(this.h),qn(this.s),qn(this.l),nr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=nr(this.opacity);return`${e===1?"hsl(":"hsla("}${rs(this.h)}, ${qn(this.s)*100}%, ${qn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function rs(e){return e=(e||0)%360,e<0?e+360:e}function qn(e){return Math.max(0,Math.min(1,e||0))}function qr(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Ao=Math.PI/180,Mo=180/Math.PI,rr=18,Eo=.96422,Co=1,Ro=.82521,To=4/29,Dt=6/29,No=3*Dt*Dt,_p=Dt*Dt*Dt;function Lo(e){if(e instanceof Ke)return new Ke(e.l,e.a,e.b,e.opacity);if(e instanceof Ze)return Do(e);e instanceof $e||(e=ti(e));var t=jr(e.r),n=jr(e.g),r=jr(e.b),a=Hr((.2225045*t+.7168786*n+.0606169*r)/Co),i,s;return t===n&&n===r?i=s=a:(i=Hr((.4360747*t+.3850649*n+.1430804*r)/Eo),s=Hr((.0139322*t+.0971045*n+.7141733*r)/Ro)),new Ke(116*a-16,500*(i-a),200*(a-s),e.opacity)}function Io(e,t,n,r){return arguments.length===1?Lo(e):new Ke(e,t,n,r??1)}function Ke(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}Xt(Ke,Io,Nn(pt,{brighter(e){return new Ke(this.l+rr*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ke(this.l-rr*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Eo*Wr(t),e=Co*Wr(e),n=Ro*Wr(n),new $e(Vr(3.1338561*t-1.6168667*e-.4906146*n),Vr(-.9787684*t+1.9161415*e+.033454*n),Vr(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Hr(e){return e>_p?Math.pow(e,1/3):e/No+To}function Wr(e){return e>Dt?e*e*e:No*(e-To)}function Vr(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function jr(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Ap(e){if(e instanceof Ze)return new Ze(e.h,e.c,e.l,e.opacity);if(e instanceof Ke||(e=Lo(e)),e.a===0&&e.b===0)return new Ze(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Mo;return new Ze(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Bo(e,t,n,r){return arguments.length===1?Ap(e):new Ze(e,t,n,r??1)}function Ze(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function Do(e){if(isNaN(e.h))return new Ke(e.l,0,0,e.opacity);var t=e.h*Ao;return new Ke(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Xt(Ze,Bo,Nn(pt,{brighter(e){return new Ze(this.h,this.c,this.l+rr*(e??1),this.opacity)},darker(e){return new Ze(this.h,this.c,this.l-rr*(e??1),this.opacity)},rgb(){return Do(this).rgb()}}));var Oo=-.14861,ni=1.78277,ri=-.29227,kr=-.90649,Sn=1.97294,as=Sn*kr,is=Sn*ni,ss=ni*ri-kr*Oo;function Mp(e){if(e instanceof kt)return new kt(e.h,e.s,e.l,e.opacity);e instanceof $e||(e=ti(e));var t=e.r/255,n=e.g/255,r=e.b/255,a=(ss*r+as*t-is*n)/(ss+as-is),i=r-a,s=(Sn*(n-a)-ri*i)/kr,o=Math.sqrt(s*s+i*i)/(Sn*a*(1-a)),l=o?Math.atan2(s,i)*Mo-120:NaN;return new kt(l<0?l+360:l,o,a,e.opacity)}function ar(e,t,n,r){return arguments.length===1?Mp(e):new kt(e,t,n,r??1)}function kt(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(kt,ar,Nn(pt,{brighter(e){return e=e==null?Vt:Math.pow(Vt,e),new kt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?At:Math.pow(At,e),new kt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Ao,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),a=Math.sin(e);return new $e(255*(t+n*(Oo*r+ni*a)),255*(t+n*(ri*r+kr*a)),255*(t+n*(Sn*r)),this.opacity)}}));var Pr=e=>()=>e;function Fo(e,t){return function(n){return e+n*t}}function Ep(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function Cp(e,t){var n=t-e;return n?Fo(e,n>180||n<-180?n-360*Math.round(n/360):n):Pr(isNaN(e)?t:e)}function Rp(e){return(e=+e)==1?Ot:function(t,n){return n-t?Ep(t,n,e):Pr(isNaN(t)?n:t)}}function Ot(e,t){var n=t-e;return n?Fo(e,n):Pr(isNaN(e)?t:e)}var $n=(function e(t){var n=Rp(t);function r(a,i){var s=n((a=tr(a)).r,(i=tr(i)).r),o=n(a.g,i.g),l=n(a.b,i.b),c=Ot(a.opacity,i.opacity);return function(u){return a.r=s(u),a.g=o(u),a.b=l(u),a.opacity=c(u),a+""}}return r.gamma=e,r})(1);function Uo(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),a;return function(i){for(a=0;a<n;++a)r[a]=e[a]*(1-i)+t[a]*i;return r}}function Tp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Np(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,a=new Array(r),i=new Array(n),s;for(s=0;s<r;++s)a[s]=xr(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(o){for(s=0;s<r;++s)i[s]=a[s](o);return i}}function qo(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Ie(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Ho(e,t){var n={},r={},a;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(a in t)a in e?n[a]=xr(e[a],t[a]):r[a]=t[a];return function(i){for(a in n)r[a]=n[a](i);return r}}var ua=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Gr=new RegExp(ua.source,"g");function Lp(e){return function(){return e}}function Ip(e){return function(t){return e(t)+""}}function ai(e,t){var n=ua.lastIndex=Gr.lastIndex=0,r,a,i,s=-1,o=[],l=[];for(e=e+"",t=t+"";(r=ua.exec(e))&&(a=Gr.exec(t));)(i=a.index)>n&&(i=t.slice(n,i),o[s]?o[s]+=i:o[++s]=i),(r=r[0])===(a=a[0])?o[s]?o[s]+=a:o[++s]=a:(o[++s]=null,l.push({i:s,x:Ie(r,a)})),n=Gr.lastIndex;return n<t.length&&(i=t.slice(n),o[s]?o[s]+=i:o[++s]=i),o.length<2?l[0]?Ip(l[0].x):Lp(t):(t=l.length,function(c){for(var u=0,d;u<t;++u)o[(d=l[u]).i]=d.x(c);return o.join("")})}function xr(e,t){var n=typeof t,r;return t==null||n==="boolean"?Pr(t):(n==="number"?Ie:n==="string"?(r=ut(t))?(t=r,$n):ai:t instanceof ut?$n:t instanceof Date?qo:Tp(t)?Uo:Array.isArray(t)?Np:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Ho:Ie)(e,t)}function Wo(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var os=180/Math.PI,pa={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Vo(e,t,n,r,a,i){var s,o,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),e*r<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:a,translateY:i,rotate:Math.atan2(t,e)*os,skewX:Math.atan(l)*os,scaleX:s,scaleY:o}}var Hn;function Bp(e){const t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?pa:Vo(t.a,t.b,t.c,t.d,t.e,t.f)}function Dp(e){return e==null||(Hn||(Hn=document.createElementNS("http://www.w3.org/2000/svg","g")),Hn.setAttribute("transform",e),!(e=Hn.transform.baseVal.consolidate()))?pa:(e=e.matrix,Vo(e.a,e.b,e.c,e.d,e.e,e.f))}function jo(e,t,n,r){function a(c){return c.length?c.pop()+" ":""}function i(c,u,d,p,h,m){if(c!==d||u!==p){var $=h.push("translate(",null,t,null,n);m.push({i:$-4,x:Ie(c,d)},{i:$-2,x:Ie(u,p)})}else(d||p)&&h.push("translate("+d+t+p+n)}function s(c,u,d,p){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),p.push({i:d.push(a(d)+"rotate(",null,r)-2,x:Ie(c,u)})):u&&d.push(a(d)+"rotate("+u+r)}function o(c,u,d,p){c!==u?p.push({i:d.push(a(d)+"skewX(",null,r)-2,x:Ie(c,u)}):u&&d.push(a(d)+"skewX("+u+r)}function l(c,u,d,p,h,m){if(c!==d||u!==p){var $=h.push(a(h)+"scale(",null,",",null,")");m.push({i:$-4,x:Ie(c,d)},{i:$-2,x:Ie(u,p)})}else(d!==1||p!==1)&&h.push(a(h)+"scale("+d+","+p+")")}return function(c,u){var d=[],p=[];return c=e(c),u=e(u),i(c.translateX,c.translateY,u.translateX,u.translateY,d,p),s(c.rotate,u.rotate,d,p),o(c.skewX,u.skewX,d,p),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,d,p),c=u=null,function(h){for(var m=-1,$=p.length,g;++m<$;)d[(g=p[m]).i]=g.x(h);return d.join("")}}}var Go=jo(Bp,"px, ","px)","deg)"),Ko=jo(Dp,", ",")",")"),Op=1e-12;function ls(e){return((e=Math.exp(e))+1/e)/2}function Fp(e){return((e=Math.exp(e))-1/e)/2}function Up(e){return((e=Math.exp(2*e))-1)/(e+1)}(function e(t,n,r){function a(i,s){var o=i[0],l=i[1],c=i[2],u=s[0],d=s[1],p=s[2],h=u-o,m=d-l,$=h*h+m*m,g,v;if($<Op)v=Math.log(p/c)/t,g=function(V){return[o+V*h,l+V*m,c*Math.exp(t*V*v)]};else{var S=Math.sqrt($),w=(p*p-c*c+r*$)/(2*c*n*S),x=(p*p-c*c-r*$)/(2*p*n*S),_=Math.log(Math.sqrt(w*w+1)-w),T=Math.log(Math.sqrt(x*x+1)-x);v=(T-_)/t,g=function(V){var A=V*v,R=ls(_),D=c/(n*S)*(R*Up(t*A+_)-Fp(_));return[o+D*h,l+D*m,c*R/ls(t*A+_)]}}return g.duration=Math.abs(v)*1e3*t/Math.SQRT2,g}return a.rho=function(i){var s=Math.max(.001,+i),o=s*s,l=o*o;return e(s,o,l)},a})(Math.SQRT2,2,4);function zo(e){return(function t(n){n=+n;function r(a,i){var s=e((a=ar(a)).h,(i=ar(i)).h),o=Ot(a.s,i.s),l=Ot(a.l,i.l),c=Ot(a.opacity,i.opacity);return function(u){return a.h=s(u),a.s=o(u),a.l=l(Math.pow(u,n)),a.opacity=c(u),a+""}}return r.gamma=t,r})(1)}zo(Cp);zo(Ot);var jt=0,rn=0,tn=0,Yo=1e3,ir,an,sr=0,Mt=0,_r=0,kn=typeof performance=="object"&&performance.now?performance:Date,Xo=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Ar(){return Mt||(Xo(qp),Mt=kn.now()+_r)}function qp(){Mt=0}function or(){this._call=this._time=this._next=null}or.prototype=ii.prototype={constructor:or,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?Ar():+n)+(t==null?0:+t),!this._next&&an!==this&&(an?an._next=this:ir=this,an=this),this._call=e,this._time=n,ha()},stop:function(){this._call&&(this._call=null,this._time=1/0,ha())}};function ii(e,t,n){var r=new or;return r.restart(e,t,n),r}function Jo(){Ar(),++jt;for(var e=ir,t;e;)(t=Mt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--jt}function cs(){Mt=(sr=kn.now())+_r,jt=rn=0;try{Jo()}finally{jt=0,Wp(),Mt=0}}function Hp(){var e=kn.now(),t=e-sr;t>Yo&&(_r-=t,sr=e)}function Wp(){for(var e,t=ir,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:ir=n);an=e,ha(r)}function ha(e){if(!jt){rn&&(rn=clearTimeout(rn));var t=e-Mt;t>24?(e<1/0&&(rn=setTimeout(cs,Math.ceil(e-kn.now()-_r)+1)),tn&&(tn=clearInterval(tn))):(tn||(sr=kn.now(),tn=setInterval(Hp,Yo)),jt=1,Xo(cs))}}function fa(e,t,n){var r=new or;return t=t==null?0:+t,r.restart(a=>{r.stop(),e(a+t)},t,n),r}function ma(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var si=3;(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(si);(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(si);(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(si);function lr(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var oi=1.70158;(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(oi);(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(oi);(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(oi);var Gt=2*Math.PI,li=1,ci=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Gt);function a(i){return t*lr(- --i)*Math.sin((r-i)/n)}return a.amplitude=function(i){return e(i,n*Gt)},a.period=function(i){return e(t,i)},a})(li,ci);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Gt);function a(i){return 1-t*lr(i=+i)*Math.sin((i+r)/n)}return a.amplitude=function(i){return e(i,n*Gt)},a.period=function(i){return e(t,i)},a})(li,ci);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Gt);function a(i){return((i=i*2-1)<0?t*lr(-i)*Math.sin((r-i)/n):2-t*lr(i)*Math.sin((r+i)/n))/2}return a.amplitude=function(i){return e(i,n*Gt)},a.period=function(i){return e(t,i)},a})(li,ci);var Vp=Ya("start","end","cancel","interrupt"),jp=[],Qo=0,ds=1,ba=2,zn=3,us=4,ya=5,Yn=6;function Mr(e,t,n,r,a,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Gp(e,n,{name:t,index:r,group:a,on:Vp,tween:jp,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Qo})}function di(e,t){var n=We(e,t);if(n.state>Qo)throw new Error("too late; already scheduled");return n}function Ye(e,t){var n=We(e,t);if(n.state>zn)throw new Error("too late; already running");return n}function We(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Gp(e,t,n){var r=e.__transition,a;r[t]=n,n.timer=ii(i,0,n.time);function i(c){n.state=ds,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var u,d,p,h;if(n.state!==ds)return l();for(u in r)if(h=r[u],h.name===n.name){if(h.state===zn)return fa(s);h.state===us?(h.state=Yn,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[u]):+u<t&&(h.state=Yn,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[u])}if(fa(function(){n.state===zn&&(n.state=us,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=ba,n.on.call("start",e,e.__data__,n.index,n.group),n.state===ba){for(n.state=zn,a=new Array(p=n.tween.length),u=0,d=-1;u<p;++u)(h=n.tween[u].value.call(e,e.__data__,n.index,n.group))&&(a[++d]=h);a.length=d+1}}function o(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=ya,1),d=-1,p=a.length;++d<p;)a[d].call(e,u);n.state===ya&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Yn,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function Zo(e,t){var n=e.__transition,r,a,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((r=n[s]).name!==t){i=!1;continue}a=r.state>ba&&r.state<ya,r.state=Yn,r.timer.stop(),r.on.call(a?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[s]}i&&delete e.__transition}}function Kp(e){return this.each(function(){Zo(this,e)})}function zp(e,t){var n,r;return function(){var a=Ye(this,e),i=a.tween;if(i!==n){r=n=i;for(var s=0,o=r.length;s<o;++s)if(r[s].name===t){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function Yp(e,t,n){var r,a;if(typeof n!="function")throw new Error;return function(){var i=Ye(this,e),s=i.tween;if(s!==r){a=(r=s).slice();for(var o={name:t,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===t){a[l]=o;break}l===c&&a.push(o)}i.tween=a}}function Xp(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=We(this.node(),n).tween,a=0,i=r.length,s;a<i;++a)if((s=r[a]).name===e)return s.value;return null}return this.each((t==null?zp:Yp)(n,e,t))}function ui(e,t,n){var r=e._id;return e.each(function(){var a=Ye(this,r);(a.value||(a.value={}))[t]=n.apply(this,arguments)}),function(a){return We(a,r).value[t]}}function el(e,t){var n;return(typeof t=="number"?Ie:t instanceof ut?$n:(n=ut(t))?(t=n,$n):ai)(e,t)}function Jp(e){return function(){this.removeAttribute(e)}}function Qp(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Zp(e,t,n){var r,a=n+"",i;return function(){var s=this.getAttribute(e);return s===a?null:s===r?i:i=t(r=s,n)}}function eh(e,t,n){var r,a=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===a?null:s===r?i:i=t(r=s,n)}}function th(e,t,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o)))}}function nh(e,t,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o)))}}function rh(e,t){var n=Tn(e),r=n==="transform"?Ko:el;return this.attrTween(e,typeof t=="function"?(n.local?nh:th)(n,r,ui(this,"attr."+e,t)):t==null?(n.local?Qp:Jp)(n):(n.local?eh:Zp)(n,r,t))}function ah(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function ih(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function sh(e,t){var n,r;function a(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&ih(e,i)),n}return a._value=t,a}function oh(e,t){var n,r;function a(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&ah(e,i)),n}return a._value=t,a}function lh(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=Tn(e);return this.tween(n,(r.local?sh:oh)(r,t))}function ch(e,t){return function(){di(this,e).delay=+t.apply(this,arguments)}}function dh(e,t){return t=+t,function(){di(this,e).delay=t}}function uh(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?ch:dh)(t,e)):We(this.node(),t).delay}function ph(e,t){return function(){Ye(this,e).duration=+t.apply(this,arguments)}}function hh(e,t){return t=+t,function(){Ye(this,e).duration=t}}function fh(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?ph:hh)(t,e)):We(this.node(),t).duration}function mh(e,t){if(typeof t!="function")throw new Error;return function(){Ye(this,e).ease=t}}function bh(e){var t=this._id;return arguments.length?this.each(mh(t,e)):We(this.node(),t).ease}function yh(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ye(this,e).ease=n}}function gh(e){if(typeof e!="function")throw new Error;return this.each(yh(this._id,e))}function vh(e){typeof e!="function"&&(e=Qa(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&o.push(l);return new tt(r,this._parents,this._name,this._id)}function wh(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,a=n.length,i=Math.min(r,a),s=new Array(r),o=0;o<i;++o)for(var l=t[o],c=n[o],u=l.length,d=s[o]=new Array(u),p,h=0;h<u;++h)(p=l[h]||c[h])&&(d[h]=p);for(;o<r;++o)s[o]=t[o];return new tt(s,this._parents,this._name,this._id)}function Sh(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function $h(e,t,n){var r,a,i=Sh(t)?di:Ye;return function(){var s=i(this,e),o=s.on;o!==r&&(a=(r=o).copy()).on(t,n),s.on=a}}function kh(e,t){var n=this._id;return arguments.length<2?We(this.node(),n).on.on(e):this.each($h(n,e,t))}function Ph(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function xh(){return this.on("end.remove",Ph(this._id))}function _h(e){var t=this._name,n=this._id;typeof e!="function"&&(e=$r(e));for(var r=this._groups,a=r.length,i=new Array(a),s=0;s<a;++s)for(var o=r[s],l=o.length,c=i[s]=new Array(l),u,d,p=0;p<l;++p)(u=o[p])&&(d=e.call(u,u.__data__,p,o))&&("__data__"in u&&(d.__data__=u.__data__),c[p]=d,Mr(c[p],t,n,p,c,We(u,n)));return new tt(i,this._parents,t,n)}function Ah(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Ja(e));for(var r=this._groups,a=r.length,i=[],s=[],o=0;o<a;++o)for(var l=r[o],c=l.length,u,d=0;d<c;++d)if(u=l[d]){for(var p=e.call(u,u.__data__,d,l),h,m=We(u,n),$=0,g=p.length;$<g;++$)(h=p[$])&&Mr(h,t,n,$,p,m);i.push(p),s.push(u)}return new tt(i,s,t,n)}var Mh=Yt.prototype.constructor;function Eh(){return new Mh(this._groups,this._parents)}function Ch(e,t){var n,r,a;return function(){var i=_t(this,e),s=(this.style.removeProperty(e),_t(this,e));return i===s?null:i===n&&s===r?a:a=t(n=i,r=s)}}function tl(e){return function(){this.style.removeProperty(e)}}function Rh(e,t,n){var r,a=n+"",i;return function(){var s=_t(this,e);return s===a?null:s===r?i:i=t(r=s,n)}}function Th(e,t,n){var r,a,i;return function(){var s=_t(this,e),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(e),_t(this,e))),s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o))}}function Nh(e,t){var n,r,a,i="style."+t,s="end."+i,o;return function(){var l=Ye(this,e),c=l.on,u=l.value[i]==null?o||(o=tl(t)):void 0;(c!==n||a!==u)&&(r=(n=c).copy()).on(s,a=u),l.on=r}}function Lh(e,t,n){var r=(e+="")=="transform"?Go:el;return t==null?this.styleTween(e,Ch(e,r)).on("end.style."+e,tl(e)):typeof t=="function"?this.styleTween(e,Th(e,r,ui(this,"style."+e,t))).each(Nh(this._id,e)):this.styleTween(e,Rh(e,r,t),n).on("end.style."+e,null)}function Ih(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function Bh(e,t,n){var r,a;function i(){var s=t.apply(this,arguments);return s!==a&&(r=(a=s)&&Ih(e,s,n)),r}return i._value=t,i}function Dh(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,Bh(e,t,n??""))}function Oh(e){return function(){this.textContent=e}}function Fh(e){return function(){var t=e(this);this.textContent=t??""}}function Uh(e){return this.tween("text",typeof e=="function"?Fh(ui(this,"text",e)):Oh(e==null?"":e+""))}function qh(e){return function(t){this.textContent=e.call(this,t)}}function Hh(e){var t,n;function r(){var a=e.apply(this,arguments);return a!==n&&(t=(n=a)&&qh(a)),t}return r._value=e,r}function Wh(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Hh(e))}function Vh(){for(var e=this._name,t=this._id,n=nl(),r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var u=We(l,t);Mr(l,e,n,c,s,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new tt(r,this._parents,e,n)}function jh(){var e,t,n=this,r=n._id,a=n.size();return new Promise(function(i,s){var o={value:s},l={value:function(){--a===0&&i()}};n.each(function(){var c=Ye(this,r),u=c.on;u!==e&&(t=(e=u).copy(),t._.cancel.push(o),t._.interrupt.push(o),t._.end.push(l)),c.on=t}),a===0&&i()})}var Gh=0;function tt(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function nl(){return++Gh}var Xe=Yt.prototype;tt.prototype={constructor:tt,select:_h,selectAll:Ah,selectChild:Xe.selectChild,selectChildren:Xe.selectChildren,filter:vh,merge:wh,selection:Eh,transition:Vh,call:Xe.call,nodes:Xe.nodes,node:Xe.node,size:Xe.size,empty:Xe.empty,each:Xe.each,on:kh,attr:rh,attrTween:lh,style:Lh,styleTween:Dh,text:Uh,textTween:Wh,remove:xh,tween:Xp,delay:uh,duration:fh,ease:bh,easeVarying:gh,end:jh,[Symbol.iterator]:Xe[Symbol.iterator]};var Kh={time:null,delay:0,duration:250,ease:ma};function zh(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Yh(e){var t,n;e instanceof tt?(t=e._id,e=e._name):(t=nl(),(n=Kh).time=Ar(),e=e==null?null:e+"");for(var r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&Mr(l,e,t,c,s,n||zh(l,t));return new tt(r,this._parents,e,t)}Yt.prototype.interrupt=Kp;Yt.prototype.transition=Yh;const sn=Math.PI,ga=2*sn,yt=1e-6,Xh=ga-yt;function rl(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function Jh(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return rl;const n=10**t;return function(r){this._+=r[0];for(let a=1,i=r.length;a<i;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function al(e,t,n,r){return e===n&&t===r}function Qh(e){const t=Math.floor(e);if(!(t<=15))return al;const n=10**t,r=function(a){return Math.round(a*n)};return function(a,i,s,o){return r(a)===r(s)&&r(i)===r(o)}}class il{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?rl:Jh(t),this._equal=t==null?al:Qh(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,a){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(t,n,r,a,i,s){this._append`C${+t},${+n},${+r},${+a},${this._x1=+i},${this._y1=+s}`}arcTo(t,n,r,a,i){if(t=+t,n=+n,r=+r,a=+a,i=+i,i<0)throw new Error(`negative radius: ${i}`);let s=this._x1,o=this._y1,l=r-t,c=a-n,u=s-t,d=o-n,p=u*u+d*d;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(p>yt)if(!(Math.abs(d*l-c*u)>yt)||!i)this._append`L${this._x1=t},${this._y1=n}`;else{let h=r-s,m=a-o,$=l*l+c*c,g=h*h+m*m,v=Math.sqrt($),S=Math.sqrt(p),w=i*Math.tan((sn-Math.acos(($+p-g)/(2*v*S)))/2),x=w/S,_=w/v;Math.abs(x-1)>yt&&this._append`L${t+x*u},${n+x*d}`,this._append`A${i},${i},0,0,${+(d*h>u*m)},${this._x1=t+_*l},${this._y1=n+_*c}`}}arc(t,n,r,a,i,s){if(t=+t,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=t+o,u=n+l,d=1^s,p=s?a-i:i-a;if(this._x1===null?this._append`M${c},${u}`:(Math.abs(this._x1-c)>yt||Math.abs(this._y1-u)>yt)&&this._append`L${c},${u}`,!!r){if(p<0&&(p=p%ga+ga),p>Xh)this._append`A${r},${r},0,1,${d},${t-o},${n-l}A${r},${r},0,1,${d},${this._x1=c},${this._y1=u}`;else if(p>yt){const h=t+r*Math.cos(i),m=n+r*Math.sin(i);if(p>=sn&&this._equal(c,u,h,m)){p/=2;let $=a+p;this._append`A${r},${r},0,${+(p>=sn)},${d},${t+r*Math.cos($)},${n+r*Math.sin($)}`}this._append`A${r},${r},0,${+(p>=sn)},${d},${this._x1=h},${this._y1=m}`}}}rect(t,n,r,a){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function Zh(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function cr(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function Kt(e){return e=cr(Math.abs(e)),e?e[1]:NaN}function ef(e,t){return function(n,r){for(var a=n.length,i=[],s=0,o=e[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),i.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=e[s=(s+1)%e.length];return i.reverse().join(t)}}function tf(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var nf=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Pn(e){if(!(t=nf.exec(e)))throw new Error("invalid format: "+e);var t;return new Er({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Pn.prototype=Er.prototype;function Er(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Er.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function rf(e){e:for(var t=e.length,n=1,r=-1,a;n<t;++n)switch(e[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(a+1):e}var dr;function af(e,t){var n=cr(e,t);if(!n)return dr=void 0,e.toPrecision(t);var r=n[0],a=n[1],i=a-(dr=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,s=r.length;return i===s?r:i>s?r+new Array(i-s+1).join("0"):i>0?r.slice(0,i)+"."+r.slice(i):"0."+new Array(1-i).join("0")+cr(e,Math.max(0,t+i-1))[0]}function ps(e,t){var n=cr(e,t);if(!n)return e+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var hs={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:Zh,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>ps(e*100,t),r:ps,s:af,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function fs(e){return e}var ms=Array.prototype.map,bs=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function sl(e){var t=e.grouping===void 0||e.thousands===void 0?fs:ef(ms.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",a=e.decimal===void 0?".":e.decimal+"",i=e.numerals===void 0?fs:tf(ms.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",o=e.minus===void 0?"−":e.minus+"",l=e.nan===void 0?"NaN":e.nan+"";function c(d,p){d=Pn(d);var h=d.fill,m=d.align,$=d.sign,g=d.symbol,v=d.zero,S=d.width,w=d.comma,x=d.precision,_=d.trim,T=d.type;T==="n"?(w=!0,T="g"):hs[T]||(x===void 0&&(x=12),_=!0,T="g"),(v||h==="0"&&m==="=")&&(v=!0,h="0",m="=");var V=(p&&p.prefix!==void 0?p.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(T)?"0"+T.toLowerCase():""),A=(g==="$"?r:/[%p]/.test(T)?s:"")+(p&&p.suffix!==void 0?p.suffix:""),R=hs[T],D=/[defgprs%]/.test(T);x=x===void 0?6:/[gprs]/.test(T)?Math.max(1,Math.min(21,x)):Math.max(0,Math.min(20,x));function H(M){var q=V,re=A,E,B,I;if(T==="c")re=R(M)+re,M="";else{M=+M;var ne=M<0||1/M<0;if(M=isNaN(M)?l:R(Math.abs(M),x),_&&(M=rf(M)),ne&&+M==0&&$!=="+"&&(ne=!1),q=(ne?$==="("?$:o:$==="-"||$==="("?"":$)+q,re=(T==="s"&&!isNaN(M)&&dr!==void 0?bs[8+dr/3]:"")+re+(ne&&$==="("?")":""),D){for(E=-1,B=M.length;++E<B;)if(I=M.charCodeAt(E),48>I||I>57){re=(I===46?a+M.slice(E+1):M.slice(E))+re,M=M.slice(0,E);break}}}w&&!v&&(M=t(M,1/0));var ie=q.length+M.length+re.length,y=ie<S?new Array(S-ie+1).join(h):"";switch(w&&v&&(M=t(y+M,y.length?S-re.length:1/0),y=""),m){case"<":M=q+M+re+y;break;case"=":M=q+y+M+re;break;case"^":M=y.slice(0,ie=y.length>>1)+q+M+re+y.slice(ie);break;default:M=y+q+M+re;break}return i(M)}return H.toString=function(){return d+""},H}function u(d,p){var h=Math.max(-8,Math.min(8,Math.floor(Kt(p)/3)))*3,m=Math.pow(10,-h),$=c((d=Pn(d),d.type="f",d),{suffix:bs[8+h/3]});return function(g){return $(m*g)}}return{format:c,formatPrefix:u}}var Wn,pi,hi;ol({thousands:",",grouping:[3],currency:["$",""]});function ol(e){return Wn=sl(e),pi=Wn.format,hi=Wn.formatPrefix,Wn}function ll(e){return Math.max(0,-Kt(Math.abs(e)))}function cl(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Kt(t)/3)))*3-Kt(Math.abs(e)))}function dl(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Kt(t)-Kt(e))+1}function fi(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}const va=Symbol("implicit");function mi(){var e=new la,t=[],n=[],r=va;function a(i){let s=e.get(i);if(s===void 0){if(r!==va)return r;e.set(i,s=t.push(i)-1)}return n[s%n.length]}return a.domain=function(i){if(!arguments.length)return t.slice();t=[],e=new la;for(const s of i)e.has(s)||e.set(s,t.push(s)-1);return a},a.range=function(i){return arguments.length?(n=Array.from(i),a):n.slice()},a.unknown=function(i){return arguments.length?(r=i,a):r},a.copy=function(){return mi(t,n).unknown(r)},fi.apply(a,arguments),a}function bi(){var e=mi().unknown(void 0),t=e.domain,n=e.range,r=0,a=1,i,s,o=!1,l=0,c=0,u=.5;delete e.unknown;function d(){var p=t().length,h=a<r,m=h?a:r,$=h?r:a;i=($-m)/Math.max(1,p-l+c*2),o&&(i=Math.floor(i)),m+=($-m-i*(p-l))*u,s=i*(1-l),o&&(m=Math.round(m),s=Math.round(s));var g=fo(p).map(function(v){return m+i*v});return n(h?g.reverse():g)}return e.domain=function(p){return arguments.length?(t(p),d()):t()},e.range=function(p){return arguments.length?([r,a]=p,r=+r,a=+a,d()):[r,a]},e.rangeRound=function(p){return[r,a]=p,r=+r,a=+a,o=!0,d()},e.bandwidth=function(){return s},e.step=function(){return i},e.round=function(p){return arguments.length?(o=!!p,d()):o},e.padding=function(p){return arguments.length?(l=Math.min(1,c=+p),d()):l},e.paddingInner=function(p){return arguments.length?(l=Math.min(1,p),d()):l},e.paddingOuter=function(p){return arguments.length?(c=+p,d()):c},e.align=function(p){return arguments.length?(u=Math.max(0,Math.min(1,p)),d()):u},e.copy=function(){return bi(t(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(u)},fi.apply(d(),arguments)}function ul(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return ul(t())},e}function wa(){return ul(bi.apply(null,arguments).paddingInner(1))}function sf(e){return function(){return e}}function of(e){return+e}var ys=[0,1];function Nt(e){return e}function Sa(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:sf(isNaN(t)?NaN:.5)}function lf(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function cf(e,t,n){var r=e[0],a=e[1],i=t[0],s=t[1];return a<r?(r=Sa(a,r),i=n(s,i)):(r=Sa(r,a),i=n(i,s)),function(o){return i(r(o))}}function df(e,t,n){var r=Math.min(e.length,t.length)-1,a=new Array(r),i=new Array(r),s=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<r;)a[s]=Sa(e[s],e[s+1]),i[s]=n(t[s],t[s+1]);return function(o){var l=oa(e,o,1,r)-1;return i[l](a[l](o))}}function uf(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function pf(){var e=ys,t=ys,n=xr,r,a,i,s=Nt,o,l,c;function u(){var p=Math.min(e.length,t.length);return s!==Nt&&(s=lf(e[0],e[p-1])),o=p>2?df:cf,l=c=null,d}function d(p){return p==null||isNaN(p=+p)?i:(l||(l=o(e.map(r),t,n)))(r(s(p)))}return d.invert=function(p){return s(a((c||(c=o(t,e.map(r),Ie)))(p)))},d.domain=function(p){return arguments.length?(e=Array.from(p,of),u()):e.slice()},d.range=function(p){return arguments.length?(t=Array.from(p),u()):t.slice()},d.rangeRound=function(p){return t=Array.from(p),n=Wo,u()},d.clamp=function(p){return arguments.length?(s=p?!0:Nt,u()):s!==Nt},d.interpolate=function(p){return arguments.length?(n=p,u()):n},d.unknown=function(p){return arguments.length?(i=p,d):i},function(p,h){return r=p,a=h,u()}}function hf(){return pf()(Nt,Nt)}function pl(e,t,n,r){var a=ho(e,t,n),i;switch(r=Pn(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(i=cl(a,s))&&(r.precision=i),hi(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(i=dl(a,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=i-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(i=ll(a))&&(r.precision=i-(r.type==="%")*2);break}}return pi(r)}function ff(e){var t=e.domain;return e.ticks=function(n){var r=t();return po(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var a=t();return pl(a[0],a[a.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),a=0,i=r.length-1,s=r[a],o=r[i],l,c,u=10;for(o<s&&(c=s,s=o,o=c,c=a,a=i,i=c);u-- >0;){if(c=Zn(s,o,n),c===l)return r[a]=s,r[i]=o,t(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return e},e}function yi(){var e=hf();return e.copy=function(){return uf(e,yi())},fi.apply(e,arguments),ff(e)}function Se(e){return function(){return e}}const gs=1e-12;function hl(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new il(t)}function fl(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function ml(e){this._context=e}ml.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function gi(e){return new ml(e)}function bl(e){return e[0]}function yl(e){return e[1]}function vi(e,t){var n=Se(!0),r=null,a=gi,i=null,s=hl(o);e=typeof e=="function"?e:e===void 0?bl:Se(e),t=typeof t=="function"?t:t===void 0?yl:Se(t);function o(l){var c,u=(l=fl(l)).length,d,p=!1,h;for(r==null&&(i=a(h=s())),c=0;c<=u;++c)!(c<u&&n(d=l[c],c,l))===p&&((p=!p)?i.lineStart():i.lineEnd()),p&&i.point(+e(d,c,l),+t(d,c,l));if(h)return i=null,h+""||null}return o.x=function(l){return arguments.length?(e=typeof l=="function"?l:Se(+l),o):e},o.y=function(l){return arguments.length?(t=typeof l=="function"?l:Se(+l),o):t},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Se(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(i=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=i=null:i=a(r=l),o):r},o}function gl(e,t,n){var r=null,a=Se(!0),i=null,s=gi,o=null,l=hl(c);e=typeof e=="function"?e:e===void 0?bl:Se(+e),t=typeof t=="function"?t:Se(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?yl:Se(+n);function c(d){var p,h,m,$=(d=fl(d)).length,g,v=!1,S,w=new Array($),x=new Array($);for(i==null&&(o=s(S=l())),p=0;p<=$;++p){if(!(p<$&&a(g=d[p],p,d))===v)if(v=!v)h=p,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),m=p-1;m>=h;--m)o.point(w[m],x[m]);o.lineEnd(),o.areaEnd()}v&&(w[p]=+e(g,p,d),x[p]=+t(g,p,d),o.point(r?+r(g,p,d):w[p],n?+n(g,p,d):x[p]))}if(S)return o=null,S+""||null}function u(){return vi().defined(a).curve(s).context(i)}return c.x=function(d){return arguments.length?(e=typeof d=="function"?d:Se(+d),r=null,c):e},c.x0=function(d){return arguments.length?(e=typeof d=="function"?d:Se(+d),c):e},c.x1=function(d){return arguments.length?(r=d==null?null:typeof d=="function"?d:Se(+d),c):r},c.y=function(d){return arguments.length?(t=typeof d=="function"?d:Se(+d),n=null,c):t},c.y0=function(d){return arguments.length?(t=typeof d=="function"?d:Se(+d),c):t},c.y1=function(d){return arguments.length?(n=d==null?null:typeof d=="function"?d:Se(+d),c):n},c.lineX0=c.lineY0=function(){return u().x(e).y(t)},c.lineY1=function(){return u().x(e).y(n)},c.lineX1=function(){return u().x(r).y(t)},c.defined=function(d){return arguments.length?(a=typeof d=="function"?d:Se(!!d),c):a},c.curve=function(d){return arguments.length?(s=d,i!=null&&(o=s(i)),c):s},c.context=function(d){return arguments.length?(d==null?i=o=null:o=s(i=d),c):i},c}function ur(){}function vs(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function wi(e){this._context=e}wi.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:vs(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:vs(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function vl(e,t){this._basis=new wi(e),this._beta=t}vl.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],a=t[0],i=e[n]-r,s=t[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*e[o]+(1-this._beta)*(r+l*i),this._beta*t[o]+(1-this._beta)*(a+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};(function e(t){function n(r){return t===1?new wi(r):new vl(r,t)}return n.beta=function(r){return e(+r)},n})(.85);function pr(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function Si(e,t){this._context=e,this._k=(1-t)/6}Si.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:pr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:pr(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new Si(r,t)}return n.tension=function(r){return e(+r)},n})(0);function $i(e,t){this._context=e,this._k=(1-t)/6}$i.prototype={areaStart:ur,areaEnd:ur,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:pr(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new $i(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ki(e,t){this._context=e,this._k=(1-t)/6}ki.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:pr(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ki(r,t)}return n.tension=function(r){return e(+r)},n})(0);function Pi(e,t,n){var r=e._x1,a=e._y1,i=e._x2,s=e._y2;if(e._l01_a>gs){var o=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,l=3*e._l01_a*(e._l01_a+e._l12_a);r=(r*o-e._x0*e._l12_2a+e._x2*e._l01_2a)/l,a=(a*o-e._y0*e._l12_2a+e._y2*e._l01_2a)/l}if(e._l23_a>gs){var c=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,u=3*e._l23_a*(e._l23_a+e._l12_a);i=(i*c+e._x1*e._l23_2a-t*e._l12_2a)/u,s=(s*c+e._y1*e._l23_2a-n*e._l12_2a)/u}e._context.bezierCurveTo(r,a,i,s,e._x2,e._y2)}function wl(e,t){this._context=e,this._alpha=t}wl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:Pi(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new wl(r,t):new Si(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function Sl(e,t){this._context=e,this._alpha=t}Sl.prototype={areaStart:ur,areaEnd:ur,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:Pi(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new Sl(r,t):new $i(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function $l(e,t){this._context=e,this._alpha=t}$l.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Pi(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new $l(r,t):new ki(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function ws(e){return e<0?-1:1}function Ss(e,t,n){var r=e._x1-e._x0,a=t-e._x1,i=(e._y1-e._y0)/(r||a<0&&-0),s=(n-e._y1)/(a||r<0&&-0),o=(i*a+s*r)/(r+a);return(ws(i)+ws(s))*Math.min(Math.abs(i),Math.abs(s),.5*Math.abs(o))||0}function $s(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Kr(e,t,n){var r=e._x0,a=e._y0,i=e._x1,s=e._y1,o=(i-r)/3;e._context.bezierCurveTo(r+o,a+o*t,i-o,s-o*n,i,s)}function hr(e){this._context=e}hr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Kr(this,this._t0,$s(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Kr(this,$s(this,n=Ss(this,e,t)),n);break;default:Kr(this,this._t0,n=Ss(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};Object.create(hr.prototype).point=function(e,t){hr.prototype.point.call(this,t,e)};function $a(e){return new hr(e)}function Lt(e,t,n){this.k=e,this.x=t,this.y=n}Lt.prototype={constructor:Lt,scale:function(e){return e===1?this:new Lt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Lt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Lt.prototype;const mf=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:Er,InternMap:la,Path:il,ZoomTransform:Lt,area:gl,ascending:un,axisLeft:mo,bisect:oa,bisectRight:oa,bisector:za,color:ut,creator:Xa,cubehelix:ar,curveLinear:gi,curveMonotoneX:$a,descending:uo,dispatch:Ya,easeCubic:ma,easeCubicInOut:ma,get format(){return pi},formatDefaultLocale:ol,formatLocale:sl,get formatPrefix(){return hi},formatSpecifier:Pn,hcl:Bo,hsl:_o,interpolate:xr,interpolateDate:qo,interpolateNumber:Ie,interpolateNumberArray:Uo,interpolateObject:Ho,interpolateRgb:$n,interpolateRound:Wo,interpolateString:ai,interpolateTransformCss:Go,interpolateTransformSvg:Ko,interrupt:Zo,lab:Io,line:vi,matcher:Qa,namespace:Tn,namespaces:da,now:Ar,precisionFixed:ll,precisionPrefix:cl,precisionRound:dl,range:fo,rgb:tr,scaleBand:bi,scaleImplicit:va,scaleLinear:yi,scaleOrdinal:mi,scalePoint:wa,select:Po,selection:Yt,selector:$r,selectorAll:Ja,style:_t,tickFormat:pl,tickIncrement:Zn,tickStep:ho,ticks:po,timeout:fa,timer:ii,timerFlush:Jo,window:Za},Symbol.toStringTag,{value:"Module"}));function mt(e){const t=Number(e);return Number.isFinite(t)?t:0}function ks(e){const t=String(e||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!t)return null;let n=Number(t[1]);const r=Number(t[2]),a=Number(t[3]||0),i=(t[4]||"").toUpperCase();return i==="PM"&&n<12&&(n+=12),i==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function bf(e){var d;if(!e)return null;const t=e.scheduledAt??e.startTime??e.dateTime??e.date??e.matchDate;if(t&&typeof t=="object"){if(typeof t.toDate=="function"){const p=t.toDate();return isNaN((d=p==null?void 0:p.getTime)==null?void 0:d.call(p))?null:p}if(typeof t.seconds=="number"){const p=new Date(t.seconds*1e3);return isNaN(p.getTime())?null:p}}const n=String(t||"").trim();if(!n)return null;const r=String(e.time??e.matchTime??"").trim(),a=ks(r),i=ks(n),s=a||i||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const p=new Date(n);if(!isNaN(p.getTime()))return p}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,u=new Date(c);return isNaN(u.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?u.setHours(a.hh,a.mm,a.ss,0):!a&&!i&&u.setHours(9,0,0,0),u)}function Fe(e){if(!e)return"UPCOMING";const t=String(e.matchStatus||e.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(t))return"LIVE";if(/CANCEL/.test(t))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(t))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(t))return e.result&&!/CANCEL/i.test(String(e.result))?"COMPLETED":"UPCOMING";const n=[t,e.result,e.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(e.ourScore||"").trim()&&String(e.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function xn(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function kl(e){if(!e)return null;const t=Fe(e);if(t==="CANCELLED"||t==="UPCOMING"||t==="LIVE")return null;const n=String(e.opponent||"").trim().toUpperCase(),r=u=>{const d=String(u||"").trim().toUpperCase();if(!d)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(d))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(d))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(d)||n&&d.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(d)&&!/\bRDM\b/.test(d))return"LOSS";const p=d.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(p){const h=p[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!h||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(h)?"WIN":"LOSS"}return null},a=r(e.result);if(a)return a;const i=r(e.status||e.matchStatus);if(i)return i;const s=String(e.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=xn(e.ourScore),c=xn(e.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Pl(e){const t=Array.isArray(e)?e:[],n={ALL:t.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,i=0,s=0,o=null;const l=[];t.forEach((w,x)=>{var V;const _=Fe(w);_==="LIVE"?n.LIVE++:_==="COMPLETED"?n.COMPLETED++:_==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const T=kl(w);if(T==="WIN"?r++:T==="LOSS"?a++:T==="TIE"?i++:T==="NO_RESULT"&&s++,T==="WIN"||T==="LOSS"||T==="TIE"||T==="NO_RESULT"){const A=bf(w),R=(A==null?void 0:A.getTime())||Number(w.createdMs||0)||t.length-x,D=String(w.date||w.matchDate||"").trim();let H="";if(A&&!isNaN(A.getTime()))H=A.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(D)H=D;else if(w.updatedAt&&typeof w.updatedAt.toDate=="function"){const q=w.updatedAt.toDate();isNaN((V=q==null?void 0:q.getTime)==null?void 0:V.call(q))||(H=q.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(w.createdMs||0)>0&&(H=new Date(Number(w.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const M=T==="WIN"?"W":T==="LOSS"?"L":T==="TIE"?"T":"NR";l.push({code:M,outcome:T,ts:R,date:D,dateLabel:H||"Result logged",opponent:String(w.opponent||"Opponent").trim()||"Opponent",venue:String(w.venueName||w.venue||"").trim(),potm:String(w.potm||"").trim(),ourScore:String(w.ourScore||"").trim(),oppScore:String(w.oppScore||"").trim(),result:String(w.result||w.margin||w.note||"").trim()})}if(_==="COMPLETED"||_==="LIVE"){const A=xn(w.ourScore);A&&A.runs>=0&&String(w.ourScore||"").trim()&&(!o||A.runs>o.runs||A.runs===o.runs&&(A.wickets??99)<(o.wickets??99))&&(o={runs:A.runs,wickets:A.wickets,display:String(w.ourScore).trim(),opponent:w.opponent||"Opponent"})}});const c=n.COMPLETED,u=r+a+i,d=u>0?u:c>s?c-s:0,p=d>0?Math.round(r/d*1e3)/10:null,h=p===null?"—":Number.isInteger(p)?`${p}%`:`${p.toFixed(1)}%`;l.sort((w,x)=>x.ts-w.ts);let m=0;for(const w of l)if(w.outcome!=="NO_RESULT")if(w.outcome==="WIN")m++;else break;const $=l.slice(0,5);let g=0,v=0;const S=[...l.slice(0,8)].reverse().map((w,x)=>{w.outcome==="WIN"?(g++,v++):(w.outcome==="LOSS"||w.outcome==="TIE")&&v++;const _=v>0?Math.round(g/v*1e3)/10:g>0?100:50;return{...w,index:x+1,runningWinPct:_}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:i,noResult:s,decided:u,winStreak:m,winPctNum:p,winPctText:h,highestScore:o,recentForm:$,recentTrend:S}}function xl(e){const t=(e||[]).filter(i=>{const s=Fe(i);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(i.result||i.ourScore||i.oppScore||i.potm)});if(!t.length)return null;const n=t.find(i=>i.isBestMatch===!0||i.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(i.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:t.length};const a=t.map((i,s)=>{const o=xn(i.ourScore),l=xn(i.oppScore),u=kl(i)==="WIN",d=(o==null?void 0:o.runs)||0,p=(l==null?void 0:l.runs)||0,h=d+p,m=o&&l?Math.abs(d-p):null,$=m!==null&&m<=15,g=u&&m!==null&&m>=40;let v=0;u&&(v+=1e3),v+=h,$&&(v+=120),g&&(v+=80),i.potm&&(v+=60),i.batting&&(v+=40),i.bowling&&(v+=40);let S="Top Logged Match Result";return u&&$?S="Thriller Victory · Narrow Margin Contest":u&&g?S="Commanding RDM Victory":u&&d>0?S=`RDM Victory · ${d} Runs Scored`:i.potm?S=`Standout Performance · POTM ${P(i.potm)}`:h>0&&(S=`High-Scoring Match · ${h} Combined Runs`),{match:i,pts:v,reason:S,idx:s}}).sort((i,s)=>s.pts-i.pts||i.idx-s.idx)[0];return{match:a.match,reason:a.reason,completedCount:t.length}}function xi(e,t,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(e||[]).map(l=>{const c=(t||[]).filter(v=>v.playerId===l.id).reduce((v,S)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(x=>{v[x]=mt(v[x])+mt(S[x])}),v.highScore=Math.max(mt(v.highScore),mt(S.highScore)),v.strikeRate=Math.max(mt(v.strikeRate),mt(S.strikeRate));const w=mt(S.economy);return w>0&&(v.economy=v.economy>0?Math.min(v.economy,w):w),S.bestBowling&&(v.bestBowling=S.bestBowling),v},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),u=a(l.name),d=a(l.id),p=(n||[]).filter(v=>{const S=a(v.potm);return S&&(u&&S.includes(u)||d&&S.includes(d))}).length,h=(r||[]).filter(v=>{if(!/player of the match|potm/i.test(`${v.title||""} ${v.detail||""}`))return!1;const S=a(v.playerName);return S&&(u&&S.includes(u)||d&&S.includes(d))}).length,m=Math.max(p,h),$=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+m*30,g=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||m>0;return{p:l,s:c,potmCount:m,mvpPoints:$,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function _l(e,t){const n=String(e||"").trim();if(!n||!Array.isArray(t)||!t.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const i=t.find(o=>r(o.id)===a||r(o.name)===a);if(i)return i;const s=t.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function _n(e=1,t="Player of the Match"){const n=Number(e)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${f(t)}" aria-label="${f(t)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${f(String(e))}×</span>`:""}</span>`}function _i(e="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${f(e)}</span>`}function An(e,t=""){const n=gr(e,t),r=n===t||n===W.logoPath;return{src:n,isCrest:r}}function yf(e,t){if(!e||!mf)return;const n=Array.isArray(t==null?void 0:t.recentTrend)?t.recentTrend:[],r=Po(e);r.selectAll("svg.matchTrendSvg").remove();const a=680,i=168,s={top:20,right:24,bottom:32,left:42},o=a-s.left-s.right,l=i-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${i}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),u=c.append("defs"),d="rdmTrendAreaGrad",p=u.append("linearGradient").attr("id",d).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");p.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),p.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),p.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const h=c.append("g").attr("transform",`translate(${s.left},${s.top})`),m=yi().domain([0,100]).range([l,0]);h.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",E=>E===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",E=>m(E)).attr("y2",E=>m(E));const $=mo(m).tickValues([0,50,100]).tickFormat(E=>`${E}%`).tickSize(0).tickPadding(8);if(h.append("g").attr("class","rdmD3Axis").call($).select(".domain").remove(),!n.length){const E=["M1","M2","M3","M4","M5"],B=wa().domain(E).range([28,o-28]);h.selectAll("text.rdmD3XLabel").data(E).join("text").attr("class","rdmD3XLabel").attr("x",I=>B(I)).attr("y",l+20).attr("text-anchor","middle").text(I=>I),h.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",m(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const v=n.map((E,B)=>B),S=wa().domain(v).range(n.length===1?[o/2,o/2]:[30,o-30]),w=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),x=E=>E.code==="W"?l*.86:E.code==="T"?l*.52:E.code==="NR"?l*.36:l*.24,_=E=>E.code==="W"?"is-win":E.code==="L"?"is-loss":E.code==="T"?"is-tie":"is-nr";if(h.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",E=>`rdmD3Stem ${_(E)}`).attr("x",(E,B)=>S(B)-w/2).attr("y",E=>l-x(E)).attr("width",w).attr("height",E=>x(E)).attr("rx",5),n.length>1){const E=gl().x((I,ne)=>S(ne)).y0(l).y1(I=>m(I.runningWinPct)).curve($a);h.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${d})`).attr("d",E);const B=vi().x((I,ne)=>S(ne)).y(I=>m(I.runningWinPct)).curve($a);h.append("path").datum(n).attr("class","rdmD3Line").attr("d",B)}const T=E=>{const B=P(E||"Opp");return B.length>10?B.slice(0,9)+"…":B};h.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(E,B)=>`rdmD3XLabel${B===n.length-1?" is-latest":""}`).attr("x",(E,B)=>S(B)).attr("y",l+20).attr("text-anchor","middle").text((E,B)=>`M${B+1} · ${T(E.opponent)}`);const V=h.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),A=e.querySelector(".matchTrendTooltip"),R=E=>{if(h.selectAll("rect.rdmD3Stem").classed("is-hovered",(B,I)=>I===E),h.selectAll("g.rdmD3Node").classed("is-hovered",(B,I)=>I===E),E>=0&&E<n.length){const B=S(E);V.attr("x1",B).attr("x2",B).style("opacity",1)}else V.style("opacity",0)},D=(E,B)=>{if(!A)return;R(B);const I=P(E.opponent||"Opponent"),ne=E.dateLabel||E.date||"Result logged",ie=E.venue?P(E.venue):"",y=E.ourScore||E.oppScore?`RDM ${E.ourScore||"—"} vs ${E.oppScore||"—"}`:"",F=E.code==="W"?"WIN":E.code==="L"?"LOSS":E.code==="T"?"TIE":"NR",O=E.result?P(E.result):E.code==="W"?"RDM Won":E.code==="L"?"RDM Lost":E.code==="T"?"Match Tied":"No Result",X=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${f(I)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${f(ne)}</strong></div>`];ie&&X.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${f(ie)}</strong></div>`),y&&X.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${f(y)}</strong></div>`);const Y=E.potm?`<span>POTM: <b>${f(P(E.potm))}</b></span>`:"";A.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${_(E)}">${f(F)}</b><span class="matchTrendTipMatchNum">Match ${B+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${X.join("")}</div><div class="matchTrendTipMeta">${f(O)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${f(String(E.runningWinPct))}%</b></span>${Y}</div>`,A.hidden=!1;const J=(s.left+S(B))/a*100,U=(s.top+m(E.runningWinPct))/i*100,ee=U<50;A.classList.toggle("is-below",ee),A.style.left=`${Math.min(78,Math.max(22,J))}%`,A.style.top=ee?`${Math.min(84,U+11)}%`:`${Math.max(14,U-9)}%`},H=()=>{R(-1),A&&(A.hidden=!0,A.classList.remove("is-below"))},M=n.length>1?(o-60)/(n.length-1):o,q=n.length>1?Math.max(44,M):o;h.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(E,B)=>S(B)-q/2).attr("y",0).attr("width",q).attr("height",l).on("mouseenter",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const I=n.indexOf(B);A&&!A.hidden&&A.dataset.activeIdx===String(I)?(H(),delete A.dataset.activeIdx):(A&&(A.dataset.activeIdx=String(I)),D(B,I))});const re=h.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(E,B)=>`rdmD3Node ${_(E)}${B===n.length-1?" is-latest":""}`).attr("transform",(E,B)=>`translate(${S(B)},${m(E.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(E,B)=>`Match ${B+1}, Opponent ${P(E.opponent)}, Date ${E.dateLabel||"logged date"}, Result ${E.code}, running win rate ${E.runningWinPct}%`);re.append("circle").attr("class","rdmD3Hit").attr("r",16),re.append("circle").attr("class","rdmD3Dot").attr("r",(E,B)=>B===n.length-1?7:5.5),re.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(E=>E.code),re.on("mouseenter focus",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const I=n.indexOf(B);A&&!A.hidden&&A.dataset.activeIdx===String(I)?(H(),delete A.dataset.activeIdx):(A&&(A.dataset.activeIdx=String(I)),D(B,I))}).on("blur",()=>{A&&delete A.dataset.activeIdx,H()}),c.on("mouseleave",()=>{A&&delete A.dataset.activeIdx,H()})}const Al=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function oe(e,t=""){return String(e??t).trim()}function K(e,t=0){const n=Number(e);return Number.isFinite(n)?n:t}function gf(e=""){return String(e||"").replace(Al,"").trim()}function Be(e=0){const t=Math.max(0,Math.floor(Number(e)||0));return`${Math.floor(t/6)}.${t%6}`}function ka(e="0"){const t=String(e??"").trim();if(!t)return 0;const n=t.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function Pa(e="",t=0){const n=String(e||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(t)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))}}function qe(e="RDM"){return String(e||"RDM").toUpperCase().startsWith("O")?"O":"R"}function Ln(e){return e==="R"?"O":"R"}function Et(e){return JSON.parse(JSON.stringify(e))}function Ps(e="",t="",n=0,r=0){const a=Pa(e,n),i=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:ka(t),x:{wd:i,nb:0,b:0,lb:0,p:0}}}function xs(e){return!e||!e.n?null:{n:oe(e.n),r:K(e.r),b:K(e.b),f4:K(e.f4),f6:K(e.f6),out:oe(e.out,"not out")}}function _s(e){return!e||!e.n?null:{n:oe(e.n),b:K(e.b),m:K(e.m),r:K(e.r),w:K(e.w)}}function vf(e){return!e||typeof e!="object"?null:{i:K(e.i,1)===2?2:1,k:qe(e.k||"R"),w:Math.max(1,K(e.w,1)),b1:oe(e.b1,"Batter 1"),b2:oe(e.b2,"Batter 2"),r:Math.max(0,K(e.r)),b:Math.max(0,K(e.b))}}function wf(e){return!e||typeof e!="object"?null:{i:K(e.i,1)===2?2:1,k:qe(e.k||"R"),o:Math.max(1,K(e.o,1)),b:oe(e.b,"Bowler"),r:Math.max(0,K(e.r)),w:Math.max(0,K(e.w)),m:e.m?1:0,t:Math.max(0,K(e.t)),wt:Math.max(0,K(e.wt)),c:Array.isArray(e.c)?e.c.map(String).slice(0,14):[]}}function xa(e={},t={}){const n=Math.max(1,Math.min(50,K(t.oversLimit??e.overs,20)||20)),r=oe(e.opponent,"Opponent");let a=oe(t.battingSide);const i=oe(t.tossWinner??e.tossWinner).toUpperCase(),s=oe(t.tossDecision??e.tossDecision).toUpperCase();a||(i==="RDM"&&(s==="BOWL"||s==="BOWLING")||(i==="OPPONENT"||i==="OPP")&&(s==="BAT"||s==="BATTING")?a="OPP":a="RDM");const o=qe(a),l=Ps(e.ourScore,e.ourOvers,e.ourWickets,e.ourExtras),c=Ps(e.oppScore,e.oppOvers,e.oppWickets,e.oppExtras),u=K(t.innings,l.b>0&&c.b>0?2:1)===2?2:1,d=K(t.target,u===2?o==="R"?c.r+1:l.r+1:0),p=oe(t.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),h=oe(t.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),m=oe(t.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),$={R:[],O:[]},g={R:[],O:[]};p&&$[o].push({n:p,r:0,b:0,f4:0,f6:0,out:"not out"}),h&&h.toLowerCase()!==p.toLowerCase()&&$[o].push({n:h,r:0,b:0,f4:0,f6:0,out:"not out"});const v=Ln(o);return m&&g[v].push({n:m,b:0,m:0,r:0,w:0}),{v:2,inn:u,bat:o==="R"?"RDM":"OPP",ov:n,tgt:d,tw:i==="OPPONENT"?"OPP":i==="RDM"||i==="OPP"?i:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:p,nstr:h,bwl:m,s:{R:l,O:c},pt:{r:0,b:0,b1:p,b2:h},co:[],cor:0,cow:0,rb:[],bt:$,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:oe(t.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Ml(e={}){var r,a,i,s,o,l,c,u,d,p,h,m,$,g,v,S,w,x,_,T,V,A;if(!e||typeof e!="object")return null;const n=String(e.partnerships||"").match(Al);if(!n)return null;try{const R=JSON.parse(n[1]);if(!R||typeof R!="object")return null;const D=xa(e,{innings:R.inn,battingSide:R.bat,oversLimit:R.ov??e.overs,target:R.tgt,tossWinner:R.tw,tossDecision:R.td,striker:R.str,nonStriker:R.nstr,bowler:R.bwl,lastEvent:R.ev}),H=((r=R.s)==null?void 0:r.R)||{},M=((a=R.s)==null?void 0:a.O)||{};return D.s={R:{r:K(H.r,D.s.R.r),w:K(H.w,D.s.R.w),b:K(H.b,D.s.R.b),x:{wd:K((i=H.x)==null?void 0:i.wd),nb:K((s=H.x)==null?void 0:s.nb),b:K((o=H.x)==null?void 0:o.b),lb:K((l=H.x)==null?void 0:l.lb),p:K((c=H.x)==null?void 0:c.p)}},O:{r:K(M.r,D.s.O.r),w:K(M.w,D.s.O.w),b:K(M.b,D.s.O.b),x:{wd:K((u=M.x)==null?void 0:u.wd),nb:K((d=M.x)==null?void 0:d.nb),b:K((p=M.x)==null?void 0:p.b),lb:K((h=M.x)==null?void 0:h.lb),p:K((m=M.x)==null?void 0:m.p)}}},D.pt={r:K(($=R.pt)==null?void 0:$.r),b:K((g=R.pt)==null?void 0:g.b),b1:oe((v=R.pt)==null?void 0:v.b1,D.str),b2:oe((S=R.pt)==null?void 0:S.b2,D.nstr)},D.co=Array.isArray(R.co)?R.co.map(String).slice(-14):[],D.cor=K(R.cor),D.cow=K(R.cow),D.rb=Array.isArray(R.rb)?R.rb.map(String).slice(-30):[],D.bt={R:Array.isArray((w=R.bt)==null?void 0:w.R)?R.bt.R.map(xs).filter(Boolean).slice(0,12):D.bt.R,O:Array.isArray((x=R.bt)==null?void 0:x.O)?R.bt.O.map(xs).filter(Boolean).slice(0,12):D.bt.O},D.bw={R:Array.isArray((_=R.bw)==null?void 0:_.R)?R.bw.R.map(_s).filter(Boolean).slice(0,10):D.bw.R,O:Array.isArray((T=R.bw)==null?void 0:T.O)?R.bw.O.map(_s).filter(Boolean).slice(0,10):D.bw.O},D.fw={R:Array.isArray((V=R.fw)==null?void 0:V.R)?R.fw.R.map(String).slice(0,10):[],O:Array.isArray((A=R.fw)==null?void 0:A.O)?R.fw.O.map(String).slice(0,10):[]},D.ph=Array.isArray(R.ph)?R.ph.map(vf).filter(Boolean).slice(0,20):[],D.oh=Array.isArray(R.oh)?R.oh.map(wf).filter(Boolean).slice(0,100):[],D.oc=R.oc?1:0,D.ts=K(R.ts,Date.now()),D}catch{return null}}function ct(e,t,n){const r=oe(n);if(!r)return null;const a=e.bt[t];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i?i.out==="retired hurt"&&(i.out="not out"):(i={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(i)),i}function Ai(e,t,n){const r=oe(n);if(!r)return null;const a=e.bw[t];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i||(i={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(i)),i}function Sf(e){const t=Et(e),n=t.str;return t.str=t.nstr,t.nstr=n,t.ts=Date.now(),t}function zr(e,t,n,r="RENAME"){var c,u;const a=oe(n);if(!a)return Et(e);const i=Et(e),s=qe(i.bat),o=Ln(s),l=String(t||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const d=l==="STR"?i.str:i.nstr;if(r==="RENAME"&&d){const p=i.bt[s].find(h=>h.n.toLowerCase()===d.toLowerCase());p&&(p.n=a),(c=i.pt)!=null&&c.b1&&i.pt.b1.toLowerCase()===d.toLowerCase()&&(i.pt.b1=a),(u=i.pt)!=null&&u.b2&&i.pt.b2.toLowerCase()===d.toLowerCase()&&(i.pt.b2=a),(i.ph||[]).forEach(h=>{h.k===s&&h.b1.toLowerCase()===d.toLowerCase()&&(h.b1=a),h.k===s&&h.b2.toLowerCase()===d.toLowerCase()&&(h.b2=a)})}l==="STR"?i.str=a:i.nstr=a,ct(i,s,a),r!=="RENAME"&&(l==="STR"?i.pt.b1=a:i.pt.b2=a)}else if(l==="BWL"){const d=i.bwl;if(r==="RENAME"&&d){const p=i.bw[o].find(h=>h.n.toLowerCase()===d.toLowerCase());p&&(p.n=a),(i.oh||[]).forEach(h=>{h.k===s&&h.b.toLowerCase()===d.toLowerCase()&&(h.b=a)})}i.bwl=a,Ai(i,o,a),i.oc=0}return i.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,i.ts=Date.now(),i}function $f(e,{who:t="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=Et(e),i=qe(a.bat),s=String(t||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?a.str:a.nstr;if(o){const c=a.bt[i].find(u=>u.n.toLowerCase()===o.toLowerCase());c&&(c.out=oe(r,"retired hurt"))}const l=oe(n);return l&&ct(a,i,l),s==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function kf(e,t,n){const r=Math.max(0,K(e));return n?t==="WD"?r>0?`W+${1+r}wd`:"W+wd":t==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":t==="WD"?`${1+r}wd`:t==="NB"?`${1+r}nb`:t==="B"?`${Math.max(1,r)}b`:t==="LB"?`${Math.max(1,r)}lb`:t==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Vn(e,{runs:t=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:i="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:u="",nonStriker:d="",commentary:p=""}={}){const h=Et(e),m=qe(h.bat),$=Ln(m);u&&(h.str=oe(u)),d&&(h.nstr=oe(d)),c&&(h.bwl=oe(c));const g=h.s[m],v=ct(h,m,h.str),S=ct(h,m,h.nstr),w=Ai(h,$,h.bwl),x=String(n||"NONE").toUpperCase(),_=Math.max(0,Math.min(12,Math.floor(Number(t)||0))),T=x==="WD",V=x==="NB",A=x==="B",R=x==="LB",D=x==="PEN",H=!T&&!V&&!D;let M=_,q=0,re=0,E=0,B=0;if(D){const U=Math.max(1,_||5);M=U,g.x.p=K(g.x.p)+U}else if(T)B=1+_,M=B,E=B,g.x.wd+=B;else if(V)B=1,M=1+_,q=r?0:_,re=1,E=1+(r?0:_),g.x.nb+=1,r&&_>0&&(g.x.b+=_);else if(A){const U=Math.max(1,_);M=U,re=1,g.x.b+=U}else if(R){const U=Math.max(1,_);M=U,re=1,g.x.lb+=U}else M=_,q=_,re=1,E=_;g.r+=M,H&&(g.b+=1),h.pt.r+=M,H&&(h.pt.b+=1),h.pt.b1||(h.pt.b1=h.str),h.pt.b2||(h.pt.b2=h.nstr),v&&(v.r+=q,v.b+=re,q===4&&(v.f4+=1),q===6&&(v.f6+=1)),w&&(w.r+=E,H&&(w.b+=1));const I=A||R?Math.max(1,_):D?Math.max(1,_||5):_,ne=kf(I,x,a);h.co.push(ne),h.cor=K(h.cor)+M,a&&(h.cow=K(h.cow)+1),h.oc=0;const ie=Be(g.b),y=h.str||"Batter",F=h.nstr||"Batter 2",O=h.bwl||"Bowler",X=oe(s);let Y=y;if(a){g.w=Math.min(10,g.w+1);const U=oe(i,"b").toLowerCase(),ee=/run\s*out/i.test(U),z=/retire/i.test(U),C=ee&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";Y=C==="NSTR"?F:y;const N=C==="NSTR"?S:v;w&&!ee&&!z&&(w.w+=1),N&&(z?N.out="retired out":ee?N.out=X?`run out (${X})`:"run out":U==="c&b"||/c\s*&\s*b/i.test(U)?N.out=`c & b ${O}`:/caught|^c$/i.test(U)?N.out=X?`c ${X} b ${O}`:`c sub b ${O}`:/lbw/i.test(U)?N.out=`lbw b ${O}`:/stump|^st$/i.test(U)?N.out=X?`st ${X} b ${O}`:`st b ${O}`:/hit/i.test(U)?N.out=`hit wicket b ${O}`:N.out=`b ${O}`),h.fw[m].push(`${g.r}-${g.w} (${Y}, ${ie} ov)`),h.ph=h.ph||[],h.ph.push({i:h.inn,k:m,w:g.w,b1:h.pt.b1||y,b2:h.pt.b2||F,r:h.pt.r,b:h.pt.b});const j=oe(l);if(C==="NSTR"?(h.nstr=j,j&&ct(h,m,j)):(h.str=j,j&&ct(h,m,j)),_%2===1&&h.str&&h.nstr){const Q=h.str;h.str=h.nstr,h.nstr=Q}h.pt={r:0,b:0,b1:h.str||"Batter 1",b2:h.nstr||"Batter 2"}}else if(_%2===1&&h.str&&h.nstr){const U=h.str;h.str=h.nstr,h.nstr=U}const J=p?oe(p):a?`WICKET! ${Y} out (${ie} ov)`:D?`Penalty +${M} runs`:T?`Wide ball${_>0?` + ${_}`:""} (${B} extra${B>1?"s":""})`:V?`No ball + ${_} run${_===1?"":"s"}`:A?`${I} Bye${I>1?"s":""}`:R?`${I} Leg Bye${I>1?"s":""}`:_===6?`SIX! ${y} hits 6 off ${O}`:_===4?`FOUR! ${y} hits 4 off ${O}`:_===0?`Dot ball · ${O} to ${y}`:`${_} run${_===1?"":"s"} · ${y}`;if(h.rb.push(`${ie}|${ne}|${y}|${O}|${J.slice(0,60)}`),h.rb.length>30&&(h.rb=h.rb.slice(-30)),h.ev=`${ie} · ${J}`,H&&g.b>0&&g.b%6===0){const U=Math.floor(g.b/6),ee=h.co.slice(),z=ee.length>=6&&K(h.cor)===0;if(z&&w&&(w.m+=1),h.oh=h.oh||[],h.oh.push({i:h.inn,k:m,o:U,b:O,r:K(h.cor),w:K(h.cow),m:z?1:0,t:g.r,wt:g.w,c:ee.slice(0,14)}),h.str&&h.nstr){const C=h.str;h.str=h.nstr,h.nstr=C}h.co=[],h.cor=0,h.cow=0,h.oc=1}return h.ts=Date.now(),h}function Pf(e,{striker:t="",nonStriker:n="",bowler:r=""}={}){const a=Et(e),i=qe(a.bat),s=a.s[i];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:i,w:s.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:K(a.cor),w:K(a.cow),m:0,t:s.r,wt:s.w,c:a.co.slice(0,14)}));const o=Ln(i),l=s.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=oe(t),a.nstr=oe(n),a.bwl=oe(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&ct(a,o,a.str),a.nstr&&ct(a,o,a.nstr),a.bwl&&Ai(a,i,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function _a(e){return K(e==null?void 0:e.wd)+K(e==null?void 0:e.nb)+K(e==null?void 0:e.b)+K(e==null?void 0:e.lb)+K(e==null?void 0:e.p)}function xf(e,t="Opponent"){const n=[],r=(a,i)=>{const s=e.bt[a]||[],o=e.s[a];if(!(s.length>0||o.r>0||o.b>0))return;const c=qe(e.bat),u=s.map(h=>{const m=h.b>0?(h.r/h.b*100).toFixed(1):"0.0",$=c===a&&e.str&&h.n.toLowerCase()===e.str.toLowerCase()?"*":"";return`${h.n}${$} — ${h.r} (${h.b}b, ${h.f4}×4, ${h.f6}×6, SR ${m}) [${h.out}]`}),d=_a(o.x),p=o.x.p?`, Pen ${o.x.p}`:"";u.push(`Extras: ${d} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${p})`),n.push(`[${i} BATTING]
${u.join(`
`)}`)};return r("R","RDM"),r("O",t.toUpperCase()),n.join(`

`).slice(0,7900)}function _f(e,t="Opponent"){const n=[],r=(a,i)=>{const s=e.bw[a]||[];if(!s.length)return;const o=s.map(l=>{const c=Be(l.b),u=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${u})`});n.push(`[${i} BOWLING]
${o.join(`
`)}`)};return r("O",t.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Af(e,t="Opponent"){var r,a;const n=[];return(r=e.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${e.fw.R.join(`
`)}`),(a=e.fw.O)!=null&&a.length&&n.push(`[${t.toUpperCase()} FOW]
${e.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function Mf(e){var i,s,o;const t=[];(e.str||e.nstr)&&t.push(`${e.str||"Batter 1"} & ${e.nstr||"Batter 2"}: ${e.pt.r} (${e.pt.b} balls)`),e.ev&&t.push(e.ev);const n=t.join(`
`),r=Et(e);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((i=r.oh)==null?void 0:i.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function As(e={},t,{complete:n=!1,result:r="",margin:a="",potm:i=""}={}){const s=oe(e.opponent,"Opponent"),o=t.s.R,l=t.s.O,c=_a(o.x),u=_a(l.x),d={overs:t.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:Be(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:Be(l.b),oppWickets:l.w,oppExtras:u,batting:xf(t,s),bowling:_f(t,s),fow:Af(t,s),partnerships:Mf(t),updatedMs:Date.now()};if(t.tw&&(d.tossWinner=t.tw==="OPP"?"OPPONENT":"RDM"),t.td&&(d.tossDecision=t.td==="BOWL"?"BOWLING":"BATTING"),n){let p=oe(r),h=oe(a);p||(o.r>l.r?(p="RDM WON",h||(h=qe(t.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(p="RDM LOST",h||(h=qe(t.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):p="TIE"),d.result=p,h&&(d.margin=h),i!==void 0&&(d.potm=oe(i))}return d}function zt(e={}){var U,ee,z,C,N,j;const t=oe(e.opponent,"Opponent"),n=Ml(e),r=Math.max(1,K((n==null?void 0:n.ov)??e.overs,20)||20),a=r*6,i=Pa(e.ourScore,e.ourWickets),s=Pa(e.oppScore,e.oppWickets),o=n?n.s.R:{r:i.runs,w:i.wickets,b:ka(e.ourOvers),x:{wd:K(e.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:ka(e.oppOvers),x:{wd:K(e.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?qe(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",u=c==="R"?o:l,d=c==="R"?l:o,p=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),h=(n==null?void 0:n.tgt)||(p===2&&d.r>0?d.r+1:0),m=c==="R"?"RDM":t,$=c==="R"?t:"RDM",g=u.b>0?u.r/(u.b/6):0,v=Math.max(0,a-u.b),S=Math.max(0,10-u.w);let w=0,x=0,_="",T="",V="neutral",A=50,R=u.b>0?Math.round(g*r):r*8;R=Math.max(u.r,R);const D=a>0?u.b/a:0,H=D<=.3?"Powerplay":D<=.75?"Middle Overs":"Death Overs";if(p===2&&h>0)if(w=Math.max(0,h-u.r),x=v>0?w/(v/6):w>0?99.99:0,w===0)_=`${m} reached the target of ${h}!`,T=`${m} Winning Target Achieved`,V=c==="R"?"win":"loss",A=c==="R"?98:2;else if(v===0||S===0)_=`${$} defend ${h-1} · Short by ${w} run${w===1?"":"s"}`,T=`${$} Ahead at Close`,V=c==="R"?"loss":"win",A=c==="R"?5:95;else{_=`${m} need ${w} run${w===1?"":"s"} from ${v} ball${v===1?"":"s"} · RRR ${x.toFixed(2)}`;const Q=(g||x)-x,Z=(S-5)*4.5,ae=Math.max(6,Math.min(94,Math.round(50+Q*9+Z)));A=c==="R"?ae:100-ae,x<=6.5&&S>=5?(T=`${m} in Control · Easy Chase`,V=c==="R"?"win":"loss"):Q>=.75&&S>=4?(T=`${m} Ahead of Required Rate`,V=c==="R"?"win":"loss"):x>12||S<=2?(T=`${$} on Top · Steep Ask (${x.toFixed(2)} RPO)`,V=c==="R"?"loss":"win"):(T=`Tight Finish · ${x.toFixed(2)} RPO Required`,V="neutral")}else{_=`${m} ${u.r}/${u.w} (${Be(u.b)} / ${r} ov) · Proj ${R}`;const Z=(g||0)-7.5,ae=Math.max(15,Math.min(85,Math.round(50+Z*5+(S-6)*3)));A=c==="R"?ae:100-ae,g>=9&&S>=5?(T=`${H} Acceleration · Projected ${R}`,V=c==="R"?"win":"loss"):u.w>=5&&D<.6?(T=`Rebuilding Under Pressure · ${S} wkts left`,V=c==="R"?"loss":"win"):(T=`${H} · Current Rate ${g.toFixed(2)} RPO`,V="neutral")}const M=((n==null?void 0:n.rb)||[]).map(Q=>{const Z=String(Q).split("|");return{over:Z[0]||"",code:Z[1]||"",batter:Z[2]||"",bowler:Z[3]||"",text:Z[4]||""}}),q=Q=>{const ae=String(Q||"").toLowerCase().match(/(\d+)/);return ae?Number(ae[1]):0},re=M.slice(-6),E=M.slice(-12),B=re.reduce((Q,Z)=>Q+q(Z.code),0),I=E.reduce((Q,Z)=>Q+q(Z.code),0),ne=re.filter(Q=>Q.code.startsWith("W")).length,ie=((ee=(U=n==null?void 0:n.bt)==null?void 0:U[c])==null?void 0:ee.find(Q=>Q.n.toLowerCase()===(n.str||"").toLowerCase()))||null,y=((C=(z=n==null?void 0:n.bt)==null?void 0:z[c])==null?void 0:C.find(Q=>Q.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,F=Ln(c),O=((j=(N=n==null?void 0:n.bw)==null?void 0:N[F])==null?void 0:j.find(Q=>Q.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,X=(n==null?void 0:n.oh)||[],Y=X.length?X[X.length-1]:null,J=!!(n&&n.oc&&u.b>0&&u.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:p,batKey:c,battingTeam:m,bowlingTeam:$,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${Be(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${Be(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:x,rrrText:x>0?x.toFixed(2):"—",target:h,runsNeeded:w,ballsRemaining:v,wicketsInHand:S,projectedScore:R,phase:H,equation:_,verdict:T,tone:V,rdmMomentumPct:A,oppMomentumPct:100-A,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:J,lastCompletedOver:Y,overHistory:X,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:M,last6Runs:B,last6Wkts:ne,last12Runs:I,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:ie,nonStrikerRow:y,bowlerRow:O,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Ef(e,t="Opponent"){var B;const n=Array.isArray(e==null?void 0:e.overHistory)?e.overHistory.slice():[],r=e==null?void 0:e.live,a=(e==null?void 0:e.batKey)||"R",i=a==="R"?e.rSide:e.oSide,s=n.map(I=>({...I}));r&&((B=r.co)!=null&&B.length)&&s.push({i:r.inn,k:a,o:Math.floor(i.b/6)+1,b:r.bwl||"Bowler",r:K(r.cor),w:K(r.cow),m:0,t:i.r,wt:i.w,c:r.co});const o=s.filter(I=>I.k==="R").sort((I,ne)=>I.o-ne.o),l=s.filter(I=>I.k==="O").sort((I,ne)=>I.o-ne.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,u=c===o?"RDM":t,d=Math.max(12,...c.map(I=>I.r)),p=520,h=158,m=28,$=24,g=16,v=p-m-12,S=h-$-g,w=Math.max(12,Math.min(34,v/Math.max(1,c.length))),x=Math.max(3,Math.min(8,w*.22)),_=Math.max(8,w-x),T=c.map((I,ne)=>{const ie=m+ne*w+x*.5,y=Math.max(2,I.r/d*S),F=g+S-y,O=I.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",X=I.w>0?`<circle cx="${(ie+_/2).toFixed(1)}" cy="${Math.max(7,F-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(ie+_/2).toFixed(1)}" y="${Math.max(10,F-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${I.w}</text>`:"";return`
      <rect x="${ie.toFixed(1)}" y="${F.toFixed(1)}" width="${_.toFixed(1)}" height="${y.toFixed(1)}" rx="3" fill="${O}" opacity="0.9"></rect>
      <text x="${(ie+_/2).toFixed(1)}" y="${(g+S+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${I.o}</text>
      ${X}
    `}).join(""),V=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${u})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${p} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${m}" y1="${g}" x2="${m}" y2="${g+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${g+S}" x2="${p-8}" y2="${g+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${d}</text>
        <text x="${m-4}" y="${g+S*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(d/2)}</text>
        <text x="${m-4}" y="${g+S}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${T}
      </svg>
    </div>
  `,A=Math.max(1,...o.map(I=>I.o),...l.map(I=>I.o)),R=Math.max(20,...o.map(I=>I.t),...l.map(I=>I.t)),D=I=>{if(!I.length)return"";const ne=[[m,g+S]];return I.forEach(ie=>{const y=m+ie.o/A*(v-8),F=g+S-ie.t/R*S;ne.push([y,F])}),ne.map(ie=>`${ie[0].toFixed(1)},${ie[1].toFixed(1)}`).join(" ")},H=D(o),M=D(l),q=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+t+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${p} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${m}" y1="${g}" x2="${m}" y2="${g+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${g+S}" x2="${p-8}" y2="${g+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${R}</text>
        <text x="${m-4}" y="${g+S*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(R/2)}</text>
        <text x="${m-4}" y="${g+S}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${H?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${H}"/>`:""}
        ${M?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${H?"5 3":""}" points="${M}"/>`:""}
      </svg>
    </div>
  `,E=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...s].reverse().map(I=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${I.k==="R"?"RDM":t} · Ov ${I.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${I.b||"Bowler"} · ${I.r}r, ${I.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(I.c||[]).map(ne=>`<span class="ballChip ${ne.startsWith("W")?"is-wicket":ne==="4"?"is-four":ne==="6"?"is-six":/wd|nb|b|lb|pen/i.test(ne)?"is-extra":""}">${ne}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${I.t}/${I.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${V}${q}${E}`}function Cf(e={},t=null){const n=t||zt(e),r=oe(e.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,e.date||e.venueName||e.venue?`📅 ${[e.date,e.venueName||e.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",e.result?`🏆 *Result:* ${e.result}${e.margin?" "+e.margin:""}`:""],i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((u,d)=>d.r-u.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(u=>`${u.n} ${u.r}(${u.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((u,d)=>d.w-u.w||u.r-d.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(u=>`${u.n} ${u.w}/${u.r} (${Be(u.b)})`).join(" · "))};return i(n.batters.R,"RDM"),s(n.bowlers.O,r),i(n.batters.O,r),s(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const k={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:Tf(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},de=[];function El(){return{screen:k.screen,publicTab:k.publicTab,matchesSubTab:k.matchesSubTab,detailPlayerId:k.detailPlayerId,morePage:k.morePage,adminTab:k.adminTab,playerAuthSelectedId:k.playerAuthSelectedId}}function Rf(e,t){return e&&t&&e.screen===t.screen&&e.publicTab===t.publicTab&&e.matchesSubTab===t.matchesSubTab&&e.detailPlayerId===t.detailPlayerId&&e.morePage===t.morePage&&e.adminTab===t.adminTab&&e.playerAuthSelectedId===t.playerAuthSelectedId}function Ft(e){return e.screen==="playerDetail"&&e.detailPlayerId?`#player-${e.detailPlayerId}`:e.screen==="subpage"?`#section-${e.morePage}`:e.screen==="playerPortal"&&k.portalPlayerId?`#portal-${k.portalPlayerId}`:e.screen==="playerAuth"?"#player-login":e.screen==="portalAuth"?"#portal-verify":e.screen==="admin"?`#admin-${e.adminTab}`:`#${e.publicTab||"home"}`}function Mi(e){k.screen=e.screen,k.publicTab=e.publicTab||"home",k.matchesSubTab=e.matchesSubTab||"fixtures",k.detailPlayerId=e.detailPlayerId||null,k.morePage=e.morePage||"news",k.adminTab=e.adminTab||"overview",e.playerAuthSelectedId&&(k.playerAuthSelectedId=e.playerAuthSelectedId),k.drawerOpen=!1,G(),window.scrollTo({top:0,behavior:"auto"})}function ce(e,{push:t=!0,replace:n=!1}={}){if(e.screen==="admin"&&(ke()||(e={...e,screen:"portalAuth"})),e.screen==="playerPortal"){const i=e.portalPlayerId||k.portalPlayerId||et();!i||!xt(i)?e={screen:"playerAuth",playerAuthSelectedId:i||k.playerAuthSelectedId||"RDM001"}:(k.portalMode="player",k.portalPlayerId=i)}e.screen,e.screen;const r={...El(),...e},a=de[de.length-1];if(!Rf(a,r)){if(n&&de.length>0){de[de.length-1]=r;try{window.history.replaceState({rdmIdx:de.length-1},"",Ft(r))}catch{}}else if(t||de.length===0){de.push(r),de.length>24&&de.shift();try{window.history.pushState({rdmIdx:de.length-1},"",Ft(r))}catch{}}}Mi(r)}function Je(e){k.drawerOpen=!!e;const t=document.getElementById("drawerOverlay");if(t){const n=t.querySelector(".drawerPanel");n&&(n.style.transform=""),t.classList.remove("dragging"),t.classList.toggle("open",k.drawerOpen),t.setAttribute("aria-hidden",k.drawerOpen?"false":"true")}else G()}function Cl(){if(bt())return so(),!0;if(k.drawerOpen)return Je(!1),!0;if(de.length>1){de.pop();const e=de[de.length-1];try{window.history.replaceState({rdmIdx:de.length-1},"",Ft(e))}catch{}return Mi(e),!0}return!1}function Tf(){try{const e=localStorage.getItem("rdm-app-theme")||"crimson",t=Ea(e);return t!==e&&localStorage.setItem("rdm-app-theme",t),t}catch{return"crimson"}}function Nf(e){return Ns(e).label}function on(e){const t=Ea(e);k.theme=t,document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("rdm-app-theme",t)}catch{}Bs(t),G()}function ye(){return b.brandLogo||W.logoPath}function fr(){return Ne(b.apkDownloadUrl)||W.apkDownloadUrl}function Lf(){return Ne(b.apkReleasesUrl)||W.apkReleasesUrl}function mr(){return String(b.nativeVersionName||b.appVersion||fe.versionName||W.appVersion||"1.3.1").replace(/^v/i,"")}function Jt(e){const t=gr(e,ye()),n=t===ye()||t===W.logoPath;return{src:t,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Qe(e){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[e]||""}function Cr(e){return{home:Qe("home"),squad:Qe("squad"),matches:Qe("matches"),gallery:Qe("gallery"),more:Qe("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[e]||""}function nt({title:e="RDM Official",showBack:t=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],i=t?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${no()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,c=r?`${o}${r}`:`${o}<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>`;return`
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
            ${a.map(([u,d])=>`
              <button type="button" class="topNavLink ${k.screen==="public"&&k.publicTab===u?"active":""}" data-public-tab="${u}">${d}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${c?`<div class="topBarActions">${c}</div>`:""}
      </div>
    </header>
  `}function If(){const e=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],t=Ys(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${t?`My Portal · ${f(P(t.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${ke()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${k.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${k.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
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
            <button type="button" class="drawerNavBtn ${k.screen==="subpage"&&k.morePage===a?"active":""}" data-open-subpage="${a}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${Cr(a)}</span>
                <span>${i}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${f(Nf(k.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function br(){const e=Ys();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${f(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
          <div>
            <strong>${f(P(W.orgName))}</strong>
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
  `}function Rl(e="player"){const t=e==="admin";return`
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
  `}function Bf(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([t,n])=>`
          <button type="button" class="navTabBtn ${k.screen==="public"&&k.publicTab===t?"active":""}" data-public-tab="${t}" aria-current="${k.screen==="public"&&k.publicTab===t?"page":"false"}">
            <span class="navIconPill">${Qe(t)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function Tl(e,{compact:t=!1}={}){if(!e||!e.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=e.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(P).join(" · "),a=[n.result,n.margin].filter(Boolean).map(P).join(" · ")||P(n.note||"Completed Match"),i=n.potm?_l(n.potm,b.players):null,s=P(i?i.name:n.potm||""),o=An((i==null?void 0:i.image)||"",ye()),l=n.potm?`
    <div class="spotlightPotmRow${i?" is-clickable":""}"${i?` role="button" tabindex="0" data-open-player="${f(i.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        ${_n(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${_i("Player of the Match")}
        <strong>${f(s)}</strong>
        ${i!=null&&i.role?`<small>${f(P(i.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${f(e.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${f(P(n.opponent||"Opponent"))}</h3>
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
            <span>${f(P(n.opponent||"Opponent"))}</span>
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
  `}function Df(){const e=xl(b.matches),n=xi(b.players,b.stats,b.matches,b.achievements).bestPlayer;let r="";if(n){const a=An(n.p.image,ye()),i=n.potmCount>0?_n(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?_i(`${n.potmCount}× Player of the Match`):"",o=Ue[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${f(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${f(a.src)}" alt="${f(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${i}
          </div>
          <div class="mvpIdentity">
            <small class="num">${f(n.p.id)} · ${f(o)} · ${f(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${f(P(n.p.name))}</h3>
            <b>${f(P(n.p.role))}</b>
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
        ${Tl(e,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Of(){const e=b.matches.find(p=>Fe(p)==="LIVE"),t=e||b.matches.find(p=>Fe(p)==="UPCOMING"),n=b.matches.find(p=>Fe(p)==="COMPLETED"),r=e||t||n,a=b.updates.find(p=>p.pinned)||b.updates[0],i=b.news.find(p=>p.pinned)||b.news[0],s=a||i,o=b.players.find(p=>p.id==="RDM001")||b.players[0],l=b.players.find(p=>p.id==="RDM003"),c=b.players.find(p=>p.id==="RDM006"),u=[o,l,c].filter(Boolean),d=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${e?"Live Matchday":t?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${f(r.date||"Scheduled")}${r.time?" · "+f(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${f(P(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${f(P(r.venueName||r.venue||W.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${b.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${f(P(W.motto))}</div>
      <div class="heroTicketBottom">
        <span>${f(W.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${b.loadError?`<div class="infoBanner"><span>${f(b.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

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
              <h1 class="heroDisplayTitle">${f(P(W.orgName))}</h1>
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
        ${d}
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn is-featured" data-public-tab="squad">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Qe("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Cr("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Qe("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Qe("gallery")}</span>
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
              <span class="sectionKicker">${e?'<span class="liveTagInline"><span class="liveStreamDot"></span>Live Match</span>':"Match Centre"}</span>
              <h2 class="sectionTitle">${e?"Live Match &amp; Strategy":t?"Upcoming Fixture":n?"Recent Match":"Match Schedule"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
          </div>
          ${t||n?Nl(t||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${s?f(P(s.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${s?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(P(s.text||""))}</p>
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
        ${u.map(p=>{const h=Jt(p.image),m=Ue[p.id]||p.id;return`
            <button type="button" class="leaderCard" data-open-player="${f(p.id)}">
              <div class="leaderCardTop">
                <img class="${h.cls}" src="${f(h.src)}" alt="${f(p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
                <span class="metaCode">${f(p.jersey?"#"+p.jersey:m)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${f(P(p.role))}</div>
                <div class="leaderCardTitle">${f(P(p.name))}</div>
                ${p.detail?`<div class="leaderCardSub">${f(P(p.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${Df()}
  `}function yr(e){const t=String(e||"").trim(),n=t.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(t)&&(r+=" is-extra"),`<span class="${r}">${f(t)}</span>`}function Nl(e){var p,h,m,$,g,v;const t=Fe(e),n=t==="LIVE",r=P(e.matchStatus||e.status||"Match"),a=[e.date,e.time,e.venueName||e.venue].filter(Boolean).map(P).join(" · "),i=e.potm?_l(e.potm,b.players):null,s=P(i?i.name:e.potm||""),o=i?An(i.image,ye()):null,l=n||e.ourScore||e.oppScore||e.batting||e.bowling||e.partnerships?zt(e):null,c=!!(e._docId&&(n||l!=null&&l.hasLiveState||e.ourScore||e.oppScore||e.batting||e.bowling)),u=!!(ke()&&e._docId&&(n||t==="UPCOMING")),d=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${f(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${f(l.crrText)}${l.target>0?` · RRR ${f(l.rrrText)}`:` · ${f(l.phase)}`} · ${f(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${f(((p=l.live)==null?void 0:p.str)||((h=l.strikerRow)==null?void 0:h.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${f(((m=l.live)==null?void 0:m.nstr)||(($=l.nonStrikerRow)==null?void 0:$.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${f(((g=l.live)==null?void 0:g.bwl)||((v=l.bowlerRow)==null?void 0:v.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${Be(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(yr).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${f(P(e.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${f(r)}</span>`}
      </div>
      ${a?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${f(a)}</div>`:""}
      ${e.ourScore||e.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${f(e.ourScore||"0/0")}${e.ourOvers?` (${f(e.ourOvers)})`:""}</span>
          <span>${f(P(e.opponent||"Opp"))}: ${f(e.oppScore||"0/0")}${e.oppOvers?` (${f(e.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${d}
      ${e.result||e.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${f(P(e.result?`${e.result}${e.margin?" · "+e.margin:""}`:e.note))}</p>`:""}
      ${e.potm?i?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${f(i.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${_n(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${_i("Player of the Match")}
            <strong>${f(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${f(s)}</p>`:""}
      ${c||u?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${f(e._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${u?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${f(e._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function Ff(){const e=k.squadQuery.trim().toLowerCase(),t=b.players.filter(n=>{const r=String(n.role||"").toUpperCase();return k.squadFilter==="ALL"||k.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||k.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||k.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?e?`${n.name} ${n.role} ${n.detail} ${n.id} ${Ue[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(e):!0:!1});return`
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
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${f(k.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${k.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="squadGrid">
        ${t.map(n=>{const r=Ue[n.id]||n.id,a=Jt(n.image);return`
            <button type="button" class="playerCard" data-open-player="${f(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${f(a.src)}" alt="${f(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${f(r)}${n.jersey?" · #"+f(n.jersey):""}</span>
                <h3>${f(P(n.name))}</h3>
                <div class="playerCardRole">${f(P(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${f(P(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Uf(e){const t=e.winPctNum===null?"":e.winPctNum>=50?" is-win":" is-loss",n=e.live>0?" is-live":"",r=e.totalFixtures>0?`${e.totalFixtures} Total Fixture${e.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${e.losses} Lost`];e.ties>0&&a.push(`${e.ties} Tied`),e.noResult>0&&a.push(`${e.noResult} NR`);const i=e.decided>0?`${e.wins} of ${e.decided} decided`:e.played>0?"No decided results yet":"Awaiting results",s=e.winPctNum===null?0:Math.min(100,Math.max(0,e.winPctNum)),o=e.live>0?`${e.live} Live`:String(e.upcoming),l=e.live>0?"Live & Upcoming":"Upcoming Fixtures",c=e.live>0?`${e.upcoming} Scheduled Next`:e.cancelled>0?`${e.cancelled} Cancelled`:"Scheduled Next",u=e.highestScore?e.highestScore.display:"—",d=e.highestScore?`vs ${P(e.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",p=e.recentTrend,h=p.filter(x=>x.code==="W").length,m=p.filter(x=>x.code==="L").length,$=p.filter(x=>x.code==="T").length,g=p.length?`Win / Loss Trend · Last ${p.length} Match${p.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",v=p.length?`${h}W · ${m}L${$?` · ${$}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",S=e.winStreak>0?"is-hot":"is-neutral",w=e.winStreak>0?`${e.winStreak}W`:e.decided>0?"0":"—";return`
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
        <strong class="num">${f(u)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${f(d)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${f(g)}</span>
            <small class="matchSummarySub">${f(v)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${S}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${f(w)}</strong>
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
  `}function qf(){let e="";if(k.matchesSubTab==="fixtures"){const t=Pl(b.matches),n=xl(b.matches),r=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],a=b.matches.filter(i=>{const s=Fe(i);return k.matchesStatusFilter==="ALL"||s===k.matchesStatusFilter});e=`
      ${Uf(t)}
      ${n?`<div style="margin-bottom:4px;">${Tl(n,{compact:!1})}</div>`:""}
      ${b.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([i,s,o])=>`<button type="button" class="segTab ${k.matchesStatusFilter===i?"active":""}" data-matches-status-filter="${i}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(i=>`<article class="surfaceCard">${Nl(i)}</article>`).join("")}</div>`:`<div class="emptyState">${b.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else k.matchesSubTab==="xi"?e=Ll():e=Il();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([t,n])=>`<button type="button" class="segTab ${k.matchesSubTab===t?"active":""}" data-matches-sub="${t}">${n}</button>`).join("")}
    </div>
    ${e}
  `}function Ll(){return b.lineups.length?`<div class="stackList">${b.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${f(P(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${f(P(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((t,n)=>{const r=b.players.find(i=>i.id===t),a=`${n+1}. ${P((r==null?void 0:r.name)||t)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${f(t)}">${f(a)}</button>`:`<div style="padding:6px 8px;">${f(a)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(t=>{var n;return f(P(((n=b.players.find(r=>r.id===t))==null?void 0:n.name)||t))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function Il(){return b.tournaments.length>0||b.records.length>0||b.opponents.length>0?`
    <div class="stackList">
      ${b.tournaments.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(P(t.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(P(t.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[t.season,t.position,t.venueName||t.venue].filter(Boolean).map(P).join(" · ")}</p>
          ${t.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${f(t.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${b.records.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(P(t.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(P(t.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(P(t.value||""))}${t.player?" · "+f(P(t.player)):""}</p>
        </article>
      `).join("")}
      ${b.opponents.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${f(P(t.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(t.played||0)} Played · ${Number(t.won||0)} Won · ${Number(t.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Hf(){return`
    <div class="honoursGrid">
      ${b.honours.map(e=>{const t=e.image||ye(),n=!e.image||t===ye()||t===W.logoPath||/rdm-logo/i.test(t);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${f(t)}" data-zoom-cap="${f(`${e.year} · ${e.title} — ${e.sub}`)}">
            <img class="${n?"is-crest":""}" src="${f(t)}" alt="${f(e.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${f(e.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${f(P(e.title))}</h3>
            <p class="honourCardSub">${f(P(e.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function Wf(){const e=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],t=b.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return k.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===k.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${e.map(n=>`<button type="button" class="segTab ${k.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${f(n==="ALL"?"All Photos":P(n))}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="galleryGrid">
        ${t.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${f(n.image)}" alt="${f(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${f(P(n.album||"Memories"))}</strong>
              <span>${f(P(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${Cr("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${b.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function Bl(){const e=a=>{const i=String(a||"").toLowerCase();return i.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':i.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':i.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':i.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':i.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},t=Ne(W.captainContactUrl),n=new Set,r=[];return t&&(n.add(t.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${W.captainPhoneDisplay}`,actionLabel:"Message",url:t})),b.socials.forEach(a=>{const i=Ne(a.url);if(!i||n.has(i.toLowerCase()))return;n.add(i.toLowerCase());const s=P(a.displayName||a.name||"Official Channel"),o=P(a.name||""),l=o&&o.toLowerCase()!==s.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${a.name||""} ${s}`,label:s,sub:l,actionLabel:"Open",url:i})}),`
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
  `}function Vf(){const e=Is();return`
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
            <span class="moreQuickIcon" aria-hidden="true">${Cr(n)}</span>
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
      ${Bl()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${f(mr())}${b.otaBuild?` · OTA #${b.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${dt()?`Installed Build v${f(b.nativeVersionName||fe.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates</button>
          ${e?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function jf(){const e=b.players.find(o=>o.id===k.detailPlayerId);if(!e)return`
      ${nt({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${br()}
    `;const t=Jt(e.image),n=b.stats.find(o=>o.playerId===e.id),r=b.availability.find(o=>o.playerId===e.id),a=Ue[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).filter(o=>Ne((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${nt({title:P(e.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${t.cls}" src="${f(t.src)}" alt="${f(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(a)} · ${f(e.id)}${e.jersey?" · #"+f(e.jersey):""}</span>
          <h1 class="fullProfileName">${f(P(e.name))}</h1>
          <div class="fullProfileRole">${f(P(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(P(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(P(e.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${f(P(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${f(e.id)}">${xt(e.id)?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${e.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${f(P(e.bio))}</p>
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
            <span>Balls: ${Number(n.ballsFaced||0)}</span>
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
            ${i.map((o,l)=>{const c=Ne(typeof o=="string"?o:o.url),u=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${f(c)}">${f(P(u))}</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${br()}
  `}function Gf(){var r;const t={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[k.morePage]||"Team Info";let n="";if(k.morePage==="news")n=b.news.length?`<div class="stackList">${b.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${f(P(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(P(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(k.morePage==="updates")n=b.updates.length?`<div class="stackList">${b.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${f(P(a.category||"Official Update"))}${a.date?" · "+f(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${f(P(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(P(a.text||""))}</p>
            ${a.url&&Ne(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${f(Ne(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(k.morePage==="xi")n=Ll();else if(k.morePage==="records"){const i=xi(b.players,b.stats,b.matches,b.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${f(((r=i==null?void 0:i.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${i?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${f(P(i.p.name))}</strong> · ${i.mvpPoints} MVP Pts (${i.s.runs} Runs, ${i.s.wickets} Wkts, ${i.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(b.records.length?`<div class="stackList">${b.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${f(P(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${f(P(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(P(o.value||""))}${o.player?" · "+f(P(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(k.morePage==="tournaments")n=Il();else if(k.morePage==="honours")n=Hf();else if(k.morePage==="socials")n=Bl();else if(k.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${f(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${f(W.founded)} · ${f(W.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${f(P(W.orgName))}</h3>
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
    `;else{const a=Is(),i=yn(),s=i.otaBuild?` · OTA #${i.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${f(i.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${dt()?`You are running the native RDM Official Android App (v${f(i.currentVersion)}${f(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${i.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${f(i.latestVersion)} ready — ${f(i.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${dt()?`Installed: v${f(i.currentVersion)} (Code ${Number(i.currentCode)||fe.versionCode})${f(s)}`:`Web Version: v${f(i.currentVersion)}`}</span>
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
    ${nt({title:t,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${f(t)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${br()}
  `}function Dl(){return`
    ${nt({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${f(ye())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${k.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${f(k.loginError)}</div>`:""}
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
  `}function Ol(){const e=b.players.length?b.players:[],t=e.find(s=>s.id===k.playerAuthSelectedId)||e[0]||null,n=(t==null?void 0:t.id)||k.playerAuthSelectedId||"RDM001",r=Jt(t==null?void 0:t.image),a=Ue[n]||n,i=k.playerAuthTab!=="firebase";return`
    ${nt({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${f(r.src)}" alt="${f((t==null?void 0:t.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${f(a)} · ${f(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${t?f(P(t.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${t?f(P(t.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${i?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${i?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${i?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${i?"false":"true"}">Firebase Account</button>
        </div>

        ${k.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${f(k.playerLoginError)}</div>`:""}

        ${i?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${e.map(s=>{const o=Ue[s.id]||s.id;return`<option value="${f(s.id)}" ${s.id===n?"selected":""}>${f(P(s.name))} · ${f(s.id)} (${f(o)})</option>`}).join("")}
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
  `}function Kf(){var u;const e=k.portalPlayerId||et();if(!e||!xt(e))return Ol();const t=b.players.find(d=>d.id===e);if(!t)return`
      ${nt({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=Jt(t.image),r=b.stats.find(d=>d.playerId===t.id),a=((u=b.availability.find(d=>d.playerId===t.id))==null?void 0:u.status)||"NOT SET",i=Ue[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).map((d,p)=>typeof d=="string"?{name:`Social ${p+1}`,url:d}:{name:(d==null?void 0:d.name)||`Social ${p+1}`,url:(d==null?void 0:d.url)||""}).filter(d=>Ne(d.url));wr(t.id)||bn();const o=Ba(t.id),l=Da(t.id),c=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.ballsFaced)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${nt({title:`${P(t.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${f(n.src)}" alt="${f(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(i)} · ${f(t.id)}${t.jersey?" · #"+f(t.jersey):""}</span>
          <h1 class="fullProfileName">${f(P(t.name))}</h1>
          <div class="fullProfileRole">${f(P(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(P(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(P(t.nick))}</p>`:""}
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
        <div class="pinSecurityActions">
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${f(P(a))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${t.jersey?"#"+f(t.jersey):"Not set"} · <strong>Nickname:</strong> ${t.nick?f(P(t.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${t.bio?f(P(t.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
          ${s.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${s.length?s.map((d,p)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${f(P(d.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(d.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${f(Ne(d.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${p}">Remove</button>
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
            <span>Best: ${f(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
      </section>
    </div>
    ${Rl("player")}
  `}function zf(){if(!ke())return Dl();let e="";return k.adminTab==="overview"?e=`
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
            <span class="sectionKicker">APK Admin v${f(mr())} · ${bn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${bn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>
    `:k.adminTab==="squad"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${b.players.map(t=>{var r;const n=((r=b.availability.find(a=>a.playerId===t.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${f(P(t.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(t.id)} · ${f(P(n))}</span>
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
    `:k.adminTab==="matches"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${b.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${b.matches.length?b.matches.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${f(P(t.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(P(t.matchStatus||t.status||"Match"))} · ${f(t.date||"Date TBA")}${t.ourScore||t.oppScore?` · ${f(t.ourScore||"0/0")} vs ${f(t.oppScore||"0/0")}`:""}</span>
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
          <h3 class="sectionTitle is-sub">Playing XI (${b.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${b.lineups.length?b.lineups.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${f(P(t.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${f(P(t.match||""))}</span>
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
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${b.tournaments.length+b.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...b.tournaments.map(t=>({_col:"Tournaments",_docId:t._docId,title:t.name||"Tournament",sub:[t.season,t.status,t.position].filter(Boolean).join(" · ")})),...b.records.map(t=>({_col:"TeamRecords",_docId:t._docId,title:t.title||"Record",sub:[t.value,t.player,t.season].filter(Boolean).join(" · ")}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${f(P(t.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(t._col)}${t.sub?" · "+f(P(t.sub)):""}</span>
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
        ${[...b.news.map(t=>({...t,_col:"News"})),...b.updates.map(t=>({...t,_col:"Updates"}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${t.pinned?"[Pinned] ":""}${f(P(t.title||"Item"))}</strong>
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
          <h3 class="sectionTitle is-sub">Team Honours (${b.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${b.honours.length?b.honours.map(t=>{const n=t.image||ye(),r=!t.image||n===ye()||n===W.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${f(n)}" alt="${f(t.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${f(t.year||"")} · ${f(P(t.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(P(t.sub||""))}</span>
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
          <h3 class="sectionTitle is-sub">Gallery Photos (${b.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${b.gallery.length?b.gallery.map(t=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${f(t.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${f(P(t.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(P(t.album||"MEMORIES"))}</span>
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
        ${b.socials.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${f(P(t.displayName||t.name))}</strong>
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
            <p class="sectionSub">Latest APK: v${f(mr())} (Code ${f(String(b.appVersionCode||fe.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${nt({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([t,n])=>`<button type="button" class="segTab ${k.adminTab===t?"active":""}" data-admin-tab="${t}">${n}</button>`).join("")}
      </div>
      ${e}
    </div>
    ${Rl("admin")}
  `}function Yf(){let e="";return k.publicTab==="home"?e=Of():k.publicTab==="squad"?e=Ff():k.publicTab==="matches"?e=qf():k.publicTab==="gallery"?e=Wf():e=Vf(),`
    ${nt({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${e}</div>
    ${br()}
    ${Bf()}
  `}function G(){const e=document.getElementById("appViewport");if(!e)return;let t="";if(k.screen==="playerDetail"?t=jf():k.screen==="subpage"?t=Gf():k.screen==="playerPortal"?t=Kf():k.screen==="playerAuth"?t=Ol():k.screen==="portalAuth"?t=Dl():k.screen==="admin"?t=zf():t=Yf(),e.innerHTML=t+If(),Xf(),vn(e),k.screen==="public"&&k.publicTab==="matches"&&k.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&yf(n,Pl(b.matches))}}function Xf(){var l,c,u,d,p,h,m,$,g,v,S,w,x,_,T,V,A,R,D,H,M,q,re,E,B,I,ne,ie;const e=y=>document.getElementById(y);(l=e("btnStepBack"))==null||l.addEventListener("click",()=>{Cl()||ce({screen:"public",publicTab:"home"})}),(c=e("btnOpenDrawer"))==null||c.addEventListener("click",()=>{Je(!0)});const t=e("drawerOverlay"),n=e("drawerPanel");if(t==null||t.addEventListener("click",y=>{y.target.id==="drawerOverlay"&&Je(!1)}),t&&n){let y=0,F=0,O=!1;n.addEventListener("touchstart",Y=>{!k.drawerOpen||Y.touches.length!==1||(y=Y.touches[0].clientX,F=0,O=!0,t.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",Y=>{if(!O||Y.touches.length!==1)return;const J=Y.touches[0].clientX-y;F=Math.min(0,J),n.style.transform=`translateX(${F}px)`},{passive:!0});const X=()=>{O&&(O=!1,t.classList.remove("dragging"),n.style.transform="",F<=-68&&Je(!1))};n.addEventListener("touchend",X,{passive:!0}),n.addEventListener("touchcancel",X,{passive:!0})}const r=async()=>{const y=await pn();co({perms:y,alerts:Rn(),isNative:be(),onAllowAll:async()=>{nn();const F=await Qr();return await Us(),F},onOpenAppSettings:()=>Fs(),onOpenInstallSettings:()=>La(),onMarkAllRead:()=>{ro(),refreshAlertButtonDot()},onClearAlerts:()=>{ao(),refreshAlertButtonDot()},onOpenAlertTarget:F=>ce(F)})};(u=e("btnOpenAlerts"))==null||u.addEventListener("click",()=>{r()}),(d=e("btnPickTheme"))==null||d.addEventListener("click",()=>{Ur({currentTheme:k.theme,onSelectTheme:on})}),document.querySelectorAll("[data-pick-theme]").forEach(y=>{y.addEventListener("click",()=>{Ur({currentTheme:k.theme,onSelectTheme:on})})}),(p=e("btnDrawerTheme"))==null||p.addEventListener("click",()=>{Je(!1),Ur({currentTheme:k.theme,onSelectTheme:on})}),document.querySelectorAll("[data-quick-theme]").forEach(y=>{y.addEventListener("click",()=>on(y.dataset.quickTheme))}),(h=e("btnBrandHome"))==null||h.addEventListener("click",()=>{ce({screen:"public",publicTab:"home"})}),(m=e("btnPortalPublicView"))==null||m.addEventListener("click",()=>{ce({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(y=>{y.addEventListener("click",()=>{ce({screen:"public",publicTab:"home"})})});const a=(y=null)=>{var O;Je(!1);const F=et();if(y){if(xt(y)){k.portalMode="player",k.portalPlayerId=y,ce({screen:"playerPortal"});return}k.playerLoginError="",k.playerAuthSelectedId=y,ce({screen:"playerAuth",playerAuthSelectedId:y});return}if(F&&xt(F)){k.portalMode="player",k.portalPlayerId=F,ce({screen:"playerPortal"});return}k.playerLoginError="",k.playerAuthSelectedId=k.playerAuthSelectedId||((O=b.players[0])==null?void 0:O.id)||"RDM001",ce({screen:"playerAuth",playerAuthSelectedId:k.playerAuthSelectedId})};($=e("btnOpenPlayerPortal"))==null||$.addEventListener("click",()=>a()),(g=e("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>a()),(v=e("btnDetailPlayerPortal"))==null||v.addEventListener("click",()=>{var F;const y=((F=e("btnDetailPlayerPortal"))==null?void 0:F.dataset.detailLoginPlayer)||k.detailPlayerId;a(y)});const i=()=>{Je(!1),ce({screen:ke()?"admin":"portalAuth",adminTab:"overview"})};(S=e("btnOpenAdminPortal"))==null||S.addEventListener("click",i),(w=e("btnFooterAdminPortal"))==null||w.addEventListener("click",i),(x=e("btnDownloadLatestApk"))==null||x.addEventListener("click",()=>{const y=yn();if(be()){Hl(y);return}Os(y.apkUrl||fr()),L(`Downloading RDM Official APK v${y.latestVersion}...`)}),(_=e("btnCheckAppUpdate"))==null||_.addEventListener("click",async()=>{var F;L("Checking for latest update...");const y=await aa();if(G(),(F=y==null?void 0:y.otaResult)!=null&&F.updated){L(`App updated silently to OTA v${y.otaResult.otaVersion||""}`);return}await ln(!0)}),(T=e("btnRetrySync"))==null||T.addEventListener("click",async()=>{await Ae(),G()}),(V=e("btnInstallWebApp"))==null||V.addEventListener("click",async()=>{await dc()&&(G(),L("App installed"))});const s=()=>{Ht({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await Xs(),k.drawerOpen=!1,k.portalMode="public",k.portalPlayerId=null,k.screen==="playerPortal"?ce({screen:"playerAuth"},{replace:!0}):G(),L("Player profile locked")}})};(A=e("btnPlayerLogout"))==null||A.addEventListener("click",s),(R=e("btnMorePlayerLogout"))==null||R.addEventListener("click",s),(D=e("btnLogout"))==null||D.addEventListener("click",()=>{Ht({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const y=k.portalMode==="admin";await Js(),k.drawerOpen=!1,k.portalMode="public",k.portalPlayerId=null,y?ce({screen:"portalAuth"},{replace:!0}):k.screen==="admin"?ce({screen:"public",publicTab:"home"},{replace:!0}):G(),L("Signed out")}})}),(H=e("btnTogglePw"))==null||H.addEventListener("click",()=>{const y=e("loginPassword"),F=e("btnTogglePw");if(!y||!F)return;const O=y.type==="password";y.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(M=e("rdmPortalAuthForm"))==null||M.addEventListener("submit",async y=>{var O;y.preventDefault();const F=((O=e("loginPassword"))==null?void 0:O.value)||"";k.loginBusy=!0,k.loginError="",G();try{const X=await Vc(F);k.loginBusy=!1,L(X.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),ce({screen:"admin",adminTab:"overview"},{replace:!0})}catch(X){k.loginBusy=!1;const Y=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");Y==="INVALID_ADMIN_PASSWORD"||Y==="PASSWORD_REQUIRED"?k.loginError="Incorrect Admin password. Please enter the correct password.":k.loginError="Unable to unlock Admin Panel. Please try again.",G()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(y=>{y.addEventListener("click",()=>{k.playerAuthTab=y.dataset.playerAuthTab==="firebase"?"firebase":"password",k.playerLoginError="",G()})}),(q=e("playerLoginSelect"))==null||q.addEventListener("change",y=>{const F=String(y.target.value||"RDM001").toUpperCase();k.playerAuthSelectedId=F,k.playerLoginError="";const O=b.players.find(X=>X.id===F);if(O){const X=Jt(O.image),Y=e("playerLoginAvatar");Y&&(Y.src=X.src,Y.className=X.cls,Y.alt=O.name);const J=e("playerLoginMeta");J&&(J.textContent=`${Ue[O.id]||O.id} · ${O.id}`);const U=e("playerLoginTitle");U&&(U.textContent=P(O.name));const ee=e("playerLoginRole");ee&&(ee.textContent=P(O.role))}}),(re=e("btnTogglePlayerPw"))==null||re.addEventListener("click",()=>{const y=e("playerLoginPassword"),F=e("btnTogglePlayerPw");if(!y||!F)return;const O=y.type==="password";y.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(E=e("btnTogglePlayerFbPw"))==null||E.addEventListener("click",()=>{const y=e("playerFbPassword"),F=e("btnTogglePlayerFbPw");if(!y||!F)return;const O=y.type==="password";y.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(B=e("btnPlayerForgotPw"))==null||B.addEventListener("click",()=>{var F,O;const y=((O=(F=e("playerFbEmail"))==null?void 0:F.value)==null?void 0:O.trim())||"";Wt({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:y,required:!0}],submitLabel:"Send Reset Link",onSubmit:async X=>{await Yc(X.email),L("Password reset email sent")}})}),(I=e("rdmPlayerPasswordForm"))==null||I.addEventListener("submit",async y=>{var X,Y;y.preventDefault();const F=((X=e("playerLoginSelect"))==null?void 0:X.value)||k.playerAuthSelectedId||"RDM001",O=((Y=e("playerLoginPassword"))==null?void 0:Y.value)||"";k.playerAuthSelectedId=F,k.playerLoginBusy=!0,k.playerLoginError="",G();try{const J=await jc(F,O);k.playerLoginBusy=!1,k.portalMode="player",k.portalPlayerId=J.playerId;const U=b.players.find(ee=>ee.id===J.playerId);L(`${P((U==null?void 0:U.name)||J.playerId)} profile unlocked`),ce({screen:"playerPortal"},{replace:!0})}catch(J){k.playerLoginBusy=!1;const U=String((J==null?void 0:J.code)||(J==null?void 0:J.message)||"");if(U==="INVALID_PLAYER_PASSWORD"||U==="PASSWORD_REQUIRED"){const ee=b.players.find(z=>z.id===F);k.playerLoginError=`Incorrect password for ${P((ee==null?void 0:ee.name)||F)}. Please try again.`}else k.playerLoginError="Unable to unlock player profile. Please try again.";G()}}),(ne=e("rdmPlayerFirebaseForm"))==null||ne.addEventListener("submit",async y=>{var X,Y,J;y.preventDefault();const F=((Y=(X=e("playerFbEmail"))==null?void 0:X.value)==null?void 0:Y.trim())||"",O=((J=e("playerFbPassword"))==null?void 0:J.value)||"";k.playerLoginBusy=!0,k.playerLoginError="",G();try{const U=await Kc(F,O);k.playerLoginBusy=!1,k.portalMode="player",k.portalPlayerId=U.playerId;const ee=b.players.find(z=>z.id===U.playerId);L(`Signed in as ${P((ee==null?void 0:ee.name)||U.playerId)}`),ce({screen:"playerPortal"},{replace:!0})}catch(U){k.playerLoginBusy=!1;const ee=String((U==null?void 0:U.message)||(U==null?void 0:U.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(ee)?k.playerLoginError="Invalid email or password. Please check your credentials.":k.playerLoginError=ee||"Unable to sign in with Firebase account.",G()}}),Jf(),document.querySelectorAll("[data-public-tab]").forEach(y=>{y.addEventListener("click",()=>{ce({screen:"public",publicTab:y.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(y=>{y.addEventListener("click",()=>{if(y.dataset.openSubpage==="alerts"){Je(!1),r();return}ce({screen:"subpage",morePage:y.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(y=>{y.addEventListener("click",()=>{y.dataset.openPlayer&&ce({screen:"playerDetail",detailPlayerId:y.dataset.openPlayer})}),y.tagName!=="BUTTON"&&y.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&y.dataset.openPlayer&&(F.preventDefault(),ce({screen:"playerDetail",detailPlayerId:y.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(y=>{y.addEventListener("click",()=>{em(y.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(y=>{y.addEventListener("click",()=>{ql(y.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(y=>{y.addEventListener("click",()=>{Ei(y.dataset.openLiveScorer||"")})}),(ie=e("btnDownloadDetailCard"))==null||ie.addEventListener("click",async()=>{var F;const y=b.players.find(O=>O.id===k.detailPlayerId);if(y)try{const O=b.stats.find(U=>U.playerId===y.id)||null,X=((F=b.availability.find(U=>U.playerId===y.id))==null?void 0:F.status)||"",Y=String(y.name||"").trim().toUpperCase(),J=b.matches.filter(U=>{const ee=String((U==null?void 0:U.potm)||"").trim().toUpperCase();return ee&&(ee===y.id.toUpperCase()||Y&&ee===Y)}).length;await lo({player:y,stat:O,availability:X,potmCount:J,brandLogo:ye()})}catch{L("Unable to export profile card")}});const o=e("squadSearchInput");o&&o.addEventListener("input",y=>{const F=y.target.selectionStart;k.squadQuery=y.target.value,G();const O=document.getElementById("squadSearchInput");if(O){O.focus();try{O.setSelectionRange(F,F)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(y=>{y.addEventListener("click",()=>{k.squadFilter=y.dataset.squadFilter,G()})}),document.querySelectorAll("[data-matches-sub]").forEach(y=>{y.addEventListener("click",()=>{k.matchesSubTab=y.dataset.matchesSub,G()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(y=>{y.addEventListener("click",()=>{k.matchesStatusFilter=y.dataset.matchesStatusFilter||"ALL",G()})}),document.querySelectorAll("[data-gallery-album]").forEach(y=>{y.addEventListener("click",()=>{k.galleryAlbum=y.dataset.galleryAlbum,G()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(y=>{y.addEventListener("click",()=>{const O=b.gallery.filter(X=>{const Y=String(X.album||"MEMORIES").toUpperCase();return k.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(Y):Y===k.galleryAlbum})[Number(y.dataset.zoomGallery)];O!=null&&O.image&&ji(O.image,P(O.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(y=>{y.addEventListener("click",()=>ji(y.dataset.zoomSrc,y.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(y=>{y.addEventListener("click",()=>Na(y.dataset.extUrl))}),Qf()}function ot(e){Wt({title:`Connect Sync · ${P(e.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async t=>{const n=await ja(t.email,t.password);if(n.role!=="admin"&&n.playerId!==e.id)throw await Xs(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${e.id}`);G(),L("Cloud sync connected")}})}function Jf(){var o,l,c,u,d,p,h,m,$,g,v,S;const e=k.portalPlayerId||et();if(k.screen!=="playerPortal"||!e||!xt(e))return;const t=b.players.find(w=>w.id===e);if(!t)return;const n=w=>document.getElementById(w),r=()=>Ga(t.id)?!0:(ot(t),!1),a=w=>{yd({player:t,mode:w,verifyPassword:Gc,onChanged:()=>G()})},i=w=>{if(!Rc(t.id))return w();bd({player:t,onUnlocked:()=>{G(),w()},onOpenPasswordReset:()=>a("reset")})};(o=n("btnPlayerPortalVerify"))==null||o.addEventListener("click",()=>ot(t)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>a("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>a("change")),(u=n("btnPortalRemovePin"))==null||u.addEventListener("click",()=>a("remove")),(d=n("btnPortalTogglePinLock"))==null||d.addEventListener("click",()=>{Da(t.id)?(Tc(t.id),G(),L("Profile editing locked with 4-digit PIN")):i(()=>{})}),(p=n("btnDownloadPortalCard"))==null||p.addEventListener("click",async()=>{var w;try{const x=b.stats.find(A=>A.playerId===t.id)||null,_=((w=b.availability.find(A=>A.playerId===t.id))==null?void 0:w.status)||"",T=String(t.name||"").trim().toUpperCase(),V=b.matches.filter(A=>{const R=String((A==null?void 0:A.potm)||"").trim().toUpperCase();return R&&(R===t.id.toUpperCase()||T&&R===T)}).length;await lo({player:t,stat:x,availability:_,potmCount:V,brandLogo:ye()})}catch{L("Unable to export profile card")}}),(h=n("btnPortalPhoto"))==null||h.addEventListener("click",()=>{r()&&i(()=>{hd({onSaveDataUrl:async w=>{try{await Zt(t.id,{image:w}),G(),L("Profile photo updated live")}catch(x){if(qt(x)){ot(t);return}throw x}}})})}),(m=n("btnPortalResetPhoto"))==null||m.addEventListener("click",()=>{r()&&i(()=>{Ht({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Zt(t.id,{image:""}),G(),L("Photo reset to RDM logo")},onPermissionDenied:()=>ot(t)})})}),($=n("btnPortalEditProfile"))==null||$.addEventListener("click",()=>{r()&&i(()=>{let w=null;Wt({title:`Edit ${P(t.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:t.jersey||""},{name:"nick",label:"Nickname",value:t.nick||""},{name:"bio",label:"Bio",type:"textarea",value:t.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async x=>{w={jersey:x.jersey,nick:x.nick,bio:x.bio},await Zt(t.id,w),G(),L("Profile updated live")},onPermissionDenied:()=>ot(t)})})});const s=w=>{r()&&i(async()=>{try{await Qs(t.id,w),G(),L(`Availability: ${w}`)}catch(x){if(qt(x)){ot(t);return}L((x==null?void 0:x.message)||"Failed to save availability")}})};(g=n("btnPortalAvailYes"))==null||g.addEventListener("click",()=>s("AVAILABLE")),(v=n("btnPortalAvailNo"))==null||v.addEventListener("click",()=>s("UNAVAILABLE")),(S=n("btnPortalAddSocial"))==null||S.addEventListener("click",()=>{r()&&i(()=>{const w=Array.isArray(t.socials)?t.socials:[];if(w.length>=3)return L("Maximum 3 social links allowed");Wt({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async x=>{const _=Ne(x.url);if(!_)throw new Error("Valid https:// link required");const T=[...w,{name:x.name,url:_}].slice(0,3);await Zt(t.id,{socials:T}),G(),L("Social link added live")},onPermissionDenied:()=>ot(t)})})}),document.querySelectorAll("[data-portal-ext]").forEach(w=>{w.addEventListener("click",()=>Na(w.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(w=>{w.addEventListener("click",()=>{r()&&i(()=>{const x=Number(w.dataset.portalDelSocial),_=Array.isArray(t.socials)?[...t.socials]:[];_.splice(x,1),Ht({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Zt(t.id,{socials:_}),G(),L("Social link removed")},onPermissionDenied:()=>ot(t)})})})})}function Qf(){var e;ke()&&(document.querySelectorAll("[data-admin-tab]").forEach(t=>{t.addEventListener("click",()=>{ce({screen:"admin",adminTab:t.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(t=>{t.addEventListener("click",()=>Zf(t.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(t=>{t.addEventListener("click",()=>{const n=b.players.find(r=>r.id===t.dataset.adminEditPlayer);n&&me({title:`Edit ${P(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const a={...r};r.photo&&(a.image=await vt(r.photo,700,.74)),await Jc(n.id,a),G(),L("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adminRemovePlayer,r=b.players.find(i=>i.id===n),a=async()=>{await nd(n),G(),L("Player removed")};Ht({title:"Remove Player",message:`Remove ${P((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:a,onPermissionDenied:()=>St(a)})})}),(e=document.getElementById("btnAdminConnectFirebase"))==null||e.addEventListener("click",()=>{St()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adminEditStats,r=b.players.find(i=>i.id===n),a=b.stats.find(i=>i.playerId===n)||{};me({title:`Stats · ${P((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:a.matches||0},{name:"runs",label:"Runs",type:"number",value:a.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:a.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:a.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:a.wickets||0},{name:"fours",label:"Fours",type:"number",value:a.fours||0},{name:"sixes",label:"Sixes",type:"number",value:a.sixes||0},{name:"fifties",label:"50s",type:"number",value:a.fifties||0},{name:"hundreds",label:"100s",type:"number",value:a.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:a.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:a.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:a.economy||0},{name:"bestBowling",label:"Best Bowling",value:a.bestBowling||""},{name:"season",label:"Season",value:a.season||"2027"}],onSubmit:async i=>{const s=o=>Number(o||0)||0;await we("PlayerStats",n,{playerId:n,matches:s(i.matches),runs:s(i.runs),ballsFaced:s(i.ballsFaced),highScore:s(i.highScore),wickets:s(i.wickets),fours:s(i.fours),sixes:s(i.sixes),fifties:s(i.fifties),hundreds:s(i.hundreds),runOuts:s(i.runOuts),strikeRate:s(i.strikeRate),economy:s(i.economy),bestBowling:String(i.bestBowling||"").trim(),season:String(i.season||"2027").trim()}),G(),L("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(t=>{t.addEventListener("click",()=>{var a;const n=t.dataset.adminAvail,r=((a=b.availability.find(i=>i.playerId===n))==null?void 0:a.status)||"AVAILABLE";me({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async i=>{await Qs(n,i.status),G(),L("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(t=>{t.addEventListener("click",()=>{const n=b.matches.find(r=>r._docId===t.dataset.adminEditMatch);n&&Fl(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(t=>{t.addEventListener("click",()=>{const n=b.lineups.find(r=>r._docId===t.dataset.adminEditLineup);n&&me({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:n.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:n.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(n.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(n.subs||[]).join(",")}],onSubmit:async r=>{const a=o=>[...new Set(String(o||"").split(",").map(l=>l.trim().toUpperCase()).filter(l=>/^RDM\d{3}$/.test(l)))],i=a(r.players).slice(0,11),s=a(r.subs).filter(o=>!i.includes(o));if(i.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await we("PlayingXI",n._docId,{title:r.title,match:r.match,players:i,subs:s,createdMs:n.createdMs||Date.now()}),G(),L("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(t=>{t.addEventListener("click",()=>{const n=String(t.dataset.adminEditItem||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(a==="Tournaments"){const s=b.tournaments.find(o=>o._docId===i);if(!s)return;me({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:s.name||"",required:!0},{name:"season",label:"Season / Year",value:s.season||""},{name:"status",label:"Status",type:"select",value:s.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:s.position||""},{name:"venueName",label:"Venue",value:s.venueName||s.venue||""}],onSubmit:async o=>{await we("Tournaments",s._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:s.createdMs||Date.now()}),G(),L("Tournament updated")}})}else if(a==="TeamRecords"){const s=b.records.find(o=>o._docId===i);if(!s)return;me({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:s.title||"",required:!0},{name:"value",label:"Record Value",value:s.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:s.player||""},{name:"season",label:"Season / Year",value:s.season||""}],onSubmit:async o=>{await we("TeamRecords",s._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:s.createdMs||Date.now()}),G(),L("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(t=>{t.addEventListener("click",()=>{const n=String(t.dataset.adminEditPost||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(a==="News"){const s=b.news.find(o=>o._docId===i);if(!s)return;me({title:"Edit Team News",fields:[{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await we("News",s._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:s.createdMs||Date.now()}),G(),L("News updated")}})}else if(a==="Updates"){const s=b.updates.find(o=>o._docId===i);if(!s)return;me({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:s.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:s.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await we("Updates",s._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:s.date||new Date().toISOString().slice(0,10),createdMs:s.createdMs||Date.now()}),G(),L("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(t=>{t.addEventListener("click",()=>{const n=b.honours.find(r=>r._docId===t.dataset.adminEditHonour);n&&me({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await vt(r.photo,900,.78):n.image||W.logoPath;await we("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:a,order:n.order||99}),G(),L("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(t=>{t.addEventListener("click",()=>{const n=b.gallery.find(r=>r._docId===t.dataset.adminEditGallery);n&&me({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await vt(r.photo,960,.72):n.image;await we("Gallery",n._docId,{image:a,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),G(),L("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(t=>{t.addEventListener("click",()=>{const n=b.socials.find(r=>r._docId===t.dataset.adminEditSocial);n&&me({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await we("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),G(),L("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(t=>{t.addEventListener("click",async()=>{const n=String(t.dataset.adminPin||"").split(":"),r=n[0]||"",a=n[1]||"",i=n[2]||"0";if(!r||!a)return;const s=async()=>{await rd(r,a,i==="1"),G(),L(i==="1"?"Pinned to Home":"Unpinned")};try{await s()}catch(o){if(qt(o)){St(s);return}L((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(t=>{t.addEventListener("click",()=>{const n=String(t.dataset.adminDel||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(!a||!i){L("Invalid record identifier");return}const s=async()=>{await td(a,i),G(),L("Deleted")};Ht({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:s,onPermissionDenied:()=>St(s)})})}))}function St(e){Wt({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async t=>{await zc(t.email,t.password),typeof e=="function"?await e():(G(),L("Firebase Cloud Sync connected"))}})}function me(e){let t=null;Wt({...e,onSubmit:async n=>(t=n,await e.onSubmit(n)),onPermissionDenied:()=>St(async()=>{t&&typeof e.onSubmit=="function"&&await e.onSubmit(t)})})}function Fl(e=null){me({title:e?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(e==null?void 0:e.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(e==null?void 0:e.matchStatus)||(e==null?void 0:e.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(e==null?void 0:e.date)||""},{name:"time",label:"Time",type:"time",value:(e==null?void 0:e.time)||""},{name:"venueName",label:"Venue / Ground",value:(e==null?void 0:e.venueName)||(e==null?void 0:e.venue)||""},{name:"ourScore",label:"RDM Score",value:(e==null?void 0:e.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(e==null?void 0:e.oppScore)||""},{name:"result",label:"Result (if completed)",value:(e==null?void 0:e.result)||""},{name:"potm",label:"Player of the Match",value:(e==null?void 0:e.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(e==null?void 0:e.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async t=>{await we("Matches",(e==null?void 0:e._docId)||null,{...t,venue:t.venueName,status:t.matchStatus==="COMPLETED"?"RESULT":t.matchStatus,createdMs:(e==null?void 0:e.createdMs)||Date.now()}),G(),L("Match saved")}})}function Zf(e){if(e==="liveScorer")return Ei("");if(e==="addMatch")return Fl(null);if(e==="addNews")return me({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async t=>{await we("News",null,{title:t.title,text:t.text,pinned:!!t.pinned,createdMs:Date.now()}),G(),L("News added")}});if(e==="addUpdate")return me({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async t=>{await we("Updates",null,{category:t.category,title:t.title,text:t.text,url:t.url,pinned:!!t.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),G(),L("Update saved")}});if(e==="addGallery")return me({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async t=>{if(!t.photo)throw new Error("Image required");const n=await vt(t.photo,960,.72);await we("Gallery",null,{image:n,caption:t.caption,album:t.album,createdMs:Date.now()}),G(),L("Photo uploaded")}});if(e==="addPlayer"){const t=b.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...t)+1).padStart(3,"0")}`;return me({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await vt(r.photo,700,.74):"",i=Date.now();await we("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,socials:[],order:b.players.length+1,active:!0,createdMs:i,updatedMs:i}),G(),L("Player added")}})}if(e==="addLineup")return me({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async t=>{const n=i=>[...new Set(String(i||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(t.players).slice(0,11),a=n(t.subs).filter(i=>!r.includes(i));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await we("PlayingXI",null,{title:t.title,match:t.match,players:r,subs:a,createdMs:Date.now()}),G(),L("Playing XI published")}});if(e==="addHonour")return me({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.photo?await vt(t.photo,900,.78):W.logoPath;await we("Honours",null,{year:String(t.year||"").trim(),title:String(t.title||"").trim(),sub:String(t.sub||"").trim(),image:n,order:b.honours.length+1}),G(),L("Honour saved")}});if(e==="addTournament")return me({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async t=>{await we("Tournaments",null,{name:String(t.name||"").trim(),season:String(t.season||"").trim(),status:String(t.status||"UPCOMING").trim(),position:String(t.position||"").trim(),venueName:String(t.venueName||"").trim(),venue:String(t.venueName||"").trim(),createdMs:Date.now()}),G(),L("Tournament added")}});if(e==="addRecord")return me({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async t=>{await we("TeamRecords",null,{...t,createdMs:Date.now()}),G(),L("Record saved")}});if(e==="editAppConfig")return me({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:mr(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(b.appVersionCode||fe.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:b.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:fr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Lf()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!b.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.logoPhoto?await vt(t.logoPhoto,600,.8):"";await Qc({appVersion:t.appVersion,appVersionCode:t.appVersionCode,updateNotes:t.updateNotes,forceUpdate:!!t.forceUpdate,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,logo:n}),G(),L("APK update settings synced to all devices")}});if(e==="addSocial")return me({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async t=>{await we("Socials",null,{name:t.name.toUpperCase(),displayName:t.displayName||t.name,url:t.url,icon:"",order:b.socials.length+1}),G(),L("Social channel added")}})}function em(e=""){const n=xi(b.players,b.stats,b.matches,b.achievements).ranked;if(!n.length){L("No squad players available to compare");return}let r=e&&n.some(s=>s.p.id===e)?e:n[0].p.id,a=(n.find(s=>s.p.id!==r)||n[0]).p.id;const i=()=>{const s=n.find(h=>h.p.id===r)||n[0],o=n.find(h=>h.p.id===a)||n[Math.min(1,n.length-1)]||s,l=An(s.p.image,ye()),c=An(o.p.image,ye()),u=h=>n.map(m=>`
      <option value="${f(m.p.id)}" ${m.p.id===h?"selected":""}>${f(P(m.p.name))} (${f(Ue[m.p.id]||m.p.id)})</option>
    `).join(""),p=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["Balls Faced",s.s.ballsFaced||0,o.s.ballsFaced||0,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([h,m,$,g,v,S])=>{const w=Number(v!==void 0?v:m),x=Number(S!==void 0?S:$);let _=!1,T=!1;return g==="high"||g==="none"&&v!==void 0?w>x?_=!0:x>w&&(T=!0):g==="low"&&w>0&&x>0&&(w<x?_=!0:x<w&&(T=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${_?" is-leader":""}">${f(String(m))}</div>
          <div class="compareMetricLabel">${f(h)}</div>
          <div class="compareVal num${T?" is-leader":""}">${f(String($))}</div>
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
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${f(l.src)}" alt="${f(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${s.potmCount>0?_n(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(P(s.p.name))}</strong>
            <span>${f(P(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${f(c.src)}" alt="${f(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${o.potmCount>0?_n(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(P(o.p.name))}</strong>
            <span>${f(P(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${p}</div>
    `};Ka({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:i(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,u;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",d=>{r=d.target.value,o.innerHTML=i(),l()}),(u=o.querySelector("#cmpSelectB"))==null||u.addEventListener("change",d=>{a=d.target.value,o.innerHTML=i(),l()})};l()}})}const Aa="RDM_SCORER_UNDO_";function Yr(e){if(!e)return[];try{const t=localStorage.getItem(`${Aa}${e}`),n=t?JSON.parse(t):[];return Array.isArray(n)?n:[]}catch{return[]}}function Ms(e,t){if(e)try{localStorage.setItem(`${Aa}${e}`,JSON.stringify(t.slice(-120)))}catch{try{localStorage.setItem(`${Aa}${e}`,JSON.stringify(t.slice(-30)))}catch{}}}function Es(e){var n,r,a,i;const t=new Set;return b.players.forEach(s=>{s!=null&&s.name&&t.add(P(s.name))}),(((n=e==null?void 0:e.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((r=e==null?void 0:e.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((a=e==null?void 0:e.bw)==null?void 0:a.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((i=e==null?void 0:e.bw)==null?void 0:i.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),[...t].map(s=>`<option value="${f(s)}">`).join("")}function tm(e,t=new Set){var i,s,o,l;const n=[],r=new Set([...t].map(c=>String(c).toLowerCase())),a=c=>{const u=String(c||"").trim();if(!u)return;const d=u.toLowerCase();r.has(d)||(r.add(d),n.push(u))};return b.players.forEach(c=>a(P((c==null?void 0:c.name)||""))),(((i=e==null?void 0:e.bt)==null?void 0:i.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((s=e==null?void 0:e.bt)==null?void 0:s.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=e==null?void 0:e.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=e==null?void 0:e.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function Ul(e,t){const n=Cf(e,t);try{if(navigator.share){await navigator.share({title:`RDM vs ${P(e.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),L("Scorecard summary copied to share!")}catch{L("Unable to copy scorecard")}}function ql(e){const t=()=>b.matches.find(s=>s._docId===e),n=t();if(!n){L("Match not found");return}let r="strategy",a="ALL";const i=s=>{const l=Fe(s)==="LIVE",c=P(s.opponent||"Opponent"),u=zt(s),d=u.rSide.x.wd+u.rSide.x.nb+u.rSide.x.b+u.rSide.x.lb+(u.rSide.x.p||0),p=u.oSide.x.wd+u.oSide.x.nb+u.oSide.x.b+u.oSide.x.lb+(u.oSide.x.p||0),h=gf(s.partnerships||""),m=(v,S,w,x)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${f(S)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${v.map(_=>{var A;const T=_.b>0?(_.r/_.b*100).toFixed(1):"0.0",V=l&&((A=u.live)==null?void 0:A.str)&&_.n.toLowerCase()===u.live.str.toLowerCase();return`<tr><td><strong>${f(_.n)}${V?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${f(_.out||"not out")}</div></td><td><strong>${_.r}</strong></td><td>${_.b}</td><td>${_.f4}</td><td>${_.f6}</td><td>${T}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${x} (Wd ${w.wd}, Nb ${w.nb}, B ${w.b}, Lb ${w.lb}${w.p?`, Pen ${w.p}`:""})</div>
        </div>
      `,$=(v,S)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${f(S)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${v.map(w=>{const x=w.b>0?(w.r/(w.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${f(w.n)}</strong></td><td>${Be(w.b)}</td><td>${w.m}</td><td>${w.r}</td><td><strong>${w.w}</strong></td><td>${x}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const v=u.lastCompletedOver;g=`
        <div class="liveStrategyBanner ${u.tone==="win"?"is-win":u.tone==="loss"?"is-loss":""}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${f(u.equation)}</div>
          <div class="liveStrategyVerdict">${f(u.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${u.rdmMomentumPct}%</span>
            <span>Match Momentum · ${f(u.phase)}</span>
            <span>${f(c)} ${u.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${u.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${u.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${f(u.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${f(u.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${u.target>0?u.target:u.projectedScore}</strong><span>${u.target>0?"Target":"Projected"}</span></div>
          <div class="statCell"><strong class="num">${u.partnership.r} (${u.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${u.hasLiveState?`
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${f(u.live.str||"TBA")}</strong>
              <small>${u.strikerRow?`${u.strikerRow.r} (${u.strikerRow.b}b, ${u.strikerRow.f4}×4, ${u.strikerRow.f6}×6)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${f(u.live.nstr||"TBA")}</strong>
              <small>${u.nonStrikerRow?`${u.nonStrikerRow.r} (${u.nonStrikerRow.b}b)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${f(u.live.bwl||"TBA")}</strong>
              <small>${u.bowlerRow?`${Be(u.bowlerRow.b)}-${u.bowlerRow.m}-${u.bowlerRow.r}-${u.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${u.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${u.thisOverRuns}r)</span>
              ${u.thisOver.map(yr).join("")}
            </div>
          `:""}
          ${v?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${v.o} · ${f(v.b)}): <strong>${v.r} run${v.r===1?"":"s"}</strong>, ${v.w} wkt · Score: <strong>${v.t}/${v.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${u.last6Runs} runs</strong> (${u.last6Wkts} wkt${u.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${u.last12Runs} runs</strong> · Wickets in hand: <strong>${u.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${s.date?`<div><strong>Schedule:</strong> ${f([s.date,s.time,s.venueName||s.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${s.tossWinner&&s.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${f(s.tossWinner)} opted to ${f(s.tossDecision||"bat")}</div>`:""}
          ${s.result?`<div><strong>Result:</strong> ${f(P(`${s.result}${s.margin?" · "+s.margin:""}`))}</div>`:""}
          ${s.potm?`<div><strong>Player of the Match:</strong> ${f(P(s.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const v=u.batters.R.length||u.batters.O.length||u.bowlers.R.length||u.bowlers.O.length,S=[...u.partnershipsHistory||[]];u.hasLiveState&&(u.partnership.r>0||u.partnership.b>0)&&S.push({k:u.batKey,w:(u.batKey==="R"?u.rSide.w:u.oSide.w)+1,b1:u.live.str||"Batter 1",b2:u.live.nstr||"Batter 2",r:u.partnership.r,b:u.partnership.b,active:!0});const w=S.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${S.map(T=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${T.w}${T.w===1?"st":T.w===2?"nd":T.w===3?"rd":"th"} wkt</strong> · ${f(T.b1)} &amp; ${f(T.b2)}${T.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${T.r} (${T.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",x=u.fow.R.length||u.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${u.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${f(u.fow.R.join(" · "))}</div>`:""}
          ${u.fow.O.length?`<div><strong>${f(c)}:</strong> ${f(u.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",_=v?"":`
        ${s.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.batting)}</pre></div>`:""}
        ${s.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.bowling)}</pre></div>`:""}
        ${h?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(h)}</pre></div>`:""}
        ${s.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.fow)}</pre></div>`:""}
      `;g=v?`${m(u.batters.R,"RDM",u.rSide.x,d)}${$(u.bowlers.O,c)}${m(u.batters.O,c,u.oSide.x,p)}${$(u.bowlers.R,"RDM")}${w}${x}`:_||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=Ef(u,c);else{const v=[...u.recentBalls].reverse().filter(w=>a==="BOUNDARY"?w.code==="4"||w.code==="6":a==="WICKET"?w.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${u.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${v.length?`<div class="stackList">${v.map(w=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${yr(w.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${f(w.over)} · ${f(w.text||w.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${f(w.bowler||"")} to ${f(w.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${f(u.ourDisplay)}</span>
        <span>${f(c)}: ${f(u.oppDisplay)}</span>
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
    `};Ka({title:`RDM vs ${P(n.opponent||"Opponent")}`,subtitle:`${Fe(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:i(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var p,h;l.querySelectorAll("[data-live-sc-tab]").forEach(m=>{m.addEventListener("click",()=>{r=m.dataset.liveScTab||"strategy";const $=t();$&&(l.innerHTML=i($),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(m=>{m.addEventListener("click",()=>{a=m.dataset.ballFilter||"ALL";const $=t();$&&(l.innerHTML=i($),c())})}),(p=l.querySelector("[data-sheet-share-scorecard]"))==null||p.addEventListener("click",()=>{const m=t();m&&Ul(m,zt(m))}),(h=l.querySelector("[data-sheet-open-scorer]"))==null||h.addEventListener("click",()=>{o(),Ei(e)})};c();const u=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",u);return}const p=t();p&&(l.innerHTML=i(p),c())};window.addEventListener("rdm-matches-updated",u);const d=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",u),d.disconnect())});d.observe(document.body,{childList:!0})}})}function Ei(e=""){if(!ke()){L("Unlock Admin Panel to use Live Scorer");return}let t=e||"",n="NONE",r=!1,a="",i="",s=!1;const o=()=>b.matches.find(p=>p._docId===t)||null,l=p=>Ml(p)||xa(p),c=(p,h)=>{if(!p||!h)return;const m=Yr(p);m.push(JSON.stringify(h)),Ms(p,m)},u=()=>{var $,g;const p=b.matches.filter(v=>Fe(v)!=="CANCELLED"),h=($=b.players[0])!=null&&$.name?P(b.players[0].name):"Rehan Akhtar",m=(g=b.players[2])!=null&&g.name?P(b.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${f(h)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${f(m)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${Es(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${p.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${p.slice(0,10).map(v=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${f(P(v.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${f(P(v.matchStatus||v.status||"Match"))} · ${f(v.ourScore||"0/0")} vs ${f(v.oppScore||"0/0")} · ${f(v.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${f(v._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},d=p=>{const h=l(p),m=zt(p),$=P(p.opponent||"Opponent"),g=Yr(t).length,v=Es(h),S=m.batKey,w=S==="R"?"O":"R",x=(h.bt[S]||[]).filter(M=>M.out==="retired hurt"||M.out==="not out"&&M.n!==h.str&&M.n!==h.nstr),_=(h.bw[w]||[]).map(M=>M.n).filter(M=>M&&M.toLowerCase()!==(h.bwl||"").toLowerCase()),T=new Set((h.bt[S]||[]).filter(M=>M.out&&M.out!=="not out"&&M.out!=="retired hurt").map(M=>M.n)),V=tm(h,T),A=n!=="NONE"?`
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
    `:"",R=m.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${_.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${_.slice(0,6).map(M=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${f(M)}">${f(M)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",D=a==="STR"?`Edit / Change Striker (${h.str||"TBA"})`:a==="NSTR"?`Edit / Change Non-Striker (${h.nstr||"TBA"})`:a==="BWL"?`Edit / Change Bowler (${h.bwl||"TBA"})`:"",H=a?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${f(D)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${f(a==="STR"?h.str:a==="NSTR"?h.nstr:h.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${V.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${V.slice(0,8).map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${f(M)}">${f(M)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${h.inn} · ${h.bat==="RDM"?"RDM Batting":`${f($)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${h.ov} Ov${h.tgt>0?` · Target ${h.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${f(m.ourDisplay)}</span>
          <span>${f($)}: ${f(m.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${m.tone==="win"?"is-win":m.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${f(m.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${f(m.crrText)}${m.target>0?` · RRR ${f(m.rrrText)}`:""} · P'ship ${h.pt.r} (${h.pt.b}b)</div>
        </div>
        ${h.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${h.cor||0}r)</span>${h.co.map(yr).join("")}</div>`:""}
      </div>

      ${R}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${a==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${f(h.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${m.strikerRow?`${m.strikerRow.r} (${m.strikerRow.b}) · ${m.strikerRow.f4}×4 ${m.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${f(h.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${m.nonStrikerRow?`${m.nonStrikerRow.r} (${m.nonStrikerRow.b}) · ${m.nonStrikerRow.f4}×4 ${m.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${f(h.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${m.bowlerRow?`${Be(m.bowlerRow.b)}-${m.bowlerRow.m}-${m.bowlerRow.r}-${m.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${H}
      ${A}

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
                <option value="STR">Striker (${f(h.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${f(h.nstr||"Non-Striker")})</option>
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
            ${x.length?`<div class="kdmChipRow" style="margin-top:4px;">${x.map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${f(M.n)}">${f(M.n)} (resume)</button>`).join("")}</div>`:""}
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
                <option value="STR">Striker (${f(h.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${f(h.nstr||"Non-Striker")})</option>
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
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Start 2nd Innings (Target ${(h.bat==="RDM"?h.s.R.r:h.s.O.r)+1})</strong>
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${f(p.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmFinish">Save &amp; Finish Match</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      <div class="liveActionBar" style="justify-content:space-between;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${h.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `};Ka({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:t&&o()?d(o()):u(),onReady:(p,h)=>{const m=p.querySelector(".customSheetBody"),$=()=>{const S=t?o():null;m.innerHTML=S?d(S):u(),v()},g=async(S,w={})=>{if(s||!t)return;const x=o();if(x){s=!0;try{const _=As(x,S,w);await Vi(t,_),G(),$(),w.complete&&L("Match completed & synced live!")}catch(_){qt(_)?St(()=>$()):L((_==null?void 0:_.message)||"Unable to sync ball")}finally{s=!1}}},v=()=>{var _,T,V,A,R,D,H,M,q,re,E,B,I,ne,ie,y,F,O,X,Y,J,U,ee,z;const S=m.querySelector("#liveQuickStartForm");if(S){m.querySelectorAll("[data-qs-overs]").forEach(N=>{N.addEventListener("click",()=>{const j=m.querySelector("#qsOversInput");j&&(j.value=N.dataset.qsOvers)})});const C=()=>{var Z,ae;const N=(Z=m.querySelector("#qsTossWinner"))==null?void 0:Z.value,j=(ae=m.querySelector("#qsTossDecision"))==null?void 0:ae.value,Q=m.querySelector("#qsBattingSide");Q&&N&&j&&(Q.value=N==="RDM"&&j==="BAT"||N==="OPP"&&j==="BOWL"?"RDM":"OPP")};(_=m.querySelector("#qsTossWinner"))==null||_.addEventListener("change",C),(T=m.querySelector("#qsTossDecision"))==null||T.addEventListener("change",C),S.addEventListener("submit",async N=>{if(N.preventDefault(),!s){s=!0;try{const j=new FormData(S),Q=String(j.get("opponent")||"").trim(),Z=Math.max(1,Math.min(50,Number(j.get("overs"))||20)),ae=String(j.get("tossWinner")||"RDM"),Ee=String(j.get("tossDecision")||"BAT"),pe=String(j.get("battingSide")||"RDM"),Pe=String(j.get("venueName")||"Mahuawan Ground").trim(),Ce=String(j.get("striker")||"").trim(),ht=String(j.get("nonStriker")||"").trim(),Re=String(j.get("bowler")||"").trim(),le={opponent:Q,overs:Z,tossWinner:ae==="OPP"?"OPPONENT":"RDM",tossDecision:Ee==="BOWL"?"BOWLING":"BATTING",venueName:Pe,venue:Pe,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},Ct=xa(le,{battingSide:pe,oversLimit:Z,tossWinner:ae,tossDecision:Ee,striker:Ce,nonStriker:ht,bowler:Re}),Ve={...le,...As(le,Ct)};t=await Vi(null,Ve),G(),$(),L("Live match started!")}catch(j){qt(j)?St(()=>$()):L((j==null?void 0:j.message)||"Unable to start live match")}finally{s=!1}}})}m.querySelectorAll("[data-pick-live-match]").forEach(C=>{C.addEventListener("click",()=>{t=C.dataset.pickLiveMatch,$()})});const w=o();if(!w)return;m.querySelectorAll("[data-tap-edit-slot]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.tapEditSlot;a=a===N?"":N,$()})}),(V=m.querySelector("#btnCloseEditSlot"))==null||V.addEventListener("click",()=>{a="",$()}),m.querySelectorAll("[data-fill-edit-name]").forEach(C=>{C.addEventListener("click",()=>{const N=m.querySelector("#inpEditSlotName");N&&(N.value=C.dataset.fillEditName)})});const x=async C=>{var Z,ae;const N=(ae=(Z=m.querySelector("#inpEditSlotName"))==null?void 0:Z.value)==null?void 0:ae.trim();if(!N){L("Enter a player name");return}const j=l(w);c(t,j);const Q=zr(j,a,N,C);a="",await g(Q),L(C==="RENAME"?"Player renamed":"Player switched")};(A=m.querySelector("#btnEditSlotRename"))==null||A.addEventListener("click",()=>x("RENAME")),(R=m.querySelector("#btnEditSlotReplace"))==null||R.addEventListener("click",()=>x("REPLACE")),m.querySelectorAll("[data-quick-next-bowler]").forEach(C=>{C.addEventListener("click",async()=>{const N=l(w);c(t,N),await g(zr(N,"BWL",C.dataset.quickNextBowler,"REPLACE")),L(`Bowler: ${C.dataset.quickNextBowler}`)})}),(D=m.querySelector("#btnConfirmNextBowler"))==null||D.addEventListener("click",async()=>{var j,Q;const C=(Q=(j=m.querySelector("#inpNextBowlerPrompt"))==null?void 0:j.value)==null?void 0:Q.trim();if(!C){L("Select next bowler");return}const N=l(w);c(t,N),await g(zr(N,"BWL",C,"REPLACE"))}),m.querySelectorAll("[data-toggle-extra]").forEach(C=>{C.addEventListener("click",()=>{const N=C.dataset.toggleExtra;n=n===N?"NONE":N,n!=="NB"&&(r=!1),$()})}),(H=m.querySelector("#btnClearExtraMod"))==null||H.addEventListener("click",()=>{n="NONE",r=!1,$()}),(M=m.querySelector("#btnToggleNbBye"))==null||M.addEventListener("click",()=>{r=!r,$()}),m.querySelectorAll("[data-score-runs]").forEach(C=>{C.addEventListener("click",async()=>{const N=Number(C.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&N===0){L("Bye/Leg Bye needs at least 1 run");return}const j=l(w);c(t,j);const Q=Vn(j,{runs:N,extraType:n,nbBye:r});n="NONE",r=!1,await g(Q)})}),(q=m.querySelector("[data-score-custom-5]"))==null||q.addEventListener("click",async()=>{const C=l(w);c(t,C);const N=Vn(C,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(N)}),(re=m.querySelector("#btnScrSwapStrike"))==null||re.addEventListener("click",async()=>{const C=l(w);c(t,C),await g(Sf(C))}),(E=m.querySelector("#btnScrUndo"))==null||E.addEventListener("click",async()=>{const C=Yr(t),N=C.pop();N&&(Ms(t,C),await g(JSON.parse(N)),L("Undid last action"))}),m.querySelectorAll("[data-close-subpanel]").forEach(C=>{C.addEventListener("click",()=>{i="",$()})}),(B=m.querySelector("#btnScrToggleWicket"))==null||B.addEventListener("click",()=>{i=i==="WICKET"?"":"WICKET",$()}),(I=m.querySelector("#scrDismissal"))==null||I.addEventListener("change",C=>{const N=m.querySelector("#scrOutBatterWrap");N&&(N.style.display=C.target.value==="run out"?"block":"none")}),m.querySelectorAll("[data-fill-next-batter]").forEach(C=>{C.addEventListener("click",()=>{const N=m.querySelector("#scrNextBatter");N&&(N.value=C.dataset.fillNextBatter)})}),(ne=m.querySelector("#btnScrConfirmWicket"))==null||ne.addEventListener("click",async()=>{var Pe,Ce,ht,Re,le,Ct,Ve;const C=l(w),N=((Pe=m.querySelector("#scrDismissal"))==null?void 0:Pe.value)||"b",j=((Ce=m.querySelector("#scrOutSide"))==null?void 0:Ce.value)||"STR",Q=((Re=(ht=m.querySelector("#scrFielder"))==null?void 0:ht.value)==null?void 0:Re.trim())||"",Z=Number((le=m.querySelector("#scrWicketRuns"))==null?void 0:le.value)||0,ae=((Ve=(Ct=m.querySelector("#scrNextBatter"))==null?void 0:Ct.value)==null?void 0:Ve.trim())||"";c(t,C),i="";const Ee=n;n="NONE",r=!1;const pe=Vn(C,{runs:Z,extraType:Ee,isWicket:!0,dismissal:N,fielder:Q,outSide:j,nextBatter:ae});await g(pe)}),(ie=m.querySelector("#btnScrRetireToggle"))==null||ie.addEventListener("click",()=>{i=i==="RETIRE"?"":"RETIRE",$()}),(y=m.querySelector("#btnScrConfirmRetire"))==null||y.addEventListener("click",async()=>{var Q,Z,ae;const C=l(w),N=((Q=m.querySelector("#scrRetireWho"))==null?void 0:Q.value)||"STR",j=((ae=(Z=m.querySelector("#scrRetireNext"))==null?void 0:Z.value)==null?void 0:ae.trim())||"";c(t,C),i="",await g($f(C,{who:N,nextBatter:j}))}),(F=m.querySelector("#btnScrPenaltyToggle"))==null||F.addEventListener("click",()=>{i=i==="PENALTY"?"":"PENALTY",$()}),(O=m.querySelector("#btnScrConfirmPenalty"))==null||O.addEventListener("click",async()=>{var Q,Z,ae;const C=l(w),N=Math.max(1,Number((Q=m.querySelector("#scrPenaltyRuns"))==null?void 0:Q.value)||5),j=((ae=(Z=m.querySelector("#scrPenaltyNote"))==null?void 0:Z.value)==null?void 0:ae.trim())||"";c(t,C),i="",await g(Vn(C,{runs:N,extraType:"PEN",commentary:j?`Penalty +${N} (${j})`:""}))}),(X=m.querySelector("#btnScrSwitchInnings"))==null||X.addEventListener("click",()=>{i=i==="INNINGS"?"":"INNINGS",$()}),(Y=m.querySelector("#btnScrConfirmInnings"))==null||Y.addEventListener("click",async()=>{var j,Q,Z,ae,Ee,pe;const C=l(w);c(t,C),i="";const N=Pf(C,{striker:((Q=(j=m.querySelector("#scrInnStriker"))==null?void 0:j.value)==null?void 0:Q.trim())||"",nonStriker:((ae=(Z=m.querySelector("#scrInnNonStriker"))==null?void 0:Z.value)==null?void 0:ae.trim())||"",bowler:((pe=(Ee=m.querySelector("#scrInnBowler"))==null?void 0:Ee.value)==null?void 0:pe.trim())||""});await g(N),L("2nd Innings started")}),(J=m.querySelector("#btnScrFinishToggle"))==null||J.addEventListener("click",()=>{i=i==="FINISH"?"":"FINISH",$()}),(U=m.querySelector("#btnScrConfirmFinish"))==null||U.addEventListener("click",async()=>{var Q,Z,ae;const C=l(w),N=((Q=m.querySelector("#scrFinishResult"))==null?void 0:Q.value)||"",j=((ae=(Z=m.querySelector("#scrFinishPotm"))==null?void 0:Z.value)==null?void 0:ae.trim())||"";i="",await g(C,{complete:!0,result:N,potm:j}),h()}),(ee=m.querySelector("#btnScrShare"))==null||ee.addEventListener("click",()=>{Ul(w,zt(w))}),(z=m.querySelector("#btnScrViewPublic"))==null||z.addEventListener("click",()=>{h(),ql(t)})};v()}})}async function Hl(e){const t=be(),n=t?await hc():!0;md({currentVersion:e.currentVersion,currentCode:e.currentCode,latestVersion:e.latestVersion,latestCode:e.latestCode,notes:e.notes,forceUpdate:e.forceUpdate,isNative:t,needsInstallPermission:t&&!n,onOpenPermissionSettings:()=>La(),onSubscribeProgress:r=>bc(r),onDownload:async()=>t?await mc(e.apkUrl||fr()):(Os(e.apkUrl||fr()),L(`Downloading RDM Official APK v${e.latestVersion}...`),{started:!0})})}async function ln(e=!1){const t=yn();if(!t.hasUpdate)return e&&L(`You are on the latest version (v${t.currentVersion} · Code ${t.currentCode})`),!1;const n=await Ac({checkResult:t,forcePrompt:e,onPrompt:r=>Hl(r)});return!!(n!=null&&n.prompted)}function nm(){if(Cl())return;const e=Date.now();if(e-k.lastBackPressAt<2e3){pc();return}k.lastBackPressAt=e,L("Press back again to exit RDM Official")}function rm(){const e=document.getElementById("rdmWelcomeSplash");if(!e)return;const t=()=>{!e||e.dataset.done==="1"||(e.dataset.done="1",e.classList.add("is-leaving"),setTimeout(()=>{try{e.remove()}catch{}},380))};e.addEventListener("click",t,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(t,n?60:1450)}async function am(){on(k.theme),ld(i=>{const s=(b.players||[]).find(o=>String((o==null?void 0:o.id)||"")===String(i||"").trim());return s!=null&&s.image?gr(s.image):""}),pd(),rm(),requestAnimationFrame(()=>On());try{const i=new URLSearchParams(window.location.search).get("key")||"";if(i.trim()){const s=await Xl(i);(s==null?void 0:s.role)==="admin"?(k.portalMode="admin",k.screen="portalAuth"):(s==null?void 0:s.role)==="player"&&s.playerId&&(k.portalMode="player",k.portalPlayerId=s.playerId,k.screen="playerPortal")}}catch{}const e=El();de.length=0,de.push(e);try{window.history.replaceState({rdmIdx:0},"",Ft(e))}catch{}window.addEventListener("popstate",()=>{if(bt()){so();try{window.history.pushState({rdmIdx:de.length-1},"",Ft(de[de.length-1]))}catch{}return}if(k.drawerOpen){Je(!1);try{window.history.pushState({rdmIdx:de.length-1},"",Ft(de[de.length-1]))}catch{}return}de.length>1&&(de.pop(),Mi(de[de.length-1]))}),await uc(nm),window.addEventListener("rdm-pwa-ready",()=>{(k.screen==="public"&&k.publicTab==="more"||k.screen==="subpage"&&k.morePage==="download")&&G()}),await Ae();const t=async()=>{try{if(await Us(),!id())return;if((await pn()).allRuntimeGranted){nn();return}if(be()){nn(),await Qr();return}setTimeout(async()=>{if(bt())return;const s=await pn();if(s.notifications){nn();return}nn(),co({perms:s,alerts:Rn(),isNative:be(),onAllowAll:async()=>await Qr(),onOpenAppSettings:()=>Fs(),onOpenInstallSettings:()=>La(),onMarkAllRead:()=>{ro(),n()},onClearAlerts:()=>{ao(),n()},onOpenAlertTarget:o=>ce(o)})},1800)}catch{}};function n(){const i=document.getElementById("btnOpenAlerts");if(!i)return;const s=no();let o=i.querySelector(".topAlertDot");s>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),i.appendChild(o)):s===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),a=!1;Fn(b).catch(()=>{}),t(),aa().then(i=>{var s;(s=i==null?void 0:i.otaResult)!=null&&s.updated&&L(`Updated silently to v${i.otaResult.otaVersion||""}`),ln(!1)}).catch(()=>{}),yc(()=>{Ae().then(()=>{Fn(b).catch(()=>{}),bt()?a=!0:G()}).catch(()=>{});const i=Date.now();i-r<3e4||(r=i,aa().then(()=>{ln(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{Ae().then(()=>{Fn(b).catch(()=>{}),bt()?a=!0:G()}).catch(()=>{})}),window.addEventListener("rdm-overlay-closed",()=>{a&&!bt()&&(a=!1,G(),ln(!1))}),Wc(()=>{Fn(b).catch(()=>{});const i=document.activeElement,s=i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.tagName==="SELECT");!bt()&&!s?(a=!1,G(),ln(!1)):a=!0}),Xc(({role:i,playerId:s,verified:o})=>{if(o&&i==="player"&&s&&(k.portalPlayerId=s,k.screen==="playerAuth")){k.portalMode="player",ce({screen:"playerPortal"},{replace:!0}),On();return}k.portalMode==="admin"?o&&i==="admin"?ce({screen:"admin",adminTab:"overview"},{replace:!0}):ce({screen:"portalAuth"},{replace:!0}):k.screen==="portalAuth"&&o&&i==="admin"?ce({screen:"admin",adminTab:"overview"},{replace:!0}):k.screen==="admin"&&!(o&&i==="admin")?ce({screen:"portalAuth"},{replace:!0}):k.screen==="playerPortal"&&!xt(k.portalPlayerId||et())?ce({screen:"playerAuth",playerAuthSelectedId:k.portalPlayerId||et()||"RDM001"},{replace:!0}):G(),On()}),setTimeout(()=>On(),1200)}am();export{Ca as W};
