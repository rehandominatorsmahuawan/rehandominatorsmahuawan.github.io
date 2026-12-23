(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const kt={versionName:"1.3.1",versionCode:6},uo="https://rehandominatorsmahuawan.github.io/metadata.json",Ic="https://rehandominatorsmahuawan.github.io/version.json",Dc="https://rehandominatorsmahuawan.github.io/ota/manifest.json",Oc=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],ui={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function po(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(ui,n)?ui[n]:e}function ya(t="0.0.0",e="0.0.0"){const n=i=>String(i||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),s=n(e),a=Math.max(r.length,s.length,3);for(let i=0;i<a;i++){const o=r[i]||0,l=s[i]||0;if(o<l)return-1;if(o>l)return 1}return 0}const q={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:kt.versionName,metadataUrl:uo,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png?v=38000",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Gt={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},ga={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},ce=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=ga[t[0]])==null?void 0:n.nick)||"",bio:((r=ga[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),Un=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],qn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function x(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,s=>n[s]||s);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(a,i,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):i.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,a=>a.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function h(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Ut(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function ze(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function Hn(t,e=""){const n=String(t||"").trim();return ze(n)?e&&!ze(e)?e:q.logoPath:n}const ns=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],fo=new Map(ns.map(t=>[t.id,t]));function rs(t){return t==="copper"||t==="leather"||t==="turf"||t==="azure"||t==="alabaster"||t==="daylight"?"crimson":t==="carbon"||t==="night"?"floodlight":fo.has(t)?t:"crimson"}function ho(t){return fo.get(rs(t))||ns[0]}async function Fc(){return null}const wn=new Uint8Array(512),va=new Uint8Array(256);(()=>{let t=1;for(let e=0;e<255;e++)wn[e]=t,va[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)wn[e]=wn[e-255]})();function mo(t,e){return t===0||e===0?0:wn[va[t]+va[e]]}function Uc(t){let e=[1];for(let n=0;n<t;n++){const r=new Array(e.length+1).fill(0),s=wn[n];for(let a=0;a<e.length;a++)r[a]^=e[a],r[a+1]^=mo(e[a],s);e=r}return e}function qc(t,e){const n=Uc(e),r=new Uint8Array(t.length+e);r.set(t,0);for(let s=0;s<t.length;s++){const a=r[s];if(a!==0)for(let i=0;i<n.length;i++)r[s+i]^=mo(n[i],a)}return r.slice(t.length)}const bo={1:{size:21,cap:17,total:26,ec:7,blocks:1,align:[]},2:{size:25,cap:32,total:44,ec:10,blocks:1,align:[6,18]},3:{size:29,cap:53,total:70,ec:15,blocks:1,align:[6,22]},4:{size:33,cap:78,total:100,ec:20,blocks:1,align:[6,26]},5:{size:37,cap:106,total:134,ec:26,blocks:1,align:[6,30]},6:{size:41,cap:134,total:172,ec:18,blocks:2,align:[6,34]}};function Hc(t){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(t));const e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n)&255);return e}function Wc(t){for(let e=1;e<=6;e++)if(t<=bo[e].cap)return e;return 6}function Vc(t,e){const n=e.total-e.ec*e.blocks,r=Math.min(t.length,e.cap),s=[],a=(f,m)=>{for(let g=m-1;g>=0;g--)s.push(f>>g&1)};a(4,4),a(r,8);for(let f=0;f<r;f++)a(t[f],8);const i=n*8-s.length;for(let f=0;f<Math.min(4,Math.max(0,i));f++)s.push(0);for(;s.length%8!==0;)s.push(0);const o=[];for(let f=0;f<s.length;f+=8){let m=0;for(let g=0;g<8;g++)m=m<<1|s[f+g];o.push(m)}let l=0;for(;o.length<n;)o.push(l%2===0?236:17),l++;const c=Math.floor(n/e.blocks),d=[],u=[];for(let f=0;f<e.blocks;f++){const m=new Uint8Array(o.slice(f*c,(f+1)*c));d.push(m),u.push(qc(m,e.ec))}const p=[];for(let f=0;f<c;f++)for(let m=0;m<e.blocks;m++)p.push(d[m][f]);for(let f=0;f<e.ec;f++)for(let m=0;m<e.blocks;m++)p.push(u[m][f]);return p}function jc(t){const e=8|t&7;let n=e<<10;const r=1335;for(let s=14;s>=10;s--)n>>s&1&&(n^=r<<s-10);return(e<<10|n)^21522}function Gc(t){const e=t.size,n=Array.from({length:e},()=>new Int8Array(e).fill(-1)),r=Array.from({length:e},()=>new Uint8Array(e)),s=(o,l,c)=>{o<0||o>=e||l<0||l>=e||(n[o][l]=c?1:0,r[o][l]=1)},a=(o,l)=>{for(let c=-1;c<=7;c++)for(let d=-1;d<=7;d++){const u=o+c,p=l+d;if(u<0||u>=e||p<0||p>=e)continue;const f=c===0||c===6||d===0||d===6,m=c>=2&&c<=4&&d>=2&&d<=4,g=c>=0&&c<=6&&d>=0&&d<=6;s(u,p,g&&(f||m)?1:0)}};a(0,0),a(0,e-7),a(e-7,0);for(let o=8;o<e-8;o++){const l=o%2===0?1:0;r[6][o]||s(6,o,l),r[o][6]||s(o,6,l)}const i=t.align;for(const o of i)for(const l of i)if(!(o===6&&l===6||o===6&&l===e-7||o===e-7&&l===6))for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){const u=Math.max(Math.abs(c),Math.abs(d))===2||c===0&&d===0;s(o+c,l+d,u?1:0)}s(e-8,8,1);for(let o=0;o<9;o++)r[8][o]||(r[8][o]=1),r[o][8]||(r[o][8]=1);for(let o=0;o<8;o++)r[8][e-1-o]=1,o<7&&(r[e-1-o][8]=1);return{n:e,grid:n,reserved:r}}function zc(t,e,n){const r=t.n,s=t.grid.map(p=>Int8Array.from(p)),a=t.reserved;let i=0;const o=e.length*8,l=(p,f)=>{switch(n){case 0:return(p+f)%2===0;case 1:return p%2===0;case 2:return f%3===0;case 3:return(p+f)%3===0;case 4:return(Math.floor(p/2)+Math.floor(f/3))%2===0;case 5:return p*f%2+p*f%3===0;case 6:return(p*f%2+p*f%3)%2===0;default:return((p+f)%2+p*f%3)%2===0}};let c=!0;for(let p=r-1;p>0;p-=2){p===6&&p--;for(let f=0;f<r;f++){const m=c?r-1-f:f;for(let g=0;g<2;g++){const y=p-g;if(a[m][y])continue;let v=0;i<o&&(v=e[i>>3]>>7-(i&7)&1,i++),s[m][y]=l(m,y)?v^1:v}}c=!c}const d=jc(n),u=p=>d>>p&1;for(let p=0;p<=5;p++)s[8][p]=u(14-p);s[8][7]=u(8),s[8][8]=u(7),s[7][8]=u(6);for(let p=0;p<=5;p++)s[5-p][8]=u(p);for(let p=0;p<=7;p++)s[8][r-1-p]=u(p);for(let p=0;p<=6;p++)s[r-1-p][8]=u(14-p);return s}function Kc(t){const e=t.length;let n=0;for(let r=0;r<e;r++){let s=1;for(let a=1;a<e;a++)t[r][a]===t[r][a-1]?s++:(s>=5&&(n+=3+(s-5)),s=1);s>=5&&(n+=3+(s-5))}for(let r=0;r<e;r++){let s=1;for(let a=1;a<e;a++)t[a][r]===t[a-1][r]?s++:(s>=5&&(n+=3+(s-5)),s=1);s>=5&&(n+=3+(s-5))}for(let r=0;r<e-1;r++)for(let s=0;s<e-1;s++){const a=t[r][s];a===t[r][s+1]&&a===t[r+1][s]&&a===t[r+1][s+1]&&(n+=3)}return n}function yo(t){const e=Hc(String(t||"https://rehandominatorsmahuawan.github.io/")),n=Wc(e.length),r=bo[n],s=Vc(e,r),a=Gc(r);let i=null,o=1/0;for(let l=0;l<8;l++){const c=zc(a,s,l),d=Kc(c);d<o&&(o=d,i=c)}return i}function Br(t,e,n,r,s,a={}){const i=yo(e),o=i.length,l=a.quietModules??2,c=o+l*2,d=s/c,u=a.fg||"#0F172A",p=a.bg||"#FFFFFF";t.save(),t.fillStyle=p,t.fillRect(n,r,s,s),t.fillStyle=u;for(let f=0;f<o;f++)for(let m=0;m<o;m++)if(i[f][m]===1){const g=n+(m+l)*d,y=r+(f+l)*d;t.fillRect(g,y,Math.ceil(d*1.02),Math.ceil(d*1.02))}t.restore()}function go(t,e=112,n={}){const r=yo(t),s=r.length,a=n.quietModules??2,i=s+a*2,o=n.fg||"#0F172A",l=n.bg||"#FFFFFF";let c="";for(let d=0;d<s;d++)for(let u=0;u<s;u++)r[d][u]===1&&(c+=`M${u+a},${d+a}h1v1h-1z`);return`<svg viewBox="0 0 ${i} ${i}" width="${e}" height="${e}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${i}" height="${i}" fill="${l}"/><path d="${c}" fill="${o}"/></svg>`}const vt={matchTab:"commentary",commFilter:"ALL",recordsTab:"leaderboards",calYear:new Date().getFullYear(),calMonth:new Date().getMonth(),calSelected:""};function pi(t){const e=String(t||"").trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);return e?{runs:Number(e[1])||0,wkts:e[2]!==void 0?Number(e[2]):null}:null}function Sn(t){const e=String((t==null?void 0:t.result)||(t==null?void 0:t.matchResult)||"").toLowerCase(),n=pi(t==null?void 0:t.ourScore),r=pi(t==null?void 0:t.oppScore);return/\b(won|win|beat|victory|champion)\b/.test(e)&&!/\b(lost|loss)\b/.test(e)?"W":/\b(lost|loss|defeat)\b/.test(e)?"L":/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(e)?"T":n&&r&&String((t==null?void 0:t.ourScore)||"").trim()&&String((t==null?void 0:t.oppScore)||"").trim()?n.runs>r.runs?"W":n.runs<r.runs?"L":"T":""}function Xc(t){const e=String((t==null?void 0:t.date)||(t==null?void 0:t.matchDate)||"").trim();if(!e)return"";if(/^\d{4}-\d{2}-\d{2}/.test(e))return e.slice(0,10);const n=Date.parse(e);if(!Number.isFinite(n))return"";const r=new Date(n);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function fi(t){const e=String(t||"").trim().toUpperCase();return e==="4"?"is-four":e==="6"?"is-six":e.includes("W")&&!e.startsWith("WD")?"is-wicket":e.startsWith("WD")||e.startsWith("NB")||e.startsWith("LB")||e.startsWith("B")?"is-extra":""}function Yr(t,e){const n=String(t||"").trim().toUpperCase(),r=e?` by ${e}`:"";return n==="6"?["SIX! Over the boundary!",`Massive hit${r}`]:n==="4"?["FOUR! Crisp boundary!",`Raced to the rope${r}`]:n.includes("W")&&!n.startsWith("WD")?["WICKET! Breakthrough!",`Batter departs${r}`]:n.startsWith("WD")?["Wide ball",`Extra run${r}`]:n.startsWith("NB")?["No ball",`Extra run & free hit${r}`]:n==="0"||n==="•"||n==="."?["Dot ball",`Tight delivery${r}`]:/^[123]$/.test(n)?[`${n} run${n==="1"?"":"s"}`,`Rotating strike${r}`]:[`Ball: ${t||"0"}`,`Match update${r}`]}function Yc({state:t,parseLiveMatchState:e}){var l,c;const n=t.matches||[],r=t.players||[],s=t.honours||[],a=t.availability||[],i=n.find(d=>/live|progress|innings/i.test(String(d.status||d.matchStatus||"")))||n.find(d=>e==null?void 0:e(d))||n[0]||null;let o="";if(vt.matchTab==="commentary")if(!i)o='<p class="sectionSub">No matches added yet.</p>';else{const d=e==null?void 0:e(i),u=[];if(d){(d.oh||[]).forEach((g,y)=>{const v=g.o??g.over??y+1;(Array.isArray(g.bl||g.balls)?g.bl||g.balls:[]).forEach((w,A)=>{const[P,E]=Yr(w,g.b||g.bowler||"");u.push({over:`${Math.max(0,Number(v)-1)}.${A+1}`,tok:String(w),t:P,s:E})})});const m=Math.floor((((c=(l=d.s)==null?void 0:l[d.bat])==null?void 0:c.b)||0)/6);(d.co||[]).forEach((g,y)=>{const[v,S]=Yr(g,d.bwl||"");u.push({over:`${m}.${y+1}`,tok:String(g),t:v,s:S})}),!u.length&&Array.isArray(d.rb)&&d.rb.forEach((g,y)=>{const[v,S]=Yr(g,d.bwl||"");u.push({over:`#${y+1}`,tok:String(g),t:v,s:S})})}const p=u.reverse().filter(m=>{const g=m.tok.toUpperCase();return vt.commFilter==="BOUNDARY"?g==="4"||g==="6":vt.commFilter==="WICKET"?g.includes("W")&&!g.startsWith("WD"):!0}),f=d?((d.rb&&d.rb.length?d.rb:d.co)||[]).slice(-10):[];o=`
        <div class="suiteSubHead">
          <div>
            <strong>RDM vs ${h(i.opponent||"Opponent")}</strong>
            <span>${h(i.ourScore||"0/0")} vs ${h(i.oppScore||"0/0")}</span>
          </div>
          <div class="filterRow filterRowAuto" style="margin:0;">
            ${[["ALL","All"],["BOUNDARY","4s/6s"],["WICKET","Wkts"]].map(([m,g])=>`<button type="button" class="segTab ${vt.commFilter===m?"active":""}" data-suite-comm="${m}">${g}</button>`).join("")}
          </div>
        </div>
        ${f.length?`<div class="suiteBalls">${f.map(m=>`<span class="suiteBallPill ${fi(m)}">${h(m)}</span>`).join("")}</div>`:""}
        <div class="suiteCommList">
          ${p.length?p.slice(0,32).map(m=>`
            <div class="suiteCommRow">
              <span class="suiteCommOver num">${h(m.over)}</span>
              <span class="suiteBallPill ${fi(m.tok)}">${h(m.tok)}</span>
              <div class="suiteCommCopy"><strong>${h(m.t)}</strong><span>${h(m.s)}</span></div>
            </div>
          `).join(""):'<p class="sectionSub">Use Live Match Scorer to stream ball-by-ball commentary here.</p>'}
        </div>
      `}else if(vt.matchTab==="poll"){const d={in:[],out:[],pending:[]};r.forEach(v=>{const S=a.find(A=>String(A.playerId||"").toUpperCase()===String(v.id||"").toUpperCase()),w=String((S==null?void 0:S.status)||"").toUpperCase();w==="AVAILABLE"||w==="IN"||w==="YES"?d.in.push(v):w==="UNAVAILABLE"||w==="OUT"||w==="NO"?d.out.push(v):d.pending.push(v)});const u=Math.max(1,r.length),p=n.find(v=>!Sn(v))||i,f=(p==null?void 0:p.opponent)||"Next Match",m=(p==null?void 0:p.date)||"Date TBA",g=d.pending.map(v=>v.name).join(", "),y=encodeURIComponent(`Assalamu Alaikum Team RDM! Confirm availability for vs ${f} (${m}).
In: ${d.in.length} | Out: ${d.out.length} | Pending: ${d.pending.length}${g?`
Waiting: ${g}`:""}`);o=`
      <div class="suitePollGrid">
        <div class="suitePollBox in"><strong class="num">${d.in.length}</strong><span>In</span></div>
        <div class="suitePollBox out"><strong class="num">${d.out.length}</strong><span>Out</span></div>
        <div class="suitePollBox pending"><strong class="num">${d.pending.length}</strong><span>Pending</span></div>
      </div>
      <div class="suiteProgress">
        <div style="width:${d.in.length/u*100}%;background:#059669;"></div>
        <div style="width:${d.out.length/u*100}%;background:#DC2626;"></div>
        <div style="width:${d.pending.length/u*100}%;background:#D97706;"></div>
      </div>
      <div class="suiteChipWrap">${d.pending.length?d.pending.map(v=>`<span class="suiteChip pending">${h(v.name)}</span>`).join(""):'<span class="suiteChip in">All players responded!</span>'}</div>
      <a class="btnPrimary btnSm" href="https://wa.me/?text=${y}" target="_blank" rel="noopener" style="width:100%;justify-content:center;display:inline-flex;margin-top:8px;">Send WhatsApp Poll Reminder</a>
    `}else if(vt.matchTab==="calendar"){const d=vt.calYear,u=vt.calMonth,p=new Date(d,u,1).toLocaleDateString("en-IN",{month:"long",year:"numeric"}),f=new Date(d,u,1).getDay(),m=new Date(d,u+1,0).getDate(),g=new Map;n.forEach(S=>{const w=Xc(S);w&&(g.has(w)||g.set(w,[]),g.get(w).push(S))});let y=["S","M","T","W","T","F","S"].map(S=>`<div class="suiteCalHead">${S}</div>`).join("");for(let S=0;S<f;S++)y+='<div class="suiteCalCell empty"></div>';for(let S=1;S<=m;S++){const w=`${d}-${String(u+1).padStart(2,"0")}-${String(S).padStart(2,"0")}`,P=(g.get(w)||[]).length>0;y+=`<button type="button" class="suiteCalCell ${P?"has-match":""} ${vt.calSelected===w?"selected":""}" data-suite-day="${w}"><span>${S}</span>${P?'<i class="suiteCalDot"></i>':""}</button>`}const v=vt.calSelected?g.get(vt.calSelected)||[]:n.filter(S=>!Sn(S)).slice(0,3);o=`
      <div class="suiteCalNav">
        <button type="button" class="btnSecondary btnSm" data-suite-cal="-1">‹</button>
        <strong>${h(p)}</strong>
        <button type="button" class="btnSecondary btnSm" data-suite-cal="1">›</button>
      </div>
      <div class="suiteCalGrid">${y}</div>
      <div style="margin-top:10px;">
        ${v.length?v.map(S=>`
          <div class="listRowItem">
            <div><strong style="font-size:0.86rem;">RDM vs ${h(S.opponent||"Opponent")}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${h(S.date||"TBA")}${S.venue?" · "+h(S.venue):""}</span></div>
            <span class="tagChip">${Sn(S)?"Done":"Match"}</span>
          </div>
        `).join(""):'<p class="sectionSub">No fixtures on this date.</p>'}
      </div>
    `}else{const d=n.filter(p=>String(p.potm||"").trim()).slice(0,4),u=s.slice(0,4);o=`
      <div class="suiteBoardCard">
        <h4>MOTM Posters</h4>
        ${d.length?d.map((p,f)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${h(p.potm)}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">vs ${h(p.opponent||"Opponent")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-motm="${f}">Share</button></div>`).join(""):'<p class="sectionSub">Assign Player of the Match to unlock posters.</p>'}
      </div>
      <div class="suiteBoardCard" style="margin-top:10px;">
        <h4>Champion Posters</h4>
        ${u.length?u.map((p,f)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${h(p.title||p.tournament||"Champion")}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">${h(p.year||"")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-champ="${f}">Share</button></div>`).join(""):'<p class="sectionSub">Add team honours to unlock posters.</p>'}
      </div>
    `}return`
    <article class="surfaceCard suiteCard">
      <span class="sectionKicker">Matchday Suite</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Commentary, Poll, Calendar &amp; Posters</h3>
      <div class="filterRow filterRowAuto" style="margin-bottom:12px;">
        ${[["commentary","Commentary"],["poll","Availability"],["calendar","Calendar"],["posters","Posters"]].map(([d,u])=>`<button type="button" class="segTab ${vt.matchTab===d?"active":""}" data-suite-mtab="${d}">${u}</button>`).join("")}
      </div>
      ${o}
    </article>
  `}function Jc({state:t}){const e=t.players||[],n=t.stats||[],r=t.matches||[];let s="";if(vt.recordsTab==="leaderboards"){const a=e.map(o=>{const l=n.find(g=>String(g.playerId||"").toUpperCase()===String(o.id||"").toUpperCase())||{},c=Number(l.runs||0),d=Number(l.balls||l.ballsFaced||0),u=Number(l.wickets||0),p=Number(l.sixes||0),f=String(o.name||"").trim().toUpperCase(),m=r.filter(g=>String(g.potm||"").trim().toUpperCase()===f||String(g.potm||"").trim().toUpperCase()===String(o.id||"").toUpperCase()).length;return{name:o.name,runs:c,wkts:u,sixes:p,sr:d>0?c*100/d:0,motm:m}}),i=(o,l,c)=>`
      <div class="suiteBoardCard" style="margin-bottom:8px;">
        <h4>${h(o)}</h4>
        ${l.length?l.map((d,u)=>`<div class="suiteLeaderRow"><span>${u+1}. ${h(d.name)}</span><strong class="num">${h(c(d))}</strong></div>`).join(""):'<p class="sectionSub">No data yet</p>'}
      </div>
    `;s=i("Orange Cap · Top Runs",a.filter(o=>o.runs>0).sort((o,l)=>l.runs-o.runs).slice(0,5),o=>`${o.runs} R`)+i("Purple Cap · Top Wickets",a.filter(o=>o.wkts>0).sort((o,l)=>l.wkts-o.wkts).slice(0,5),o=>`${o.wkts} W`)+i("Most Sixes",a.filter(o=>o.sixes>0).sort((o,l)=>l.sixes-o.sixes).slice(0,5),o=>`${o.sixes} × 6`)+i("MOTM Leaders",a.filter(o=>o.motm>0).sort((o,l)=>l.motm-o.motm).slice(0,5),o=>`${o.motm} ★`)}else if(vt.recordsTab==="h2h"){const a=new Map;r.forEach(o=>{const l=String(o.opponent||"").trim();if(!l)return;const c=l.toUpperCase();a.has(c)||a.set(c,{opp:l,p:0,w:0,l:0,t:0});const d=a.get(c),u=Sn(o);d.p++,u==="W"?d.w++:u==="L"?d.l++:u==="T"&&d.t++});const i=Array.from(a.values()).sort((o,l)=>l.p-o.p);s=i.length?i.map(o=>{const l=o.w+o.l+o.t?Math.round(o.w/(o.w+o.l+o.t)*100):0;return`<div class="listRowItem"><div><strong style="font-size:0.88rem;">vs ${h(o.opp)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${o.p}P · ${o.w}W · ${o.l}L</span></div><span class="tagChip num">${l}%</span></div>`}).join(""):'<p class="sectionSub">No opponent history yet.</p>'}else{const a=new Map,i=l=>{const c=l.toUpperCase();return a.has(c)||a.set(c,{name:l,p:0,w:0,l:0,t:0,pts:0}),a.get(c)};r.forEach(l=>{const c=Sn(l);if(!c)return;const d=i("Rehan Dominators"),u=i(String(l.opponent||"Opponent").trim());d.p++,u.p++,c==="W"?(d.w++,d.pts+=2,u.l++):c==="L"?(d.l++,u.w++,u.pts+=2):(d.t++,u.t++,d.pts++,u.pts++)});const o=Array.from(a.values()).sort((l,c)=>c.pts-l.pts||c.w-l.w);s=o.length?o.map((l,c)=>`<div class="listRowItem"><div><strong style="font-size:0.88rem;">${c+1}. ${h(l.name)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${l.p}P · ${l.w}W · ${l.l}L · ${l.t}T</span></div><span class="tagChip num">${l.pts} pts</span></div>`).join(""):'<p class="sectionSub">Completed matches build the points table automatically.</p>'}return`
    <article class="surfaceCard suiteCard" style="margin-top:12px;">
      <span class="sectionKicker">Season Analytics</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Leaderboards, Head-to-Head &amp; Points</h3>
      <div class="filterRow filterRowAuto" style="margin-bottom:12px;">
        ${[["leaderboards","Leaders"],["h2h","H2H"],["points","Points"]].map(([a,i])=>`<button type="button" class="segTab ${vt.recordsTab===a?"active":""}" data-suite-rtab="${a}">${i}</button>`).join("")}
      </div>
      ${s}
    </article>
  `}async function hi({kicker:t,title:e,subtitle:n,highlight:r,logoPath:s,fileName:a,showToast:i}){const o=document.createElement("canvas");o.width=1080,o.height=1350;const l=o.getContext("2d"),c=l.createLinearGradient(0,0,1080,1350);c.addColorStop(0,"#090D16"),c.addColorStop(.55,"#1B0E17"),c.addColorStop(1,"#4A0D18"),l.fillStyle=c,l.fillRect(0,0,1080,1350),l.strokeStyle="rgba(251, 191, 36, 0.55)",l.lineWidth=6,l.strokeRect(44,44,992,1262),await new Promise(f=>{const m=new Image;m.crossOrigin="anonymous",m.onload=()=>{l.drawImage(m,390,104,300,300),f()},m.onerror=f,m.src=s||"assets/rdm-logo.png"}),l.textAlign="center",l.fillStyle="#FBBF24",l.font='700 30px "Outfit", sans-serif',l.fillText(String(t).toUpperCase(),540,470),l.fillStyle="#FFFFFF",l.font='800 66px "Outfit", sans-serif',l.fillText(String(e).slice(0,26),540,580),l.fillStyle="#FCA5A5",l.font='700 34px "Plus Jakarta Sans", sans-serif',l.fillText(String(n).slice(0,40),540,650),l.fillStyle="rgba(255,255,255,0.1)",l.fillRect(140,720,800,150),l.fillStyle="#FFFFFF",l.font='700 36px "Plus Jakarta Sans", sans-serif',l.fillText(String(r).slice(0,38),540,806);try{l.fillStyle="#FFFFFF",l.fillRect(468,1020,144,144),Br(l,"https://rehandominatorsmahuawan.github.io/",478,1030,124,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}l.fillStyle="#E2E8F0",l.font='700 24px "Plus Jakarta Sans", sans-serif',l.fillText("REHAN DOMINATORS MAHUAWAN",540,1218);const d=await new Promise(f=>{try{o.toBlob(f,"image/png")}catch{f(null)}});if(d&&typeof File=="function"&&navigator.share&&navigator.canShare)try{const f=new File([d],a,{type:"image/png"});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:e}),i==null||i("Poster shared!");return}}catch(f){if((f==null?void 0:f.name)==="AbortError")return}const u=d?URL.createObjectURL(d):o.toDataURL("image/png"),p=document.createElement("a");p.href=u,p.download=a,document.body.appendChild(p),p.click(),p.remove(),d&&setTimeout(()=>URL.revokeObjectURL(u),5e3),i==null||i("Poster saved!")}function Qc({state:t,logoPath:e,showToast:n,rerender:r}){document.querySelectorAll("[data-suite-mtab]").forEach(s=>s.addEventListener("click",()=>{vt.matchTab=s.dataset.suiteMtab,r()})),document.querySelectorAll("[data-suite-comm]").forEach(s=>s.addEventListener("click",()=>{vt.commFilter=s.dataset.suiteComm,r()})),document.querySelectorAll("[data-suite-rtab]").forEach(s=>s.addEventListener("click",()=>{vt.recordsTab=s.dataset.suiteRtab,r()})),document.querySelectorAll("[data-suite-cal]").forEach(s=>s.addEventListener("click",()=>{vt.calMonth+=Number(s.dataset.suiteCal||0),vt.calMonth<0&&(vt.calMonth=11,vt.calYear--),vt.calMonth>11&&(vt.calMonth=0,vt.calYear++),r()})),document.querySelectorAll("[data-suite-day]").forEach(s=>s.addEventListener("click",()=>{const a=s.dataset.suiteDay;vt.calSelected=vt.calSelected===a?"":a,r()})),document.querySelectorAll("[data-suite-motm]").forEach(s=>s.addEventListener("click",()=>{const a=(t.matches||[]).filter(i=>String(i.potm||"").trim())[Number(s.dataset.suiteMotm)];a&&hi({kicker:"Player of the Match",title:a.potm,subtitle:`RDM vs ${a.opponent||"Opponent"}`,highlight:a.result||`${a.ourScore||"—"} vs ${a.oppScore||"—"}`,logoPath:e,fileName:`RDM-MOTM-${String(a.potm).replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})})),document.querySelectorAll("[data-suite-champ]").forEach(s=>s.addEventListener("click",()=>{const a=(t.honours||[])[Number(s.dataset.suiteChamp)];a&&hi({kicker:"Champions · Official Honour",title:a.title||a.tournament||"Champions",subtitle:`Season ${a.year||""}`,highlight:a.detail||"Trophy Winners",logoPath:e,fileName:`RDM-Champion-${String(a.year||"Poster").replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})}))}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Qe;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(Qe||(Qe={}));class Jr extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const Zc=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},td=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},s=()=>e!==null?e.name:Zc(t),a=()=>s()!=="web",i=u=>{const p=c.get(u);return!!(p!=null&&p.platforms.has(s())||o(u))},o=u=>{var p;return(p=n.PluginHeaders)===null||p===void 0?void 0:p.find(f=>f.name===u)},l=u=>t.console.error(u),c=new Map,d=(u,p={})=>{const f=c.get(u);if(f)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),f.proxy;const m=s(),g=o(u);let y;const v=async()=>(!y&&m in p?y=typeof p[m]=="function"?y=await p[m]():y=p[m]:e!==null&&!y&&"web"in p&&(y=typeof p.web=="function"?y=await p.web():y=p.web),y),S=(_,R)=>{var I,H;if(g){const C=g==null?void 0:g.methods.find(D=>R===D.name);if(C)return C.rtype==="promise"?D=>n.nativePromise(u,R.toString(),D):(D,Q)=>n.nativeCallback(u,R.toString(),D,Q);if(_)return(I=_[R])===null||I===void 0?void 0:I.bind(_)}else{if(_)return(H=_[R])===null||H===void 0?void 0:H.bind(_);throw new Jr(`"${u}" plugin is not implemented on ${m}`,Qe.Unimplemented)}},w=_=>{let R;const I=(...H)=>{const C=v().then(D=>{const Q=S(D,_);if(Q){const T=Q(...H);return R=T==null?void 0:T.remove,T}else throw new Jr(`"${u}.${_}()" is not implemented on ${m}`,Qe.Unimplemented)});return _==="addListener"&&(C.remove=async()=>R()),C};return I.toString=()=>`${_.toString()}() { [capacitor code] }`,Object.defineProperty(I,"name",{value:_,writable:!1,configurable:!1}),I},A=w("addListener"),P=w("removeListener"),E=(_,R)=>{const I=A({eventName:_},R).then(D=>D),H=async()=>{const D=await I;await P({eventName:_,callbackId:D})},C=new Promise(D=>I.then(()=>D({remove:H})));return C.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},C},O=new Proxy({},{get(_,R){switch(R){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return g?E:A;case"removeListener":return P;default:return w(R)}}});return r[u]=O,c.set(u,{name:u,proxy:O,platforms:new Set([...Object.keys(p),...g?[m]:[]])}),O};return n.convertFileSrc||(n.convertFileSrc=u=>u),n.getPlatform=s,n.handleError=l,n.isNativePlatform=a,n.isPluginAvailable=i,n.registerPlugin=d,n.Exception=Jr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},ed=t=>t.Capacitor=td(t),Bt=ed(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),be=Bt.registerPlugin;class as{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const a=this.windowListeners[e];a&&!a.registered&&this.addWindowListener(a),r&&this.sendRetainedArgumentsForEvent(e);const i=async()=>this.removeListener(e,n);return Promise.resolve({remove:i})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const s=this.listeners[e];if(!s){if(r){let a=this.retainedEventArguments[e];a||(a=[]),a.push(n),this.retainedEventArguments[e]=a}return}s.forEach(a=>a(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new Bt.Exception(e,Qe.Unimplemented)}unavailable(e="not available"){return new Bt.Exception(e,Qe.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const s=r.indexOf(n);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const mi=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),bi=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class nd extends as{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[s,a]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=bi(s).trim(),a=bi(a).trim(),n[s]=a}),n}async setCookie(e){try{const n=mi(e.key),r=mi(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",a=(e.path||"/").replace("path=",""),i=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${s}; path=${a}; ${i};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}be("CapacitorCookies",{web:()=>new nd});const rd=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const s=r.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},r.onerror=s=>n(s),r.readAsDataURL(t)}),ad=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(s=>s.toLocaleLowerCase()).reduce((s,a,i)=>(s[a]=t[e[i]],s),{})},sd=(t,e=!0)=>t?Object.entries(t).reduce((r,s)=>{const[a,i]=s;let o,l;return Array.isArray(i)?(l="",i.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${a}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(i):i,l=`${a}=${o}`),`${r}&${l}`},"").substr(1):null,id=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),s=ad(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(s.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[i,o]of Object.entries(t.data||{}))a.set(i,o);n.body=a.toString()}else if(s.includes("multipart/form-data")||t.data instanceof FormData){const a=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{a.append(l,o)});else for(const o of Object.keys(t.data))a.append(o,t.data[o]);n.body=a;const i=new Headers(n.headers);i.delete("content-type"),n.headers=i}else(s.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class od extends as{async request(e){const n=id(e,e.webFetchExtra),r=sd(e.params,e.shouldEncodeUrlParams),s=r?`${e.url}?${r}`:e.url,a=await fetch(s,n),i=a.headers.get("content-type")||"";let{responseType:o="text"}=a.ok?e:{};i.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await a.blob(),l=await rd(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const d={};return a.headers.forEach((u,p)=>{d[p]=u}),{data:l,headers:d,status:a.status,url:a.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}be("CapacitorHttp",{web:()=>new od});var yi;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(yi||(yi={}));var gi;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(gi||(gi={}));class ld extends as{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}be("SystemBars",{web:()=>new ld});const cd="modulepreload",dd=function(t,e){return new URL(t,e).href},vi={},ss=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){let i=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=i(n.map(d=>{if(d=dd(d,r),d in vi)return;vi[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(!!r)for(let g=o.length-1;g>=0;g--){const y=o[g];if(y.href===d&&(!u||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${p}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":cd,u||(m.as="script"),m.crossOrigin="",m.href=d,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((g,y)=>{m.addEventListener("load",g),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return s.then(i=>{for(const o of i||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},is=be("App",{web:()=>ss(()=>import("./web-Bv08oUZ5.js"),[],import.meta.url).then(t=>new t.AppWeb)});var ur;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(ur||(ur={}));var wi;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(wi||(wi={}));const Qr=be("StatusBar"),ud=be("SplashScreen",{web:()=>ss(()=>import("./web-Chq_L8VB.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var Si;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Si||(Si={}));var ki;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(ki||(ki={}));const $i=be("Keyboard"),vo=be("Browser",{web:()=>ss(()=>import("./web-C8RZgERN.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),gt=Bt.isNativePlatform()?be("RdmUpdater"):null;let Ai=!1,Ve=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),Ve=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function At(){return Bt.isNativePlatform()&&Bt.getPlatform()==="android"}function Le(){return Bt.isNativePlatform()}function pd(){return!Bt.isNativePlatform()&&!!Ve}async function fd(){if(!Ve)return!1;try{await Ve.prompt();const t=await Ve.userChoice;if((t==null?void 0:t.outcome)==="accepted")return Ve=null,!0}catch{}return!1}async function wo(t="crimson"){const e=ho(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Bt.isNativePlatform())try{await Qr.setOverlaysWebView({overlay:!1}),await Qr.setBackgroundColor({color:n}),await Qr.setStyle({style:e.dark?ur.Dark:ur.Light})}catch{}}async function hd(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await wo(e),Bt.isNativePlatform()){try{$i.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),$i.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!Ai&&typeof t=="function"){Ai=!0;try{is.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function Zn(){if(Bt.isNativePlatform())try{await ud.hide({fadeOutDuration:220})}catch{}}async function md(){if(Bt.isNativePlatform())try{await is.exitApp()}catch{}}async function Ze(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Bt.isNativePlatform())try{return await vo.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function So(){if(!At()||!gt)return null;try{return await gt.getVersionInfo()}catch{return null}}async function bd(){if(!At()||!gt)return!1;try{const t=await gt.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function os(){if(!At()||!gt)return!1;try{const t=await gt.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function yd(t){if(!At()||!gt)return{updated:!1};try{return await gt.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function gd(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!At()||!gt)throw new Error("Native APK updater is only available inside the Android app.");return await gt.downloadAndInstallApk({url:e})}function vd(t){if(!At()||!gt||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=gt.addListener("apkDownloadProgress",s=>{n||t(s||{})});Promise.resolve(r).then(s=>{var a;if(n)try{(a=s==null?void 0:s.remove)==null||a.call(s)}catch{}else e=s}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function wd(t){if(!Bt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=is.addListener("appStateChange",({isActive:s})=>{s&&!n&&t()});Promise.resolve(r).then(s=>{var a;if(n)try{(a=s==null?void 0:s.remove)==null||a.call(s)}catch{}else e=s}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function ko(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(At()&&gt)return await gt.downloadAndInstallApk({url:e});if(Bt.isNativePlatform())try{return await vo.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Sd(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function kd(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),s=r?r[1]:e,a=atob(n[1]),i=new Uint8Array(a.length);for(let o=0;o<a.length;o++)i[o]=a.charCodeAt(o);return new Blob([i],{type:s})}catch{return null}}async function $o({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var d;const s=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),a=t||(e?await Sd(e):""),i=e||(a?kd(a):null);if(At()&&gt&&a)try{const u=await gt.saveImageToGallery({dataUrl:a,fileName:s});if(u!=null&&u.saved)return{ok:!0,method:u.shared?"share":"gallery",fileName:u.fileName||s}}catch{}if(typeof window<"u"&&((d=window.RdmAndroidBridge)!=null&&d.saveImageToGallery)&&a)try{if(window.RdmAndroidBridge.saveImageToGallery(a,s))return{ok:!0,method:"gallery",fileName:s}}catch{}if(i&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const u=new File([i],s,{type:i.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[u]}))return await navigator.share({files:[u],title:s,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:s}}catch(u){if(u&&u.name==="AbortError")return{ok:!1,method:"cancelled",fileName:s}}if(Bt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:a,blob:i,fileName:s,playerId:String(r||"").trim()};let o=a||"",l=!1;if(i&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(o=URL.createObjectURL(i),l=!0),!o)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=o,c.download=s,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},1e4),{ok:!0,method:"downloads",fileName:s}}async function An(){if(At()&&gt)try{const e=await gt.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function wa(){if(At()&&gt)try{return await gt.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await An()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await An()}async function Ao(){if(At()&&gt)try{const t=await gt.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function $d({title:t,body:e,tag:n="updates",id:r}){var i;const s=String(t||"Rehan Dominators Mahuawan"),a=String(e||"New update available in RDM Official.");if(At()&&gt)try{const o=await gt.showNotification({title:s,body:a,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((i=navigator.serviceWorker)!=null&&i.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(s,{body:a,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(s,{body:a,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function Po(){if(!At()||!gt)return!1;try{const t=await gt.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}async function Ad(){if(!At()||!gt)return!1;try{const t=await gt.getBiometricStatus();return!!(t!=null&&t.available)}catch{return!1}}async function Pd({title:t="Unlock RDM Profile Editing",subtitle:e="Verify with fingerprint, face, or device lock"}={}){if(!At()||!gt)throw new Error("Biometric unlock requires the native Android APK.");const n=await gt.authenticateBiometric({title:t,subtitle:e});return!!(n!=null&&n.verified)}const Pn=uo;function Sa(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function xn(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function xd(t,e){const n=String(t||"").trim()||"0.0.0",r=xn(e);return`rdm-dismiss-update-${n}-${r}`}function Md(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=xn(n),s=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),a=String(s||"").trim();if(!r&&!a)return null;const i=String(e.versionName||kt.versionName).trim(),o=xn(e.versionCode)||kt.versionCode;return{versionCode:r||o,versionName:a||i,apkDownloadUrl:Sa(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||q.apkDownloadUrl),apkReleasesUrl:Sa(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||q.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function _d({metadataUrl:t=Pn,isNative:e=Le(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:s=Date.now()}={}){const a=Sa(t,Pn),i=c=>`${c}${c.includes("?")?"&":"?"}t=${s}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(i("./metadata.json")),o.push(i(a)),[...new Set(o)]}async function xo({metadataUrl:t=Pn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=Le(),fallback:s=kt}={}){if(typeof e!="function")return null;const a=_d({metadataUrl:t,isNative:r}),i=typeof AbortController<"u"?new AbortController:null,o=i?setTimeout(()=>i.abort(),n):null;try{for(const l of a)try{const c=await e(l,{cache:"no-store",signal:i==null?void 0:i.signal});if(!c||!c.ok)continue;const d=await c.json(),u=Md(d,s);if(u)return{...u,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Mo({installedVersionCode:t=kt.versionCode,installedVersionName:e=kt.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const s=Number(t)||0,a=Number(n)||0;if(a>0&&s>0){if(a>s)return!0;if(a<s)return!1}return r&&e?ya(e,r)<0:!1}async function Ed({metadataUrl:t=Pn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=So,installedFallback:s=kt,isNative:a=Le()}={}){const i=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=xn(i==null?void 0:i.versionCode)||xn(s==null?void 0:s.versionCode)||kt.versionCode,l=String((i==null?void 0:i.versionName)||(s==null?void 0:s.versionName)||kt.versionName).trim(),c=await xo({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:a,fallback:{versionCode:o,versionName:l,apkDownloadUrl:q.apkDownloadUrl,apkReleasesUrl:q.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Mo({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Pn}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:q.apkDownloadUrl,releasesUrl:q.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Cd(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=xd(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function Rd({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...s}={}){const a=t||await Ed(s);return!a||!a.hasUpdate?{prompted:!1,result:a}:!e&&!a.forceUpdate&&Cd(a,r)?{prompted:!1,dismissed:!0,result:a}:typeof n=="function"?(await n(a),{prompted:!0,result:a}):{prompted:!1,result:a}}const Ir="rdm_apk_player_edit_pin_v1_",pr="rdm_apk_player_pin_attempts_v1_",ls=900*1e3,Pi=5,xi=60*1e3,$e=new Map;function Kt(t){return String(t||"").trim().toUpperCase()}function fr(t){return String(t??"").replace(/\D+/g,"").slice(0,4)}function Dr(t){return/^\d{4}$/.test(String(t??""))}function Td(t){function e(u,p){return u>>>p|u<<32-p}const n=Math.pow,r=n(2,32);let s="";const a=[],i=t.length*8,o=[],l=[];let c=0;const d={};for(let u=2;c<64;u++)if(!d[u]){for(let p=0;p<313;p+=u)d[p]=u;o[c]=n(u,.5)*r|0,l[c++]=n(u,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let u=0;u<t.length;u++){const p=t.charCodeAt(u);a[u>>2]|=p<<(3-u)%4*8}a[a.length]=i/r|0,a[a.length]=i;for(let u=0;u<a.length;){const p=a.slice(u,u+=16),f=o.slice(0);for(let m=0;m<64;m++){const g=p[m-15],y=p[m-2],v=o[0],S=o[4],w=o[7]+(e(S,6)^e(S,11)^e(S,25))+(S&o[5]^~S&o[6])+l[m]+(p[m]=m<16?p[m]:p[m-16]+(e(g,7)^e(g,18)^g>>>3)+p[m-7]+(e(y,17)^e(y,19)^y>>>10)|0),A=(e(v,2)^e(v,13)^e(v,22))+(v&o[1]^v&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+w|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=w+A|0}for(let m=0;m<8;m++)o[m]=o[m]+f[m]|0}for(let u=0;u<8;u++)for(let p=3;p+1;p--){const f=o[u]>>p*8&255;s+=(f<16?0:"")+f.toString(16)}return s}async function Nd(t){var r,s;const e=String(t??"");try{if((s=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&s.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return Td(n)}function Ld(t=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const r=new Uint8Array(t);return globalThis.crypto.getRandomValues(r),Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")}}catch{}let e="";for(let r=0;r<t;r++)e+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return e}function Mn(t){const e=Kt(t);if(!e)return null;try{const n=localStorage.getItem(Ir+e);if(!n)return null;const r=JSON.parse(n);if(r&&typeof r.salt=="string"&&typeof r.hash=="string"&&r.hash.length===64)return r}catch{}return null}function _o(t){const e=Kt(t);if(!e)return{count:0,lockUntil:0};try{const n=localStorage.getItem(pr+e);if(n){const r=JSON.parse(n);return{count:Number(r==null?void 0:r.count)||0,lockUntil:Number(r==null?void 0:r.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function Ke(t,e,n){const r=Kt(t);if(r)try{e<=0&&n<=0?localStorage.removeItem(pr+r):localStorage.setItem(pr+r,JSON.stringify({count:e,lockUntil:n}))}catch{}}async function Eo(t,e,n){const r=Kt(t);return Nd(`rdm-edit-pin-v1:${r}:${e}:${n}`)}function cs(t){return!!Mn(t)}function ds(t){const e=Kt(t);if(!e)return!1;if(!cs(e))return!0;const n=$e.get(e);return n?Date.now()>n.expiresAt?($e.delete(e),!1):!0:!1}function Bd(t){const e=Kt(t);return e?cs(e)&&!ds(e):!1}function Id(t){const e=Kt(t);e&&$e.delete(e)}function Co(){$e.clear()}function ka(t){const n=_o(t).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}function Dd(t,e){const n=String(t||"").trim(),r=String(e||"").trim();return!n||r.length!==64?"":`epin1:${n}:${r}`}function Od(t){const e=String(t||"").trim();if(!e.startsWith("epin1:"))return null;const n=e.split(":");if(n.length!==3)return null;const r=n[1],s=n[2];return!r||!/^[a-f0-9]{64}$/i.test(s)?null:{v:1,salt:r,hash:s.toLowerCase(),cloudSync:!0}}function Fd(t){const e=Mn(t);return e?e.cloudSync!==!1:!0}function Ud(t,e){const n=Kt(t);if(!n||e===void 0||e===null)return;const r=String(e).trim();if(r.startsWith("epin1:")){const s=Od(r);if(!s)return;const a=Mn(n);if(!a||a.hash!==s.hash||a.salt!==s.salt)try{localStorage.setItem(Ir+n,JSON.stringify({v:1,salt:s.salt,hash:s.hash,cloudSync:!0,updatedMs:Date.now()})),Ke(n,0,0)}catch{}}else if(r===""){const s=Mn(n);s&&s.cloudSync===!0&&Ro(n)}}function qd(t){const e=Kt(t);return e?(Ke(e,0,0),$e.set(e,{expiresAt:Date.now()+ls}),!0):!1}async function Hd(t,e,{cloudSync:n=!0}={}){const r=Kt(t),s=String(e??"").trim();if(!r)throw new Error("PLAYER_ID_REQUIRED");if(!Dr(s))throw new Error("INVALID_PIN_FORMAT");const a=Ld(16),i=await Eo(r,a,s);return localStorage.setItem(Ir+r,JSON.stringify({v:1,salt:a,hash:i,cloudSync:!!n,updatedMs:Date.now()})),Ke(r,0,0),$e.set(r,{expiresAt:Date.now()+ls}),n?Dd(a,i):""}function Ro(t){const e=Kt(t);if(e){try{localStorage.removeItem(Ir+e),localStorage.removeItem(pr+e)}catch{}$e.delete(e)}}async function Wd(t,e){const n=Kt(t),r=Mn(n);if(!r)return{ok:!0,skipped:!0};const s=ka(n);if(s>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:s};const a=String(e??"").trim();if(!Dr(a))return{ok:!1,code:"INVALID_FORMAT"};if(await Eo(n,r.salt,a)===r.hash)return Ke(n,0,0),$e.set(n,{expiresAt:Date.now()+ls}),{ok:!0};const o=_o(n),l=o.lockUntil>0&&Date.now()>=o.lockUntil?1:o.count+1;if(l>=Pi){const c=Date.now()+xi;return Ke(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(xi/1e3)}}return Ke(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,Pi-l)}}const Vd="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",$a="rdm_apk_admin_unlocked_v1",Aa="rdm_apk_player_unlocked_v1",us={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function jd(t){function e(u,p){return u>>>p|u<<32-p}const n=Math.pow,r=n(2,32);let s="";const a=[],i=t.length*8,o=[],l=[];let c=0;const d={};for(let u=2;c<64;u++)if(!d[u]){for(let p=0;p<313;p+=u)d[p]=u;o[c]=n(u,.5)*r|0,l[c++]=n(u,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let u=0;u<t.length;u++){const p=t.charCodeAt(u);a[u>>2]|=p<<(3-u)%4*8}a[a.length]=i/r|0,a[a.length]=i;for(let u=0;u<a.length;){const p=a.slice(u,u+=16),f=o.slice(0);for(let m=0;m<64;m++){const g=p[m-15],y=p[m-2],v=o[0],S=o[4],w=o[7]+(e(S,6)^e(S,11)^e(S,25))+(S&o[5]^~S&o[6])+l[m]+(p[m]=m<16?p[m]:p[m-16]+(e(g,7)^e(g,18)^g>>>3)+p[m-7]+(e(y,17)^e(y,19)^y>>>10)|0),A=(e(v,2)^e(v,13)^e(v,22))+(v&o[1]^v&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+w|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=w+A|0}for(let m=0;m<8;m++)o[m]=o[m]+f[m]|0}for(let u=0;u<8;u++)for(let p=3;p+1;p--){const f=o[u]>>p*8&255;s+=(f<16?0:"")+f.toString(16)}return s}async function _n(t){var r,s;const e=String(t??"");try{if((s=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&s.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return jd(n)}function Gd(){try{return localStorage.getItem($a)==="1"}catch{return!1}}function ps(t){try{t?localStorage.setItem($a,"1"):localStorage.removeItem($a)}catch{}}function zd(){try{const t=String(localStorage.getItem(Aa)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(us,t)?t:null}catch{return null}}function Wn(t){try{t?localStorage.setItem(Aa,String(t).trim().toUpperCase()):localStorage.removeItem(Aa)}catch{}}function ye(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function Dt(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function fs(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const Kd=/\s*\[\[RDM_BEST\]\]\s*/g,Xd=/\s*\[\[RDM_STATS_SYNCED\]\]\s*/g,Yd={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function hs(t){return String(t??"").replace(Kd," ").replace(Xd," ").replace(/[ \t]+\n/g,`
`).trim()}function To(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function wt(t,e,{includeTimestamp:n=!0}={}){const r=To(e);if(t==="Matches"){const i=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES",o=r.statsSynced===!0||typeof r.note=="string"&&/\[\[RDM_STATS_SYNCED\]\]/.test(r.note);if("isBestMatch"in r||"bestMatch"in r||"statsSynced"in r||typeof r.note=="string"&&(/\[\[RDM_BEST\]\]/.test(r.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(r.note))){let c=hs(r.note||"");i&&(c=`${c}${c?" ":""}[[RDM_BEST]]`),o&&(c=`${c}${c?" ":""}[[RDM_STATS_SYNCED]]`),r.note=c.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,delete r.statsSynced,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const i=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(i)?i:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const s=Yd[t],a={};if(Array.isArray(s))for(const i of s)i in r&&r[i]!==void 0&&r[i]!==null&&(a[i]=r[i]);else Object.assign(a,r);return n&&!("updatedAt"in a)&&(a.updatedAt=fs()),a}function It(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function ge(t){if(It(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Lt=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&(/\[\[RDM_BEST\]\]/.test(n.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(n.note))&&(/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(n.note)&&(n.statsSynced=!0),n.note=hs(n.note)),n},b={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Gd(),apkPlayerId:zd(),user:null,account:null,role:"guest",playerId:null,brandLogo:q.logoPath,apkDownloadUrl:q.apkDownloadUrl,apkReleasesUrl:q.apkReleasesUrl,appVersion:kt.versionName,appVersionCode:kt.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:ce.map(t=>({...t})),matches:[],news:[],updates:[],honours:Un.map(t=>({...t})),gallery:[],socials:qn.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function En(){return!!(b.user&&b.account&&b.account.active===!0&&b.account.role==="admin"&&b.role==="admin")}function Pt(){return!!(En()||b.apkAdminUnlocked)}function Or(t=""){return!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId)?!1:t?b.playerId===t:!0}function fe(){return Or()?b.playerId:b.apkPlayerId?b.apkPlayerId:null}function Be(t=""){const e=fe();return e?t?e===t:!0:!1}function No(){const t=fe();return t&&b.players.find(e=>e.id===t)||null}function Jd(t,e,n){const r=new Map(ce.map((l,c)=>[l.id,c+1])),s=new Map(ce.map(l=>[l.id,l])),a=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let i;return t.length>0?(i=t.map(l=>{if("pass"in l)try{Ud(l.id,l.pass)}catch{}const c=s.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:ze(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:a(l),_docId:l._docId||l.id}}),ce.forEach(l=>{i.some(c=>c.id===l.id)||i.push({...l,_teamUpdatedMs:0})})):i=ce.map(l=>({...l,_teamUpdatedMs:0})),i.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const d=a(l)-a(c);if(d!==0)return d;const u=n&&l._docId===n?1:0,p=n&&c._docId===n?1:0;return u-p}).forEach(l=>{const c=i.find(f=>f.id===l.playerId);if(!c)return;const d=a(l),u=Number(c._teamUpdatedMs||0);d===0||u===0||d>=u?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=ze(l.image)?"":String(l.image))):!c.image&&l.image&&!ze(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),i.forEach(l=>{const c=ga[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),i.filter(l=>l.active!==!1)}let ms=[],bs=[],He=[];function Pa(){var e,n;const t=((n=(e=ye())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";b.players=Jd(ms,bs,t)}function Qd(t){const e=Dt();if(!e)return()=>{};He.forEach(a=>{try{a()}catch{}}),He=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{b.ready=!0,t()},50))},s=(a,i)=>{try{const o=e.collection(a).onSnapshot(l=>{i(l.docs.map(Lt)),r()},()=>{});He.push(o)}catch{}};s("TeamPlayers",a=>{ms=a,Pa()}),s("PlayerProfiles",a=>{bs=a,Pa()}),s("Matches",a=>{if(b.matches=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),s("News",a=>{b.news=a.sort((i,o)=>(o.pinned?1:0)-(i.pinned?1:0)||(o.createdMs||0)-(i.createdMs||0))}),s("Honours",a=>{b.honours=a.length?a.sort((i,o)=>(i.order||999)-(o.order||999)):Un.map(i=>({...i}))}),s("Gallery",a=>{b.gallery=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Socials",a=>{b.socials=a.length?a.sort((i,o)=>(i.order||999)-(o.order||999)):qn.map(i=>({...i}))}),s("PlayerStats",a=>{b.stats=a}),s("Achievements",a=>{b.achievements=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Availability",a=>{b.availability=a}),s("PlayingXI",a=>{b.lineups=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("TeamRecords",a=>{b.records=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Tournaments",a=>{b.tournaments=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Opponents",a=>{b.opponents=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Updates",a=>{b.updates=a.filter(i=>i._docId!=="_news_updates_swap_v1").sort((i,o)=>(o.pinned?1:0)-(i.pinned?1:0)||(o.createdMs||0)-(i.createdMs||0))});try{const a=e.collection("BrandSettings").doc("main").onSnapshot(i=>{i.exists&&(Oo(i.data()||{}),r())},()=>{});He.push(a)}catch{}return()=>{clearTimeout(n),He.forEach(a=>{try{a()}catch{}}),He=[]}}async function Tt(){const t=Dt();if(!t)return b.loadError="Firebase is unavailable. Check your internet connection and retry.",b.ready=!0,!1;b.loadingData=!0,b.loadError="";try{const[e,n,r,s,a,i,o,l,c,d,u,p,f,m,g]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);ms=e.docs.map(Lt),bs=o.docs.map(Lt),Pa(),b.matches=n.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.news=r.docs.map(Lt).sort((y,v)=>(v.pinned?1:0)-(y.pinned?1:0)||(v.createdMs||0)-(y.createdMs||0)),b.honours=s.empty?Un.map(y=>({...y})):s.docs.map(Lt).sort((y,v)=>(y.order||999)-(v.order||999)),b.gallery=a.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.socials=i.empty?qn.map(y=>({...y})):i.docs.map(Lt).sort((y,v)=>(y.order||999)-(v.order||999)),b.stats=l.docs.map(Lt),b.achievements=c.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.availability=d.docs.map(Lt),b.lineups=u.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.records=p.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.tournaments=f.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.opponents=m.docs.map(Lt).sort((y,v)=>(v.createdMs||0)-(y.createdMs||0)),b.updates=g.docs.filter(y=>y.id!=="_news_updates_swap_v1").map(Lt).sort((y,v)=>(v.pinned?1:0)-(y.pinned?1:0)||(v.createdMs||0)-(y.createdMs||0));try{const y=await t.collection("BrandSettings").doc("main").get();y.exists&&Oo(y.data()||{})}catch{b.brandLogo=q.logoPath}return b.ready=!0,!0}catch(e){return console.error("Team data load failed",e),b.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",b.ready=!0,!1}finally{b.loadingData=!1}}async function ys(t){var r,s,a,i;const e=ye(),n=Dt();if(!t||!n)return b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return b.user=t,b.account=l,b.role="admin",b.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(b.players.some(u=>u.id===c)||ce.some(u=>u.id===c))?(b.user=t,b.account=l,b.role="player",b.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function gs(t,e){const n=ye();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=po(t),s=String(e||"");if(!r||!s)throw new Error("EMAIL_PASSWORD_REQUIRED");const a=await n.signInWithEmailAndPassword(r,s),i=await ys(a.user);if(!i.ok){const o=new Error(i.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=i.reason,o}return await Tt(),i}async function Zd(t){const e=String(t||"");if(!e){const i=new Error("PASSWORD_REQUIRED");throw i.code="PASSWORD_REQUIRED",i}const n=await _n(e);if(!(n?n===Vd:!1)){const i=new Error("INVALID_ADMIN_PASSWORD");throw i.code="INVALID_ADMIN_PASSWORD",i}b.apkAdminUnlocked=!0,b.role="admin",ps(!0);let s=En();const a=ye();if(a&&!s)for(const i of Oc)try{const o=await a.signInWithEmailAndPassword(i,e),l=await ys(o.user);if(l.ok&&l.role==="admin"){s=!0;break}}catch{}try{await Tt()}catch{}return{ok:!0,role:"admin",cloudSynced:s}}async function tu(t,e){const n=String(t).trim().toUpperCase(),r=us[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const s=String(e||""),a=s.trim();if(!a){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const i=await _n(s),o=a!==s?await _n(a):i;if(!(i===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}b.apkPlayerId=n,Wn(n),Pt()||(b.role="player",b.playerId=n);try{await Tt()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:Or(n)}}async function eu(t,e){var o,l,c;const n=String(t||"").trim().toUpperCase(),r=String(e||""),s=r.trim();if(!n||!s)return!1;const a=us[n];if(a){const d=await _n(r),u=s!==r?await _n(s):d;if(d===a||u===a)return!0}const i=ye();if((o=i==null?void 0:i.currentUser)!=null&&o.email&&Or(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const d=window.firebase.auth.EmailAuthProvider.credential(i.currentUser.email,r);return await i.currentUser.reauthenticateWithCredential(d),!0}catch{return!1}return!1}async function nu(t,e){const n=await gs(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const s=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw s.code="NOT_PLAYER_ACCOUNT",s}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return b.apkPlayerId=n.playerId,Wn(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function ru(t,e){const n=await gs(t,e);if(n.role!=="admin"){await Bo();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return b.apkAdminUnlocked=!0,b.role="admin",ps(!0),n}async function au(t){const e=ye();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=po(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function Lo(){if(Co(),b.apkPlayerId=null,Wn(null),b.role==="player"||b.account&&b.account.role==="player"){const t=ye();if(t)try{await t.signOut()}catch{}b.user=null,b.account=null}b.apkAdminUnlocked?(b.role="admin",b.playerId=null):(b.role="guest",b.playerId=null)}async function Bo(){Co(),b.apkAdminUnlocked=!1,b.apkPlayerId=null,ps(!1),Wn(null);const t=ye();if(t)try{await t.signOut()}catch{}b.user=null,b.account=null,b.role="guest",b.playerId=null}function su(t){const e=ye();return e?e.onAuthStateChanged(async n=>{if(!n){if(b.user=null,b.account=null,b.apkAdminUnlocked){b.role="admin",b.playerId=null,b.authChecked=!0,t({role:"admin",verified:!0});return}if(b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,b.authChecked=!0,t({role:"player",playerId:b.apkPlayerId,verified:!0});return}b.role="guest",b.playerId=null,b.authChecked=!0,t({role:"guest",verified:!1});return}const r=await ys(n);if(b.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(b.apkPlayerId=r.playerId,Wn(r.playerId)),!r.ok&&b.apkAdminUnlocked){b.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,t({role:"player",playerId:b.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(b.authChecked=!0,b.apkAdminUnlocked?(b.role="admin",t({role:"admin",verified:!0})):b.apkPlayerId?(b.role="player",b.playerId=b.apkPlayerId,t({role:"player",playerId:b.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function vs(t){return t?Pt()||fe()===t?!0:!!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId===t):!1}const xa="rdm_apk_pending_sync_v1";let Zr=!1;function ws(){try{const t=JSON.parse(localStorage.getItem(xa)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function Io(t){try{!Array.isArray(t)||!t.length?localStorage.removeItem(xa):localStorage.setItem(xa,JSON.stringify(t.slice(-40)))}catch{}if(typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-sync-queue-changed"))}catch{}}function Ma(){return ws().length}function zt(t){const e=ws(),n=`${t.type}:${t.collection||""}:${t.docId||t.playerId||""}`,r=n&&!n.endsWith(":")?e.filter(s=>`${s.type}:${s.collection||""}:${s.docId||s.playerId||""}`!==n):e;r.push({...t,queuedAt:Date.now()}),Io(r)}async function hr(){var s,a;if(Zr)return{synced:0,remaining:Ma()};const t=Dt();if(!t||typeof navigator<"u"&&navigator.onLine===!1)return{synced:0,remaining:Ma()};const e=ws();if(!e.length)return{synced:0,remaining:0};Zr=!0;const n=[];let r=0;try{for(const i of e)try{if(i.type==="profile"&&i.playerId){const o=b.players.find(c=>c.id===i.playerId)||ce.find(c=>c.id===i.playerId),l=i.docId||(o==null?void 0:o._profileUid)||`profile_${i.playerId}`;await t.collection("PlayerProfiles").doc(l).set(wt("PlayerProfiles",i.payload),{merge:!0}),i.teamPatch&&await t.collection("TeamPlayers").doc(i.playerId).set(wt("TeamPlayers",i.teamPatch),{merge:!0}).catch(()=>{}),r++}else if(i.type==="availability"&&i.playerId)await t.collection("Availability").doc(i.playerId).set(wt("Availability",i.payload),{merge:!0}),r++;else if(i.type==="cloudPin"&&i.playerId)await t.collection("TeamPlayers").doc(i.playerId).set(wt("TeamPlayers",{id:i.playerId,pass:String(i.token||""),updatedMs:Date.now()}),{merge:!0}),r++;else if(i.type==="upsert"&&i.collection){const o=wt(i.collection,i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection(i.collection).doc(l).set(o,{merge:!0}):await t.collection(i.collection).add(wt(i.collection,{...i.payload,createdMs:((s=i.payload)==null?void 0:s.createdMs)||Date.now()})),r++}else if(i.type==="match"){const o=wt("Matches",i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection("Matches").doc(l).set(o,{merge:!0}):await t.collection("Matches").add(wt("Matches",{...i.payload,createdMs:((a=i.payload)==null?void 0:a.createdMs)||Date.now()})),r++}else i.type==="player"&&i.playerId&&(await t.collection("TeamPlayers").doc(i.playerId).set(wt("TeamPlayers",i.playerPayload),{merge:!0}),await t.collection("PlayerProfiles").doc(i.profileDocId||`profile_${i.playerId}`).set(wt("PlayerProfiles",i.profPayload),{merge:!0}),r++)}catch(o){It(o)||n.push(i)}Io(n),r>0&&await Tt().catch(()=>{})}finally{Zr=!1}return{synced:r,remaining:n.length}}typeof window<"u"&&!window.__rdmApkQueueOnlineBound&&(window.__rdmApkQueueOnlineBound=!0,window.addEventListener("online",()=>{hr().catch(()=>{})}));async function iu(t,e){const n=String(t||"").trim().toUpperCase();if(!n)return!1;const r=Dt();if(!r||typeof navigator<"u"&&navigator.onLine===!1)return zt({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0};try{return await r.collection("TeamPlayers").doc(n).set(wt("TeamPlayers",{id:n,pass:String(e||""),updatedMs:Date.now()}),{merge:!0}),!0}catch(s){return It(s)?!1:(zt({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0})}}async function un(t,e){const n=Dt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!vs(t))throw new Error("NOT_ALLOWED");const r=b.players.find(l=>l.id===t)||ce.find(l=>l.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const s=r._profileUid||`profile_${t}`,a=Array.isArray(e.socials)?e.socials.slice(0,3).map(l=>({name:String((l==null?void 0:l.name)||"").trim()||"Social",url:String((l==null?void 0:l.url)||"").trim()})):(r.socials||[]).slice(0,3),i={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:a,updatedMs:Date.now(),updatedAt:fs()};"image"in e&&(i.image=String(e.image||""));const o="jersey"in e||"image"in e?{id:t,jersey:i.jersey,updatedMs:i.updatedMs,..."image"in e?{image:i.image}:{}}:null;if(Object.assign(r,{jersey:i.jersey,nick:i.nick,bio:i.bio,socials:a,..."image"in e?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return zt({type:"profile",playerId:t,docId:s,payload:i,teamPatch:o}),{queued:!0};try{if(await n.collection("PlayerProfiles").doc(s).set(wt("PlayerProfiles",i),{merge:!0}),o)try{await n.collection("TeamPlayers").doc(t).set(wt("TeamPlayers",o),{merge:!0})}catch{}return await Tt(),!0}catch(l){if(!It(l))return zt({type:"profile",playerId:t,docId:s,payload:i,teamPatch:o}),{queued:!0};throw ge(l)}}async function Do(t,e){const n=Dt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!vs(t))throw new Error("NOT_ALLOWED");const s=b.availability.findIndex(a=>a.playerId===t);if(s>=0?b.availability[s]={...b.availability[s],status:r}:b.availability.push({playerId:t,status:r,_docId:t}),typeof navigator<"u"&&navigator.onLine===!1)return zt({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};try{return await n.collection("Availability").doc(t).set(wt("Availability",{playerId:t,status:r}),{merge:!0}),await Tt(),!0}catch(a){if(!It(a))return zt({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};throw ge(a)}}async function Mt(t,e,n){const r=Dt();if(!r||!Pt())throw new Error("ADMIN_REQUIRED");const s=wt(t,n),a=e&&!String(e).startsWith("loc_")?String(e):"";if(typeof navigator<"u"&&navigator.onLine===!1)return zt({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?Un:qn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==a){const{_docId:d,...u}=c;l.set(r.collection(t).doc(d),wt(t,u),{merge:!0})}}),await l.commit()}return a?await r.collection(t).doc(a).set(s,{merge:!0}):await r.collection(t).add(wt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Tt(),!0}catch(i){if(!It(i))return zt({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};throw ge(i)}}async function ta(t,e){const n=Dt();if(!n||!Pt())throw new Error("ADMIN_REQUIRED");const r=wt("Matches",e),s=t&&!String(t).startsWith("loc_")?String(t):"",a=i=>{const o={...e};typeof o.note=="string"&&(/\[\[RDM_BEST\]\]/.test(o.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(o.note))&&(/\[\[RDM_BEST\]\]/.test(o.note)&&(o.isBestMatch=!0,o.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(o.note)&&(o.statsSynced=!0),o.note=hs(o.note));const l=b.matches.findIndex(c=>c._docId===i||t&&c._docId===t);if(l>=0?b.matches[l]={...b.matches[l],...o,_docId:i}:b.matches.unshift({...o,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}};if(typeof navigator<"u"&&navigator.onLine===!1){const i=t||`loc_${Date.now()}`;return a(i),zt({type:"match",docId:s,payload:e}),i}try{let i=s;return s?await n.collection("Matches").doc(s).set(r,{merge:!0}):i=(await n.collection("Matches").add(wt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id,a(i),i}catch(i){if(!It(i)){const o=t||`loc_${Date.now()}`;return a(o),zt({type:"match",docId:s,payload:e}),o}throw ge(i)}}async function ou(t,e){const n=Dt();if(!n||!Pt())throw new Error("ADMIN_REQUIRED");const r=Date.now(),s=b.players.find(u=>u.id===t),a=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(s==null?void 0:s.socials)?s.socials.slice(0,3):[],i={id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},o=wt("TeamPlayers",i),l=(s==null?void 0:s._profileUid)||`profile_${t}`,c={playerId:t,name:o.name,role:o.role,detail:o.detail,jersey:o.jersey,nick:String(e.nick??(s==null?void 0:s.nick)??"").trim(),bio:String(e.bio??(s==null?void 0:s.bio)??"").trim(),socials:a,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},d=wt("PlayerProfiles",c);if(s&&Object.assign(s,{name:i.name,role:i.role,detail:i.detail,jersey:i.jersey,nick:c.nick,bio:c.bio,socials:a,..."image"in i?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return zt({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};try{return await n.collection("TeamPlayers").doc(t).set(o,{merge:!0}),await n.collection("PlayerProfiles").doc(l).set(d,{merge:!0}),await Tt(),!0}catch(u){if(!It(u))return zt({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};throw ge(u)}}async function lu(t){const e=Dt();if(!e||!Pt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=wt("BrandSettings",{appVersion:String(t.appVersion||q.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:b.appVersionCode||kt.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||q.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||q.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Tt()}catch(s){throw ge(s)}}function Oo(t){t&&(t.logo&&!ze(t.logo)&&(b.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(b.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(b.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(b.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(b.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(b.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(b.forceUpdate=!!t.forceUpdate))}async function cu(){const t=await So();return t&&(t.versionName||t.versionCode)&&(b.nativeVersionName=String(t.versionName||kt.versionName).trim(),b.nativeVersionCode=Number(t.versionCode)||kt.versionCode,b.otaBuild=Number(t.otaBuild)||0,b.otaVersion=String(t.otaVersion||""),b.canInstallPackages=!!t.canInstallPackages),t}function Cn(){var a;const t=b.nativeVersionName||kt.versionName,e=Number(b.nativeVersionCode)||kt.versionCode,n=[];(b.appVersion||b.appVersionCode)&&n.push({versionName:b.appVersion||t,versionCode:Number(b.appVersionCode)||e,apkDownloadUrl:b.apkDownloadUrl||q.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||q.apkReleasesUrl,notes:b.updateNotes||"",forceUpdate:!!b.forceUpdate}),b.remoteVersionInfo&&n.push(b.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:b.apkDownloadUrl||q.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||q.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(i=>{const o=String(i.versionName||"0.0.0").trim(),l=Number(i.versionCode)||0,c=ya(r.versionName,o)<0,d=ya(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(i.apkDownloadUrl||""))?String(i.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(i.apkReleasesUrl||""))?String(i.apkReleasesUrl).trim():r.apkReleasesUrl,notes:i.notes||r.notes,forceUpdate:!!(i.forceUpdate||r.forceUpdate)})}),{hasUpdate:Mo({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(b.otaBuild)||0,otaVersion:b.otaVersion||"",canInstallPackages:!!b.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((a=b.remoteVersionInfo)==null?void 0:a.source)||"metadata.json"}}async function du(){await cu().catch(()=>null);const t=await xo({isNative:Le()}).catch(()=>null);if(t)return b.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},Cn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!Le()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${Ic}?t=${Date.now()}`);for(const s of r)try{const a=await fetch(s,{cache:"no-store",signal:e==null?void 0:e.signal});if(!a.ok)continue;const i=await a.json();if(i&&(i.versionName||i.versionCode)){b.remoteVersionInfo={versionName:String(i.versionName||kt.versionName).trim(),versionCode:Number(i.versionCode)||kt.versionCode,apkDownloadUrl:String(i.apkDownloadUrl||q.apkDownloadUrl).trim(),apkReleasesUrl:String(i.apkReleasesUrl||q.apkReleasesUrl).trim(),notes:String(i.notes||""),forceUpdate:!!i.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),Cn()}async function _a(){const t=await yd(Dc).catch(()=>({updated:!1})),e=await du();return{otaResult:t,apkUpdate:e}}async function uu(t,e){const n=Dt();if(!n||!Pt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const s=t==="Honours"?Un:qn,a=n.batch();s.forEach(i=>{if(i._docId&&i._docId!==String(e)){const{_docId:o,...l}=i;a.set(n.collection(t).doc(o),To({...l,updatedAt:fs()}),{merge:!0})}}),await a.commit(),await Tt();return}await n.collection(t).doc(String(e)).delete(),await Tt()}catch(r){throw ge(r)}}async function pu(t){const e=Dt();if(!e||!Pt()||!t)throw new Error("ADMIN_REQUIRED");const n=ce.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(wt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Tt()}catch(r){throw ge(r)}}async function fu(t,e,n){const r=Dt();if(!r||!Pt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const s=await r.collection(t).where("pinned","==",!0).get();if(!s.empty){const a=r.batch();s.docs.forEach(i=>{i.id!==e&&a.set(i.ref,wt(t,{pinned:!1}),{merge:!0})}),await a.commit()}}await r.collection(t).doc(e).set(wt(t,{pinned:!!n}),{merge:!0}),await Tt()}catch(s){throw ge(s)}}function Ce(t,e=960,n=.74){return new Promise((r,s)=>{if(!t)return r("");const a=new FileReader;a.onerror=()=>s(new Error("READ_FAILED")),a.onload=()=>{const i=new Image;i.onerror=()=>s(new Error("IMAGE_INVALID")),i.onload=()=>{const o=Math.min(1,e/Math.max(i.width,i.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(i.width*o)),l.height=Math.max(1,Math.round(i.height*o)),l.getContext("2d").drawImage(i,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return s(new Error("IMAGE_TOO_LARGE"));r(c)},i.src=a.result},a.readAsDataURL(t)})}const Ea="__rdmPremiumSelectAttached";let or=null,ea=null,Ca=null,na=!1;function hu(t){Ca=typeof t=="function"?t:null}function ve(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ra(t){const e=String(t||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!e)return"RD";const n=e.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}function Fo(t,e){var o;const n=String(t||"").trim(),r=String((e==null?void 0:e.value)??""),s=((o=e==null?void 0:e.getAttribute)==null?void 0:o.call(e,"data-sub"))||"",a=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(a)return{title:a[1].trim(),sub:s||a[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(r)||/\bRDM\d+\b/i.test(n),initials:ra(a[1])};const i=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return i?{title:i[1].trim(),sub:s||i[2].trim(),isEntity:/\bRDM\d+\b/i.test(r),initials:ra(i[1])}:{title:n||"Select Option",sub:s,isEntity:/^RDM\d+$/i.test(r),initials:ra(n)}}function mu(t){const e=t.getAttribute("data-select-title");if(e)return e.trim();const n=t.getAttribute("aria-label");if(n)return n.trim();const r=t.closest("label");if(r){const s=r.querySelector(":scope > span, :scope > .proLabel");if(s!=null&&s.textContent)return s.textContent.replace(/\*/g,"").trim();const a=r.cloneNode(!0);a.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(o=>o.remove());const i=a.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(i)return i}if(t.id){const s=document.querySelector(`label[for="${CSS.escape(t.id)}"]`);if(s!=null&&s.textContent)return s.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function bu(t){var e;return(e=t==null?void 0:t.options)!=null&&e.length?t.selectedIndex>=0&&t.options[t.selectedIndex]?t.options[t.selectedIndex]:t.options[0]||null:null}function Ee(t){if(!t||!t._rdmTrigger)return;const e=t._rdmTrigger,n=t._rdmWrap,r=bu(t),s=r?r.textContent.trim():"Select…",a=Fo(s,r),i=e.querySelector(".rdmSelectTriggerValue"),o=e.querySelector(".rdmSelectTriggerMeta");i&&(i.textContent=a.title),o&&(a.sub?(o.textContent=a.sub,o.hidden=!1):(o.textContent="",o.hidden=!0));const l=!!t.disabled;e.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!t.hidden)}function pn(t=!0){if(!or)return;const{overlay:e,trigger:n,cleanup:r}=or;if(or=null,r==null||r(),e.classList.remove("is-open"),setTimeout(()=>e.remove(),180),t&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function aa(t){var g;if(!t||t.disabled||!((g=t.options)!=null&&g.length))return;pn(!1);const e=mu(t),n=Array.from(t.options),r=t.value,s=t.selectedIndex,a=n.length>=7||t.getAttribute("data-searchable")==="true",i=document.createElement("div");i.className="rdmSelectOverlay",i.setAttribute("role","presentation");const o=n.map((y,v)=>{const S=Fo(y.textContent,y),w=y.getAttribute("data-avatar")||(Ca?Ca(y.value,y):""),A=v===s||s<0&&y.value===r;return{idx:v,value:y.value,disabled:!!y.disabled,rawText:y.textContent.trim(),title:S.title,sub:S.sub,isEntity:S.isEntity||!!w,initials:S.initials,avatarUrl:w||"",selected:A}}),l=y=>y.length?y.map(v=>`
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
            ${v.avatarUrl?`<img src="${ve(v.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}
            <span>${ve(v.initials)}</span>
          </span>
        `:""}
        <span class="rdmSelectOptionText">
          <span class="rdmSelectOptionTitle">${ve(v.title)}</span>
          ${v.sub?`<span class="rdmSelectOptionSub">${ve(v.sub)}</span>`:""}
        </span>
        <span class="rdmSelectCheck" aria-hidden="true">
          ${v.selected?'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':""}
        </span>
      </button>
    `).join(""):'<div class="rdmSelectEmpty">No matching option found</div>';i.innerHTML=`
    <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${ve(e)}">
      <div class="rdmSelectHandle" aria-hidden="true"></div>
      <div class="rdmSelectHead">
        <div class="rdmSelectHeadText">
          <span class="rdmSelectKicker">Choose Option</span>
          <h3 class="rdmSelectTitle">${ve(e)}</h3>
          <span class="rdmSelectCount">${o.length} ${o.length===1?"option":"options"}</span>
        </div>
        <button type="button" class="rdmSelectClose" aria-label="Close selector">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      ${a?`
        <div class="rdmSelectSearchWrap">
          <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" class="rdmSelectSearchInput" placeholder="Search ${ve(e.toLowerCase())}..." autocomplete="off">
        </div>
      `:""}
      <div class="rdmSelectList" role="listbox" aria-label="${ve(e)}">
        ${l(o)}
      </div>
    </div>
  `,document.body.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-open"));const c=i.querySelector(".rdmSelectList"),d=i.querySelector(".rdmSelectSearchInput"),u=i.querySelector(".rdmSelectClose"),p=t._rdmTrigger;p&&p.setAttribute("aria-expanded","true");const f=y=>{const v=Number(y),S=t.options[v];if(!S||S.disabled)return;const w=t.selectedIndex!==v||t.value!==S.value;t.selectedIndex=v,t.value!==S.value&&(t.value=S.value),Ee(t),pn(!0),w&&(t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",y=>{const v=y.target.closest(".rdmSelectOption");v&&!v.disabled&&f(v.dataset.optIdx)}),d&&d.addEventListener("input",()=>{const y=d.value.trim().toLowerCase(),v=y?o.filter(S=>`${S.rawText} ${S.title} ${S.sub} ${S.value}`.toLowerCase().includes(y)):o;c.innerHTML=l(v)}),u==null||u.addEventListener("click",()=>pn(!0)),i.addEventListener("click",y=>{y.target===i&&pn(!0)});const m=y=>{var v;if(y.key==="Escape"){y.preventDefault(),y.stopPropagation(),pn(!0);return}if(y.key==="ArrowDown"||y.key==="ArrowUp"){const S=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!S.length)return;y.preventDefault();const w=S.findIndex(P=>P===document.activeElement),A=y.key==="ArrowDown"?w<S.length-1?w+1:0:w>0?w-1:S.length-1;(v=S[A])==null||v.focus()}};document.addEventListener("keydown",m,!0),or={overlay:i,trigger:p,cleanup:()=>{document.removeEventListener("keydown",m,!0),p&&p.setAttribute("aria-expanded","false")}},setTimeout(()=>{var v,S;const y=c.querySelector(".rdmSelectOption.is-selected");y&&y.scrollIntoView({block:"center",behavior:"instant"}),d&&((v=window.matchMedia)!=null&&v.call(window,"(pointer: fine)").matches)?d.focus({preventScroll:!0}):(S=y||c.querySelector(".rdmSelectOption"))==null||S.focus({preventScroll:!0})},45)}function yu(t){var a;if(!t||t[Ea]||t.hasAttribute("data-native-select")||t.multiple)return;t[Ea]=!0;const e=document.createElement("div");e.className="rdmSelectWrap",t.className&&(e.dataset.sourceClass=t.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(a=t.parentNode)==null||a.insertBefore(e,t),e.appendChild(n),e.appendChild(t),t.classList.add("rdmNativeSelectHidden"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-hidden","true"),t._rdmTrigger=n,t._rdmWrap=e,n.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),aa(t)}),n.addEventListener("keydown",i=>{(i.key==="ArrowDown"||i.key==="ArrowUp"||i.key===" "||i.key==="Enter")&&(i.preventDefault(),aa(t))}),t.addEventListener("change",()=>Ee(t)),t.addEventListener("invalid",i=>{i.preventDefault(),n.focus({preventScroll:!1}),aa(t)});const r=t.form;r&&!r.__rdmSelectResetBound&&(r.__rdmSelectResetBound=!0,r.addEventListener("reset",()=>{requestAnimationFrame(()=>Rn(r))}));try{const i=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),o=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");i!=null&&i.get&&(i!=null&&i.set)&&Object.defineProperty(t,"value",{configurable:!0,get(){return i.get.call(this)},set(l){i.set.call(this,l),Ee(this)}}),o!=null&&o.get&&(o!=null&&o.set)&&Object.defineProperty(t,"selectedIndex",{configurable:!0,get(){return o.get.call(this)},set(l){o.set.call(this,l),Ee(this)}})}catch{}new MutationObserver(()=>Ee(t)).observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),Ee(t)}function Rn(t=document){if(!t)return;(t instanceof Element||t instanceof Document?t:document).querySelectorAll("select").forEach(r=>{r[Ea]?Ee(r):yu(r)})}function gu(){Rn(document),!(ea||!document.body)&&(ea=new MutationObserver(t=>{var e;for(const n of t)if(n.type==="childList"&&((e=n.addedNodes)!=null&&e.length)){na||(na=!0,requestAnimationFrame(()=>{na=!1,Rn(document)}));break}}),ea.observe(document.body,{childList:!0,subtree:!0}))}let kn=[];function N(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function ie(){return!!document.querySelector(".rdmSelectOverlay")||kn.length>0}function Uo(){const t=document.querySelector(".rdmSelectOverlay");if(t){const n=t.querySelector(".rdmSelectClose");return n?n.click():t.remove(),!0}const e=kn.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function Qt(t){return kn.push(t),()=>{kn=kn.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function qo(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function tn({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:s,onPermissionDenied:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
  `,document.body.appendChild(i);const o=Qt(i);i.querySelector("[data-cancel]").onclick=o,i.querySelector("[data-close-sheet]").onclick=o,i.addEventListener("click",l=>{l.target===i&&o()}),i.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await s(),o()}catch(d){if(qo(d)&&typeof a=="function"){o(),a(d);return}c.disabled=!1,N((d==null?void 0:d.message)||"Action failed")}}}function pe({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:s,onPermissionDenied:a}){const i=document.createElement("div");i.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",u=h(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <textarea name="${h(c.name)}" rows="${c.rows||4}" placeholder="${h(c.placeholder||"")}" ${d}>${u}</textarea>
        </label>
      `;if(c.type==="select"){const p=(c.options||[]).map(f=>{const m=typeof f=="object"?f.value:f,g=typeof f=="object"?f.label:f,y=String(m)===String(c.value??"")?"selected":"";return`<option value="${h(m)}" ${y}>${h(g)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <select name="${h(c.name)}">${p}</select>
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
        <input type="${h(c.type||"text")}" name="${h(c.name)}" value="${u}" placeholder="${h(c.placeholder||"")}" ${d}>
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
  `,document.body.appendChild(i),Rn(i);const l=Qt(i);i.querySelector("[data-cancel]").onclick=l,i.querySelector("[data-close-sheet]").onclick=l,i.addEventListener("click",c=>{c.target===i&&l()}),i.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,u=d.querySelector('[type="submit"]');u.disabled=!0;try{const p={};n.forEach(f=>{var g;const m=d.elements[f.name];m&&(f.type==="checkbox"?p[f.name]=m.checked:f.type==="file"?p[f.name]=((g=m.files)==null?void 0:g[0])||null:f.type==="textarea"?p[f.name]=String(m.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):p[f.name]=String(m.value??"").trim())}),await s(p),l()}catch(p){if(qo(p)&&typeof a=="function"){l(),a(p);return}u.disabled=!1,N((p==null?void 0:p.message)||"Save failed")}}}function sa({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${ns.map(s=>`
          <button type="button" class="themeChoiceRow ${t===s.id?"active":""}" data-pick-theme="${s.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${s.swatches.map(a=>`<span style="background:${a}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${h(s.label)}</strong>
              <span>${h(s.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===s.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=Qt(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",s=>{s.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(s=>{s.addEventListener("click",()=>{e(s.dataset.pickTheme),r()})})}function Ra(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=Qt(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",s=>{(s.target===n||s.target.classList.contains("lightboxCanvas"))&&r()})}function vu({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var s;const n=(s=e.files)==null?void 0:s[0];if(!n)return;const r=new FileReader;r.onload=()=>{const a=new Image;a.onload=()=>{const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
        `,document.body.appendChild(i);const o=Qt(i);i.querySelector("[data-close-sheet]").onclick=o;const l=i.querySelector("#rdmCropCanvas"),c=i.querySelector("#rdmCropZoom"),d=l.getContext("2d"),u={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},p=()=>{d.clearRect(0,0,300,300);const m=Math.max(300/a.width,300/a.height)*u.scale,g=a.width*m,y=a.height*m,v=(300-g)/2+u.x,S=(300-y)/2+u.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(a,v,S,g,y),d.restore()};p(),c.oninput=f=>{u.scale=Number(f.target.value)||1,p()},l.onpointerdown=f=>{u.drag=!0,u.lx=f.clientX,u.ly=f.clientY,l.setPointerCapture(f.pointerId)},l.onpointermove=f=>{u.drag&&(u.x+=f.clientX-u.lx,u.y+=f.clientY-u.ly,u.lx=f.clientX,u.ly=f.clientY,p())},l.onpointerup=()=>{u.drag=!1},i.querySelector("[data-cancel]").onclick=o,i.addEventListener("click",f=>{f.target===i&&o()}),i.querySelector("[data-save]").onclick=async f=>{const m=f.currentTarget;m.disabled=!0;try{const g=document.createElement("canvas");g.width=320,g.height=320,g.getContext("2d").drawImage(l,0,0,320,320);const y=g.toDataURL("image/jpeg",.72);await t(y),o()}catch(g){m.disabled=!1,N((g==null?void 0:g.message)||"Photo save failed")}}},a.src=r.result},r.readAsDataURL(n)},e.click()}async function wu({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:s}){var rt;try{(rt=document.fonts)!=null&&rt.ready&&await Promise.race([document.fonts.ready,new Promise(z=>setTimeout(z,400))])}catch{}const a=1080,o=document.createElement("canvas").getContext("2d"),l=(z,tt,K,dt)=>{z.font=dt;const Y=String(tt||"").replace(/\r/g,"").split(`
`),et=[];for(const L of Y){const U=L.trim();if(!U){et.length&&et[et.length-1]!==""&&et.push("");continue}const V=U.split(/\s+/);let J="";for(const ot of V){const mt=J?`${J} ${ot}`:ot;if(z.measureText(mt).width<=K)J=mt;else if(J&&et.push(J),z.measureText(ot).width<=K)J=ot;else{let W="";for(const nt of ot)z.measureText(W+nt).width<=K?W+=nt:(W&&et.push(W),W=nt);J=W}}J&&et.push(J)}for(;et.length&&et[et.length-1]==="";)et.pop();return et},c=Gt[t.id]||t.id,d=x(t.name||"RDM Player"),u=x(t.role||"Squad Member"),p=x(t.detail||""),f=x(t.nick||""),m=x(n||"Squad Member"),g=x(t.bio||""),y=(Array.isArray(t.socials)?t.socials:[]).filter(z=>z&&(typeof z=="string"||z.url||z.name)),v=l(o,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),S=p?l(o,p,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],w=g?l(o,g,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],A=Math.max(1,v.length)*56,P=S.length?S.length*32+12:0,E=f?34:0,O=r>0?44:0,_=440+A+P+E+O,R=114,I=386,H=w.length?96+w.length*32:120,C=y.length?Math.ceil(y.length/2):0,D=C?88+C*80:0,Q=148,T=68,B=24;let F=24+_+B+R+B+I+B+H;D&&(F+=B+D),F+=B+Q;const at=Math.max(1520,F+88),M=document.createElement("canvas");M.width=a,M.height=at;const k=M.getContext("2d"),j=async z=>{const tt=String(z||"").trim();if(!tt)throw new Error("empty image");const K=dt=>new Promise((Y,et)=>{const L=new Image;!dt.startsWith("data:")&&!dt.startsWith("blob:")&&(L.crossOrigin="anonymous");const U=setTimeout(()=>et(new Error("image timeout")),6500);L.onload=()=>{clearTimeout(U),Y(L)},L.onerror=()=>{clearTimeout(U),et(new Error("image load failed"))},L.src=dt});if(/^https?:\/\//i.test(tt)&&typeof fetch=="function"){const dt=typeof AbortController<"u"?new AbortController:null,Y=dt?setTimeout(()=>{try{dt.abort()}catch{}},6e3):null;try{const et=await fetch(tt,{mode:"cors",credentials:"omit",cache:"no-store",signal:dt==null?void 0:dt.signal});if(et.ok){const L=await et.blob(),U=URL.createObjectURL(L);return Z.push(U),await K(U)}}catch{}finally{Y&&clearTimeout(Y)}}return await K(tt)},Z=[];try{const z=(it,ft,St,Et,xe)=>{const Nt=Math.min(xe,St/2,Et/2);k.beginPath(),k.moveTo(it+Nt,ft),k.arcTo(it+St,ft,it+St,ft+Et,Nt),k.arcTo(it+St,ft+Et,it,ft+Et,Nt),k.arcTo(it,ft+Et,it,ft,Nt),k.arcTo(it,ft,it+St,ft,Nt),k.closePath()},tt=(it,ft,St,Et,xe,Nt,te,Xr=1.5)=>{z(it,ft,St,Et,xe),Nt&&(k.fillStyle=Nt,k.fill()),te&&(k.strokeStyle=te,k.lineWidth=Xr,k.stroke())},K=k.createLinearGradient(0,0,0,at);K.addColorStop(0,"#E9EAF0"),K.addColorStop(.45,"#F5F5F7"),K.addColorStop(1,"#E6E7ED"),k.fillStyle=K,k.fillRect(0,0,a,at);const dt=k.createRadialGradient(a/2,160,40,a/2,160,560);dt.addColorStop(0,"rgba(200, 30, 37, 0.10)"),dt.addColorStop(1,"rgba(200, 30, 37, 0)"),k.fillStyle=dt,k.fillRect(0,0,a,720),k.save(),k.shadowColor="rgba(15, 23, 42, 0.14)",k.shadowBlur=42,k.shadowOffsetY=16,tt(44,44,a-88,at-88,44,"#FFFFFF",null),k.restore(),tt(44,44,a-88,at-88,44,null,"#DCDCE3",2);const Y=68,et=T,L=a-136;k.save(),z(Y,et,L,_,34),k.clip();const U=k.createLinearGradient(Y,et,Y+L,et+_);U.addColorStop(0,"#101217"),U.addColorStop(.55,"#1D0A10"),U.addColorStop(1,"#2D0D16"),k.fillStyle=U,k.fillRect(Y,et,L,_);const V=k.createRadialGradient(a/2,et+250,20,a/2,et+250,340);V.addColorStop(0,"rgba(225, 29, 72, 0.28)"),V.addColorStop(1,"rgba(225, 29, 72, 0)"),k.fillStyle=V,k.fillRect(Y,et,L,_);let J=null;try{J=await j(s||q.logoPath)}catch{try{J=await j(q.logoPath)}catch{}}J?(k.save(),k.drawImage(J,Y+30,et+26,60,60),k.restore()):(k.save(),k.beginPath(),k.arc(Y+60,et+56,28,0,Math.PI*2),k.fillStyle="#C81E25",k.fill(),k.fillStyle="#FFFFFF",k.font='700 18px "Outfit", sans-serif',k.textAlign="center",k.fillText("RDM",Y+60,et+62),k.restore()),k.strokeStyle="rgba(255,255,255,0.28)",k.lineWidth=2,k.beginPath(),k.arc(Y+60,et+56,28,0,Math.PI*2),k.stroke(),k.textAlign="left",k.fillStyle="#FFFFFF",k.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',k.fillText("Rehan Dominators Mahuawan",Y+102,et+52),k.fillStyle="rgba(255, 255, 255, 0.68)",k.font='600 15px "Plus Jakarta Sans", sans-serif',k.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",Y+102,et+75);const ot=`${c} · ${t.id}`;k.font='700 16px "JetBrains Mono", monospace';const mt=Math.max(150,k.measureText(ot).width+36);tt(Y+L-mt-30,et+34,mt,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),k.textAlign="center",k.fillStyle="#F8FAFC",k.fillText(ot,Y+L-mt/2-30,et+60);let W=null;try{W=await j(Hn(t.image,s))}catch{W=J}const nt=et+236,ut=118;if(k.save(),k.beginPath(),k.arc(a/2,nt,ut,0,Math.PI*2),k.fillStyle="#18181B",k.fill(),k.clip(),W){const it=Math.max(ut*2/W.width,ut*2/W.height);k.drawImage(W,a/2-W.width*it/2,nt-W.height*it/2,W.width*it,W.height*it)}else{const it=d.split(/\s+/).filter(Boolean).slice(0,2).map(ft=>ft[0].toUpperCase()).join("")||"RD";k.fillStyle="#E11D48",k.fillRect(a/2-ut,nt-ut,ut*2,ut*2),k.fillStyle="#FFFFFF",k.font='700 72px "Outfit", sans-serif',k.textAlign="center",k.fillText(it,a/2,nt+24)}k.restore(),k.strokeStyle="#E11D48",k.lineWidth=6,k.beginPath(),k.arc(a/2,nt,ut+5,0,Math.PI*2),k.stroke(),k.strokeStyle="rgba(255,255,255,0.22)",k.lineWidth=2,k.beginPath(),k.arc(a/2,nt,ut+13,0,Math.PI*2),k.stroke(),k.font='700 18px "Plus Jakarta Sans", sans-serif';const bt=Math.min(L-80,Math.max(200,k.measureText(u).width+48));tt(a/2-bt/2,et+372,bt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),k.fillStyle="#FECDD3",k.textAlign="center",k.fillText(u,a/2,et+397);let pt=et+462;k.fillStyle="#FFFFFF",k.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const it of v)k.fillText(it,a/2,pt),pt+=56;if(r>0){const it=`★ ${r}× Player of the Match`;k.font='700 17px "Plus Jakarta Sans", sans-serif';const ft=Math.max(210,k.measureText(it).width+40);tt(a/2-ft/2,pt-22,ft,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),k.fillStyle="#FDE68A",k.fillText(it,a/2,pt+2),pt+=44}if(f&&(k.fillStyle="rgba(255, 255, 255, 0.78)",k.font='600 19px "Plus Jakarta Sans", sans-serif',k.fillText(`Nickname: "${f}"`,a/2,pt),pt+=34),S.length){k.fillStyle="rgba(255, 255, 255, 0.86)",k.font='500 22px "Plus Jakarta Sans", sans-serif';for(const it of S)k.fillText(it,a/2,pt+6),pt+=32}k.restore(),tt(Y,et,L,_,34,null,"rgba(255,255,255,0.12)",1.5);let st=et+_+B;const Xt=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",m]],Ht=(L-36)/4;Xt.forEach(([it,ft],St)=>{const Et=Y+St*(Ht+12);tt(Et,st,Ht,R,22,"#F5F5F7","#E4E4EA",1.5),k.textAlign="center",k.fillStyle="#C81E25",k.font='700 13px "Plus Jakarta Sans", sans-serif',k.fillText(it,Et+Ht/2,st+38),k.fillStyle="#0F172A",k.font=ft.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',k.fillText(ft,Et+Ht/2,st+78,Ht-20)}),st+=R+B,tt(Y,st,L,I,28,"#F5F5F7","#E4E4EA",1.5),k.textAlign="left",k.fillStyle="#C81E25",k.font='700 14px "Plus Jakarta Sans", sans-serif',k.fillText("PERFORMANCE RECORD",Y+28,st+38),k.fillStyle="#0F172A",k.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',k.fillText("Verified Career Statistics",Y+28,st+70),k.textAlign="right",k.fillStyle="#64748B",k.font='600 15px "JetBrains Mono", monospace',k.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",Y+L-28,st+56);const qe=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],Xn=(L-56-36)/4,Yn=st+94;qe.forEach(([it,ft],St)=>{const Et=Y+28+St*(Xn+12);tt(Et,Yn,Xn,118,20,"#FFFFFF","#E4E4EA",1.5),k.textAlign="center",k.fillStyle="#0F172A",k.font='700 42px "Outfit", sans-serif',k.fillText(ft,Et+Xn/2,Yn+62),k.fillStyle="#64748B",k.font='700 13px "Plus Jakarta Sans", sans-serif',k.fillText(it,Et+Xn/2,Yn+94)});const Tc=[["BALLS FACED",String(Number((e==null?void 0:e.ballsFaced)||0))],["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["RUN OUTS",String(Number((e==null?void 0:e.runOuts)||0))],["POTM AWARDS",String(r)]],Kr=(L-56-36)/4,Nc=Yn+134;if(Tc.forEach(([it,ft],St)=>{const Et=St%4,xe=Math.floor(St/4),Nt=Y+28+Et*(Kr+12),te=Nc+xe*68;tt(Nt,te,Kr,58,16,"#FFFFFF","#E4E4EA",1.2),k.textAlign="left",k.fillStyle="#64748B",k.font='700 12px "Plus Jakarta Sans", sans-serif',k.fillText(it,Nt+12,te+34),k.textAlign="right",k.fillStyle="#0F172A",k.font='700 17px "JetBrains Mono", monospace',k.fillText(ft,Nt+Kr-12,te+35)}),st+=I+B,tt(Y,st,L,H,28,"#F5F5F7","#E4E4EA",1.5),tt(Y+24,st+26,6,H-52,3,"#C81E25",null),k.textAlign="left",k.fillStyle="#C81E25",k.font='700 14px "Plus Jakarta Sans", sans-serif',k.fillText("ABOUT PLAYER",Y+44,st+42),k.fillStyle="#0F172A",k.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',k.fillText("Player Biography & Squad Profile",Y+44,st+70),w.length){k.fillStyle="#334155",k.font='500 22px "Plus Jakarta Sans", sans-serif';let it=st+104;for(const ft of w)ft&&k.fillText(ft,Y+44,it),it+=32}else k.fillStyle="#475569",k.font='500 21px "Plus Jakarta Sans", sans-serif',k.fillText(`Official squad member of Rehan Dominators Mahuawan (${u}).`,Y+44,st+102);if(st+=H+B,D){tt(Y,st,L,D,28,"#F5F5F7","#E4E4EA",1.5),k.textAlign="left",k.fillStyle="#C81E25",k.font='700 14px "Plus Jakarta Sans", sans-serif',k.fillText("OFFICIAL CONNECTIONS",Y+28,st+38),k.fillStyle="#0F172A",k.font='700 22px "Outfit", sans-serif',k.fillText("Verified Social Profiles",Y+28,st+66);const it=(L-56-14)/2;y.forEach((ft,St)=>{const Et=St%2,xe=Math.floor(St/2),Nt=Y+28+Et*(it+14),te=st+84+xe*74,Xr=x(typeof ft=="string"?`Social ${St+1}`:ft.name||`Social ${St+1}`),Bc=String(typeof ft=="string"?ft:ft.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");tt(Nt,te,it,64,18,"#FFFFFF","#E4E4EA",1.2),k.textAlign="left",k.fillStyle="#0F172A",k.font='700 17px "Plus Jakarta Sans", sans-serif',k.fillText(Xr,Nt+18,te+27,it-36),k.fillStyle="#64748B",k.font='500 14px "JetBrains Mono", monospace',k.fillText(Bc||"Verified RDM Link",Nt+18,te+49,it-36)}),st+=D+B}k.strokeStyle="#E4E4EA",k.lineWidth=1.5,k.beginPath(),k.moveTo(Y,st+4),k.lineTo(Y+L,st+4),k.stroke();const Lc=`${q.websiteUrl}#player=${encodeURIComponent(t.id||"")}`,Jn=104,li=Y+L-Jn-10,ci=st+18;try{tt(li-6,ci-6,Jn+12,Jn+12,14,"#FFFFFF","#D4D4DD",1.5),Br(k,Lc,li,ci,Jn,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}k.textAlign="left",k.fillStyle="#B45309",k.font='700 19px "Outfit", "Plus Jakarta Sans", sans-serif',k.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",Y+8,st+44),k.fillStyle="#0F172A",k.font='700 15px "JetBrains Mono", monospace',k.fillText("REHAN DOMINATORS MAHUWAN · EST. 2024",Y+8,st+74),k.fillStyle="#64748B",k.font='600 14px "Plus Jakarta Sans", sans-serif',k.fillText("Scan QR on right for Live Stats & Official Squad Profile",Y+8,st+102);const di=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let dn=null;try{dn=await new Promise(it=>{try{M.toBlob(it,"image/png")}catch{it(null)}})}catch{}let Qn="";try{Qn=M.toDataURL("image/png")}catch{dn&&typeof FileReader<"u"&&(Qn=await new Promise(ft=>{const St=new FileReader;St.onload=()=>ft(String(St.result||"")),St.onerror=()=>ft(""),St.readAsDataURL(dn)}))}const _t=await $o({dataUrl:Qn,blob:dn,fileName:di,playerId:t.id});(_t==null?void 0:_t.method)==="gallery"?N("Player card saved to Gallery"):(_t==null?void 0:_t.method)==="share"?N("Choose Photos / Gallery to save card"):(_t==null?void 0:_t.method)==="downloads"?N("Player card saved to Downloads"):(_t==null?void 0:_t.method)==="cancelled"?N("Card save cancelled"):(_t==null?void 0:_t.method)==="preview"?Ho({dataUrl:_t.dataUrl||Qn,blob:_t.blob||dn,fileName:_t.fileName||di,playerName:d,playerId:_t.playerId||t.id}):N("Unable to save card to Gallery")}finally{setTimeout(()=>{Z.forEach(z=>{try{URL.revokeObjectURL(z)}catch{}})},4e3)}}async function Ss({match:t,liveState:e=null,brandLogo:n=""}){var tt,K,dt,Y,et,L,U,V,J,ot,mt;if(!t){N("Match record unavailable");return}try{(tt=document.fonts)!=null&&tt.ready&&await Promise.race([document.fonts.ready,new Promise(W=>setTimeout(W,450))])}catch{}const r=1080,s=1350,a=document.createElement("canvas");a.width=r,a.height=s;const i=a.getContext("2d"),o=(W,nt,ut,bt,pt)=>{const st=Math.min(pt,ut/2,bt/2);i.beginPath(),i.moveTo(W+st,nt),i.arcTo(W+ut,nt,W+ut,nt+bt,st),i.arcTo(W+ut,nt+bt,W,nt+bt,st),i.arcTo(W,nt+bt,W,nt,st),i.arcTo(W,nt,W+ut,nt,st),i.closePath()},l=(W,nt,ut,bt,pt,st,Xt,Ht=1.5)=>{o(W,nt,ut,bt,pt),st&&(i.fillStyle=st,i.fill()),Xt&&(i.strokeStyle=Xt,i.lineWidth=Ht,i.stroke())},c=W=>new Promise((nt,ut)=>{if(!W)return ut(new Error("empty"));const bt=new Image;!W.startsWith("data:")&&!W.startsWith("blob:")&&(bt.crossOrigin="anonymous");const pt=setTimeout(()=>ut(new Error("timeout")),5e3);bt.onload=()=>{clearTimeout(pt),nt(bt)},bt.onerror=()=>{clearTimeout(pt),ut(new Error("failed"))},bt.src=W}),d=i.createLinearGradient(0,0,0,s);d.addColorStop(0,"#0F1117"),d.addColorStop(.5,"#190B11"),d.addColorStop(1,"#0F1117"),i.fillStyle=d,i.fillRect(0,0,r,s),l(38,38,r-76,s-76,36,"#FFFFFF","#E2E4EB",2);const u=64,p=64,f=r-128,m=420;i.save(),o(u,p,f,m,28),i.clip();const g=i.createLinearGradient(u,p,u+f,p+m);g.addColorStop(0,"#101218"),g.addColorStop(.6,"#230A13"),g.addColorStop(1,"#3D0F1C"),i.fillStyle=g,i.fillRect(u,p,f,m);let y=null;try{y=await c(n||q.logoPath)}catch{try{y=await c(q.logoPath)}catch{}}y&&(i.save(),i.drawImage(y,u+30,p+26,56,56),i.restore()),i.textAlign="left",i.fillStyle="#FFFFFF",i.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS MAHUAWAN",u+98,p+50),i.fillStyle="rgba(255,255,255,0.72)",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR",u+98,p+72);const v=x(t.tournament||t.matchType||"OFFICIAL MATCH").slice(0,30);i.font='700 14px "JetBrains Mono", monospace';const S=Math.min(340,Math.max(150,i.measureText(v).width+32));l(u+f-S-26,p+34,S,36,18,"rgba(255,255,255,0.12)","rgba(255,255,255,0.25)",1.2),i.textAlign="center",i.fillStyle="#F8FAFC",i.fillText(v,u+f-S/2-26,p+57);const w=[x(t.date||t.matchDate||""),x(t.venueName||t.venue||"Mahuawan Ground")].filter(Boolean).join(" · ");i.fillStyle="#FCA5A5",i.font='700 16px "Plus Jakarta Sans", sans-serif',i.fillText(w.slice(0,68),r/2,p+128);const A=x(t.opponent||"Opponent XI").slice(0,24);i.fillStyle="#FFFFFF",i.font='800 34px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(`RDM  vs  ${A}`,r/2,p+178);const P=(f-76)/2,E=p+206;l(u+26,E,P,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),l(u+50+P,E,P,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),i.textAlign="center",i.fillStyle="rgba(255,255,255,0.75)",i.font='700 15px "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS",u+26+P/2,E+34),i.fillText(A.toUpperCase(),u+50+P+P/2,E+34);const O=String(t.ourScore||(e?`${((dt=(K=e.s)==null?void 0:K.R)==null?void 0:dt.r)??0}/${((et=(Y=e.s)==null?void 0:Y.R)==null?void 0:et.w)??0}`:"—")),_=String(t.oppScore||(e?`${((U=(L=e.s)==null?void 0:L.O)==null?void 0:U.r)??0}/${((J=(V=e.s)==null?void 0:V.O)==null?void 0:J.w)??0}`:"—"));i.fillStyle="#FFFFFF",i.font='800 44px "JetBrains Mono", monospace',i.fillText(O,u+26+P/2,E+86),i.fillText(_,u+50+P+P/2,E+86);const R=t.ourOvers?`${t.ourOvers} Ov`:t.overs?`${t.overs} Ov`:"",I=t.oppOvers?`${t.oppOvers} Ov`:t.overs?`${t.overs} Ov`:"";i.fillStyle="rgba(255,255,255,0.68)",i.font='600 15px "JetBrains Mono", monospace',R&&i.fillText(R,u+26+P/2,E+112),I&&i.fillText(I,u+50+P+P/2,E+112);const H=x([t.result,t.margin].filter(Boolean).join(" · ")||t.matchStatus||"Match Result"),C=/won|win|victory|champion/i.test(String(t.result||""));l(u+26,p+352,f-52,48,14,C?"rgba(16, 185, 129, 0.24)":"rgba(225, 29, 72, 0.28)",C?"rgba(52, 211, 153, 0.55)":"rgba(251, 113, 133, 0.5)",1.5),i.fillStyle=C?"#A7F3D0":"#FECDD3",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(H.slice(0,56),r/2,p+383),i.restore();let D=p+m+28;const Q=(f-22)/2,T=440;l(u,D,Q,T,24,"#F6F7FA","#E4E6EE",1.5),l(u+Q+22,D,Q,T,24,"#F6F7FA","#E4E6EE",1.5),i.textAlign="left",i.fillStyle="#C81E25",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("RDM TOP BATTERS",u+24,D+38),i.fillText("RDM TOP BOWLERS",u+Q+46,D+38),i.fillStyle="#0F172A",i.font='700 22px "Outfit", sans-serif',i.fillText("Batting Leaders",u+24,D+68),i.fillText("Bowling Leaders",u+Q+46,D+68);const B=[...((ot=e==null?void 0:e.bt)==null?void 0:ot.R)||[]].filter(W=>W&&W.n).sort((W,nt)=>Number(nt.r||0)-Number(W.r||0)||Number(W.b||0)-Number(nt.b||0)).slice(0,3),F=[...((mt=e==null?void 0:e.bw)==null?void 0:mt.R)||[]].filter(W=>W&&W.n).sort((W,nt)=>Number(nt.w||0)-Number(W.w||0)||Number(W.r||0)-Number(nt.r||0)).slice(0,3);for(let W=0;W<3;W++){const nt=D+94+W*106,ut=B[W];l(u+20,nt,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),ut?(i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(x(ut.n).slice(0,20),u+36,nt+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${Number(ut.f4||0)}×4 · ${Number(ut.f6||0)}×6`,u+36,nt+66),i.textAlign="right",i.fillStyle="#C81E25",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(ut.r||0)}(${Number(ut.b||0)})`,u+Q-36,nt+54)):W===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.batting?String(t.batting).slice(0,28):"Scorecard summary recorded",u+Q/2,nt+52));const bt=F[W],pt=u+Q+42;if(l(pt,nt,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),bt){const st=`${Math.floor(Number(bt.b||0)/6)}.${Number(bt.b||0)%6}`;i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(x(bt.n).slice(0,20),pt+16,nt+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${st} Overs · ${Number(bt.m||0)}M`,pt+16,nt+66),i.textAlign="right",i.fillStyle="#0F172A",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(bt.w||0)}/${Number(bt.r||0)}`,pt+Q-56,nt+54)}else W===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.bowling?String(t.bowling).slice(0,28):"Bowling summary recorded",pt+(Q-40)/2,nt+52))}D+=T+26,l(u,D,f,110,22,"#FFFBEB","#FCD34D",1.5),i.textAlign="left",i.fillStyle="#B45309",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("PLAYER OF THE MATCH",u+26,D+38),i.fillStyle="#0F172A",i.font='800 30px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(t.potm?`★ ${x(t.potm)}`:"Team Effort · Rehan Dominators Mahuawan",u+26,D+80),D+=132,i.strokeStyle="#E4E6EE",i.lineWidth=1.5,i.beginPath(),i.moveTo(u,D),i.lineTo(u+f,D),i.stroke();const at=114,M=u+f-at-6,k=D+18;try{l(M-6,k-6,at+12,at+12,12,"#FFFFFF","#D4D4DD",1.5),Br(i,`${q.websiteUrl}#matches`,M,k,at,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}i.textAlign="left",i.fillStyle="#C81E25",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",u+8,D+48),i.fillStyle="#0F172A",i.font='700 15px "JetBrains Mono", monospace',i.fillText("REHAN DOMINATORS MAHUWAN · MATCH POSTER",u+8,D+80),i.fillStyle="#64748B",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("Scan QR for complete ball-by-ball scorecard & league tables",u+8,D+108);const j=`RDM-vs-${String(t.opponent||"Match").replace(/[^a-zA-Z0-9]+/g,"-")}-Poster.png`;let Z=null;try{Z=await new Promise(W=>{try{a.toBlob(W,"image/png")}catch{W(null)}})}catch{}let rt="";try{rt=a.toDataURL("image/png")}catch{}const z=await $o({dataUrl:rt,blob:Z,fileName:j,playerId:""});(z==null?void 0:z.method)==="gallery"?N("Match poster saved to Gallery"):(z==null?void 0:z.method)==="share"?N("Choose Photos / Gallery to save poster"):(z==null?void 0:z.method)==="downloads"?N("Match poster downloaded"):(z==null?void 0:z.method)==="preview"&&Ho({dataUrl:z.dataUrl||rt,blob:z.blob||Z,fileName:z.fileName||j,playerName:`vs ${A}`,playerId:""})}function Ho({dataUrl:t,blob:e,fileName:n,playerName:r="Player",playerId:s=""}){var c,d;const a=document.createElement("div");a.className="sheetOverlay show";const i=t||(e&&typeof URL<"u"?URL.createObjectURL(e):""),o=s?`${q.websiteUrl}?downloadCard=${encodeURIComponent(s)}`:q.websiteUrl;a.innerHTML=`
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
  `,document.body.appendChild(a);const l=Qt(a);a.querySelector("[data-close-sheet]").onclick=l,a.addEventListener("click",u=>{u.target===a&&l()}),(c=a.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await Ze(o)||N("Unable to open browser — check internet connection")}),(d=a.querySelector("#btnCardPreviewShare"))==null||d.addEventListener("click",async()=>{var u;try{if(typeof window<"u"&&((u=window.RdmAndroidBridge)!=null&&u.saveImageToGallery)&&t&&window.RdmAndroidBridge.saveImageToGallery(t,n||"RDM-Player-Card.png")){N("Player card saved to Gallery"),l();return}if(e&&typeof File<"u"&&navigator.share){const p=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[p]})){await navigator.share({files:[p],title:n||"RDM Player Card"}),N("Choose Photos / Gallery to save card"),l();return}}}catch(p){if(p&&p.name==="AbortError")return}N('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function Wo({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:s,onOpenInstallSettings:a,onMarkAllRead:i,onClearAlerts:o,onOpenAlertTarget:l}){var f,m,g,y,v;const c=document.createElement("div");c.className="sheetOverlay show";const d=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],u=S=>S.length?`
      <div class="alertList">
        ${S.map((w,A)=>`
          <button type="button" class="alertRow ${w.read?"":"is-unread"}" data-alert-idx="${A}">
            <div class="alertRowTop">
              <strong>${h(x(w.title||"RDM Update"))}</strong>
              <span>${w.timeMs?new Date(w.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${h(x(w.body||""))}</p>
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
        ${d.map(S=>`
          <div class="permRow">
            <div class="permCopy">
              <strong>${h(S.label)}</strong>
              <span>${h(S.desc)}</span>
            </div>
            <span class="permBadge ${S.granted?"is-ok":"is-needed"}">${S.granted?"Allowed":"Needed"}</span>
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
  `,document.body.appendChild(c);const p=Qt(c);c.querySelector("[data-close-sheet]").onclick=p,c.addEventListener("click",S=>{S.target===c&&p()}),(f=c.querySelector("[data-allow-all]"))==null||f.addEventListener("click",async S=>{const w=S.currentTarget;w.disabled=!0;try{const A=await(r==null?void 0:r());N(A!=null&&A.notifications?"All permissions updated":"Please allow permissions when prompted"),p()}catch{w.disabled=!1}}),(m=c.querySelector("[data-open-settings]"))==null||m.addEventListener("click",()=>{s==null||s()}),(g=c.querySelector("[data-install-perm]"))==null||g.addEventListener("click",()=>{a==null||a()}),(y=c.querySelector("[data-mark-read]"))==null||y.addEventListener("click",()=>{i==null||i(),c.querySelectorAll(".alertRow.is-unread").forEach(S=>S.classList.remove("is-unread")),N("All alerts marked read")}),(v=c.querySelector("[data-clear-alerts]"))==null||v.addEventListener("click",()=>{o==null||o();const S=c.querySelector("#rdmAlertsInboxWrap");S&&(S.innerHTML=u([])),N("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(S=>{S.addEventListener("click",()=>{const w=e[Number(S.dataset.alertIdx)];i==null||i(),p(),w!=null&&w.target&&typeof l=="function"&&l(w.target)})})}function Su({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:s,forceUpdate:a=!1,isNative:i=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const u=document.createElement("div");u.id="rdmUpdateSheetOverlay",u.className="sheetOverlay show";let p=!!(i&&o);const f=i?p?"Allow App Updates Setting":`Update App In-Place (v${h(n)})`:`Download APK v${h(n)}`,m=Number(e)>0?` (Code ${Number(e)})`:"",g=Number(r)>0?` (Code ${Number(r)})`:"",y=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};u.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${i?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
        ${a?"":'<button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${h(t)}${h(m)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${h(n)}${h(g)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${h(s||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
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
      <div class="sheetActions"${a?' style="grid-template-columns:1fr;"':""}>
        ${a?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${f}</button>
      </div>
    </div>
  `,document.body.appendChild(u);const v=Qt(u),S=u.querySelector("#rdmUpdatePermBox"),w=u.querySelector("#rdmUpdateProgressWrap"),A=u.querySelector("#rdmUpdateStatusText"),P=u.querySelector("#rdmUpdatePercentText"),E=u.querySelector("#rdmUpdateProgressFill"),O=u.querySelector("#rdmUpdateErrorBox"),_=u.querySelector("[data-download]"),R=u.querySelector("[data-later]");let I=()=>{};const H=()=>{I(),v()};typeof d=="function"&&(I=d(({percent:D=0,downloadedBytes:Q=0,totalBytes:T=0})=>{w.style.display="block",O.style.display="none";const B=Math.max(0,Math.min(100,Number(D)||0));E.style.width=`${B}%`,P.textContent=`${B}%`;const F=(Q/(1024*1024)).toFixed(1);if(T>0){const at=(T/1048576).toFixed(1);A.textContent=B>=100?"Verifying & opening Android updater...":`Downloading ${F} / ${at} MB...`}else A.textContent=`Downloading ${F} MB...`}));const C=u.querySelector("[data-close-sheet]");C&&!a&&(C.onclick=()=>{y(),H()}),R&&(R.onclick=()=>{y(),H()}),a||u.addEventListener("click",D=>{D.target===u&&(y(),H())}),_.onclick=async()=>{if(O.style.display="none",i&&p){p=!1,S.style.display="none",_.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!i){typeof l=="function"&&l(),a||H();return}_.disabled=!0,_.textContent="Downloading Update...",w.style.display="block",A.textContent="Starting secure download...";try{const D=await(l==null?void 0:l());if(D&&D.needsPermission){p=!0,S.style.display="flex",w.style.display="none",_.disabled=!1,_.textContent="Allow App Updates Setting";return}A.textContent="Installer ready. Confirm Update on Android prompt.",P.textContent="100%",E.style.width="100%",_.disabled=!1,_.textContent=`Install Update v${n}`,a||setTimeout(()=>H(),900)}catch(D){_.disabled=!1,_.textContent=`Retry Update (v${n})`,O.textContent=(D==null?void 0:D.message)||"Unable to download update. Please check your connection and try again.",O.style.display="block"}}}function Ot({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:s}){const a=document.createElement("div");a.className="sheetOverlay show",a.innerHTML=`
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
  `,document.body.appendChild(a);const i=Qt(a);return a.querySelector("[data-close-sheet]").onclick=i,a.addEventListener("click",o=>{o.target===a&&i()}),typeof s=="function"&&s(a,i),i}function Ta(t,{label:e="4-Digit Edit PIN",allowReveal:n=!0}={}){return`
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
  `}function Na(t,e,n){const r=t.querySelector(`#${e}`),s=t.querySelector(`[data-pin-wrap="${e}"]`),a=t.querySelector(`[data-pin-reveal="${e}"]`),i=Array.from((s==null?void 0:s.querySelectorAll("[data-pin-slot]"))||[]);let o=!1;const l=()=>{const c=fr((r==null?void 0:r.value)||"");r&&r.value!==c&&(r.value=c),i.forEach((d,u)=>{const p=c[u]||"";d.textContent=p?o?p:"•":"",d.classList.toggle("is-filled",!!p),d.classList.toggle("is-active",u===Math.min(c.length,3))})};return r==null||r.addEventListener("input",()=>{l(),typeof n=="function"&&n(r.value)}),r==null||r.addEventListener("focus",()=>{s==null||s.classList.add("is-focused"),l()}),r==null||r.addEventListener("blur",()=>{s==null||s.classList.remove("is-focused")}),a==null||a.addEventListener("click",()=>{o=!o,r&&(r.type=o?"text":"password"),a.textContent=o?"Hide":"Show",l(),r==null||r.focus()}),l(),{input:r,syncVisual:l}}function ku({player:t,biometricAvailable:e=!1,onBiometricUnlock:n,onUnlocked:r,onOpenPasswordReset:s}){var v;const a=document.createElement("div");a.className="sheetOverlay show";const i=x((t==null?void 0:t.name)||"Player");a.innerHTML=`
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
        ${Ta("rdmApkPinInput",{label:"4-Digit Profile Edit PIN",allowReveal:!0})}
        <div class="pinErrorBanner" id="rdmApkPinErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary" id="rdmApkPinSubmit">Unlock Editing</button>
          ${e?'<button type="button" class="btnSecondary" id="rdmApkPinBiometric">Use Fingerprint / Face</button>':""}
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
        <button type="button" class="linkInlineBtn" id="rdmApkPinForgot">Forgot PIN? Reset with Player Password</button>
      </form>
    </div>
  `,document.body.appendChild(a);const o=Qt(a);let l=null;const c=()=>{clearInterval(l),o()},d=a.querySelector("#rdmApkPinVerifyForm"),u=a.querySelector("#rdmApkPinErr"),p=a.querySelector("#rdmApkPinSubmit"),f=a.querySelector("#rdmApkPinBiometric"),{input:m,syncVisual:g}=Na(a,"rdmApkPinInput",()=>{ka(t==null?void 0:t.id)<=0&&(u.hidden=!0)}),y=()=>{const S=ka(t==null?void 0:t.id);return S>0?(u.textContent=`Too many wrong attempts. Try again in ${S}s or reset PIN with your Password.`,u.hidden=!1,p.disabled=!0):p.disabled&&!l&&(p.disabled=!1),S};return y()>0&&(l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);y()<=0&&(clearInterval(l),l=null,u.hidden=!0,p.disabled=!1)},1e3)),a.querySelector("[data-close-sheet]").onclick=c,a.querySelector("[data-cancel-pin]").onclick=c,a.addEventListener("click",S=>{S.target===a&&c()}),(v=a.querySelector("#rdmApkPinForgot"))==null||v.addEventListener("click",()=>{c(),typeof s=="function"&&s()}),f==null||f.addEventListener("click",async()=>{if(typeof n=="function"){f.disabled=!0;try{if(await n()){c(),N("Unlocked via biometrics"),typeof r=="function"&&r();return}}catch(S){u.textContent=(S==null?void 0:S.message)||"Biometric verification cancelled.",u.hidden=!1}f.disabled=!1}}),d==null||d.addEventListener("submit",async S=>{S.preventDefault();const w=fr((m==null?void 0:m.value)||"");if(m&&(m.value=w),g(),!Dr(w)){u.textContent="Enter your exact 4-digit numeric PIN.",u.hidden=!1,m==null||m.focus();return}p.disabled=!0;try{const A=await Wd(t==null?void 0:t.id,w);if(A.ok){c(),N("Editing unlocked"),typeof r=="function"&&r();return}A.code==="LOCKED_OUT"?(clearInterval(l),y(),l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);y()<=0&&(clearInterval(l),l=null,u.hidden=!0,p.disabled=!1)},1e3)):(u.textContent=`Incorrect PIN. ${A.attemptsLeft} attempt${A.attemptsLeft===1?"":"s"} remaining.`,u.hidden=!1,p.disabled=!1,m&&(m.value=""),g(),m==null||m.focus())}catch(A){u.textContent=(A==null?void 0:A.message)||"Unable to verify PIN right now.",u.hidden=!1,p.disabled=!1}}),setTimeout(()=>m==null?void 0:m.focus(),60),c}function $u({player:t,mode:e="setup",cloudSyncDefault:n=!0,verifyPassword:r,onSavePinCloud:s,onChanged:a}){const i=document.createElement("div");i.className="sheetOverlay show";const o=x((t==null?void 0:t.name)||"Player"),l=e==="remove",c={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},d={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};i.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${h(c[e]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${h(c[e]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${h(o)} · ${h(d[e]||"")}</p>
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
          ${Ta("rdmApkPinNew",{label:e==="setup"?"New 4-Digit Edit PIN":"New 4-Digit PIN",allowReveal:!0})}
          ${Ta("rdmApkPinConfirm",{label:"Confirm 4-Digit PIN",allowReveal:!1})}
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
  `,document.body.appendChild(i);const u=Qt(i);i.querySelector("[data-close-sheet]").onclick=u,i.querySelector("[data-cancel-pin]").onclick=u,i.addEventListener("click",E=>{E.target===i&&u()});const p=i.querySelector("#rdmApkPinManageForm"),f=i.querySelector("#rdmApkPinPw"),m=i.querySelector("#rdmApkPinPwToggle"),g=i.querySelector("#rdmApkPinManageErr"),y=i.querySelector("#rdmApkPinManageSubmit"),v=i.querySelector("#rdmApkPinCloudSync");m==null||m.addEventListener("click",()=>{if(!f)return;const E=f.type==="password";f.type=E?"text":"password",m.textContent=E?"Hide":"Show"});const S=l?null:Na(i,"rdmApkPinNew",()=>{g.hidden=!0}),w=l?null:Na(i,"rdmApkPinConfirm",()=>{g.hidden=!0}),A=S==null?void 0:S.input,P=w==null?void 0:w.input;return p==null||p.addEventListener("submit",async E=>{E.preventDefault(),g.hidden=!0;const O=String((f==null?void 0:f.value)||"");if(!O.trim()){g.textContent="Enter your Player Password to continue.",g.hidden=!1,f==null||f.focus();return}let _="";if(!l){_=fr((A==null?void 0:A.value)||"");const R=fr((P==null?void 0:P.value)||"");if(!Dr(_)){g.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",g.hidden=!1,A==null||A.focus();return}if(_!==R){g.textContent="PIN confirmation does not match.",g.hidden=!1,P==null||P.focus();return}}y.disabled=!0;try{if(!await(r==null?void 0:r(t==null?void 0:t.id,O))){g.textContent="Incorrect Player Password.",g.hidden=!1,y.disabled=!1,f==null||f.focus();return}if(l)Ro(t==null?void 0:t.id),typeof s=="function"&&await s(t==null?void 0:t.id,"").catch(()=>{}),u(),N("Edit PIN lock removed");else{const I=await Hd(t==null?void 0:t.id,_,{cloudSync:!!(v!=null&&v.checked)});v!=null&&v.checked&&typeof s=="function"&&I&&await s(t==null?void 0:t.id,I).catch(()=>{}),u(),N(e==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")}typeof a=="function"&&a()}catch(R){g.textContent=(R==null?void 0:R.message)||"Unable to save PIN settings.",g.hidden=!1,y.disabled=!1}}),setTimeout(()=>f==null?void 0:f.focus(),60),u}const Vo="RDM_APPLE_SUITE_V1",jo=new Set(["ledger","attendance","kits","scouting","reminder"]),Me={calc:{target:128,overs:12,runs:64,wickets:2,bowled:36},remLang:"HI"};function Au(){try{return JSON.parse(localStorage.getItem(Vo)||"{}")||{}}catch{return{}}}function We(t){try{localStorage.setItem(Vo,JSON.stringify(t))}catch{}}function Go(){const t=Au();return{ledger:[{date:"2026-12-01",item:"MPL Entry Fund Collected",type:"IN",amt:2500},{date:"2026-12-05",item:"Match Balls & Tape",type:"OUT",amt:650}],attendance:{},kits:{},scouting:[{team:"Mahuawan Lions XI",danger:"Aggressive powerplay openers",plan:"Hard length early, yorkers at death"}],...t}}function oe(t,e,n,r,s,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+r,n,e+r,n+s,a),t.arcTo(e+r,n+s,e,n+s,a),t.arcTo(e,n+s,e,n,a),t.arcTo(e,n,e+r,n,a),t.closePath()}function zo(t){const n=(Array.isArray(b.stats)?b.stats:[]).find(r=>String(r.playerId||r.id||r._docId||"")===String(t))||{};return{matches:+n.matches||0,runs:+n.runs||0,balls:+n.ballsFaced||0,hs:+n.highScore||0,sr:+n.strikeRate||0,wkts:+n.wickets||0,econ:+n.economy||0,last5:String(n.last5||"")}}function tr(t){return String(t||"").replace(/[A-Za-z]/g,e=>{const n=e.charCodeAt(0);return String.fromCodePoint(n>=97?120406+(n-97):120380+(n-65))})}function Ko(t,e){const n=document.createElement("a");n.download=e,n.href=t,n.click()}function Xo(t){const e=(b.players||[]).find(m=>m.id===t)||(b.players||[])[0];if(!e)return;const n=zo(e.id),r=Gt[e.id]||e.id,s=document.createElement("canvas");s.width=1080,s.height=680;const a=s.getContext("2d"),i=a.createLinearGradient(0,0,1080,680);i.addColorStop(0,"#09090d"),i.addColorStop(.55,"#141522"),i.addColorStop(1,"#0b0d14"),a.fillStyle=i,a.fillRect(0,0,1080,680);const o=a.createRadialGradient(900,110,10,900,110,460);o.addColorStop(0,"rgba(99, 102, 241, 0.28)"),o.addColorStop(1,"rgba(99, 102, 241, 0)"),a.fillStyle=o,a.fillRect(0,0,1080,680),oe(a,28,28,1024,624,42),a.strokeStyle="rgba(255, 255, 255, 0.16)",a.lineWidth=2,a.stroke();const l=a.createLinearGradient(80,0,1e3,0);l.addColorStop(0,"rgba(245, 200, 105, 0)"),l.addColorStop(.5,"rgba(245, 200, 105, 0.72)"),l.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=l,a.fillRect(140,29,800,3),a.fillStyle="rgba(255, 255, 255, 0.62)",a.font="600 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText("OFFICIAL PLAYER PASS",72,86),a.fillStyle="#f5c869",a.textAlign="right",a.font="700 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText("REHAN DOMINATORS MAHUAWAN",1008,86),a.textAlign="left",a.fillStyle="rgba(255, 255, 255, 0.10)",a.fillRect(72,112,936,1.5),a.strokeStyle="rgba(255, 255, 255, 0.28)",a.lineWidth=3,a.beginPath(),a.arc(166,266,86,0,Math.PI*2),a.stroke(),a.fillStyle="#ffffff",a.font="700 50px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText(String(e.name||"Player"),288,232),a.fillStyle="rgba(255, 255, 255, 0.74)",a.font="500 24px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText(String(e.role||"Squad Player"),288,272);const c=(m,g,y,v,S)=>{a.font="600 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif";const w=a.measureText(y).width+30;return oe(a,m,g,w,38,19),a.fillStyle=v,a.fill(),a.fillStyle=S,a.fillText(y,m+15,g+25),m+w+10};let d=288;d=c(d,294,`${e.id} · ${r}`,"rgba(255,255,255,0.12)","#f8fafc"),e.jersey&&c(d,294,`Jersey #${e.jersey}`,"rgba(245,200,105,0.18)","#f5c869"),[["MATCHES",n.matches],["RUNS",n.runs],["STRIKE RATE",n.sr||"—"],["WICKETS",n.wkts]].forEach(([m,g],y)=>{const v=72+y*168,S=410;oe(a,v,S,154,128,22),a.fillStyle="rgba(255, 255, 255, 0.06)",a.fill(),a.strokeStyle="rgba(255, 255, 255, 0.12)",a.lineWidth=1.5,a.stroke(),a.fillStyle="rgba(255, 255, 255, 0.56)",a.font="600 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText(m,v+20,S+40),a.fillStyle="#ffffff",a.font="700 40px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText(String(g),v+20,S+98)}),oe(a,780,296,228,256,28),a.fillStyle="#ffffff",a.fill();try{Br(a,`${q.websiteUrl}#player=${encodeURIComponent(e.id)}`,804,314,180,{fg:"#09090d",bg:"#ffffff",quietModules:1})}catch{}a.fillStyle="#334155",a.textAlign="center",a.font="700 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText("SCAN FOR LIVE STATS",894,528),a.textAlign="left",a.fillStyle="rgba(255, 255, 255, 0.45)",a.font="500 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",a.fillText("Mahuawan · Gopalganj, Bihar · rehandominatorsmahuawan.github.io",72,608);const p=()=>{Ko(s.toDataURL("image/png"),`RDM-Pass-${e.id}.png`),N(`${e.name} Apple-style ID Card downloaded!`)},f=new Image;f.crossOrigin="anonymous",f.onload=()=>{a.save(),a.beginPath(),a.arc(166,266,82,0,Math.PI*2),a.closePath(),a.clip(),a.drawImage(f,84,184,164,164),a.restore(),p()},f.onerror=p,f.src=Hn(e.image)||q.logoPath}function Yo(t){const e=t||(b.matches||[])[0]||{opponent:"Opponent XI",ourScore:"TBD",oppScore:"TBD",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),result:"Official Match Centre"},n=document.createElement("canvas");n.width=1080,n.height=1350;const r=n.getContext("2d"),s=r.createLinearGradient(0,0,1080,1350);s.addColorStop(0,"#07070b"),s.addColorStop(.5,"#12131c"),s.addColorStop(1,"#09090d"),r.fillStyle=s,r.fillRect(0,0,1080,1350);const a=r.createRadialGradient(540,260,20,540,260,540);a.addColorStop(0,"rgba(99, 102, 241, 0.25)"),a.addColorStop(1,"rgba(99, 102, 241, 0)"),r.fillStyle=a,r.fillRect(0,0,1080,900),oe(r,44,44,992,1262,48),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=2,r.stroke(),oe(r,370,104,340,44,22),r.fillStyle="rgba(255, 255, 255, 0.10)",r.fill(),r.textAlign="center",r.fillStyle="#f5c869",r.font="700 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText("MATCHDAY SCORECARD",540,133),r.fillStyle="#ffffff",r.font="700 44px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText("REHAN DOMINATORS",540,396),r.fillStyle="rgba(255, 255, 255, 0.65)",r.font="500 26px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText(`${e.venue||"Mahuawan Ground, Gopalganj"} · ${e.date||""}`,540,442);const i=(c,d,u,p,f)=>{oe(r,96,c,888,214,34),r.fillStyle="rgba(255, 255, 255, 0.06)",r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.12)",r.lineWidth=1.5,r.stroke(),oe(r,126,c+66,8,82,4),r.fillStyle=f,r.fill(),r.textAlign="left",r.fillStyle="#ffffff",r.font="700 36px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText(d,158,c+98),r.fillStyle="rgba(255, 255, 255, 0.56)",r.font="500 24px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText(p?`Overs ${p}`:"Official Innings",158,c+144),r.textAlign="right",r.fillStyle="#ffffff",r.font="700 84px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText(u||"—",944,c+136)};i(520,"RDM Mahuawan",e.ourScore||"TBD",e.ourOvers||e.overs||"","#818cf8"),r.textAlign="center",r.fillStyle="rgba(255, 255, 255, 0.44)",r.font="700 26px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText("VS",540,790),i(836,e.opponent||"Opponent XI",e.oppScore||"TBD",e.oppOvers||"","#38bdf8"),oe(r,140,1112,800,78,39),r.fillStyle="rgba(245, 200, 105, 0.14)",r.fill(),r.strokeStyle="rgba(245, 200, 105, 0.42)",r.stroke(),r.textAlign="center",r.fillStyle="#f5c869",r.font="700 28px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText(String(e.result||"One Team · One Dream · One Domination").slice(0,44),540,1161),r.fillStyle="rgba(255, 255, 255, 0.46)",r.font="500 22px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",r.fillText("rehandominatorsmahuawan.github.io",540,1252);const o=()=>{Ko(n.toDataURL("image/png"),"RDM-Match-Poster.png"),N("Apple-style Match Poster PNG downloaded!")},l=new Image;l.crossOrigin="anonymous",l.onload=()=>{r.save(),r.beginPath(),r.arc(540,260,74,0,Math.PI*2),r.closePath(),r.clip(),r.drawImage(l,466,186,148,148),r.restore(),o()},l.onerror=o,l.src=b.brandLogo||q.logoPath}function Pu({navigateTo:t,openPlayerDetail:e}){const n=Pt(),r=s=>{const a=String(s||"").trim().toLowerCase(),i=[];[["home","Home","Team overview & captaincy",()=>t({screen:"public",publicTab:"home"})],["squad","Squad","17 registered players",()=>t({screen:"public",publicTab:"squad"})],["matches","Matches","Fixtures, live scores & results",()=>t({screen:"public",publicTab:"matches"})],["gallery","Gallery","Photos & album highlights",()=>t({screen:"public",publicTab:"gallery"})],["xi","Playing XI","Matchday XI & availability",()=>t({screen:"public",publicTab:"xi"})],["records","Records","Leaderboards & MVP rankings",()=>t({screen:"subpage",morePage:"records"})],["tournaments","Tournaments","Campaigns & head-to-head",()=>t({screen:"subpage",morePage:"tournaments"})],["honours","Honours","2× MPL trophy cabinet",()=>t({screen:"subpage",morePage:"honours"})],["news","News","Team desk & announcements",()=>t({screen:"subpage",morePage:"news"})],["updates","Updates","Releases & changelog",()=>t({screen:"subpage",morePage:"updates"})],["socials","Socials","Channels & Captain desk",()=>t({screen:"subpage",morePage:"socials"})],["download","Get App","Android APK & updates",()=>t({screen:"subpage",morePage:"download"})]].forEach(([c,d,u,p])=>{(!a||d.toLowerCase().includes(a)||u.toLowerCase().includes(a)||c.includes(a))&&i.push({kind:"Page",title:d,sub:u,run:p})});const l=[["calc","RRR & Chase Calculator","Match Centre tool · required run rate"],["poster","Match Result Poster PNG","Apple Sports 1080×1350 card"],["challenge","Challenge RDM","Book a friendly match with Captain"]];return n&&l.push(["ledger","Match Fee & Expense Tracker","Admin · team fund ledger"],["attendance","Attendance Tracker","Admin · practice & matchday count"],["kits","Jersey & Kit Size Sheet","Admin · player sizes & status"],["scouting","Opponent Scouting Notes","Admin · matchday strategy"],["reminder","WhatsApp Match Reminder","Admin · Hinglish / EN message"]),l.forEach(([c,d,u])=>{(!a||d.toLowerCase().includes(a)||u.toLowerCase().includes(a))&&i.push({kind:jo.has(c)?"Admin":"Tool",title:d,sub:u,run:()=>Se(c)})}),(b.players||[]).forEach(c=>{const d=`${c.id} ${c.name} ${c.role||""} ${c.nick||""} ${c.jersey||""}`.toLowerCase();(!a&&i.length<18||a&&d.includes(a))&&i.push({kind:"Player",title:c.name,sub:`${c.id}${c.jersey?" · #"+c.jersey:""} · ${c.role||""}`,run:()=>e(c.id)})}),(b.matches||[]).forEach(c=>{const d=`${c.opponent||""} ${c.venue||""} ${c.date||""} ${c.result||""}`.toLowerCase();a&&d.includes(a)&&i.push({kind:"Match",title:`RDM vs ${c.opponent||"Opponent"}`,sub:`${c.date||""} · ${c.result||c.venue||""}`,run:()=>t({screen:"public",publicTab:"matches"})})}),(b.honours||[]).forEach(c=>{a&&`${c.year} ${c.title} ${c.sub}`.toLowerCase().includes(a)&&i.push({kind:"Trophy",title:`${c.year} · ${c.title}`,sub:c.sub||"",run:()=>t({screen:"subpage",morePage:"honours"})})}),(b.news||[]).forEach(c=>{a&&`${c.title||""} ${c.text||""}`.toLowerCase().includes(a)&&i.push({kind:"News",title:c.title||"Announcement",sub:(c.text||"").slice(0,48),run:()=>t({screen:"subpage",morePage:"news"})})}),i.slice(0,22)};Ot({title:"Spotlight Search",subtitle:"Search players, matches, records, trophies & tools",bodyHtml:`
      <div class="rdmApkSpotWrap">
        <input type="search" id="rdmApkSpotInput" class="rdmApkInput" placeholder="Search RDM app..." autocomplete="off">
        <div id="rdmApkSpotList" class="rdmApkSpotList"></div>
      </div>
    `,onReady:(s,a)=>{const i=s.querySelector("#rdmApkSpotInput"),o=s.querySelector("#rdmApkSpotList"),l=c=>{const d=r(c);o.innerHTML=d.map((u,p)=>`
          <button type="button" class="rdmApkSpotRow" data-spot-i="${p}">
            <span class="rdmApkSpotTag">${h(u.kind)}</span>
            <div class="rdmApkSpotCopy"><strong>${h(u.title)}</strong><small>${h(u.sub)}</small></div>
            <span class="rdmApkSpotChev">›</span>
          </button>
        `).join("")||'<div class="emptyState" style="margin:8px 0;">Nothing matched your search.</div>',o.querySelectorAll("[data-spot-i]").forEach(u=>{u.onclick=()=>{var f;const p=d[Number(u.dataset.spotI)];a(),(f=p==null?void 0:p.run)==null||f.call(p)}})};l(""),i.addEventListener("input",c=>l(c.target.value)),setTimeout(()=>i.focus(),60)}})}function Se(t){if(jo.has(t)&&!Pt()){N("Admin login required for this tool");return}const e=Go(),n={calc:"D/L & Run Rate Calculator",poster:"Match Result Poster",challenge:"Challenge RDM",ledger:"Match Fee & Expense Tracker",attendance:"Practice & Match Attendance",kits:"Jersey & Kit Size Sheet",scouting:"Opponent Scouting Notes",reminder:"WhatsApp Match Reminder"};if(t==="calc"){const r=()=>{const s=Me.calc,a=Math.max(6,Math.round(s.overs*6)),i=Math.max(0,Math.min(a,s.bowled)),o=Math.max(0,a-i),l=Math.max(0,s.target-s.runs),c=i?(s.runs/i*6).toFixed(2):"0.00",d=o?(l/o*6).toFixed(2):"—",u=i?Math.round(s.runs/i*a):s.target;return`
        <div class="rdmApkGrid2">
          <label class="rdmApkField">Target Runs<input type="number" class="rdmApkInput" data-tc="target" value="${s.target}"></label>
          <label class="rdmApkField">Total Overs<input type="number" class="rdmApkInput" data-tc="overs" value="${s.overs}"></label>
          <label class="rdmApkField">Current Runs<input type="number" class="rdmApkInput" data-tc="runs" value="${s.runs}"></label>
          <label class="rdmApkField">Balls Bowled<input type="number" class="rdmApkInput" data-tc="bowled" value="${i}"></label>
        </div>
        <div class="rdmApkStat4">
          <div><span>Runs Needed</span><strong>${l}</strong></div>
          <div><span>Balls Left</span><strong>${o}</strong></div>
          <div><span>Current RR</span><strong>${c}</strong></div>
          <div><span>Required RR</span><strong>${d}</strong></div>
        </div>
        <div class="rdmApkFootNote">Projected Score at Current Pace: <b>${u}</b></div>
      `};Ot({title:n[t],bodyHtml:`<div id="rdmApkCalcWrap" class="rdmApkStack">${r()}</div>`,onReady:s=>{const a=s.querySelector("#rdmApkCalcWrap"),i=()=>a.querySelectorAll("[data-tc]").forEach(o=>{o.oninput=()=>{Me.calc[o.dataset.tc]=Number(o.value)||0,a.innerHTML=r(),i()}});i()}});return}if(t==="poster"){const r=(b.matches||[])[0]||{opponent:"Opponent XI",ourScore:"TBD",oppScore:"TBD",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10)};Ot({title:n[t],bodyHtml:`
        <div class="rdmApkStack rdmApkCenter">
          <div class="rdmApkPosterMock">
            <span>MATCHDAY SCORECARD</span>
            <strong>RDM ${h(r.ourScore||"TBD")} vs ${h(r.opponent||"Opponent")} ${h(r.oppScore||"TBD")}</strong>
            <small>${h(r.venue||"Mahuawan Ground")} · ${h(r.date||"")}</small>
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkDlPosterBtn">Download Apple-Style Poster PNG</button>
          <small class="rdmApkMuted">1080×1350 dark obsidian card ready for WhatsApp Status &amp; Stories.</small>
        </div>
      `,onReady:s=>{s.querySelector("#rdmApkDlPosterBtn").onclick=()=>Yo(r)}});return}if(t==="challenge"){const r=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],s=["January","February","March","April","May","June","July","August","September","October","November","December"],a=f=>`${r[f.getDay()]}, ${f.getDate()} ${s[f.getMonth()]} ${f.getFullYear()}`,i=(f,m)=>f.getFullYear()===m.getFullYear()&&f.getMonth()===m.getMonth()&&f.getDate()===m.getDate(),o=new Date;o.setHours(0,0,0,0);const l=new Date(o);l.setDate(o.getDate()+((7-o.getDay())%7||7));let c=new Date(l),d=c.getFullYear(),u=c.getMonth(),p=!1;Ot({title:n[t],subtitle:"Send a friendly match challenge to Captain Rehan Akhtar",bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Team Name<input id="rdmApkChTeam" class="rdmApkInput" placeholder="e.g. Royal Strikers XI"></label>
            <div class="rdmApkField">
              <span>Preferred Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkChDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkChDateText">${h(a(c))}</span>
                </span>
                <svg class="rdmDateChev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="rdmIosCalPop" id="rdmApkChCalPop" hidden></div>
            <label class="rdmApkField">Format / Overs<input id="rdmApkChOv" class="rdmApkInput" placeholder="e.g. T-10 Match"></label>
            <label class="rdmApkField">Venue / Village<input id="rdmApkChVen" class="rdmApkInput" placeholder="e.g. Mahuawan Cricket Ground"></label>
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkChSendBtn">Send on WhatsApp</button>
        </div>
      `,onReady:f=>{const m=f.querySelector("#rdmApkChDateBtn"),g=f.querySelector("#rdmApkChDateText"),y=f.querySelector("#rdmApkChCalPop"),v=()=>{p=!1,y.hidden=!0,m.setAttribute("aria-expanded","false"),m.classList.remove("is-open")},S=()=>{const w=new Date(d,u,1).getDay(),A=new Date(d,u+1,0).getDate(),P=[];for(let E=0;E<w;E++)P.push('<span class="rdmCalEmpty"></span>');for(let E=1;E<=A;E++){const O=new Date(d,u,E),_=O<o,R=i(O,c),I=i(O,o);P.push(`<button type="button" class="rdmCalDay${R?" is-sel":""}${I?" is-today":""}${_?" is-past":""}" data-cday="${E}" ${_?"disabled":""}>${E}</button>`)}y.innerHTML=`
            <div class="rdmCalHead">
              <button type="button" class="rdmCalNav" data-cmov="-1" aria-label="Previous month">‹</button>
              <strong>${s[u]} ${d}</strong>
              <button type="button" class="rdmCalNav" data-cmov="1" aria-label="Next month">›</button>
            </div>
            <div class="rdmCalQuick">
              <button type="button" data-cq="tomorrow">Tomorrow</button>
              <button type="button" data-cq="sun">This Sunday</button>
              <button type="button" data-cq="nextsun">Next Sunday</button>
            </div>
            <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
            <div class="rdmCalGrid">${P.join("")}</div>
          `,y.querySelectorAll("[data-cmov]").forEach(E=>{E.onclick=()=>{u+=Number(E.dataset.cmov),u<0&&(u=11,d--),u>11&&(u=0,d++),S()}}),y.querySelectorAll("[data-cq]").forEach(E=>{E.onclick=()=>{const O=new Date(o);E.dataset.cq==="tomorrow"?O.setDate(o.getDate()+1):E.dataset.cq==="sun"?O.setDate(o.getDate()+((7-o.getDay())%7||7)):E.dataset.cq==="nextsun"&&O.setDate(o.getDate()+((7-o.getDay())%7||7)+7),c=O,d=O.getFullYear(),u=O.getMonth(),g.textContent=a(c),v()}}),y.querySelectorAll("[data-cday]").forEach(E=>{E.onclick=()=>{c=new Date(d,u,Number(E.dataset.cday)),g.textContent=a(c),v()}})};m.onclick=()=>{p=!p,y.hidden=!p,m.setAttribute("aria-expanded",String(p)),m.classList.toggle("is-open",p),p&&S()},f.querySelector("#rdmApkChSendBtn").onclick=()=>{const w=(f.querySelector("#rdmApkChTeam").value||"").trim()||"Royal Strikers XI",A=a(c),P=(f.querySelector("#rdmApkChOv").value||"").trim()||"T-10 Match",E=(f.querySelector("#rdmApkChVen").value||"").trim()||"Mahuawan Cricket Ground",O=["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏","","🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑","🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🔹 𝑻𝒆𝒂𝒎 : ${tr(w)}`,`📅 𝑫𝒂𝒕𝒆 : ${tr(A)}`,`🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${tr(P)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${tr(E)}`,"","📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!","✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:","🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.","🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!","🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑"].join(`
`);Ze(`https://wa.me/918521254605?text=${encodeURIComponent(O)}`)}}});return}if(t==="ledger"){const r=e.ledger.filter(a=>a.type==="IN").reduce((a,i)=>a+(+i.amt||0),0),s=e.ledger.filter(a=>a.type==="OUT").reduce((a,i)=>a+(+i.amt||0),0);Ot({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Collected</span><strong>₹${r}</strong></div>
            <div><span>Spent</span><strong>₹${s}</strong></div>
            <div><span>Balance</span><strong>₹${r-s}</strong></div>
          </div>
          <div class="rdmApkList">
            ${e.ledger.map((a,i)=>`<div class="rdmApkRow"><div><strong>${h(a.item)}</strong><small>${h(a.date)}</small></div><span class="${a.type==="IN"?"is-pos":"is-neg"}">${a.type==="IN"?"+":"-"}₹${a.amt}</span><button type="button" class="btnGhost btnSm" data-ldel="${i}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddLedgerBtn">+ Add Entry</button>
        </div>
      `,onReady:(a,i)=>{a.querySelectorAll("[data-ldel]").forEach(o=>o.onclick=()=>{e.ledger.splice(+o.dataset.ldel,1),We(e),i(),Se("ledger")}),a.querySelector("#rdmApkAddLedgerBtn").onclick=()=>{i(),pe({title:"Add Fund / Expense",fields:[{name:"item",label:"Description",type:"text",required:!0},{name:"amt",label:"Amount (₹)",type:"number",value:"500",required:!0},{name:"type",label:"Type (IN or OUT)",type:"text",value:"IN",required:!0}],onSubmit:async o=>{e.ledger.unshift({date:new Date().toISOString().slice(0,10),item:o.item||"Team Fund",type:String(o.type).toUpperCase()==="OUT"?"OUT":"IN",amt:+o.amt||0}),We(e),Se("ledger")}})}}});return}if(t==="attendance"){Ot({title:n[t],subtitle:"Tap any player to record +1 session",bodyHtml:`
        <div class="rdmApkGrid2">
          ${(b.players||[]).map(r=>`<button type="button" class="rdmApkTile" data-att="${h(r.id)}"><strong>${h(r.name)}</strong><span>${+e.attendance[r.id]||0} sessions · +1</span></button>`).join("")}
        </div>
      `,onReady:(r,s)=>{r.querySelectorAll("[data-att]").forEach(a=>a.onclick=()=>{e.attendance[a.dataset.att]=(+e.attendance[a.dataset.att]||0)+1,We(e),s(),Se("attendance")})}});return}if(t==="kits"){Ot({title:n[t],bodyHtml:`
        <div class="rdmApkList">
          ${(b.players||[]).map(r=>{const s=e.kits[r.id]||{size:"M / L",status:"Issued"};return`<div class="rdmApkRow"><div><strong>${h(r.name)} ${r.jersey?"#"+h(r.jersey):""}</strong><small>Size: ${h(s.size)} · ${h(s.status)}</small></div><button type="button" class="btnSecondary btnSm" data-kedit="${h(r.id)}">Edit</button></div>`}).join("")}
        </div>
      `,onReady:(r,s)=>{r.querySelectorAll("[data-kedit]").forEach(a=>a.onclick=()=>{const i=a.dataset.kedit,o=e.kits[i]||{size:"M",status:"Issued"};s(),pe({title:`Kit · ${i}`,fields:[{name:"size",label:"Jersey Size (S/M/L/XL)",type:"text",value:o.size},{name:"status",label:"Status (Issued / Pending)",type:"text",value:o.status}],onSubmit:async l=>{e.kits[i]={size:l.size||"M",status:l.status||"Issued"},We(e),Se("kits")}})})}});return}if(t==="scouting"){Ot({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${e.scouting.map((r,s)=>`<div class="rdmApkRow"><div><strong>${h(r.team)}</strong><small>Danger: ${h(r.danger)} · Plan: ${h(r.plan)}</small></div><button type="button" class="btnGhost btnSm" data-sdel="${s}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddScoutBtn">+ Add Scouting Note</button>
        </div>
      `,onReady:(r,s)=>{r.querySelectorAll("[data-sdel]").forEach(a=>a.onclick=()=>{e.scouting.splice(+a.dataset.sdel,1),We(e),s(),Se("scouting")}),r.querySelector("#rdmApkAddScoutBtn").onclick=()=>{s(),pe({title:"Opponent Scouting Note",fields:[{name:"team",label:"Opponent Team",type:"text",required:!0},{name:"danger",label:"Key Danger Player",type:"text"},{name:"plan",label:"Winning Plan",type:"text"}],onSubmit:async a=>{e.scouting.unshift({team:a.team||"Opponent",danger:a.danger||"—",plan:a.plan||"—"}),We(e),Se("scouting")}})}}});return}if(t==="reminder"){const r=(b.matches||[])[0]||{opponent:"Opponent XI",date:"Sunday Morning",venue:"Mahuawan Ground"},s=()=>Me.remLang==="HI"?`🏏 *REHAN DOMINATORS MAHUAWAN*
Match Reminder!
🆚 ${r.opponent}
📅 ${r.date||"TBD"}
📍 ${r.venue||"Mahuawan Ground"}
⏰ Toss se 30 min pehle zaroor pahuche!
One Team · One Dream · One Domination`:`🏏 *REHAN DOMINATORS MAHUAWAN*
Matchday Reminder!
🆚 ${r.opponent}
📅 ${r.date||"TBD"}
📍 ${r.venue||"Mahuawan Ground"}
⏰ Report 30 minutes before toss.`;Ot({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkSeg">
            <button type="button" class="${Me.remLang==="HI"?"is-on":""}" data-rl="HI">Hinglish</button>
            <button type="button" class="${Me.remLang==="EN"?"is-on":""}" data-rl="EN">English</button>
          </div>
          <pre class="rdmApkPre" id="rdmApkRemPre">${h(s())}</pre>
          <div class="rdmApkBtnRow">
            <button type="button" class="btnPrimary btnSm" id="rdmApkRemWaBtn">Share on WhatsApp</button>
            <button type="button" class="btnSecondary btnSm" id="rdmApkRemCopyBtn">Copy Text</button>
          </div>
        </div>
      `,onReady:a=>{a.querySelectorAll("[data-rl]").forEach(i=>i.onclick=()=>{Me.remLang=i.dataset.rl,a.querySelectorAll("[data-rl]").forEach(o=>o.classList.toggle("is-on",o.dataset.rl===Me.remLang)),a.querySelector("#rdmApkRemPre").textContent=s()}),a.querySelector("#rdmApkRemWaBtn").onclick=()=>Ze(`https://wa.me/?text=${encodeURIComponent(s())}`),a.querySelector("#rdmApkRemCopyBtn").onclick=()=>{var i;(i=navigator.clipboard)==null||i.writeText(s()),N("Copied for WhatsApp!")}}})}}function xu(){const t=Pt(),e=(n,r)=>`<button type="button" class="drawerNavBtn" data-apk-tool="${n}"><span class="drawerNavLeft"><span>${h(r)}</span></span><span aria-hidden="true">›</span></button>`;return`
    <div class="drawerGroupLabel" style="margin-top:12px;">Quick Tools</div>
    ${e("calc","RRR Calculator")}
    ${e("poster","Match Poster PNG")}
    ${e("challenge","Challenge RDM")}
    ${t?`
      <div class="drawerGroupLabel" style="margin-top:12px;">Admin Tools</div>
      ${e("ledger","Fee Ledger")}
      ${e("attendance","Attendance")}
      ${e("kits","Kit Sizes")}
      ${e("scouting","Scouting Notes")}
      ${e("reminder","WA Reminder")}
    `:""}
  `}function Mu(){return`
    <div class="rdmApkToolsBar">
      <span class="rdmApkToolsLbl">Match Utilities</span>
      <div class="rdmApkToolsBtns">
        <button type="button" class="btnSecondary btnSm" data-apk-tool="calc">RRR Calculator</button>
        <button type="button" class="btnSecondary btnSm" data-apk-tool="poster">Match Poster PNG</button>
      </div>
    </div>
  `}function _u(){return Pt()?`
    <div class="surfaceCard rdmApkOpsCard">
      <span class="sectionKicker">Admin Only</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Team Operations Desk</h3>
      <div class="rdmApkOpsGrid">
        <button type="button" data-apk-tool="ledger"><strong>Fee Ledger</strong><small>Income &amp; expenses</small></button>
        <button type="button" data-apk-tool="attendance"><strong>Attendance</strong><small>Session counter</small></button>
        <button type="button" data-apk-tool="kits"><strong>Kit Sizes</strong><small>Jersey inventory</small></button>
        <button type="button" data-apk-tool="scouting"><strong>Scouting Notes</strong><small>Opponent plans</small></button>
        <button type="button" data-apk-tool="reminder"><strong>WA Reminder</strong><small>Matchday message</small></button>
      </div>
    </div>
  `:""}function Eu(){return`
    <div class="surfaceCard" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="sectionKicker">Friendly Fixtures</span>
        <strong style="display:block;font-size:0.96rem;">Challenge Rehan Dominators</strong>
        <span style="font-size:0.78rem;color:var(--ink-muted);">Send a styled WhatsApp match challenge straight to Captain Rehan.</span>
      </div>
      <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge RDM</button>
    </div>
  `}function Cu({player:t,stat:e}){if(!t)return"";const n=zo(t.id),r=n.last5?n.last5.split(/[\s,|/]+/).map(l=>parseInt(l,10)||0).slice(-5):[],s=r.length?Math.max(...r,10):10,a=[];/captain/i.test(t.role||"")&&!/vice/i.test(t.role||"")&&a.push("Skipper"),((e==null?void 0:e.runs)||n.runs)>=50&&a.push("50+ Runs Club"),((e==null?void 0:e.wickets)||n.wkts)>=5&&a.push("5+ Wkts Haul"),((e==null?void 0:e.economy)||n.econ)>0&&((e==null?void 0:e.economy)||n.econ)<6&&a.push("Economy < 6");const i=String(t.name||"").toLowerCase(),o=(b.gallery||[]).filter(l=>String(l.caption||"").toLowerCase().includes(i));return`
    ${a.length?`<div class="rdmMilestonesStrip" style="margin-top:8px;">${a.map(l=>`<span class="rdmMilestoneTag is-gold">${h(l)}</span>`).join("")}</div>`:""}
    ${r.length?`
      <section class="surfaceCard rdmApkMiniChartCard">
        <span class="sectionKicker">Form Trend</span>
        <div class="rdmApkMiniBars">${r.map(l=>`<div class="rdmApkMiniCol"><div class="rdmApkMiniFill" style="height:${Math.max(12,Math.round(l/s*100))}%"></div><small>${l}</small></div>`).join("")}</div>
      </section>
    `:""}
    ${o.length?`
      <section class="surfaceCard">
        <span class="sectionKicker">Gallery</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:8px;">Match Photos (${o.length})</h2>
        <div class="rdmApkPhotoStrip">${o.slice(0,6).map(l=>`<img src="${h(l.image)}" alt="${h(l.caption||t.name)}" data-apk-zoom="${h(l.image)}">`).join("")}</div>
      </section>
    `:""}
  `}function Ru(t){if(!t)return"";const e=t.toss?`Toss: ${t.toss}`:t.venue||"Official Match",n=t.fow?` · FoW: ${t.fow}`:"",r=`🏏 RDM Match Update
RDM ${t.ourScore||"TBD"} vs ${t.opponent||"Opponent"} ${t.oppScore||"TBD"}
${t.result||t.date||""}
rehandominatorsmahuawan.github.io`,s=h(t._docId||t.id||"");return`
    <div class="rdmApkSubtleMatch">
      <span>${h(e+n)}</span>
      <div class="rdmApkSubtleBtns">
        <button type="button" class="btnGhost btnSm" data-apk-share-match="${encodeURIComponent(r)}">Share</button>
        <button type="button" class="btnGhost btnSm" data-apk-poster-match="${s}">Poster</button>
      </div>
    </div>
  `}function Tu(t){var s,a;if(!t)return"";const e=Go(),n=Number(((s=e.attendance)==null?void 0:s[t.id])||0),r=((a=e.kits)==null?void 0:a[t.id])||{size:"M / L",status:"Issued"};return`
    <section class="surfaceCard">
      <span class="sectionKicker">My Team Details</span>
      <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Attendance &amp; Kit Info</h2>
      <div class="rdmApkSelfGrid">
        <div class="rdmApkSelfItem"><span>Attendance</span><strong>${n} Sessions</strong></div>
        <div class="rdmApkSelfItem"><span>Jersey Size</span><strong>${h(r.size||"M / L")}</strong></div>
        <div class="rdmApkSelfItem"><span>Kit Status</span><strong>${h(r.status||"Issued")}</strong></div>
      </div>
      <button type="button" class="btnSecondary btnSm btnFull" style="margin-top:10px;" data-apk-wallet-pass="${h(t.id)}">Download Wallet ID Pass PNG</button>
    </section>
  `}function Nu({root:t,navigateTo:e,openPlayerDetail:n,closeDrawer:r}){var s;t&&((s=t.querySelector("#btnOpenSpotlight"))==null||s.addEventListener("click",()=>Pu({navigateTo:e,openPlayerDetail:n})),t.querySelectorAll("[data-apk-tool]").forEach(a=>{a.addEventListener("click",()=>{r==null||r(),Se(a.dataset.apkTool)})}),t.querySelectorAll("[data-apk-wallet-pass]").forEach(a=>{a.addEventListener("click",()=>Xo(a.dataset.apkWalletPass))}),t.querySelectorAll("[data-apk-share-match]").forEach(a=>{a.addEventListener("click",i=>{i.stopPropagation(),Ze(`https://wa.me/?text=${a.dataset.apkShareMatch}`)})}),t.querySelectorAll("[data-apk-poster-match]").forEach(a=>{a.addEventListener("click",i=>{i.stopPropagation();const o=a.dataset.apkPosterMatch,l=(b.matches||[]).find(c=>String(c._docId||c.id||"")===o)||(b.matches||[])[0];Yo(l)})}),t.querySelectorAll("[data-apk-zoom]").forEach(a=>{a.addEventListener("click",()=>Ra(a.dataset.apkZoom,a.alt||"Photo"))}))}const ia="rdm-notify-baseline-v1",Fr="rdm-alerts-history-v1",Jo="rdm-perm-prompted-v1",Lu=40;function Qo(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function Tn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function Bu(){try{return localStorage.getItem(Jo)!=="1"}catch{return!1}}function hn(){try{localStorage.setItem(Jo,"1")}catch{}}function Vn(){const t=Qo(Fr,[]);return Array.isArray(t)?t:[]}function Zo(){return Vn().filter(t=>!t.read).length}function tl(){const t=Vn().map(e=>({...e,read:!0}));Tn(Fr,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function el(){Tn(Fr,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Iu(t){if(!t.length)return;const e=Vn(),n=[...t,...e].slice(0,Lu);Tn(Fr,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Du(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const s=String(n.matchStatus||n.status||n.result||"").trim(),a=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${s}|${a}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||a||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official team notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"public",publicTab:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function er(t){var o,l,c;if(!t||!((o=t.players)!=null&&o.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=Du(t),n=Qo(ia,null);if(!n||!n.initialized){const d={};Object.keys(e).forEach(u=>{d[u]=e[u].sig}),Tn(ia,{initialized:!0,signatures:d,updatedAt:Date.now()});return}const r=n.signatures||{},s=[],a=Date.now();Object.entries(e).forEach(([d,u])=>{const p=r[d];p!==u.sig&&(p===void 0||!d.startsWith("player:"))&&s.push({id:`${d}:${a}`,title:u.title,body:u.body,tag:u.tag,target:u.target,timeMs:a,read:!1})});const i={};if(Object.keys(e).forEach(d=>{i[d]=e[d].sig}),Tn(ia,{initialized:!0,signatures:i,updatedAt:a}),s.length){Iu(s);const d=s.slice(0,3);for(let u=0;u<d.length;u++){const p=d[u];await $d({title:p.title,body:p.body,tag:p.tag,id:Math.floor(a%1e5+u)})}}}function $n(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function nl(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function ks(t){let e,n,r;t.length!==2?(e=$n,n=(o,l)=>$n(t(o),l),r=(o,l)=>t(o)-l):(e=t===$n||t===nl?t:Ou,n=t,r=t);function s(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;n(o[u],l)<0?c=u+1:d=u}while(c<d)}return c}function a(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;n(o[u],l)<=0?c=u+1:d=u}while(c<d)}return c}function i(o,l,c=0,d=o.length){const u=s(o,l,c,d-1);return u>c&&r(o[u-1],l)>-r(o[u],l)?u-1:u}return{left:s,center:i,right:a}}function Ou(){return 0}function Fu(t){return t===null?NaN:+t}const Uu=ks($n),La=Uu.right;ks(Fu).center;class Ba extends Map{constructor(e,n=Wu){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,s]of e)this.set(r,s)}get(e){return super.get(Mi(this,e))}has(e){return super.has(Mi(this,e))}set(e,n){return super.set(qu(this,e),n)}delete(e){return super.delete(Hu(this,e))}}function Mi({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function qu({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function Hu({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function Wu(t){return t!==null&&typeof t=="object"?t.valueOf():t}const Vu=Math.sqrt(50),ju=Math.sqrt(10),Gu=Math.sqrt(2);function mr(t,e,n){const r=(e-t)/Math.max(0,n),s=Math.floor(Math.log10(r)),a=r/Math.pow(10,s),i=a>=Vu?10:a>=ju?5:a>=Gu?2:1;let o,l,c;return s<0?(c=Math.pow(10,-s)/i,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,s)*i,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?mr(t,e,n*2):[o,l,c]}function rl(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[s,a,i]=r?mr(e,t,n):mr(t,e,n);if(!(a>=s))return[];const o=a-s+1,l=new Array(o);if(r)if(i<0)for(let c=0;c<o;++c)l[c]=(a-c)/-i;else for(let c=0;c<o;++c)l[c]=(a-c)*i;else if(i<0)for(let c=0;c<o;++c)l[c]=(s+c)/-i;else for(let c=0;c<o;++c)l[c]=(s+c)*i;return l}function br(t,e,n){return e=+e,t=+t,n=+n,mr(t,e,n)[2]}function al(t,e,n){e=+e,t=+t,n=+n;const r=e<t,s=r?br(e,t,n):br(t,e,n);return(r?-1:1)*(s<0?1/-s:s)}function sl(t,e,n){t=+t,e=+e,n=(s=arguments.length)<2?(e=t,t=0,1):s<3?1:+n;for(var r=-1,s=Math.max(0,Math.ceil((e-t)/n))|0,a=new Array(s);++r<s;)a[r]=t+r*n;return a}function zu(t){return t}var Ku=4,_i=1e-6;function Xu(t){return"translate(0,"+t+")"}function Yu(t){return e=>+t(e)}function Ju(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function Qu(){return!this.__axis}function Zu(t,e){var n=[],r=null,s=null,a=6,i=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",u=Xu;function p(f){var m=r??(e.ticks?e.ticks.apply(e,n):e.domain()),g=s??(e.tickFormat?e.tickFormat.apply(e,n):zu),y=Math.max(a,0)+o,v=e.range(),S=+v[0]+l,w=+v[v.length-1]+l,A=(e.bandwidth?Ju:Yu)(e.copy(),l),P=f.selection?f.selection():f,E=P.selectAll(".domain").data([null]),O=P.selectAll(".tick").data(m,e).order(),_=O.exit(),R=O.enter().append("g").attr("class","tick"),I=O.select("line"),H=O.select("text");E=E.merge(E.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),O=O.merge(R),I=I.merge(R.append("line").attr("stroke","currentColor").attr(d+"2",c*a)),H=H.merge(R.append("text").attr("fill","currentColor").attr(d,c*y).attr("dy","0.32em")),f!==P&&(E=E.transition(f),O=O.transition(f),I=I.transition(f),H=H.transition(f),_=_.transition(f).attr("opacity",_i).attr("transform",function(C){return isFinite(C=A(C))?u(C+l):this.getAttribute("transform")}),R.attr("opacity",_i).attr("transform",function(C){var D=this.parentNode.__axis;return u((D&&isFinite(D=D(C))?D:A(C))+l)})),_.remove(),E.attr("d",i?"M"+c*i+","+S+"H"+l+"V"+w+"H"+c*i:"M"+l+","+S+"V"+w),O.attr("opacity",1).attr("transform",function(C){return u(A(C)+l)}),I.attr(d+"2",c*a),H.attr(d,c*y).text(g),P.filter(Qu).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),P.each(function(){this.__axis=A})}return p.scale=function(f){return arguments.length?(e=f,p):e},p.ticks=function(){return n=Array.from(arguments),p},p.tickArguments=function(f){return arguments.length?(n=f==null?[]:Array.from(f),p):n.slice()},p.tickValues=function(f){return arguments.length?(r=f==null?null:Array.from(f),p):r&&r.slice()},p.tickFormat=function(f){return arguments.length?(s=f,p):s},p.tickSize=function(f){return arguments.length?(a=i=+f,p):a},p.tickSizeInner=function(f){return arguments.length?(a=+f,p):a},p.tickSizeOuter=function(f){return arguments.length?(i=+f,p):i},p.tickPadding=function(f){return arguments.length?(o=+f,p):o},p.offset=function(f){return arguments.length?(l=+f,p):l},p}function il(t){return Zu(Ku,t)}var tp={value:()=>{}};function $s(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new lr(n)}function lr(t){this._=t}function ep(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",s=n.indexOf(".");if(s>=0&&(r=n.slice(s+1),n=n.slice(0,s)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}lr.prototype=$s.prototype={constructor:lr,on:function(t,e){var n=this._,r=ep(t+"",n),s,a=-1,i=r.length;if(arguments.length<2){for(;++a<i;)if((s=(t=r[a]).type)&&(s=np(n[s],t.name)))return s;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++a<i;)if(s=(t=r[a]).type)n[s]=Ei(n[s],t.name,e);else if(e==null)for(s in n)n[s]=Ei(n[s],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new lr(t)},call:function(t,e){if((s=arguments.length-2)>0)for(var n=new Array(s),r=0,s,a;r<s;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(a=this._[t],r=0,s=a.length;r<s;++r)a[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],s=0,a=r.length;s<a;++s)r[s].value.apply(e,n)}};function np(t,e){for(var n=0,r=t.length,s;n<r;++n)if((s=t[n]).name===e)return s.value}function Ei(t,e,n){for(var r=0,s=t.length;r<s;++r)if(t[r].name===e){t[r]=tp,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var Ia="http://www.w3.org/1999/xhtml",Da={svg:"http://www.w3.org/2000/svg",xhtml:Ia,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function jn(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),Da.hasOwnProperty(e)?{space:Da[e],local:t}:t}function rp(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===Ia&&e.documentElement.namespaceURI===Ia?e.createElement(t):e.createElementNS(n,t)}}function ap(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function As(t){var e=jn(t);return(e.local?ap:rp)(e)}function sp(){}function Ur(t){return t==null?sp:function(){return this.querySelector(t)}}function ip(t){typeof t!="function"&&(t=Ur(t));for(var e=this._groups,n=e.length,r=new Array(n),s=0;s<n;++s)for(var a=e[s],i=a.length,o=r[s]=new Array(i),l,c,d=0;d<i;++d)(l=a[d])&&(c=t.call(l,l.__data__,d,a))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new qt(r,this._parents)}function op(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function lp(){return[]}function Ps(t){return t==null?lp:function(){return this.querySelectorAll(t)}}function cp(t){return function(){return op(t.apply(this,arguments))}}function dp(t){typeof t=="function"?t=cp(t):t=Ps(t);for(var e=this._groups,n=e.length,r=[],s=[],a=0;a<n;++a)for(var i=e[a],o=i.length,l,c=0;c<o;++c)(l=i[c])&&(r.push(t.call(l,l.__data__,c,i)),s.push(l));return new qt(r,s)}function xs(t){return function(){return this.matches(t)}}function ol(t){return function(e){return e.matches(t)}}var up=Array.prototype.find;function pp(t){return function(){return up.call(this.children,t)}}function fp(){return this.firstElementChild}function hp(t){return this.select(t==null?fp:pp(typeof t=="function"?t:ol(t)))}var mp=Array.prototype.filter;function bp(){return Array.from(this.children)}function yp(t){return function(){return mp.call(this.children,t)}}function gp(t){return this.selectAll(t==null?bp:yp(typeof t=="function"?t:ol(t)))}function vp(t){typeof t!="function"&&(t=xs(t));for(var e=this._groups,n=e.length,r=new Array(n),s=0;s<n;++s)for(var a=e[s],i=a.length,o=r[s]=[],l,c=0;c<i;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&o.push(l);return new qt(r,this._parents)}function ll(t){return new Array(t.length)}function wp(){return new qt(this._enter||this._groups.map(ll),this._parents)}function yr(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}yr.prototype={constructor:yr,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function Sp(t){return function(){return t}}function kp(t,e,n,r,s,a){for(var i=0,o,l=e.length,c=a.length;i<c;++i)(o=e[i])?(o.__data__=a[i],r[i]=o):n[i]=new yr(t,a[i]);for(;i<l;++i)(o=e[i])&&(s[i]=o)}function $p(t,e,n,r,s,a,i){var o,l,c=new Map,d=e.length,u=a.length,p=new Array(d),f;for(o=0;o<d;++o)(l=e[o])&&(p[o]=f=i.call(l,l.__data__,o,e)+"",c.has(f)?s[o]=l:c.set(f,l));for(o=0;o<u;++o)f=i.call(t,a[o],o,a)+"",(l=c.get(f))?(r[o]=l,l.__data__=a[o],c.delete(f)):n[o]=new yr(t,a[o]);for(o=0;o<d;++o)(l=e[o])&&c.get(p[o])===l&&(s[o]=l)}function Ap(t){return t.__data__}function Pp(t,e){if(!arguments.length)return Array.from(this,Ap);var n=e?$p:kp,r=this._parents,s=this._groups;typeof t!="function"&&(t=Sp(t));for(var a=s.length,i=new Array(a),o=new Array(a),l=new Array(a),c=0;c<a;++c){var d=r[c],u=s[c],p=u.length,f=xp(t.call(d,d&&d.__data__,c,r)),m=f.length,g=o[c]=new Array(m),y=i[c]=new Array(m),v=l[c]=new Array(p);n(d,u,g,y,v,f,e);for(var S=0,w=0,A,P;S<m;++S)if(A=g[S]){for(S>=w&&(w=S+1);!(P=y[w])&&++w<m;);A._next=P||null}}return i=new qt(i,r),i._enter=o,i._exit=l,i}function xp(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Mp(){return new qt(this._exit||this._groups.map(ll),this._parents)}function _p(t,e,n){var r=this.enter(),s=this,a=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(s=e(s),s&&(s=s.selection())),n==null?a.remove():n(a),r&&s?r.merge(s).order():s}function Ep(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,s=n.length,a=r.length,i=Math.min(s,a),o=new Array(s),l=0;l<i;++l)for(var c=n[l],d=r[l],u=c.length,p=o[l]=new Array(u),f,m=0;m<u;++m)(f=c[m]||d[m])&&(p[m]=f);for(;l<s;++l)o[l]=n[l];return new qt(o,this._parents)}function Cp(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],s=r.length-1,a=r[s],i;--s>=0;)(i=r[s])&&(a&&i.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(i,a),a=i);return this}function Rp(t){t||(t=Tp);function e(u,p){return u&&p?t(u.__data__,p.__data__):!u-!p}for(var n=this._groups,r=n.length,s=new Array(r),a=0;a<r;++a){for(var i=n[a],o=i.length,l=s[a]=new Array(o),c,d=0;d<o;++d)(c=i[d])&&(l[d]=c);l.sort(e)}return new qt(s,this._parents).order()}function Tp(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function Np(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function Lp(){return Array.from(this)}function Bp(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],s=0,a=r.length;s<a;++s){var i=r[s];if(i)return i}return null}function Ip(){let t=0;for(const e of this)++t;return t}function Dp(){return!this.node()}function Op(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var s=e[n],a=0,i=s.length,o;a<i;++a)(o=s[a])&&t.call(o,o.__data__,a,s);return this}function Fp(t){return function(){this.removeAttribute(t)}}function Up(t){return function(){this.removeAttributeNS(t.space,t.local)}}function qp(t,e){return function(){this.setAttribute(t,e)}}function Hp(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Wp(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function Vp(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function jp(t,e){var n=jn(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?Up:Fp:typeof e=="function"?n.local?Vp:Wp:n.local?Hp:qp)(n,e))}function Ms(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Gp(t){return function(){this.style.removeProperty(t)}}function zp(t,e,n){return function(){this.style.setProperty(t,e,n)}}function Kp(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function Xp(t,e,n){return arguments.length>1?this.each((e==null?Gp:typeof e=="function"?Kp:zp)(t,e,n??"")):Ie(this.node(),t)}function Ie(t,e){return t.style.getPropertyValue(e)||Ms(t).getComputedStyle(t,null).getPropertyValue(e)}function Yp(t){return function(){delete this[t]}}function Jp(t,e){return function(){this[t]=e}}function Qp(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function Zp(t,e){return arguments.length>1?this.each((e==null?Yp:typeof e=="function"?Qp:Jp)(t,e)):this.node()[t]}function cl(t){return t.trim().split(/^|\s+/)}function _s(t){return t.classList||new dl(t)}function dl(t){this._node=t,this._names=cl(t.getAttribute("class")||"")}dl.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function ul(t,e){for(var n=_s(t),r=-1,s=e.length;++r<s;)n.add(e[r])}function pl(t,e){for(var n=_s(t),r=-1,s=e.length;++r<s;)n.remove(e[r])}function tf(t){return function(){ul(this,t)}}function ef(t){return function(){pl(this,t)}}function nf(t,e){return function(){(e.apply(this,arguments)?ul:pl)(this,t)}}function rf(t,e){var n=cl(t+"");if(arguments.length<2){for(var r=_s(this.node()),s=-1,a=n.length;++s<a;)if(!r.contains(n[s]))return!1;return!0}return this.each((typeof e=="function"?nf:e?tf:ef)(n,e))}function af(){this.textContent=""}function sf(t){return function(){this.textContent=t}}function of(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function lf(t){return arguments.length?this.each(t==null?af:(typeof t=="function"?of:sf)(t)):this.node().textContent}function cf(){this.innerHTML=""}function df(t){return function(){this.innerHTML=t}}function uf(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function pf(t){return arguments.length?this.each(t==null?cf:(typeof t=="function"?uf:df)(t)):this.node().innerHTML}function ff(){this.nextSibling&&this.parentNode.appendChild(this)}function hf(){return this.each(ff)}function mf(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function bf(){return this.each(mf)}function yf(t){var e=typeof t=="function"?t:As(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function gf(){return null}function vf(t,e){var n=typeof t=="function"?t:As(t),r=e==null?gf:typeof e=="function"?e:Ur(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function wf(){var t=this.parentNode;t&&t.removeChild(this)}function Sf(){return this.each(wf)}function kf(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function $f(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function Af(t){return this.select(t?$f:kf)}function Pf(t){return arguments.length?this.property("__data__",t):this.node().__data__}function xf(t){return function(e){t.call(this,e,this.__data__)}}function Mf(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function _f(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,s=e.length,a;n<s;++n)a=e[n],(!t.type||a.type===t.type)&&a.name===t.name?this.removeEventListener(a.type,a.listener,a.options):e[++r]=a;++r?e.length=r:delete this.__on}}}function Ef(t,e,n){return function(){var r=this.__on,s,a=xf(e);if(r){for(var i=0,o=r.length;i<o;++i)if((s=r[i]).type===t.type&&s.name===t.name){this.removeEventListener(s.type,s.listener,s.options),this.addEventListener(s.type,s.listener=a,s.options=n),s.value=e;return}}this.addEventListener(t.type,a,n),s={type:t.type,name:t.name,value:e,listener:a,options:n},r?r.push(s):this.__on=[s]}}function Cf(t,e,n){var r=Mf(t+""),s,a=r.length,i;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(s=0,d=o[l];s<a;++s)if((i=r[s]).type===d.type&&i.name===d.name)return d.value}return}for(o=e?Ef:_f,s=0;s<a;++s)this.each(o(r[s],e,n));return this}function fl(t,e,n){var r=Ms(t),s=r.CustomEvent;typeof s=="function"?s=new s(e,n):(s=r.document.createEvent("Event"),n?(s.initEvent(e,n.bubbles,n.cancelable),s.detail=n.detail):s.initEvent(e,!1,!1)),t.dispatchEvent(s)}function Rf(t,e){return function(){return fl(this,t,e)}}function Tf(t,e){return function(){return fl(this,t,e.apply(this,arguments))}}function Nf(t,e){return this.each((typeof e=="function"?Tf:Rf)(t,e))}function*Lf(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],s=0,a=r.length,i;s<a;++s)(i=r[s])&&(yield i)}var hl=[null];function qt(t,e){this._groups=t,this._parents=e}function on(){return new qt([[document.documentElement]],hl)}function Bf(){return this}qt.prototype=on.prototype={constructor:qt,select:ip,selectAll:dp,selectChild:hp,selectChildren:gp,filter:vp,data:Pp,enter:wp,exit:Mp,join:_p,merge:Ep,selection:Bf,order:Cp,sort:Rp,call:Np,nodes:Lp,node:Bp,size:Ip,empty:Dp,each:Op,attr:jp,style:Xp,property:Zp,classed:rf,text:lf,html:pf,raise:hf,lower:bf,append:yf,insert:vf,remove:Sf,clone:Af,datum:Pf,on:Cf,dispatch:Nf,[Symbol.iterator]:Lf};function ml(t){return typeof t=="string"?new qt([[document.querySelector(t)]],[document.documentElement]):new qt([[t]],hl)}var If=0;function Ci(){this._="@"+(++If).toString(36)}Ci.prototype={constructor:Ci,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function ln(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function Gn(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function Pe(){}var De=.7,en=1/De,Xe="\\s*([+-]?\\d+)\\s*",Nn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",ne="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Df=/^#([0-9a-f]{3,8})$/,Of=new RegExp(`^rgb\\(${Xe},${Xe},${Xe}\\)$`),Ff=new RegExp(`^rgb\\(${ne},${ne},${ne}\\)$`),Uf=new RegExp(`^rgba\\(${Xe},${Xe},${Xe},${Nn}\\)$`),qf=new RegExp(`^rgba\\(${ne},${ne},${ne},${Nn}\\)$`),Hf=new RegExp(`^hsl\\(${Nn},${ne},${ne}\\)$`),Wf=new RegExp(`^hsla\\(${Nn},${ne},${ne},${Nn}\\)$`),Ri={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};ln(Pe,Ae,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:Ti,formatHex:Ti,formatHex8:Vf,formatHsl:jf,formatRgb:Ni,toString:Ni});function Ti(){return this.rgb().formatHex()}function Vf(){return this.rgb().formatHex8()}function jf(){return bl(this).formatHsl()}function Ni(){return this.rgb().formatRgb()}function Ae(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=Df.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?Li(e):n===3?new Rt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?nr(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?nr(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=Of.exec(t))?new Rt(e[1],e[2],e[3],1):(e=Ff.exec(t))?new Rt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=Uf.exec(t))?nr(e[1],e[2],e[3],e[4]):(e=qf.exec(t))?nr(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Hf.exec(t))?Di(e[1],e[2]/100,e[3]/100,1):(e=Wf.exec(t))?Di(e[1],e[2]/100,e[3]/100,e[4]):Ri.hasOwnProperty(t)?Li(Ri[t]):t==="transparent"?new Rt(NaN,NaN,NaN,0):null}function Li(t){return new Rt(t>>16&255,t>>8&255,t&255,1)}function nr(t,e,n,r){return r<=0&&(t=e=n=NaN),new Rt(t,e,n,r)}function Es(t){return t instanceof Pe||(t=Ae(t)),t?(t=t.rgb(),new Rt(t.r,t.g,t.b,t.opacity)):new Rt}function gr(t,e,n,r){return arguments.length===1?Es(t):new Rt(t,e,n,r??1)}function Rt(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}ln(Rt,gr,Gn(Pe,{brighter(t){return t=t==null?en:Math.pow(en,t),new Rt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?De:Math.pow(De,t),new Rt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new Rt(Te(this.r),Te(this.g),Te(this.b),vr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Bi,formatHex:Bi,formatHex8:Gf,formatRgb:Ii,toString:Ii}));function Bi(){return`#${Re(this.r)}${Re(this.g)}${Re(this.b)}`}function Gf(){return`#${Re(this.r)}${Re(this.g)}${Re(this.b)}${Re((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ii(){const t=vr(this.opacity);return`${t===1?"rgb(":"rgba("}${Te(this.r)}, ${Te(this.g)}, ${Te(this.b)}${t===1?")":`, ${t})`}`}function vr(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Te(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function Re(t){return t=Te(t),(t<16?"0":"")+t.toString(16)}function Di(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new Yt(t,e,n,r)}function bl(t){if(t instanceof Yt)return new Yt(t.h,t.s,t.l,t.opacity);if(t instanceof Pe||(t=Ae(t)),!t)return new Yt;if(t instanceof Yt)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,s=Math.min(e,n,r),a=Math.max(e,n,r),i=NaN,o=a-s,l=(a+s)/2;return o?(e===a?i=(n-r)/o+(n<r)*6:n===a?i=(r-e)/o+2:i=(e-n)/o+4,o/=l<.5?a+s:2-a-s,i*=60):o=l>0&&l<1?0:i,new Yt(i,o,l,t.opacity)}function yl(t,e,n,r){return arguments.length===1?bl(t):new Yt(t,e,n,r??1)}function Yt(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}ln(Yt,yl,Gn(Pe,{brighter(t){return t=t==null?en:Math.pow(en,t),new Yt(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?De:Math.pow(De,t),new Yt(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,s=2*n-r;return new Rt(oa(t>=240?t-240:t+120,s,r),oa(t,s,r),oa(t<120?t+240:t-120,s,r),this.opacity)},clamp(){return new Yt(Oi(this.h),rr(this.s),rr(this.l),vr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=vr(this.opacity);return`${t===1?"hsl(":"hsla("}${Oi(this.h)}, ${rr(this.s)*100}%, ${rr(this.l)*100}%${t===1?")":`, ${t})`}`}}));function Oi(t){return t=(t||0)%360,t<0?t+360:t}function rr(t){return Math.max(0,Math.min(1,t||0))}function oa(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const gl=Math.PI/180,vl=180/Math.PI,wr=18,wl=.96422,Sl=1,kl=.82521,$l=4/29,Ye=6/29,Al=3*Ye*Ye,zf=Ye*Ye*Ye;function Pl(t){if(t instanceof re)return new re(t.l,t.a,t.b,t.opacity);if(t instanceof de)return _l(t);t instanceof Rt||(t=Es(t));var e=ua(t.r),n=ua(t.g),r=ua(t.b),s=la((.2225045*e+.7168786*n+.0606169*r)/Sl),a,i;return e===n&&n===r?a=i=s:(a=la((.4360747*e+.3850649*n+.1430804*r)/wl),i=la((.0139322*e+.0971045*n+.7141733*r)/kl)),new re(116*s-16,500*(a-s),200*(s-i),t.opacity)}function xl(t,e,n,r){return arguments.length===1?Pl(t):new re(t,e,n,r??1)}function re(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}ln(re,xl,Gn(Pe,{brighter(t){return new re(this.l+wr*(t??1),this.a,this.b,this.opacity)},darker(t){return new re(this.l-wr*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=wl*ca(e),t=Sl*ca(t),n=kl*ca(n),new Rt(da(3.1338561*e-1.6168667*t-.4906146*n),da(-.9787684*e+1.9161415*t+.033454*n),da(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function la(t){return t>zf?Math.pow(t,1/3):t/Al+$l}function ca(t){return t>Ye?t*t*t:Al*(t-$l)}function da(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function ua(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Kf(t){if(t instanceof de)return new de(t.h,t.c,t.l,t.opacity);if(t instanceof re||(t=Pl(t)),t.a===0&&t.b===0)return new de(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*vl;return new de(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Ml(t,e,n,r){return arguments.length===1?Kf(t):new de(t,e,n,r??1)}function de(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function _l(t){if(isNaN(t.h))return new re(t.l,0,0,t.opacity);var e=t.h*gl;return new re(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}ln(de,Ml,Gn(Pe,{brighter(t){return new de(this.h,this.c,this.l+wr*(t??1),this.opacity)},darker(t){return new de(this.h,this.c,this.l-wr*(t??1),this.opacity)},rgb(){return _l(this).rgb()}}));var El=-.14861,Cs=1.78277,Rs=-.29227,qr=-.90649,Ln=1.97294,Fi=Ln*qr,Ui=Ln*Cs,qi=Cs*Rs-qr*El;function Xf(t){if(t instanceof Ne)return new Ne(t.h,t.s,t.l,t.opacity);t instanceof Rt||(t=Es(t));var e=t.r/255,n=t.g/255,r=t.b/255,s=(qi*r+Fi*e-Ui*n)/(qi+Fi-Ui),a=r-s,i=(Ln*(n-s)-Rs*a)/qr,o=Math.sqrt(i*i+a*a)/(Ln*s*(1-s)),l=o?Math.atan2(i,a)*vl-120:NaN;return new Ne(l<0?l+360:l,o,s,t.opacity)}function Sr(t,e,n,r){return arguments.length===1?Xf(t):new Ne(t,e,n,r??1)}function Ne(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}ln(Ne,Sr,Gn(Pe,{brighter(t){return t=t==null?en:Math.pow(en,t),new Ne(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?De:Math.pow(De,t),new Ne(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*gl,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),s=Math.sin(t);return new Rt(255*(e+n*(El*r+Cs*s)),255*(e+n*(Rs*r+qr*s)),255*(e+n*(Ln*r)),this.opacity)}}));var Hr=t=>()=>t;function Cl(t,e){return function(n){return t+n*e}}function Yf(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Jf(t,e){var n=e-t;return n?Cl(t,n>180||n<-180?n-360*Math.round(n/360):n):Hr(isNaN(t)?e:t)}function Qf(t){return(t=+t)==1?Je:function(e,n){return n-e?Yf(e,n,t):Hr(isNaN(e)?n:e)}}function Je(t,e){var n=e-t;return n?Cl(t,n):Hr(isNaN(t)?e:t)}var Bn=(function t(e){var n=Qf(e);function r(s,a){var i=n((s=gr(s)).r,(a=gr(a)).r),o=n(s.g,a.g),l=n(s.b,a.b),c=Je(s.opacity,a.opacity);return function(d){return s.r=i(d),s.g=o(d),s.b=l(d),s.opacity=c(d),s+""}}return r.gamma=t,r})(1);function Rl(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),s;return function(a){for(s=0;s<n;++s)r[s]=t[s]*(1-a)+e[s]*a;return r}}function Zf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function th(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,s=new Array(r),a=new Array(n),i;for(i=0;i<r;++i)s[i]=Wr(t[i],e[i]);for(;i<n;++i)a[i]=e[i];return function(o){for(i=0;i<r;++i)a[i]=s[i](o);return a}}function Tl(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function Vt(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function Nl(t,e){var n={},r={},s;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(s in e)s in t?n[s]=Wr(t[s],e[s]):r[s]=e[s];return function(a){for(s in n)r[s]=n[s](a);return r}}var Oa=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,pa=new RegExp(Oa.source,"g");function eh(t){return function(){return t}}function nh(t){return function(e){return t(e)+""}}function Ts(t,e){var n=Oa.lastIndex=pa.lastIndex=0,r,s,a,i=-1,o=[],l=[];for(t=t+"",e=e+"";(r=Oa.exec(t))&&(s=pa.exec(e));)(a=s.index)>n&&(a=e.slice(n,a),o[i]?o[i]+=a:o[++i]=a),(r=r[0])===(s=s[0])?o[i]?o[i]+=s:o[++i]=s:(o[++i]=null,l.push({i,x:Vt(r,s)})),n=pa.lastIndex;return n<e.length&&(a=e.slice(n),o[i]?o[i]+=a:o[++i]=a),o.length<2?l[0]?nh(l[0].x):eh(e):(e=l.length,function(c){for(var d=0,u;d<e;++d)o[(u=l[d]).i]=u.x(c);return o.join("")})}function Wr(t,e){var n=typeof e,r;return e==null||n==="boolean"?Hr(e):(n==="number"?Vt:n==="string"?(r=Ae(e))?(e=r,Bn):Ts:e instanceof Ae?Bn:e instanceof Date?Tl:Zf(e)?Rl:Array.isArray(e)?th:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?Nl:Vt)(t,e)}function Ll(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var Hi=180/Math.PI,Fa={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Bl(t,e,n,r,s,a){var i,o,l;return(i=Math.sqrt(t*t+e*e))&&(t/=i,e/=i),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,i=-i),{translateX:s,translateY:a,rotate:Math.atan2(e,t)*Hi,skewX:Math.atan(l)*Hi,scaleX:i,scaleY:o}}var ar;function rh(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?Fa:Bl(e.a,e.b,e.c,e.d,e.e,e.f)}function ah(t){return t==null||(ar||(ar=document.createElementNS("http://www.w3.org/2000/svg","g")),ar.setAttribute("transform",t),!(t=ar.transform.baseVal.consolidate()))?Fa:(t=t.matrix,Bl(t.a,t.b,t.c,t.d,t.e,t.f))}function Il(t,e,n,r){function s(c){return c.length?c.pop()+" ":""}function a(c,d,u,p,f,m){if(c!==u||d!==p){var g=f.push("translate(",null,e,null,n);m.push({i:g-4,x:Vt(c,u)},{i:g-2,x:Vt(d,p)})}else(u||p)&&f.push("translate("+u+e+p+n)}function i(c,d,u,p){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),p.push({i:u.push(s(u)+"rotate(",null,r)-2,x:Vt(c,d)})):d&&u.push(s(u)+"rotate("+d+r)}function o(c,d,u,p){c!==d?p.push({i:u.push(s(u)+"skewX(",null,r)-2,x:Vt(c,d)}):d&&u.push(s(u)+"skewX("+d+r)}function l(c,d,u,p,f,m){if(c!==u||d!==p){var g=f.push(s(f)+"scale(",null,",",null,")");m.push({i:g-4,x:Vt(c,u)},{i:g-2,x:Vt(d,p)})}else(u!==1||p!==1)&&f.push(s(f)+"scale("+u+","+p+")")}return function(c,d){var u=[],p=[];return c=t(c),d=t(d),a(c.translateX,c.translateY,d.translateX,d.translateY,u,p),i(c.rotate,d.rotate,u,p),o(c.skewX,d.skewX,u,p),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,u,p),c=d=null,function(f){for(var m=-1,g=p.length,y;++m<g;)u[(y=p[m]).i]=y.x(f);return u.join("")}}}var Dl=Il(rh,"px, ","px)","deg)"),Ol=Il(ah,", ",")",")"),sh=1e-12;function Wi(t){return((t=Math.exp(t))+1/t)/2}function ih(t){return((t=Math.exp(t))-1/t)/2}function oh(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function s(a,i){var o=a[0],l=a[1],c=a[2],d=i[0],u=i[1],p=i[2],f=d-o,m=u-l,g=f*f+m*m,y,v;if(g<sh)v=Math.log(p/c)/e,y=function(O){return[o+O*f,l+O*m,c*Math.exp(e*O*v)]};else{var S=Math.sqrt(g),w=(p*p-c*c+r*g)/(2*c*n*S),A=(p*p-c*c-r*g)/(2*p*n*S),P=Math.log(Math.sqrt(w*w+1)-w),E=Math.log(Math.sqrt(A*A+1)-A);v=(E-P)/e,y=function(O){var _=O*v,R=Wi(P),I=c/(n*S)*(R*oh(e*_+P)-ih(P));return[o+I*f,l+I*m,c*R/Wi(e*_+P)]}}return y.duration=Math.abs(v)*1e3*e/Math.SQRT2,y}return s.rho=function(a){var i=Math.max(.001,+a),o=i*i,l=o*o;return t(i,o,l)},s})(Math.SQRT2,2,4);function Fl(t){return(function e(n){n=+n;function r(s,a){var i=t((s=Sr(s)).h,(a=Sr(a)).h),o=Je(s.s,a.s),l=Je(s.l,a.l),c=Je(s.opacity,a.opacity);return function(d){return s.h=i(d),s.s=o(d),s.l=l(Math.pow(d,n)),s.opacity=c(d),s+""}}return r.gamma=e,r})(1)}Fl(Jf);Fl(Je);var nn=0,mn=0,fn=0,Ul=1e3,kr,bn,$r=0,Oe=0,Vr=0,In=typeof performance=="object"&&performance.now?performance:Date,ql=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function jr(){return Oe||(ql(lh),Oe=In.now()+Vr)}function lh(){Oe=0}function Ar(){this._call=this._time=this._next=null}Ar.prototype=Ns.prototype={constructor:Ar,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?jr():+n)+(e==null?0:+e),!this._next&&bn!==this&&(bn?bn._next=this:kr=this,bn=this),this._call=t,this._time=n,Ua()},stop:function(){this._call&&(this._call=null,this._time=1/0,Ua())}};function Ns(t,e,n){var r=new Ar;return r.restart(t,e,n),r}function Hl(){jr(),++nn;for(var t=kr,e;t;)(e=Oe-t._time)>=0&&t._call.call(void 0,e),t=t._next;--nn}function Vi(){Oe=($r=In.now())+Vr,nn=mn=0;try{Hl()}finally{nn=0,dh(),Oe=0}}function ch(){var t=In.now(),e=t-$r;e>Ul&&(Vr-=e,$r=t)}function dh(){for(var t,e=kr,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:kr=n);bn=t,Ua(r)}function Ua(t){if(!nn){mn&&(mn=clearTimeout(mn));var e=t-Oe;e>24?(t<1/0&&(mn=setTimeout(Vi,Math.ceil(t-In.now()-Vr)+1)),fn&&(fn=clearInterval(fn))):(fn||($r=In.now(),fn=setInterval(ch,Ul)),nn=1,ql(Vi))}}function qa(t,e,n){var r=new Ar;return e=e==null?0:+e,r.restart(s=>{r.stop(),t(s+e)},e,n),r}function Ha(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var Ls=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(Ls);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(Ls);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(Ls);function Pr(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var Bs=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(Bs);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(Bs);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(Bs);var rn=2*Math.PI,Is=1,Ds=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=rn);function s(a){return e*Pr(- --a)*Math.sin((r-a)/n)}return s.amplitude=function(a){return t(a,n*rn)},s.period=function(a){return t(e,a)},s})(Is,Ds);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=rn);function s(a){return 1-e*Pr(a=+a)*Math.sin((a+r)/n)}return s.amplitude=function(a){return t(a,n*rn)},s.period=function(a){return t(e,a)},s})(Is,Ds);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=rn);function s(a){return((a=a*2-1)<0?e*Pr(-a)*Math.sin((r-a)/n):2-e*Pr(a)*Math.sin((r+a)/n))/2}return s.amplitude=function(a){return t(a,n*rn)},s.period=function(a){return t(e,a)},s})(Is,Ds);var uh=$s("start","end","cancel","interrupt"),ph=[],Wl=0,ji=1,Wa=2,cr=3,Gi=4,Va=5,dr=6;function Gr(t,e,n,r,s,a){var i=t.__transition;if(!i)t.__transition={};else if(n in i)return;fh(t,n,{name:e,index:r,group:s,on:uh,tween:ph,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:Wl})}function Os(t,e){var n=Zt(t,e);if(n.state>Wl)throw new Error("too late; already scheduled");return n}function ae(t,e){var n=Zt(t,e);if(n.state>cr)throw new Error("too late; already running");return n}function Zt(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function fh(t,e,n){var r=t.__transition,s;r[e]=n,n.timer=Ns(a,0,n.time);function a(c){n.state=ji,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var d,u,p,f;if(n.state!==ji)return l();for(d in r)if(f=r[d],f.name===n.name){if(f.state===cr)return qa(i);f.state===Gi?(f.state=dr,f.timer.stop(),f.on.call("interrupt",t,t.__data__,f.index,f.group),delete r[d]):+d<e&&(f.state=dr,f.timer.stop(),f.on.call("cancel",t,t.__data__,f.index,f.group),delete r[d])}if(qa(function(){n.state===cr&&(n.state=Gi,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Wa,n.on.call("start",t,t.__data__,n.index,n.group),n.state===Wa){for(n.state=cr,s=new Array(p=n.tween.length),d=0,u=-1;d<p;++d)(f=n.tween[d].value.call(t,t.__data__,n.index,n.group))&&(s[++u]=f);s.length=u+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Va,1),u=-1,p=s.length;++u<p;)s[u].call(t,d);n.state===Va&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=dr,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function Vl(t,e){var n=t.__transition,r,s,a=!0,i;if(n){e=e==null?null:e+"";for(i in n){if((r=n[i]).name!==e){a=!1;continue}s=r.state>Wa&&r.state<Va,r.state=dr,r.timer.stop(),r.on.call(s?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[i]}a&&delete t.__transition}}function hh(t){return this.each(function(){Vl(this,t)})}function mh(t,e){var n,r;return function(){var s=ae(this,t),a=s.tween;if(a!==n){r=n=a;for(var i=0,o=r.length;i<o;++i)if(r[i].name===e){r=r.slice(),r.splice(i,1);break}}s.tween=r}}function bh(t,e,n){var r,s;if(typeof n!="function")throw new Error;return function(){var a=ae(this,t),i=a.tween;if(i!==r){s=(r=i).slice();for(var o={name:e,value:n},l=0,c=s.length;l<c;++l)if(s[l].name===e){s[l]=o;break}l===c&&s.push(o)}a.tween=s}}function yh(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=Zt(this.node(),n).tween,s=0,a=r.length,i;s<a;++s)if((i=r[s]).name===t)return i.value;return null}return this.each((e==null?mh:bh)(n,t,e))}function Fs(t,e,n){var r=t._id;return t.each(function(){var s=ae(this,r);(s.value||(s.value={}))[e]=n.apply(this,arguments)}),function(s){return Zt(s,r).value[e]}}function jl(t,e){var n;return(typeof e=="number"?Vt:e instanceof Ae?Bn:(n=Ae(e))?(e=n,Bn):Ts)(t,e)}function gh(t){return function(){this.removeAttribute(t)}}function vh(t){return function(){this.removeAttributeNS(t.space,t.local)}}function wh(t,e,n){var r,s=n+"",a;return function(){var i=this.getAttribute(t);return i===s?null:i===r?a:a=e(r=i,n)}}function Sh(t,e,n){var r,s=n+"",a;return function(){var i=this.getAttributeNS(t.space,t.local);return i===s?null:i===r?a:a=e(r=i,n)}}function kh(t,e,n){var r,s,a;return function(){var i,o=n(this),l;return o==null?void this.removeAttribute(t):(i=this.getAttribute(t),l=o+"",i===l?null:i===r&&l===s?a:(s=l,a=e(r=i,o)))}}function $h(t,e,n){var r,s,a;return function(){var i,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(i=this.getAttributeNS(t.space,t.local),l=o+"",i===l?null:i===r&&l===s?a:(s=l,a=e(r=i,o)))}}function Ah(t,e){var n=jn(t),r=n==="transform"?Ol:jl;return this.attrTween(t,typeof e=="function"?(n.local?$h:kh)(n,r,Fs(this,"attr."+t,e)):e==null?(n.local?vh:gh)(n):(n.local?Sh:wh)(n,r,e))}function Ph(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function xh(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function Mh(t,e){var n,r;function s(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&xh(t,a)),n}return s._value=e,s}function _h(t,e){var n,r;function s(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&Ph(t,a)),n}return s._value=e,s}function Eh(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=jn(t);return this.tween(n,(r.local?Mh:_h)(r,e))}function Ch(t,e){return function(){Os(this,t).delay=+e.apply(this,arguments)}}function Rh(t,e){return e=+e,function(){Os(this,t).delay=e}}function Th(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Ch:Rh)(e,t)):Zt(this.node(),e).delay}function Nh(t,e){return function(){ae(this,t).duration=+e.apply(this,arguments)}}function Lh(t,e){return e=+e,function(){ae(this,t).duration=e}}function Bh(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Nh:Lh)(e,t)):Zt(this.node(),e).duration}function Ih(t,e){if(typeof e!="function")throw new Error;return function(){ae(this,t).ease=e}}function Dh(t){var e=this._id;return arguments.length?this.each(Ih(e,t)):Zt(this.node(),e).ease}function Oh(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;ae(this,t).ease=n}}function Fh(t){if(typeof t!="function")throw new Error;return this.each(Oh(this._id,t))}function Uh(t){typeof t!="function"&&(t=xs(t));for(var e=this._groups,n=e.length,r=new Array(n),s=0;s<n;++s)for(var a=e[s],i=a.length,o=r[s]=[],l,c=0;c<i;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&o.push(l);return new he(r,this._parents,this._name,this._id)}function qh(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,s=n.length,a=Math.min(r,s),i=new Array(r),o=0;o<a;++o)for(var l=e[o],c=n[o],d=l.length,u=i[o]=new Array(d),p,f=0;f<d;++f)(p=l[f]||c[f])&&(u[f]=p);for(;o<r;++o)i[o]=e[o];return new he(i,this._parents,this._name,this._id)}function Hh(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function Wh(t,e,n){var r,s,a=Hh(e)?Os:ae;return function(){var i=a(this,t),o=i.on;o!==r&&(s=(r=o).copy()).on(e,n),i.on=s}}function Vh(t,e){var n=this._id;return arguments.length<2?Zt(this.node(),n).on.on(t):this.each(Wh(n,t,e))}function jh(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function Gh(){return this.on("end.remove",jh(this._id))}function zh(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Ur(t));for(var r=this._groups,s=r.length,a=new Array(s),i=0;i<s;++i)for(var o=r[i],l=o.length,c=a[i]=new Array(l),d,u,p=0;p<l;++p)(d=o[p])&&(u=t.call(d,d.__data__,p,o))&&("__data__"in d&&(u.__data__=d.__data__),c[p]=u,Gr(c[p],e,n,p,c,Zt(d,n)));return new he(a,this._parents,e,n)}function Kh(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Ps(t));for(var r=this._groups,s=r.length,a=[],i=[],o=0;o<s;++o)for(var l=r[o],c=l.length,d,u=0;u<c;++u)if(d=l[u]){for(var p=t.call(d,d.__data__,u,l),f,m=Zt(d,n),g=0,y=p.length;g<y;++g)(f=p[g])&&Gr(f,e,n,g,p,m);a.push(p),i.push(d)}return new he(a,i,e,n)}var Xh=on.prototype.constructor;function Yh(){return new Xh(this._groups,this._parents)}function Jh(t,e){var n,r,s;return function(){var a=Ie(this,t),i=(this.style.removeProperty(t),Ie(this,t));return a===i?null:a===n&&i===r?s:s=e(n=a,r=i)}}function Gl(t){return function(){this.style.removeProperty(t)}}function Qh(t,e,n){var r,s=n+"",a;return function(){var i=Ie(this,t);return i===s?null:i===r?a:a=e(r=i,n)}}function Zh(t,e,n){var r,s,a;return function(){var i=Ie(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),Ie(this,t))),i===l?null:i===r&&l===s?a:(s=l,a=e(r=i,o))}}function tm(t,e){var n,r,s,a="style."+e,i="end."+a,o;return function(){var l=ae(this,t),c=l.on,d=l.value[a]==null?o||(o=Gl(e)):void 0;(c!==n||s!==d)&&(r=(n=c).copy()).on(i,s=d),l.on=r}}function em(t,e,n){var r=(t+="")=="transform"?Dl:jl;return e==null?this.styleTween(t,Jh(t,r)).on("end.style."+t,Gl(t)):typeof e=="function"?this.styleTween(t,Zh(t,r,Fs(this,"style."+t,e))).each(tm(this._id,t)):this.styleTween(t,Qh(t,r,e),n).on("end.style."+t,null)}function nm(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function rm(t,e,n){var r,s;function a(){var i=e.apply(this,arguments);return i!==s&&(r=(s=i)&&nm(t,i,n)),r}return a._value=e,a}function am(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,rm(t,e,n??""))}function sm(t){return function(){this.textContent=t}}function im(t){return function(){var e=t(this);this.textContent=e??""}}function om(t){return this.tween("text",typeof t=="function"?im(Fs(this,"text",t)):sm(t==null?"":t+""))}function lm(t){return function(e){this.textContent=t.call(this,e)}}function cm(t){var e,n;function r(){var s=t.apply(this,arguments);return s!==n&&(e=(n=s)&&lm(s)),e}return r._value=t,r}function dm(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,cm(t))}function um(){for(var t=this._name,e=this._id,n=zl(),r=this._groups,s=r.length,a=0;a<s;++a)for(var i=r[a],o=i.length,l,c=0;c<o;++c)if(l=i[c]){var d=Zt(l,e);Gr(l,t,n,c,i,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new he(r,this._parents,t,n)}function pm(){var t,e,n=this,r=n._id,s=n.size();return new Promise(function(a,i){var o={value:i},l={value:function(){--s===0&&a()}};n.each(function(){var c=ae(this,r),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),s===0&&a()})}var fm=0;function he(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function zl(){return++fm}var se=on.prototype;he.prototype={constructor:he,select:zh,selectAll:Kh,selectChild:se.selectChild,selectChildren:se.selectChildren,filter:Uh,merge:qh,selection:Yh,transition:um,call:se.call,nodes:se.nodes,node:se.node,size:se.size,empty:se.empty,each:se.each,on:Vh,attr:Ah,attrTween:Eh,style:em,styleTween:am,text:om,textTween:dm,remove:Gh,tween:yh,delay:Th,duration:Bh,ease:Dh,easeVarying:Fh,end:pm,[Symbol.iterator]:se[Symbol.iterator]};var hm={time:null,delay:0,duration:250,ease:Ha};function mm(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function bm(t){var e,n;t instanceof he?(e=t._id,t=t._name):(e=zl(),(n=hm).time=jr(),t=t==null?null:t+"");for(var r=this._groups,s=r.length,a=0;a<s;++a)for(var i=r[a],o=i.length,l,c=0;c<o;++c)(l=i[c])&&Gr(l,t,e,c,i,n||mm(l,e));return new he(r,this._parents,t,e)}on.prototype.interrupt=hh;on.prototype.transition=bm;const yn=Math.PI,ja=2*yn,_e=1e-6,ym=ja-_e;function Kl(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function gm(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return Kl;const n=10**e;return function(r){this._+=r[0];for(let s=1,a=r.length;s<a;++s)this._+=Math.round(arguments[s]*n)/n+r[s]}}function Xl(t,e,n,r){return t===n&&e===r}function vm(t){const e=Math.floor(t);if(!(e<=15))return Xl;const n=10**e,r=function(s){return Math.round(s*n)};return function(s,a,i,o){return r(s)===r(i)&&r(a)===r(o)}}class Yl{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?Kl:gm(e),this._equal=e==null?Xl:vm(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,s){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+s}`}bezierCurveTo(e,n,r,s,a,i){this._append`C${+e},${+n},${+r},${+s},${this._x1=+a},${this._y1=+i}`}arcTo(e,n,r,s,a){if(e=+e,n=+n,r=+r,s=+s,a=+a,a<0)throw new Error(`negative radius: ${a}`);let i=this._x1,o=this._y1,l=r-e,c=s-n,d=i-e,u=o-n,p=d*d+u*u;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(p>_e)if(!(Math.abs(u*l-c*d)>_e)||!a)this._append`L${this._x1=e},${this._y1=n}`;else{let f=r-i,m=s-o,g=l*l+c*c,y=f*f+m*m,v=Math.sqrt(g),S=Math.sqrt(p),w=a*Math.tan((yn-Math.acos((g+p-y)/(2*v*S)))/2),A=w/S,P=w/v;Math.abs(A-1)>_e&&this._append`L${e+A*d},${n+A*u}`,this._append`A${a},${a},0,0,${+(u*f>d*m)},${this._x1=e+P*l},${this._y1=n+P*c}`}}arc(e,n,r,s,a,i){if(e=+e,n=+n,r=+r,i=!!i,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(s),l=r*Math.sin(s),c=e+o,d=n+l,u=1^i,p=i?s-a:a-s;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>_e||Math.abs(this._y1-d)>_e)&&this._append`L${c},${d}`,!!r){if(p<0&&(p=p%ja+ja),p>ym)this._append`A${r},${r},0,1,${u},${e-o},${n-l}A${r},${r},0,1,${u},${this._x1=c},${this._y1=d}`;else if(p>_e){const f=e+r*Math.cos(a),m=n+r*Math.sin(a);if(p>=yn&&this._equal(c,d,f,m)){p/=2;let g=s+p;this._append`A${r},${r},0,${+(p>=yn)},${u},${e+r*Math.cos(g)},${n+r*Math.sin(g)}`}this._append`A${r},${r},0,${+(p>=yn)},${u},${this._x1=f},${this._y1=m}`}}}rect(e,n,r,s){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+s}h${-r}Z`}toString(){return this._}}function wm(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function xr(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function an(t){return t=xr(Math.abs(t)),t?t[1]:NaN}function Sm(t,e){return function(n,r){for(var s=n.length,a=[],i=0,o=t[0],l=0;s>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),a.push(n.substring(s-=o,s+o)),!((l+=o+1)>r));)o=t[i=(i+1)%t.length];return a.reverse().join(e)}}function km(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var $m=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Dn(t){if(!(e=$m.exec(t)))throw new Error("invalid format: "+t);var e;return new zr({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}Dn.prototype=zr.prototype;function zr(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}zr.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function Am(t){t:for(var e=t.length,n=1,r=-1,s;n<e;++n)switch(t[n]){case".":r=s=n;break;case"0":r===0&&(r=n),s=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(s+1):t}var Mr;function Pm(t,e){var n=xr(t,e);if(!n)return Mr=void 0,t.toPrecision(e);var r=n[0],s=n[1],a=s-(Mr=Math.max(-8,Math.min(8,Math.floor(s/3)))*3)+1,i=r.length;return a===i?r:a>i?r+new Array(a-i+1).join("0"):a>0?r.slice(0,a)+"."+r.slice(a):"0."+new Array(1-a).join("0")+xr(t,Math.max(0,e+a-1))[0]}function zi(t,e){var n=xr(t,e);if(!n)return t+"";var r=n[0],s=n[1];return s<0?"0."+new Array(-s).join("0")+r:r.length>s+1?r.slice(0,s+1)+"."+r.slice(s+1):r+new Array(s-r.length+2).join("0")}var Ki={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:wm,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>zi(t*100,e),r:zi,s:Pm,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function Xi(t){return t}var Yi=Array.prototype.map,Ji=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Jl(t){var e=t.grouping===void 0||t.thousands===void 0?Xi:Sm(Yi.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",s=t.decimal===void 0?".":t.decimal+"",a=t.numerals===void 0?Xi:km(Yi.call(t.numerals,String)),i=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(u,p){u=Dn(u);var f=u.fill,m=u.align,g=u.sign,y=u.symbol,v=u.zero,S=u.width,w=u.comma,A=u.precision,P=u.trim,E=u.type;E==="n"?(w=!0,E="g"):Ki[E]||(A===void 0&&(A=12),P=!0,E="g"),(v||f==="0"&&m==="=")&&(v=!0,f="0",m="=");var O=(p&&p.prefix!==void 0?p.prefix:"")+(y==="$"?n:y==="#"&&/[boxX]/.test(E)?"0"+E.toLowerCase():""),_=(y==="$"?r:/[%p]/.test(E)?i:"")+(p&&p.suffix!==void 0?p.suffix:""),R=Ki[E],I=/[defgprs%]/.test(E);A=A===void 0?6:/[gprs]/.test(E)?Math.max(1,Math.min(21,A)):Math.max(0,Math.min(20,A));function H(C){var D=O,Q=_,T,B,F;if(E==="c")Q=R(C)+Q,C="";else{C=+C;var at=C<0||1/C<0;if(C=isNaN(C)?l:R(Math.abs(C),A),P&&(C=Am(C)),at&&+C==0&&g!=="+"&&(at=!1),D=(at?g==="("?g:o:g==="-"||g==="("?"":g)+D,Q=(E==="s"&&!isNaN(C)&&Mr!==void 0?Ji[8+Mr/3]:"")+Q+(at&&g==="("?")":""),I){for(T=-1,B=C.length;++T<B;)if(F=C.charCodeAt(T),48>F||F>57){Q=(F===46?s+C.slice(T+1):C.slice(T))+Q,C=C.slice(0,T);break}}}w&&!v&&(C=e(C,1/0));var M=D.length+C.length+Q.length,k=M<S?new Array(S-M+1).join(f):"";switch(w&&v&&(C=e(k+C,k.length?S-Q.length:1/0),k=""),m){case"<":C=D+C+Q+k;break;case"=":C=D+k+C+Q;break;case"^":C=k.slice(0,M=k.length>>1)+D+C+Q+k.slice(M);break;default:C=k+D+C+Q;break}return a(C)}return H.toString=function(){return u+""},H}function d(u,p){var f=Math.max(-8,Math.min(8,Math.floor(an(p)/3)))*3,m=Math.pow(10,-f),g=c((u=Dn(u),u.type="f",u),{suffix:Ji[8+f/3]});return function(y){return g(m*y)}}return{format:c,formatPrefix:d}}var sr,Us,qs;Ql({thousands:",",grouping:[3],currency:["$",""]});function Ql(t){return sr=Jl(t),Us=sr.format,qs=sr.formatPrefix,sr}function Zl(t){return Math.max(0,-an(Math.abs(t)))}function tc(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(an(e)/3)))*3-an(Math.abs(t)))}function ec(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,an(e)-an(t))+1}function Hs(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const Ga=Symbol("implicit");function Ws(){var t=new Ba,e=[],n=[],r=Ga;function s(a){let i=t.get(a);if(i===void 0){if(r!==Ga)return r;t.set(a,i=e.push(a)-1)}return n[i%n.length]}return s.domain=function(a){if(!arguments.length)return e.slice();e=[],t=new Ba;for(const i of a)t.has(i)||t.set(i,e.push(i)-1);return s},s.range=function(a){return arguments.length?(n=Array.from(a),s):n.slice()},s.unknown=function(a){return arguments.length?(r=a,s):r},s.copy=function(){return Ws(e,n).unknown(r)},Hs.apply(s,arguments),s}function Vs(){var t=Ws().unknown(void 0),e=t.domain,n=t.range,r=0,s=1,a,i,o=!1,l=0,c=0,d=.5;delete t.unknown;function u(){var p=e().length,f=s<r,m=f?s:r,g=f?r:s;a=(g-m)/Math.max(1,p-l+c*2),o&&(a=Math.floor(a)),m+=(g-m-a*(p-l))*d,i=a*(1-l),o&&(m=Math.round(m),i=Math.round(i));var y=sl(p).map(function(v){return m+a*v});return n(f?y.reverse():y)}return t.domain=function(p){return arguments.length?(e(p),u()):e()},t.range=function(p){return arguments.length?([r,s]=p,r=+r,s=+s,u()):[r,s]},t.rangeRound=function(p){return[r,s]=p,r=+r,s=+s,o=!0,u()},t.bandwidth=function(){return i},t.step=function(){return a},t.round=function(p){return arguments.length?(o=!!p,u()):o},t.padding=function(p){return arguments.length?(l=Math.min(1,c=+p),u()):l},t.paddingInner=function(p){return arguments.length?(l=Math.min(1,p),u()):l},t.paddingOuter=function(p){return arguments.length?(c=+p,u()):c},t.align=function(p){return arguments.length?(d=Math.max(0,Math.min(1,p)),u()):d},t.copy=function(){return Vs(e(),[r,s]).round(o).paddingInner(l).paddingOuter(c).align(d)},Hs.apply(u(),arguments)}function nc(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return nc(e())},t}function za(){return nc(Vs.apply(null,arguments).paddingInner(1))}function xm(t){return function(){return t}}function Mm(t){return+t}var Qi=[0,1];function je(t){return t}function Ka(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:xm(isNaN(e)?NaN:.5)}function _m(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function Em(t,e,n){var r=t[0],s=t[1],a=e[0],i=e[1];return s<r?(r=Ka(s,r),a=n(i,a)):(r=Ka(r,s),a=n(a,i)),function(o){return a(r(o))}}function Cm(t,e,n){var r=Math.min(t.length,e.length)-1,s=new Array(r),a=new Array(r),i=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++i<r;)s[i]=Ka(t[i],t[i+1]),a[i]=n(e[i],e[i+1]);return function(o){var l=La(t,o,1,r)-1;return a[l](s[l](o))}}function Rm(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function Tm(){var t=Qi,e=Qi,n=Wr,r,s,a,i=je,o,l,c;function d(){var p=Math.min(t.length,e.length);return i!==je&&(i=_m(t[0],t[p-1])),o=p>2?Cm:Em,l=c=null,u}function u(p){return p==null||isNaN(p=+p)?a:(l||(l=o(t.map(r),e,n)))(r(i(p)))}return u.invert=function(p){return i(s((c||(c=o(e,t.map(r),Vt)))(p)))},u.domain=function(p){return arguments.length?(t=Array.from(p,Mm),d()):t.slice()},u.range=function(p){return arguments.length?(e=Array.from(p),d()):e.slice()},u.rangeRound=function(p){return e=Array.from(p),n=Ll,d()},u.clamp=function(p){return arguments.length?(i=p?!0:je,d()):i!==je},u.interpolate=function(p){return arguments.length?(n=p,d()):n},u.unknown=function(p){return arguments.length?(a=p,u):a},function(p,f){return r=p,s=f,d()}}function Nm(){return Tm()(je,je)}function rc(t,e,n,r){var s=al(t,e,n),a;switch(r=Dn(r??",f"),r.type){case"s":{var i=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(a=tc(s,i))&&(r.precision=a),qs(r,i)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(a=ec(s,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=a-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(a=Zl(s))&&(r.precision=a-(r.type==="%")*2);break}}return Us(r)}function Lm(t){var e=t.domain;return t.ticks=function(n){var r=e();return rl(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var s=e();return rc(s[0],s[s.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),s=0,a=r.length-1,i=r[s],o=r[a],l,c,d=10;for(o<i&&(c=i,i=o,o=c,c=s,s=a,a=c);d-- >0;){if(c=br(i,o,n),c===l)return r[s]=i,r[a]=o,e(r);if(c>0)i=Math.floor(i/c)*c,o=Math.ceil(o/c)*c;else if(c<0)i=Math.ceil(i*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function js(){var t=Nm();return t.copy=function(){return Rm(t,js())},Hs.apply(t,arguments),Lm(t)}function Ct(t){return function(){return t}}const Zi=1e-12;function ac(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new Yl(e)}function sc(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function ic(t){this._context=t}ic.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function Gs(t){return new ic(t)}function oc(t){return t[0]}function lc(t){return t[1]}function zs(t,e){var n=Ct(!0),r=null,s=Gs,a=null,i=ac(o);t=typeof t=="function"?t:t===void 0?oc:Ct(t),e=typeof e=="function"?e:e===void 0?lc:Ct(e);function o(l){var c,d=(l=sc(l)).length,u,p=!1,f;for(r==null&&(a=s(f=i())),c=0;c<=d;++c)!(c<d&&n(u=l[c],c,l))===p&&((p=!p)?a.lineStart():a.lineEnd()),p&&a.point(+t(u,c,l),+e(u,c,l));if(f)return a=null,f+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:Ct(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:Ct(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Ct(!!l),o):n},o.curve=function(l){return arguments.length?(s=l,r!=null&&(a=s(r)),o):s},o.context=function(l){return arguments.length?(l==null?r=a=null:a=s(r=l),o):r},o}function cc(t,e,n){var r=null,s=Ct(!0),a=null,i=Gs,o=null,l=ac(c);t=typeof t=="function"?t:t===void 0?oc:Ct(+t),e=typeof e=="function"?e:Ct(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?lc:Ct(+n);function c(u){var p,f,m,g=(u=sc(u)).length,y,v=!1,S,w=new Array(g),A=new Array(g);for(a==null&&(o=i(S=l())),p=0;p<=g;++p){if(!(p<g&&s(y=u[p],p,u))===v)if(v=!v)f=p,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),m=p-1;m>=f;--m)o.point(w[m],A[m]);o.lineEnd(),o.areaEnd()}v&&(w[p]=+t(y,p,u),A[p]=+e(y,p,u),o.point(r?+r(y,p,u):w[p],n?+n(y,p,u):A[p]))}if(S)return o=null,S+""||null}function d(){return zs().defined(s).curve(i).context(a)}return c.x=function(u){return arguments.length?(t=typeof u=="function"?u:Ct(+u),r=null,c):t},c.x0=function(u){return arguments.length?(t=typeof u=="function"?u:Ct(+u),c):t},c.x1=function(u){return arguments.length?(r=u==null?null:typeof u=="function"?u:Ct(+u),c):r},c.y=function(u){return arguments.length?(e=typeof u=="function"?u:Ct(+u),n=null,c):e},c.y0=function(u){return arguments.length?(e=typeof u=="function"?u:Ct(+u),c):e},c.y1=function(u){return arguments.length?(n=u==null?null:typeof u=="function"?u:Ct(+u),c):n},c.lineX0=c.lineY0=function(){return d().x(t).y(e)},c.lineY1=function(){return d().x(t).y(n)},c.lineX1=function(){return d().x(r).y(e)},c.defined=function(u){return arguments.length?(s=typeof u=="function"?u:Ct(!!u),c):s},c.curve=function(u){return arguments.length?(i=u,a!=null&&(o=i(a)),c):i},c.context=function(u){return arguments.length?(u==null?a=o=null:o=i(a=u),c):a},c}function _r(){}function to(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function Ks(t){this._context=t}Ks.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:to(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:to(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function dc(t,e){this._basis=new Ks(t),this._beta=e}dc.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],s=e[0],a=t[n]-r,i=e[n]-s,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*a),this._beta*e[o]+(1-this._beta)*(s+l*i));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new Ks(r):new dc(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function Er(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function Xs(t,e){this._context=t,this._k=(1-e)/6}Xs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Er(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:Er(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Xs(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Ys(t,e){this._context=t,this._k=(1-e)/6}Ys.prototype={areaStart:_r,areaEnd:_r,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Er(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Ys(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Js(t,e){this._context=t,this._k=(1-e)/6}Js.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Er(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Js(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Qs(t,e,n){var r=t._x1,s=t._y1,a=t._x2,i=t._y2;if(t._l01_a>Zi){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,s=(s*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Zi){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,d=3*t._l23_a*(t._l23_a+t._l12_a);a=(a*c+t._x1*t._l23_2a-e*t._l12_2a)/d,i=(i*c+t._y1*t._l23_2a-n*t._l12_2a)/d}t._context.bezierCurveTo(r,s,a,i,t._x2,t._y2)}function uc(t,e){this._context=t,this._alpha=e}uc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:Qs(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new uc(r,e):new Xs(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function pc(t,e){this._context=t,this._alpha=e}pc.prototype={areaStart:_r,areaEnd:_r,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Qs(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new pc(r,e):new Ys(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function fc(t,e){this._context=t,this._alpha=e}fc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Qs(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new fc(r,e):new Js(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function eo(t){return t<0?-1:1}function no(t,e,n){var r=t._x1-t._x0,s=e-t._x1,a=(t._y1-t._y0)/(r||s<0&&-0),i=(n-t._y1)/(s||r<0&&-0),o=(a*s+i*r)/(r+s);return(eo(a)+eo(i))*Math.min(Math.abs(a),Math.abs(i),.5*Math.abs(o))||0}function ro(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function fa(t,e,n){var r=t._x0,s=t._y0,a=t._x1,i=t._y1,o=(a-r)/3;t._context.bezierCurveTo(r+o,s+o*e,a-o,i-o*n,a,i)}function Cr(t){this._context=t}Cr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:fa(this,this._t0,ro(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,fa(this,ro(this,n=no(this,t,e)),n);break;default:fa(this,this._t0,n=no(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(Cr.prototype).point=function(t,e){Cr.prototype.point.call(this,e,t)};function Xa(t){return new Cr(t)}function Ge(t,e,n){this.k=t,this.x=e,this.y=n}Ge.prototype={constructor:Ge,scale:function(t){return t===1?this:new Ge(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new Ge(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Ge.prototype;const Bm=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:zr,InternMap:Ba,Path:Yl,ZoomTransform:Ge,area:cc,ascending:$n,axisLeft:il,bisect:La,bisectRight:La,bisector:ks,color:Ae,creator:As,cubehelix:Sr,curveLinear:Gs,curveMonotoneX:Xa,descending:nl,dispatch:$s,easeCubic:Ha,easeCubicInOut:Ha,get format(){return Us},formatDefaultLocale:Ql,formatLocale:Jl,get formatPrefix(){return qs},formatSpecifier:Dn,hcl:Ml,hsl:yl,interpolate:Wr,interpolateDate:Tl,interpolateNumber:Vt,interpolateNumberArray:Rl,interpolateObject:Nl,interpolateRgb:Bn,interpolateRound:Ll,interpolateString:Ts,interpolateTransformCss:Dl,interpolateTransformSvg:Ol,interrupt:Vl,lab:xl,line:zs,matcher:xs,namespace:jn,namespaces:Da,now:jr,precisionFixed:Zl,precisionPrefix:tc,precisionRound:ec,range:sl,rgb:gr,scaleBand:Vs,scaleImplicit:Ga,scaleLinear:js,scaleOrdinal:Ws,scalePoint:za,select:ml,selection:on,selector:Ur,selectorAll:Ps,style:Ie,tickFormat:rc,tickIncrement:br,tickStep:al,ticks:rl,timeout:qa,timer:Ns,timerFlush:Hl,window:Ms},Symbol.toStringTag,{value:"Module"}));function ct(t){const e=Number(t);return Number.isFinite(e)?e:0}function ao(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),s=Number(e[3]||0),a=(e[4]||"").toUpperCase();return a==="PM"&&n<12&&(n+=12),a==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:s}}function Im(t){var u;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const p=e.toDate();return isNaN((u=p==null?void 0:p.getTime)==null?void 0:u.call(p))?null:p}if(typeof e.seconds=="number"){const p=new Date(e.seconds*1e3);return isNaN(p.getTime())?null:p}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),s=ao(r),a=ao(n),i=s||a||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!s){const p=new Date(n);if(!isNaN(p.getTime()))return p}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),i.hh,i.mm,i.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),i.hh,i.mm,i.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(s&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(s.hh,s.mm,s.ss,0):!s&&!a&&d.setHours(9,0,0,0),d)}function Ft(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function Fe(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Zs(t){if(!t)return null;const e=Ft(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=d=>{const u=String(d||"").trim().toUpperCase();if(!u)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(u))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(u))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(u)||n&&u.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(u)&&!/\bRDM\b/.test(u))return"LOSS";const p=u.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(p){const f=p[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!f||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(f)?"WIN":"LOSS"}return null},s=r(t.result);if(s)return s;const a=r(t.status||t.matchStatus);if(a)return a;const i=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(i);if(o)return o;const l=Fe(t.ourScore),c=Fe(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function hc(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,s=0,a=0,i=0,o=null;const l=[];e.forEach((w,A)=>{var O;const P=Ft(w);P==="LIVE"?n.LIVE++:P==="COMPLETED"?n.COMPLETED++:P==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const E=Zs(w);if(E==="WIN"?r++:E==="LOSS"?s++:E==="TIE"?a++:E==="NO_RESULT"&&i++,E==="WIN"||E==="LOSS"||E==="TIE"||E==="NO_RESULT"){const _=Im(w),R=(_==null?void 0:_.getTime())||Number(w.createdMs||0)||e.length-A,I=String(w.date||w.matchDate||"").trim();let H="";if(_&&!isNaN(_.getTime()))H=_.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(I)H=I;else if(w.updatedAt&&typeof w.updatedAt.toDate=="function"){const D=w.updatedAt.toDate();isNaN((O=D==null?void 0:D.getTime)==null?void 0:O.call(D))||(H=D.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(w.createdMs||0)>0&&(H=new Date(Number(w.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const C=E==="WIN"?"W":E==="LOSS"?"L":E==="TIE"?"T":"NR";l.push({code:C,outcome:E,ts:R,date:I,dateLabel:H||"Result logged",opponent:String(w.opponent||"Opponent").trim()||"Opponent",venue:String(w.venueName||w.venue||"").trim(),potm:String(w.potm||"").trim(),ourScore:String(w.ourScore||"").trim(),oppScore:String(w.oppScore||"").trim(),result:String(w.result||w.margin||w.note||"").trim()})}if(P==="COMPLETED"||P==="LIVE"){const _=Fe(w.ourScore);_&&_.runs>=0&&String(w.ourScore||"").trim()&&(!o||_.runs>o.runs||_.runs===o.runs&&(_.wickets??99)<(o.wickets??99))&&(o={runs:_.runs,wickets:_.wickets,display:String(w.ourScore).trim(),opponent:w.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+s+a,u=d>0?d:c>i?c-i:0,p=u>0?Math.round(r/u*1e3)/10:null,f=p===null?"—":Number.isInteger(p)?`${p}%`:`${p.toFixed(1)}%`;l.sort((w,A)=>A.ts-w.ts);let m=0;for(const w of l)if(w.outcome!=="NO_RESULT")if(w.outcome==="WIN")m++;else break;const g=l.slice(0,5);let y=0,v=0;const S=[...l.slice(0,8)].reverse().map((w,A)=>{w.outcome==="WIN"?(y++,v++):(w.outcome==="LOSS"||w.outcome==="TIE")&&v++;const P=v>0?Math.round(y/v*1e3)/10:y>0?100:50;return{...w,index:A+1,runningWinPct:P}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:s,ties:a,noResult:i,decided:d,winStreak:m,winPctNum:p,winPctText:f,highestScore:o,recentForm:g,recentTrend:S}}function mc(t){const e=(t||[]).filter(a=>{const i=Ft(a);return i==="CANCELLED"?!1:i==="COMPLETED"||!!(a.result||a.ourScore||a.oppScore||a.potm)});if(!e.length)return null;const n=e.find(a=>a.isBestMatch===!0||a.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(a.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const s=e.map((a,i)=>{const o=Fe(a.ourScore),l=Fe(a.oppScore),d=Zs(a)==="WIN",u=(o==null?void 0:o.runs)||0,p=(l==null?void 0:l.runs)||0,f=u+p,m=o&&l?Math.abs(u-p):null,g=m!==null&&m<=15,y=d&&m!==null&&m>=40;let v=0;d&&(v+=1e3),v+=f,g&&(v+=120),y&&(v+=80),a.potm&&(v+=60),a.batting&&(v+=40),a.bowling&&(v+=40);let S="Top Logged Match Result";return d&&g?S="Thriller Victory · Narrow Margin Contest":d&&y?S="Commanding RDM Victory":d&&u>0?S=`RDM Victory · ${u} Runs Scored`:a.potm?S=`Standout Performance · POTM ${x(a.potm)}`:f>0&&(S=`High-Scoring Match · ${f} Combined Runs`),{match:a,pts:v,reason:S,idx:i}}).sort((a,i)=>i.pts-a.pts||a.idx-i.idx)[0];return{match:s.match,reason:s.reason,completedCount:e.length}}function ti(t,e,n,r){var o;const s=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=[...(t||[]).map(l=>{const c=(e||[]).filter(v=>v.playerId===l.id).reduce((v,S)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(A=>{v[A]=ct(v[A])+ct(S[A])}),v.highScore=Math.max(ct(v.highScore),ct(S.highScore)),v.strikeRate=Math.max(ct(v.strikeRate),ct(S.strikeRate));const w=ct(S.economy);return w>0&&(v.economy=v.economy>0?Math.min(v.economy,w):w),S.bestBowling&&(v.bestBowling=S.bestBowling),v},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=s(l.name),u=s(l.id),p=(n||[]).filter(v=>{const S=s(v.potm);return S&&(d&&S.includes(d)||u&&S.includes(u))}).length,f=(r||[]).filter(v=>{if(!/player of the match|potm/i.test(`${v.title||""} ${v.detail||""}`))return!1;const S=s(v.playerName);return S&&(d&&S.includes(d)||u&&S.includes(u))}).length,m=Math.max(p,f),g=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+m*30,y=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||m>0;return{p:l,s:c,potmCount:m,mvpPoints:g,hasPerformance:y}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:i,bestPlayer:(o=i[0])!=null&&o.hasPerformance?i[0]:null}}function bc(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=r(n);if(!s)return null;const a=e.find(o=>r(o.id)===s||r(o.name)===s);if(a)return a;const i=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(s.includes(l)||l.includes(s))||c&&s.includes(c)});return i.sort((o,l)=>r(l.name).length-r(o.name).length),i[0]||null}function On(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${h(e)}" aria-label="${h(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${h(String(t))}×</span>`:""}</span>`}function ei(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${h(t)}</span>`}function Fn(t,e=""){const n=Hn(t,e),r=n===e||n===q.logoPath;return{src:n,isCrest:r}}function Dm(t,e){if(!t||!Bm)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=ml(t);r.selectAll("svg.matchTrendSvg").remove();const s=680,a=168,i={top:20,right:24,bottom:32,left:42},o=s-i.left-i.right,l=a-i.top-i.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${s} ${a}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),u="rdmTrendAreaGrad",p=d.append("linearGradient").attr("id",u).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");p.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),p.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),p.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const f=c.append("g").attr("transform",`translate(${i.left},${i.top})`),m=js().domain([0,100]).range([l,0]);f.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",T=>T===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",T=>m(T)).attr("y2",T=>m(T));const g=il(m).tickValues([0,50,100]).tickFormat(T=>`${T}%`).tickSize(0).tickPadding(8);if(f.append("g").attr("class","rdmD3Axis").call(g).select(".domain").remove(),!n.length){const T=["M1","M2","M3","M4","M5"],B=za().domain(T).range([28,o-28]);f.selectAll("text.rdmD3XLabel").data(T).join("text").attr("class","rdmD3XLabel").attr("x",F=>B(F)).attr("y",l+20).attr("text-anchor","middle").text(F=>F),f.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",m(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const v=n.map((T,B)=>B),S=za().domain(v).range(n.length===1?[o/2,o/2]:[30,o-30]),w=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),A=T=>T.code==="W"?l*.86:T.code==="T"?l*.52:T.code==="NR"?l*.36:l*.24,P=T=>T.code==="W"?"is-win":T.code==="L"?"is-loss":T.code==="T"?"is-tie":"is-nr";if(f.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",T=>`rdmD3Stem ${P(T)}`).attr("x",(T,B)=>S(B)-w/2).attr("y",T=>l-A(T)).attr("width",w).attr("height",T=>A(T)).attr("rx",5),n.length>1){const T=cc().x((F,at)=>S(at)).y0(l).y1(F=>m(F.runningWinPct)).curve(Xa);f.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${u})`).attr("d",T);const B=zs().x((F,at)=>S(at)).y(F=>m(F.runningWinPct)).curve(Xa);f.append("path").datum(n).attr("class","rdmD3Line").attr("d",B)}const E=T=>{const B=x(T||"Opp");return B.length>10?B.slice(0,9)+"…":B};f.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(T,B)=>`rdmD3XLabel${B===n.length-1?" is-latest":""}`).attr("x",(T,B)=>S(B)).attr("y",l+20).attr("text-anchor","middle").text((T,B)=>`M${B+1} · ${E(T.opponent)}`);const O=f.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),_=t.querySelector(".matchTrendTooltip"),R=T=>{if(f.selectAll("rect.rdmD3Stem").classed("is-hovered",(B,F)=>F===T),f.selectAll("g.rdmD3Node").classed("is-hovered",(B,F)=>F===T),T>=0&&T<n.length){const B=S(T);O.attr("x1",B).attr("x2",B).style("opacity",1)}else O.style("opacity",0)},I=(T,B)=>{if(!_)return;R(B);const F=x(T.opponent||"Opponent"),at=T.dateLabel||T.date||"Result logged",M=T.venue?x(T.venue):"",k=T.ourScore||T.oppScore?`RDM ${T.ourScore||"—"} vs ${T.oppScore||"—"}`:"",j=T.code==="W"?"WIN":T.code==="L"?"LOSS":T.code==="T"?"TIE":"NR",Z=T.result?x(T.result):T.code==="W"?"RDM Won":T.code==="L"?"RDM Lost":T.code==="T"?"Match Tied":"No Result",rt=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${h(F)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${h(at)}</strong></div>`];M&&rt.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${h(M)}</strong></div>`),k&&rt.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${h(k)}</strong></div>`);const z=T.potm?`<span>POTM: <b>${h(x(T.potm))}</b></span>`:"";_.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${P(T)}">${h(j)}</b><span class="matchTrendTipMatchNum">Match ${B+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${rt.join("")}</div><div class="matchTrendTipMeta">${h(Z)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${h(String(T.runningWinPct))}%</b></span>${z}</div>`,_.hidden=!1;const tt=(i.left+S(B))/s*100,K=(i.top+m(T.runningWinPct))/a*100,dt=K<50;_.classList.toggle("is-below",dt),_.style.left=`${Math.min(78,Math.max(22,tt))}%`,_.style.top=dt?`${Math.min(84,K+11)}%`:`${Math.max(14,K-9)}%`},H=()=>{R(-1),_&&(_.hidden=!0,_.classList.remove("is-below"))},C=n.length>1?(o-60)/(n.length-1):o,D=n.length>1?Math.max(44,C):o;f.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(T,B)=>S(B)-D/2).attr("y",0).attr("width",D).attr("height",l).on("mouseenter",function(T,B){I(B,n.indexOf(B))}).on("click",function(T,B){const F=n.indexOf(B);_&&!_.hidden&&_.dataset.activeIdx===String(F)?(H(),delete _.dataset.activeIdx):(_&&(_.dataset.activeIdx=String(F)),I(B,F))});const Q=f.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(T,B)=>`rdmD3Node ${P(T)}${B===n.length-1?" is-latest":""}`).attr("transform",(T,B)=>`translate(${S(B)},${m(T.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(T,B)=>`Match ${B+1}, Opponent ${x(T.opponent)}, Date ${T.dateLabel||"logged date"}, Result ${T.code}, running win rate ${T.runningWinPct}%`);Q.append("circle").attr("class","rdmD3Hit").attr("r",16),Q.append("circle").attr("class","rdmD3Dot").attr("r",(T,B)=>B===n.length-1?7:5.5),Q.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(T=>T.code),Q.on("mouseenter focus",function(T,B){I(B,n.indexOf(B))}).on("click",function(T,B){const F=n.indexOf(B);_&&!_.hidden&&_.dataset.activeIdx===String(F)?(H(),delete _.dataset.activeIdx):(_&&(_.dataset.activeIdx=String(F)),I(B,F))}).on("blur",()=>{_&&delete _.dataset.activeIdx,H()}),c.on("mouseleave",()=>{_&&delete _.dataset.activeIdx,H()})}function ni(t){return String(t||"").split(/[\s,|/]+/).map(e=>e.trim()).filter(Boolean).slice(-5)}function yc({stat:t,potmCount:e=0}={}){const n=t||{},r=[],s=ct(n.runs),a=ct(n.highScore),i=ct(n.ballsFaced),o=ct(n.fours),l=ct(n.sixes),c=ct(n.fifties),d=ct(n.hundreds),u=ct(n.wickets),p=ct(n.economy),f=ct(n.strikeRate)||(i>0?Math.round(s/i*1e3)/10:0),m=ct(e);return d>0||a>=100?r.push({label:"100+ Club",tone:"gold"}):(c>0||a>=50)&&r.push({label:`${Math.max(c,1)}× 50+ Knock`,tone:"gold"}),u>=5?r.push({label:`${u} Wicket Haul`,tone:"gold"}):u>=3&&r.push({label:`${u} Wickets`,tone:"accent"}),m>0&&r.push({label:`${m}× POTM Winner`,tone:"gold"}),f>=150&&(s>=20||i>=10)&&r.push({label:`SR ${f} Blaster`,tone:"accent"}),o+l>=8&&r.push({label:`Boundary Blitz (${o}×4 / ${l}×6)`,tone:"neutral"}),p>0&&p<=6.5&&u>=1&&r.push({label:`Economical (${p})`,tone:"accent"}),ct(n.runOuts)>=2&&r.push({label:`${ct(n.runOuts)} Run Outs`,tone:"neutral"}),r}function gc(t,e){const n=new Map;return(Array.isArray(t)?t:[]).forEach(r=>{const s=String(e(r)||"").trim();if(!s)return;const a=s.toLowerCase(),i=Ft(r);if(i==="CANCELLED")return;const o=Zs(r),l=n.get(a)||{name:s,played:0,won:0,lost:0,tied:0,nr:0,runsFor:0,runsAgainst:0};s.length>l.name.length&&(l.name=s),(i==="COMPLETED"||o)&&(l.played++,o==="WIN"?l.won++:o==="LOSS"?l.lost++:o==="TIE"?l.tied++:o==="NO_RESULT"&&l.nr++);const c=Fe(r.ourScore),d=Fe(r.oppScore);c&&(l.runsFor+=c.runs),d&&(l.runsAgainst+=d.runs),n.set(a,l)}),Array.from(n.values()).filter(r=>r.played>0).map(r=>{const s=r.won+r.lost+r.tied,a=s>0?Math.round(r.won/s*1e3)/10:0;return{...r,winPct:a}}).sort((r,s)=>s.played-r.played||s.won-r.won||r.name.localeCompare(s.name))}function Om(t){return gc(t,e=>e.opponent||"")}function Fm(t){return gc(t,e=>e.venueName||e.venue||"")}function Um({match:t={},liveState:e=null,stats:n=[],players:r=[]}={}){var f,m;const s=g=>String(g||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=g=>{const y=s(g);return y&&((r||[]).find(v=>s(v.id)===y||s(v.name)===y)||(r||[]).find(v=>y.includes(s(v.name))||s(v.name).includes(y)))||null},i=g=>(n||[]).find(y=>y.playerId===g)||{},o=new Map,l=g=>{if(!g)return null;if(!o.has(g.id)){const y=i(g.id);o.set(g.id,{player:g,prev:y,matchRuns:0,matchBalls:0,matchFours:0,matchSixes:0,matchWkts:0,matchBowlBalls:0,matchBowlRuns:0,batted:!1,bowled:!1})}return o.get(g.id)};(Array.isArray((f=e==null?void 0:e.bt)==null?void 0:f.R)?e.bt.R:[]).forEach(g=>{const y=a(g==null?void 0:g.n),v=l(y);v&&(v.batted=!0,v.matchRuns+=ct(g.r),v.matchBalls+=ct(g.b),v.matchFours+=ct(g.f4),v.matchSixes+=ct(g.f6))}),(Array.isArray((m=e==null?void 0:e.bw)==null?void 0:m.R)?e.bw.R:[]).forEach(g=>{const y=a(g==null?void 0:g.n),v=l(y);v&&(v.bowled=!0,v.matchWkts+=ct(g.w),v.matchBowlBalls+=ct(g.b),v.matchBowlRuns+=ct(g.r))});const u=g=>{const y=String(g||"").match(/(\d+)\s*[\/\-]\s*(\d+)/);return y?{w:Number(y[1])||0,r:Number(y[2])||0}:null},p=[];return o.forEach(g=>{if(!g.batted&&!g.bowled)return;const y=g.prev||{},v=ct(y.matches)+1,S=ct(y.runs)+g.matchRuns,w=ct(y.ballsFaced)+g.matchBalls,A=ct(y.fours)+g.matchFours,P=ct(y.sixes)+g.matchSixes,E=ct(y.wickets)+g.matchWkts,O=ct(y.fifties)+(g.matchRuns>=50&&g.matchRuns<100?1:0),_=ct(y.hundreds)+(g.matchRuns>=100?1:0),R=Math.max(ct(y.highScore),g.matchRuns),I=w>0?Math.round(S/w*1e3)/10:ct(y.strikeRate);let H=String(y.bestBowling||"").trim();if(g.bowled){const B=u(H);(!B||g.matchWkts>B.w||g.matchWkts===B.w&&g.matchBowlRuns<B.r)&&(H=`${g.matchWkts}/${g.matchBowlRuns}`)}let C=ct(y.economy);if(g.bowled&&g.matchBowlBalls>0){const B=Math.round(g.matchBowlRuns/(g.matchBowlBalls/6)*100)/100;C=C>0?Math.round((C+B)/2*100)/100:B}const D=ni(y.last5),Q=g.batted?g.matchWkts>0?`${g.matchRuns}r/${g.matchWkts}w`:String(g.matchRuns):`${g.matchWkts}/${g.matchBowlRuns}`,T=[...D,Q].slice(-5).join(", ");p.push({playerId:g.player.id,playerName:g.player.name,summary:`${g.batted?`${g.matchRuns}(${g.matchBalls})`:""}${g.batted&&g.bowled?" · ":""}${g.bowled?`${g.matchWkts}/${g.matchBowlRuns}`:""}`,payload:{playerId:g.player.id,matches:v,runs:S,ballsFaced:w,highScore:R,fours:A,sixes:P,fifties:O,hundreds:_,wickets:E,runOuts:ct(y.runOuts),strikeRate:I,economy:C,bestBowling:H,last5:T,season:String(y.season||t.season||new Date().getFullYear()),updatedMs:Date.now()}})}),p}const vc=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function ht(t,e=""){return String(t??e).trim()}function X(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function qm(t=""){return String(t||"").replace(vc,"").trim()}function jt(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function Ya(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,s=Math.min(5,Number(n[2])||0);return r*6+s}function Ja(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function Jt(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function zn(t){return t==="R"?"O":"R"}function Ue(t){return JSON.parse(JSON.stringify(t))}function so(t="",e="",n=0,r=0){const s=Ja(t,n),a=Math.max(0,Math.floor(Number(r)||0));return{r:s.runs,w:s.wickets,b:Ya(e),x:{wd:a,nb:0,b:0,lb:0,p:0}}}function io(t){return!t||!t.n?null:{n:ht(t.n),r:X(t.r),b:X(t.b),f4:X(t.f4),f6:X(t.f6),out:ht(t.out,"not out")}}function oo(t){return!t||!t.n?null:{n:ht(t.n),b:X(t.b),m:X(t.m),r:X(t.r),w:X(t.w)}}function Hm(t){return!t||typeof t!="object"?null:{i:X(t.i,1)===2?2:1,k:Jt(t.k||"R"),w:Math.max(1,X(t.w,1)),b1:ht(t.b1,"Batter 1"),b2:ht(t.b2,"Batter 2"),r:Math.max(0,X(t.r)),b:Math.max(0,X(t.b))}}function Wm(t){return!t||typeof t!="object"?null:{i:X(t.i,1)===2?2:1,k:Jt(t.k||"R"),o:Math.max(1,X(t.o,1)),b:ht(t.b,"Bowler"),r:Math.max(0,X(t.r)),w:Math.max(0,X(t.w)),m:t.m?1:0,t:Math.max(0,X(t.t)),wt:Math.max(0,X(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function Qa(t={},e={}){const n=Math.max(1,Math.min(50,X(e.oversLimit??t.overs,20)||20)),r=ht(t.opponent,"Opponent");let s=ht(e.battingSide);const a=ht(e.tossWinner??t.tossWinner).toUpperCase(),i=ht(e.tossDecision??t.tossDecision).toUpperCase();s||(a==="RDM"&&(i==="BOWL"||i==="BOWLING")||(a==="OPPONENT"||a==="OPP")&&(i==="BAT"||i==="BATTING")?s="OPP":s="RDM");const o=Jt(s),l=so(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=so(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),d=X(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,u=X(e.target,d===2?o==="R"?c.r+1:l.r+1:0),p=ht(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),f=ht(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),m=ht(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),g={R:[],O:[]},y={R:[],O:[]};p&&g[o].push({n:p,r:0,b:0,f4:0,f6:0,out:"not out"}),f&&f.toLowerCase()!==p.toLowerCase()&&g[o].push({n:f,r:0,b:0,f4:0,f6:0,out:"not out"});const v=zn(o);return m&&y[v].push({n:m,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:u,tw:a==="OPPONENT"?"OPP":a==="RDM"||a==="OPP"?a:"",td:i.startsWith("BOWL")?"BOWL":i.startsWith("BAT")?"BAT":"",str:p,nstr:f,bwl:m,s:{R:l,O:c},pt:{r:0,b:0,b1:p,b2:f},co:[],cor:0,cow:0,rb:[],bt:g,bw:y,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:ht(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Kn(t={}){var r,s,a,i,o,l,c,d,u,p,f,m,g,y,v,S,w,A,P,E,O,_;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(vc);if(!n)return null;try{const R=JSON.parse(n[1]);if(!R||typeof R!="object")return null;const I=Qa(t,{innings:R.inn,battingSide:R.bat,oversLimit:R.ov??t.overs,target:R.tgt,tossWinner:R.tw,tossDecision:R.td,striker:R.str,nonStriker:R.nstr,bowler:R.bwl,lastEvent:R.ev}),H=((r=R.s)==null?void 0:r.R)||{},C=((s=R.s)==null?void 0:s.O)||{};return I.s={R:{r:X(H.r,I.s.R.r),w:X(H.w,I.s.R.w),b:X(H.b,I.s.R.b),x:{wd:X((a=H.x)==null?void 0:a.wd),nb:X((i=H.x)==null?void 0:i.nb),b:X((o=H.x)==null?void 0:o.b),lb:X((l=H.x)==null?void 0:l.lb),p:X((c=H.x)==null?void 0:c.p)}},O:{r:X(C.r,I.s.O.r),w:X(C.w,I.s.O.w),b:X(C.b,I.s.O.b),x:{wd:X((d=C.x)==null?void 0:d.wd),nb:X((u=C.x)==null?void 0:u.nb),b:X((p=C.x)==null?void 0:p.b),lb:X((f=C.x)==null?void 0:f.lb),p:X((m=C.x)==null?void 0:m.p)}}},I.pt={r:X((g=R.pt)==null?void 0:g.r),b:X((y=R.pt)==null?void 0:y.b),b1:ht((v=R.pt)==null?void 0:v.b1,I.str),b2:ht((S=R.pt)==null?void 0:S.b2,I.nstr)},I.co=Array.isArray(R.co)?R.co.map(String).slice(-14):[],I.cor=X(R.cor),I.cow=X(R.cow),I.rb=Array.isArray(R.rb)?R.rb.map(String).slice(-30):[],I.bt={R:Array.isArray((w=R.bt)==null?void 0:w.R)?R.bt.R.map(io).filter(Boolean).slice(0,12):I.bt.R,O:Array.isArray((A=R.bt)==null?void 0:A.O)?R.bt.O.map(io).filter(Boolean).slice(0,12):I.bt.O},I.bw={R:Array.isArray((P=R.bw)==null?void 0:P.R)?R.bw.R.map(oo).filter(Boolean).slice(0,10):I.bw.R,O:Array.isArray((E=R.bw)==null?void 0:E.O)?R.bw.O.map(oo).filter(Boolean).slice(0,10):I.bw.O},I.fw={R:Array.isArray((O=R.fw)==null?void 0:O.R)?R.fw.R.map(String).slice(0,10):[],O:Array.isArray((_=R.fw)==null?void 0:_.O)?R.fw.O.map(String).slice(0,10):[]},I.ph=Array.isArray(R.ph)?R.ph.map(Hm).filter(Boolean).slice(0,20):[],I.oh=Array.isArray(R.oh)?R.oh.map(Wm).filter(Boolean).slice(0,100):[],I.oc=R.oc?1:0,I.ts=X(R.ts,Date.now()),I}catch{return null}}function ke(t,e,n){const r=ht(n);if(!r)return null;const s=t.bt[e];let a=s.find(i=>i.n.toLowerCase()===r.toLowerCase());return a?a.out==="retired hurt"&&(a.out="not out"):(a={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},s.length<12&&s.push(a)),a}function ri(t,e,n){const r=ht(n);if(!r)return null;const s=t.bw[e];let a=s.find(i=>i.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,b:0,m:0,r:0,w:0},s.length<10&&s.push(a)),a}function Vm(t){const e=Ue(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function ha(t,e,n,r="RENAME"){var c,d;const s=ht(n);if(!s)return Ue(t);const a=Ue(t),i=Jt(a.bat),o=zn(i),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const u=l==="STR"?a.str:a.nstr;if(r==="RENAME"&&u){const p=a.bt[i].find(f=>f.n.toLowerCase()===u.toLowerCase());p&&(p.n=s),(c=a.pt)!=null&&c.b1&&a.pt.b1.toLowerCase()===u.toLowerCase()&&(a.pt.b1=s),(d=a.pt)!=null&&d.b2&&a.pt.b2.toLowerCase()===u.toLowerCase()&&(a.pt.b2=s),(a.ph||[]).forEach(f=>{f.k===i&&f.b1.toLowerCase()===u.toLowerCase()&&(f.b1=s),f.k===i&&f.b2.toLowerCase()===u.toLowerCase()&&(f.b2=s)})}l==="STR"?a.str=s:a.nstr=s,ke(a,i,s),r!=="RENAME"&&(l==="STR"?a.pt.b1=s:a.pt.b2=s)}else if(l==="BWL"){const u=a.bwl;if(r==="RENAME"&&u){const p=a.bw[o].find(f=>f.n.toLowerCase()===u.toLowerCase());p&&(p.n=s),(a.oh||[]).forEach(f=>{f.k===i&&f.b.toLowerCase()===u.toLowerCase()&&(f.b=s)})}a.bwl=s,ri(a,o,s),a.oc=0}return a.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${s}`,a.ts=Date.now(),a}function jm(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const s=Ue(t),a=Jt(s.bat),i=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=i==="STR"?s.str:s.nstr;if(o){const c=s.bt[a].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=ht(r,"retired hurt"))}const l=ht(n);return l&&ke(s,a,l),i==="STR"?(s.str=l,s.pt.b1=l||s.pt.b1):(s.nstr=l,s.pt.b2=l||s.pt.b2),s.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,s.ts=Date.now(),s}function Gm(t,e,n){const r=Math.max(0,X(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function ir(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:s=!1,dismissal:a="b",fielder:i="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:u="",commentary:p=""}={}){const f=Ue(t),m=Jt(f.bat),g=zn(m);d&&(f.str=ht(d)),u&&(f.nstr=ht(u)),c&&(f.bwl=ht(c));const y=f.s[m],v=ke(f,m,f.str),S=ke(f,m,f.nstr),w=ri(f,g,f.bwl),A=String(n||"NONE").toUpperCase(),P=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),E=A==="WD",O=A==="NB",_=A==="B",R=A==="LB",I=A==="PEN",H=!E&&!O&&!I;let C=P,D=0,Q=0,T=0,B=0;if(I){const K=Math.max(1,P||5);C=K,y.x.p=X(y.x.p)+K}else if(E)B=1+P,C=B,T=B,y.x.wd+=B;else if(O)B=1,C=1+P,D=r?0:P,Q=1,T=1+(r?0:P),y.x.nb+=1,r&&P>0&&(y.x.b+=P);else if(_){const K=Math.max(1,P);C=K,Q=1,y.x.b+=K}else if(R){const K=Math.max(1,P);C=K,Q=1,y.x.lb+=K}else C=P,D=P,Q=1,T=P;y.r+=C,H&&(y.b+=1),f.pt.r+=C,H&&(f.pt.b+=1),f.pt.b1||(f.pt.b1=f.str),f.pt.b2||(f.pt.b2=f.nstr),v&&(v.r+=D,v.b+=Q,D===4&&(v.f4+=1),D===6&&(v.f6+=1)),w&&(w.r+=T,H&&(w.b+=1));const F=_||R?Math.max(1,P):I?Math.max(1,P||5):P,at=Gm(F,A,s);f.co.push(at),f.cor=X(f.cor)+C,s&&(f.cow=X(f.cow)+1),f.oc=0;const M=jt(y.b),k=f.str||"Batter",j=f.nstr||"Batter 2",Z=f.bwl||"Bowler",rt=ht(i);let z=k;if(s){y.w=Math.min(10,y.w+1);const K=ht(a,"b").toLowerCase(),dt=/run\s*out/i.test(K),Y=/retire/i.test(K),et=dt&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";z=et==="NSTR"?j:k;const L=et==="NSTR"?S:v;w&&!dt&&!Y&&(w.w+=1),L&&(Y?L.out="retired out":dt?L.out=rt?`run out (${rt})`:"run out":K==="c&b"||/c\s*&\s*b/i.test(K)?L.out=`c & b ${Z}`:/caught|^c$/i.test(K)?L.out=rt?`c ${rt} b ${Z}`:`c sub b ${Z}`:/lbw/i.test(K)?L.out=`lbw b ${Z}`:/stump|^st$/i.test(K)?L.out=rt?`st ${rt} b ${Z}`:`st b ${Z}`:/hit/i.test(K)?L.out=`hit wicket b ${Z}`:L.out=`b ${Z}`),f.fw[m].push(`${y.r}-${y.w} (${z}, ${M} ov)`),f.ph=f.ph||[],f.ph.push({i:f.inn,k:m,w:y.w,b1:f.pt.b1||k,b2:f.pt.b2||j,r:f.pt.r,b:f.pt.b});const U=ht(l);if(et==="NSTR"?(f.nstr=U,U&&ke(f,m,U)):(f.str=U,U&&ke(f,m,U)),P%2===1&&f.str&&f.nstr){const V=f.str;f.str=f.nstr,f.nstr=V}f.pt={r:0,b:0,b1:f.str||"Batter 1",b2:f.nstr||"Batter 2"}}else if(P%2===1&&f.str&&f.nstr){const K=f.str;f.str=f.nstr,f.nstr=K}const tt=p?ht(p):s?`WICKET! ${z} out (${M} ov)`:I?`Penalty +${C} runs`:E?`Wide ball${P>0?` + ${P}`:""} (${B} extra${B>1?"s":""})`:O?`No ball + ${P} run${P===1?"":"s"}`:_?`${F} Bye${F>1?"s":""}`:R?`${F} Leg Bye${F>1?"s":""}`:P===6?`SIX! ${k} hits 6 off ${Z}`:P===4?`FOUR! ${k} hits 4 off ${Z}`:P===0?`Dot ball · ${Z} to ${k}`:`${P} run${P===1?"":"s"} · ${k}`;if(f.rb.push(`${M}|${at}|${k}|${Z}|${tt.slice(0,60)}`),f.rb.length>30&&(f.rb=f.rb.slice(-30)),f.ev=`${M} · ${tt}`,H&&y.b>0&&y.b%6===0){const K=Math.floor(y.b/6),dt=f.co.slice(),Y=dt.length>=6&&X(f.cor)===0;if(Y&&w&&(w.m+=1),f.oh=f.oh||[],f.oh.push({i:f.inn,k:m,o:K,b:Z,r:X(f.cor),w:X(f.cow),m:Y?1:0,t:y.r,wt:y.w,c:dt.slice(0,14)}),f.str&&f.nstr){const et=f.str;f.str=f.nstr,f.nstr=et}f.co=[],f.cor=0,f.cow=0,f.oc=1}return f.ts=Date.now(),f}function zm(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const s=Ue(t),a=Jt(s.bat),i=s.s[a];(s.pt.r>0||s.pt.b>0)&&(s.str||s.nstr)&&(s.ph=s.ph||[],s.ph.push({i:s.inn,k:a,w:i.w+1,b1:s.pt.b1||s.str||"Batter 1",b2:s.pt.b2||s.nstr||"Batter 2",r:s.pt.r,b:s.pt.b})),s.co.length>0&&(s.oh=s.oh||[],s.oh.push({i:s.inn,k:a,o:Math.floor(i.b/6)+1,b:s.bwl||"Bowler",r:X(s.cor),w:X(s.cow),m:0,t:i.r,wt:i.w,c:s.co.slice(0,14)}));const o=zn(a),l=i.r;return s.inn=2,s.bat=o==="R"?"RDM":"OPP",s.tgt=l+1,s.co=[],s.cor=0,s.cow=0,s.oc=0,s.str=ht(e),s.nstr=ht(n),s.bwl=ht(r),s.pt={r:0,b:0,b1:s.str,b2:s.nstr},s.str&&ke(s,o,s.str),s.nstr&&ke(s,o,s.nstr),s.bwl&&ri(s,a,s.bwl),s.ev=`2nd Innings started · Target ${s.tgt}`,s.ts=Date.now(),s}function Za(t){return X(t==null?void 0:t.wd)+X(t==null?void 0:t.nb)+X(t==null?void 0:t.b)+X(t==null?void 0:t.lb)+X(t==null?void 0:t.p)}function Km(t,e="Opponent"){const n=[],r=(s,a)=>{const i=t.bt[s]||[],o=t.s[s];if(!(i.length>0||o.r>0||o.b>0))return;const c=Jt(t.bat),d=i.map(f=>{const m=f.b>0?(f.r/f.b*100).toFixed(1):"0.0",g=c===s&&t.str&&f.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${f.n}${g} — ${f.r} (${f.b}b, ${f.f4}×4, ${f.f6}×6, SR ${m}) [${f.out}]`}),u=Za(o.x),p=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${u} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${p})`),n.push(`[${a} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function Xm(t,e="Opponent"){const n=[],r=(s,a)=>{const i=t.bw[s]||[];if(!i.length)return;const o=i.map(l=>{const c=jt(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${a} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Ym(t,e="Opponent"){var r,s;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(s=t.fw.O)!=null&&s.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function Jm(t){var a,i,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=Ue(t);let s=JSON.stringify(r);for(;n.length+s.length+18>3820&&r.rb.length>6;)r.rb.shift(),s=JSON.stringify(r);if(n.length+s.length+18>3820&&((a=r.oh)==null?void 0:a.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(i=r.oh[l])==null?void 0:i.c)!=null&&o.length&&(r.oh[l].c=[]);s=JSON.stringify(r)}return n.length+s.length+18>3850&&(r.rb=r.rb.slice(-4),s=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${s}]]`.slice(0,3980)}function ma(t={},e,{complete:n=!1,result:r="",margin:s="",potm:a=""}={}){const i=ht(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=Za(o.x),d=Za(l.x),u={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:jt(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:jt(l.b),oppWickets:l.w,oppExtras:d,batting:Km(e,i),bowling:Xm(e,i),fow:Ym(e,i),partnerships:Jm(e),updatedMs:Date.now()};if(e.tw&&(u.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(u.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let p=ht(r),f=ht(s);p||(o.r>l.r?(p="RDM WON",f||(f=Jt(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(p="RDM LOST",f||(f=Jt(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):p="TIE"),u.result=p,f&&(u.margin=f),a!==void 0&&(u.potm=ht(a))}return u}function sn(t={}){var K,dt,Y,et,L,U;const e=ht(t.opponent,"Opponent"),n=Kn(t),r=Math.max(1,X((n==null?void 0:n.ov)??t.overs,20)||20),s=r*6,a=Ja(t.ourScore,t.ourWickets),i=Ja(t.oppScore,t.oppWickets),o=n?n.s.R:{r:a.runs,w:a.wickets,b:Ya(t.ourOvers),x:{wd:X(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:i.runs,w:i.wickets,b:Ya(t.oppOvers),x:{wd:X(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?Jt(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,u=c==="R"?l:o,p=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),f=(n==null?void 0:n.tgt)||(p===2&&u.r>0?u.r+1:0),m=c==="R"?"RDM":e,g=c==="R"?e:"RDM",y=d.b>0?d.r/(d.b/6):0,v=Math.max(0,s-d.b),S=Math.max(0,10-d.w);let w=0,A=0,P="",E="",O="neutral",_=50,R=d.b>0?Math.round(y*r):r*8;R=Math.max(d.r,R);const I=s>0?d.b/s:0,H=I<=.3?"Powerplay":I<=.75?"Middle Overs":"Death Overs";if(p===2&&f>0)if(w=Math.max(0,f-d.r),A=v>0?w/(v/6):w>0?99.99:0,w===0)P=`${m} reached the target of ${f}!`,E=`${m} Winning Target Achieved`,O=c==="R"?"win":"loss",_=c==="R"?98:2;else if(v===0||S===0)P=`${g} defend ${f-1} · Short by ${w} run${w===1?"":"s"}`,E=`${g} Ahead at Close`,O=c==="R"?"loss":"win",_=c==="R"?5:95;else{P=`${m} need ${w} run${w===1?"":"s"} from ${v} ball${v===1?"":"s"} · RRR ${A.toFixed(2)}`;const V=(y||A)-A,J=(S-5)*4.5,ot=Math.max(6,Math.min(94,Math.round(50+V*9+J)));_=c==="R"?ot:100-ot,A<=6.5&&S>=5?(E=`${m} in Control · Easy Chase`,O=c==="R"?"win":"loss"):V>=.75&&S>=4?(E=`${m} Ahead of Required Rate`,O=c==="R"?"win":"loss"):A>12||S<=2?(E=`${g} on Top · Steep Ask (${A.toFixed(2)} RPO)`,O=c==="R"?"loss":"win"):(E=`Tight Finish · ${A.toFixed(2)} RPO Required`,O="neutral")}else{P=`${m} ${d.r}/${d.w} (${jt(d.b)} / ${r} ov) · Proj ${R}`;const J=(y||0)-7.5,ot=Math.max(15,Math.min(85,Math.round(50+J*5+(S-6)*3)));_=c==="R"?ot:100-ot,y>=9&&S>=5?(E=`${H} Acceleration · Projected ${R}`,O=c==="R"?"win":"loss"):d.w>=5&&I<.6?(E=`Rebuilding Under Pressure · ${S} wkts left`,O=c==="R"?"loss":"win"):(E=`${H} · Current Rate ${y.toFixed(2)} RPO`,O="neutral")}const C=((n==null?void 0:n.rb)||[]).map(V=>{const J=String(V).split("|");return{over:J[0]||"",code:J[1]||"",batter:J[2]||"",bowler:J[3]||"",text:J[4]||""}}),D=V=>{const ot=String(V||"").toLowerCase().match(/(\d+)/);return ot?Number(ot[1]):0},Q=C.slice(-6),T=C.slice(-12),B=Q.reduce((V,J)=>V+D(J.code),0),F=T.reduce((V,J)=>V+D(J.code),0),at=Q.filter(V=>V.code.startsWith("W")).length,M=((dt=(K=n==null?void 0:n.bt)==null?void 0:K[c])==null?void 0:dt.find(V=>V.n.toLowerCase()===(n.str||"").toLowerCase()))||null,k=((et=(Y=n==null?void 0:n.bt)==null?void 0:Y[c])==null?void 0:et.find(V=>V.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,j=zn(c),Z=((U=(L=n==null?void 0:n.bw)==null?void 0:L[j])==null?void 0:U.find(V=>V.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,rt=(n==null?void 0:n.oh)||[],z=rt.length?rt[rt.length-1]:null,tt=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:s,innings:p,batKey:c,battingTeam:m,bowlingTeam:g,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${jt(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${jt(l.b)} ov)`,crr:y,crrText:y.toFixed(2),rrr:A,rrrText:A>0?A.toFixed(2):"—",target:f,runsNeeded:w,ballsRemaining:v,wicketsInHand:S,projectedScore:R,phase:H,equation:P,verdict:E,tone:O,rdmMomentumPct:_,oppMomentumPct:100-_,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:tt,lastCompletedOver:z,overHistory:rt,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:C,last6Runs:B,last6Wkts:at,last12Runs:F,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:M,nonStrikerRow:k,bowlerRow:Z,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Qm(t,e="Opponent"){var B;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,s=(t==null?void 0:t.batKey)||"R",a=s==="R"?t.rSide:t.oSide,i=n.map(F=>({...F}));r&&((B=r.co)!=null&&B.length)&&i.push({i:r.inn,k:s,o:Math.floor(a.b/6)+1,b:r.bwl||"Bowler",r:X(r.cor),w:X(r.cow),m:0,t:a.r,wt:a.w,c:r.co});const o=i.filter(F=>F.k==="R").sort((F,at)=>F.o-at.o),l=i.filter(F=>F.k==="O").sort((F,at)=>F.o-at.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?s==="O"?l:o:o.length?o:l,d=c===o?"RDM":e,u=Math.max(12,...c.map(F=>F.r)),p=520,f=158,m=28,g=24,y=16,v=p-m-12,S=f-g-y,w=Math.max(12,Math.min(34,v/Math.max(1,c.length))),A=Math.max(3,Math.min(8,w*.22)),P=Math.max(8,w-A),E=c.map((F,at)=>{const M=m+at*w+A*.5,k=Math.max(2,F.r/u*S),j=y+S-k,Z=F.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",rt=F.w>0?`<circle cx="${(M+P/2).toFixed(1)}" cy="${Math.max(7,j-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(M+P/2).toFixed(1)}" y="${Math.max(10,j-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${F.w}</text>`:"";return`
      <rect x="${M.toFixed(1)}" y="${j.toFixed(1)}" width="${P.toFixed(1)}" height="${k.toFixed(1)}" rx="3" fill="${Z}" opacity="0.9"></rect>
      <text x="${(M+P/2).toFixed(1)}" y="${(y+S+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${F.o}</text>
      ${rt}
    `}).join(""),O=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${p} ${f}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${m}" y1="${y}" x2="${m}" y2="${y+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${y+S}" x2="${p-8}" y2="${y+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${y+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${u}</text>
        <text x="${m-4}" y="${y+S*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(u/2)}</text>
        <text x="${m-4}" y="${y+S}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${E}
      </svg>
    </div>
  `,_=Math.max(1,...o.map(F=>F.o),...l.map(F=>F.o)),R=Math.max(20,...o.map(F=>F.t),...l.map(F=>F.t)),I=F=>{if(!F.length)return"";const at=[[m,y+S]];return F.forEach(M=>{const k=m+M.o/_*(v-8),j=y+S-M.t/R*S;at.push([k,j])}),at.map(M=>`${M[0].toFixed(1)},${M[1].toFixed(1)}`).join(" ")},H=I(o),C=I(l),D=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${p} ${f}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${m}" y1="${y}" x2="${m}" y2="${y+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${y+S}" x2="${p-8}" y2="${y+S}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${y+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${R}</text>
        <text x="${m-4}" y="${y+S*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(R/2)}</text>
        <text x="${m-4}" y="${y+S}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${H?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${H}"/>`:""}
        ${C?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${H?"5 3":""}" points="${C}"/>`:""}
      </svg>
    </div>
  `,T=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...i].reverse().map(F=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${F.k==="R"?"RDM":e} · Ov ${F.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${F.b||"Bowler"} · ${F.r}r, ${F.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(F.c||[]).map(at=>`<span class="ballChip ${at.startsWith("W")?"is-wicket":at==="4"?"is-four":at==="6"?"is-six":/wd|nb|b|lb|pen/i.test(at)?"is-extra":""}">${at}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${F.t}/${F.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${O}${D}${T}`}function Zm(t={},e=null){const n=e||sn(t),r=ht(t.opponent,"Opponent"),s=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],a=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,u)=>u.r-d.r).slice(0,3);s.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,u)=>u.w-d.w||d.r-u.r).slice(0,3);s.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${jt(d.b)})`).join(" · "))};return a(n.batters.R,"RDM"),i(n.bowlers.O,r),a(n.batters.O,r),i(n.bowlers.R,"RDM"),s.filter(Boolean).join(`
`)}const $={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:eb(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,biometricAvailable:!1,lastBackPressAt:0},lt=[];function ai(){return{screen:$.screen,publicTab:$.publicTab,matchesSubTab:$.matchesSubTab,detailPlayerId:$.detailPlayerId,morePage:$.morePage,adminTab:$.adminTab,playerAuthSelectedId:$.playerAuthSelectedId}}function tb(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function Wt(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&$.portalPlayerId?`#portal-${$.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function Rr(t){let e=t.screen,n=t.publicTab||"home",r=t.morePage||"news";e==="public"&&n==="more"&&(n="xi"),e==="subpage"&&r==="xi"&&(e="public",n="xi"),$.screen=e,$.publicTab=n,$.matchesSubTab=t.matchesSubTab||"fixtures",$.detailPlayerId=t.detailPlayerId||null,$.morePage=r,$.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&($.playerAuthSelectedId=t.playerAuthSelectedId),$.drawerOpen=!1,G(),window.scrollTo({top:0,behavior:"auto"})}function yt(t,{push:e=!0,replace:n=!1}={}){var i,o,l;if(t.publicTab==="more"&&(t={...t,publicTab:"xi"}),t.screen==="subpage"&&t.morePage==="xi"&&(t={screen:"public",publicTab:"xi"}),t.screen==="admin"&&(Pt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const c=t.portalPlayerId||$.portalPlayerId||fe();!c||!Be(c)?t={screen:"playerAuth",playerAuthSelectedId:c||$.playerAuthSelectedId||"RDM001"}:($.portalMode="player",$.portalPlayerId=c)}t.screen,t.screen;const r={...ai(),...t},s=lt[lt.length-1],a=()=>({...r,screen:"public",publicTab:"home",detailPlayerId:null});if(!tb(s,r)){if(r.screen==="public")if((r.publicTab||"home")==="home"){const d=!!((i=window.history.state)!=null&&i.rdmPushed&&((o=window.history.state)==null?void 0:o.rdmIdx)===1);lt.length=0,lt.push(r);try{d?window.history.back():window.history.replaceState({rdmIdx:0,rdmPushed:!1},"",Wt(r))}catch{}}else{const d=lt.length===1&&(s==null?void 0:s.screen)==="public"&&((s==null?void 0:s.publicTab)||"home")==="home";lt.length=0,lt.push(a(),r);try{d&&!n&&e?window.history.pushState({rdmIdx:1,rdmPushed:!0},"",Wt(r)):window.history.replaceState({rdmIdx:1,rdmPushed:!!((l=window.history.state)!=null&&l.rdmPushed)},"",Wt(r))}catch{}}else if(r.screen==="admin"&&(s==null?void 0:s.screen)==="admin"){lt[lt.length-1]=r;try{window.history.replaceState({rdmIdx:lt.length-1},"",Wt(r))}catch{}}else if(n&&lt.length>0){lt[lt.length-1]=r;try{window.history.replaceState({rdmIdx:lt.length-1},"",Wt(r))}catch{}}else if(r.screen==="subpage"&&(s==null?void 0:s.screen)==="subpage"){lt[lt.length-1]=r;try{window.history.replaceState({rdmIdx:lt.length-1},"",Wt(r))}catch{}}else if(e||lt.length===0){lt.push(r),lt.length>4&&lt.splice(1,lt.length-4);try{window.history.pushState({rdmIdx:lt.length-1},"",Wt(r))}catch{}}}Rr(r)}function ee(t){$.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",$.drawerOpen),e.setAttribute("aria-hidden",$.drawerOpen?"false":"true")}else G()}function wc(){if(ie())return Uo(),!0;if($.drawerOpen)return ee(!1),!0;if(lt.length>1){lt.pop();const e=lt[lt.length-1];try{window.history.replaceState({rdmIdx:lt.length-1},"",Wt(e))}catch{}return Rr(e),!0}const t=lt[0]||ai();if(t.screen!=="public"||(t.publicTab||"home")!=="home"){const e={...t,screen:"public",publicTab:"home",detailPlayerId:null};lt.length=0,lt.push(e);try{window.history.replaceState({rdmIdx:0},"",Wt(e))}catch{}return Rr(e),!0}return!1}function eb(){try{const t=localStorage.getItem("rdm-app-theme")||"crimson",e=rs(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"crimson"}}function nb(t){return ho(t).label}function gn(t){const e=rs(t);$.theme=e,document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("rdm-app-theme",e)}catch{}wo(e),G()}function $t(){return b.brandLogo||q.logoPath}function Tr(){return Ut(b.apkDownloadUrl)||q.apkDownloadUrl}function rb(){return Ut(b.apkReleasesUrl)||q.apkReleasesUrl}function ts(){return String(b.nativeVersionName||b.appVersion||kt.versionName||q.appVersion||"1.3.1").replace(/^v/i,"")}function cn(t){const e=Hn(t,$t()),n=e===$t()||e===q.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function le(t){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'}[t]||""}function si(t){return{home:le("home"),squad:le("squad"),matches:le("matches"),gallery:le("gallery"),xi:le("xi"),records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[t]||""}function me({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const s=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing XI"]],a=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${Zo()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,l='<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>',c='<button type="button" class="topThemeBtn" id="btnOpenSpotlight" aria-label="Search RDM"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>',d=r?`${o}${c}${r}`:`${o}${l}${c}`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${a}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${h($t())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            <span class="topBrandText">${h(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${s.map(([u,p])=>`
              <button type="button" class="topNavLink ${$.screen==="public"&&$.publicTab===u?"active":""}" data-public-tab="${u}">${p}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${d?`<div class="topBarActions">${d}</div>`:""}
      </div>
    </header>
  `}function ab(){const t=[["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],e=No(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${h(x(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Pt()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${$.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${$.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${h($t())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${t.map(([s,a])=>`
            <button type="button" class="drawerNavBtn ${$.screen==="subpage"&&$.morePage===s?"active":""}" data-open-subpage="${s}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${si(s)}</span>
                <span>${a}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
          ${xu()}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${h(nb($.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Nr(){const t=No();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${h($t())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
          <div>
            <strong>${h(x(q.orgName))}</strong>
            <span>${h(q.location)} · Est. ${h(q.founded)}</span>
          </div>
        </div>
        <div class="webFooterLinks">
          <button type="button" class="webFooterLink" data-public-tab="home">Home</button>
          <button type="button" class="webFooterLink" data-public-tab="squad">Squad</button>
          <button type="button" class="webFooterLink" data-public-tab="matches">Matches</button>
          <button type="button" class="webFooterLink" data-public-tab="gallery">Gallery</button>
          <button type="button" class="webFooterLink" data-public-tab="xi">Playing XI</button>
          <button type="button" class="webFooterLink" data-open-subpage="records">Records</button>
          <button type="button" class="webFooterLink" data-open-subpage="honours">Honours</button>
          <button type="button" class="webFooterLink" data-open-subpage="download">Android App</button>
          <button type="button" class="webFooterLink" data-ext-url="${h(q.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function Sc(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${h($t())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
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
  `}function sb(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${$.screen==="public"&&$.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${$.screen==="public"&&$.publicTab===e?"page":"false"}">
            <span class="navIconPill">${le(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function kc(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(x).join(" · "),s=[n.result,n.margin].filter(Boolean).map(x).join(" · ")||x(n.note||"Completed Match"),a=n.potm?bc(n.potm,b.players):null,i=x(a?a.name:n.potm||""),o=Fn((a==null?void 0:a.image)||"",$t()),l=n.potm?`
    <div class="spotlightPotmRow${a?" is-clickable":""}"${a?` role="button" tabindex="0" data-open-player="${h(a.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
        ${On(1,`Player of the Match: ${i}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ei("Player of the Match")}
        <strong>${h(i)}</strong>
        ${a!=null&&a.role?`<small>${h(x(a.role))}</small>`:""}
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
      <p class="spotlightVerdict">${h(s)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function ib(){const t=mc(b.matches),n=ti(b.players,b.stats,b.matches,b.achievements).bestPlayer;let r="";if(n){const s=Fn(n.p.image,$t()),a=n.potmCount>0?On(n.potmCount,`${n.potmCount}× Player of the Match`):"",i=n.potmCount>0?ei(`${n.potmCount}× Player of the Match`):"",o=Gt[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${h(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${s.isCrest?"is-crest":"is-photo"}" src="${h(s.src)}" alt="${h(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            ${a}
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
        ${kc(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function ob(){const t=b.matches.find(p=>Ft(p)==="LIVE"),e=t||b.matches.find(p=>Ft(p)==="UPCOMING"),n=b.matches.find(p=>Ft(p)==="COMPLETED"),r=t||e||n,s=b.updates.find(p=>p.pinned)||b.updates[0],a=b.news.find(p=>p.pinned)||b.news[0],i=s||a,o=b.players.find(p=>p.id==="RDM001")||b.players[0],l=b.players.find(p=>p.id==="RDM003"),c=b.players.find(p=>p.id==="RDM006"),d=[o,l,c].filter(Boolean),u=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${h(r.date||"Scheduled")}${r.time?" · "+h(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${h(x(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${h(x(r.venueName||r.venue||q.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${b.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${h(x(q.motto))}</div>
      <div class="heroTicketBottom">
        <span>${h(q.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${b.loadError?`<div class="infoBanner"><span>${h(b.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${h(q.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${h($t())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${h(q.founded)}</span>
              <h1 class="heroDisplayTitle">${h(x(q.orgName))}</h1>
              <p>${h(q.locationLabel)} · Limited Overs &amp; T20</p>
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
          <span class="kpiIconBox" aria-hidden="true">${le("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${si("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${le("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${le("gallery")}</span>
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
          ${e||n?$c(e||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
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
        ${s!=null&&s.url&&Ut(s.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${h(Ut(s.url))}">Open Link</button>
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
        ${d.map(p=>{const f=cn(p.image),m=Gt[p.id]||p.id;return`
            <button type="button" class="leaderCard" data-open-player="${h(p.id)}">
              <div class="leaderCardTop">
                <img class="${f.cls}" src="${h(f.src)}" alt="${h(p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
                <span class="metaCode">${h(p.jersey?"#"+p.jersey:m)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${h(x(p.role))}</div>
                <div class="leaderCardTitle">${h(x(p.name))}</div>
                ${p.detail?`<div class="leaderCardSub">${h(x(p.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${ib()}
  `}function Lr(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${h(e)}</span>`}function $c(t){var f,m,g,y,v,S;const e=Ft(t),n=e==="LIVE",r=x(t.matchStatus||t.status||"Match"),s=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(x).join(" · "),a=t.potm?bc(t.potm,b.players):null,i=x(a?a.name:t.potm||""),o=a?Fn(a.image,$t()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?sn(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),d=!!(Pt()&&t._docId&&(n||e==="UPCOMING")),u=!!(t._docId&&(e==="COMPLETED"||!n&&(t.ourScore||t.oppScore))),p=l&&(n||l.hasLiveState)?`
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
          <strong>${h(((g=l.live)==null?void 0:g.nstr)||((y=l.nonStrikerRow)==null?void 0:y.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${h(((v=l.live)==null?void 0:v.bwl)||((S=l.bowlerRow)==null?void 0:S.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${jt(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(Lr).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${h(x(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${h(r)}</span>`}
      </div>
      ${s?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${h(s)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${h(t.ourScore||"0/0")}${t.ourOvers?` (${h(t.ourOvers)})`:""}</span>
          <span>${h(x(t.opponent||"Opp"))}: ${h(t.oppScore||"0/0")}${t.oppOvers?` (${h(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${p}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${h(x(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?a?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${h(a.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            ${On(1,`Player of the Match: ${i}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${ei("Player of the Match")}
            <strong>${h(i)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${h(i)}</p>`:""}
      ${c||d||u?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${h(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${u?`<button type="button" class="btnSecondary btnSm" data-match-poster="${h(t._docId)}">Result Poster</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${h(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function lb(){const t=$.squadQuery.trim().toLowerCase(),e=b.players.filter(n=>{const r=String(n.role||"").toUpperCase();return $.squadFilter==="ALL"||$.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||$.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||$.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${Gt[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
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
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${h($.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${$.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=Gt[n.id]||n.id,s=cn(n.image);return`
            <button type="button" class="playerCard" data-open-player="${h(n.id)}">
              <img class="playerCardAvatar ${s.cls}" src="${h(s.src)}" alt="${h(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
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
  `}function cb(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",s=[`${t.losses} Lost`];t.ties>0&&s.push(`${t.ties} Tied`),t.noResult>0&&s.push(`${t.noResult} NR`);const a=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",i=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",d=t.highestScore?t.highestScore.display:"—",u=t.highestScore?`vs ${x(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",p=t.recentTrend,f=p.filter(A=>A.code==="W").length,m=p.filter(A=>A.code==="L").length,g=p.filter(A=>A.code==="T").length,y=p.length?`Win / Loss Trend · Last ${p.length} Match${p.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",v=p.length?`${f}W · ${m}L${g?` · ${g}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",S=t.winStreak>0?"is-hot":"is-neutral",w=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${h(r)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${h(s.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${h(t.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${i}%"></i></div>
        <small class="matchSummarySub">${h(a)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${h(o)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${h(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${h(d)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${h(u)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${h(y)}</span>
            <small class="matchSummarySub">${h(v)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${S}" title="Current consecutive RDM wins from latest completed matches">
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
  `}function db(){let t="";if($.matchesSubTab==="fixtures"){const e=hc(b.matches),n=mc(b.matches),r=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],s=b.matches.filter(a=>{const i=Ft(a);return $.matchesStatusFilter==="ALL"||i===$.matchesStatusFilter});t=`
      ${cb(e)}
      ${Mu()}
      ${n?`<div style="margin-bottom:4px;">${kc(n,{compact:!1})}</div>`:""}
      ${b.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([a,i,o])=>`<button type="button" class="segTab ${$.matchesStatusFilter===a?"active":""}" data-matches-status-filter="${a}">${i} (${o})</button>`).join("")}
        </div>
      `:""}
      ${s.length?`<div class="stackList">${s.map(a=>`<article class="surfaceCard">${$c(a)}${Ru(a)}</article>`).join("")}</div>`:`<div class="emptyState">${b.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
      ${Yc({state:b,parseLiveMatchState:Kn})}
    `}else $.matchesSubTab==="xi"?t=ii():t=Ac();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([e,n])=>`<button type="button" class="segTab ${$.matchesSubTab===e?"active":""}" data-matches-sub="${e}">${n}</button>`).join("")}
    </div>
    ${t}
  `}function ii(){return b.lineups.length?`<div class="stackList">${b.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${h(x(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${h(x(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const r=b.players.find(a=>a.id===e),s=`${n+1}. ${x((r==null?void 0:r.name)||e)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${h(e)}">${h(s)}</button>`:`<div style="padding:6px 8px;">${h(s)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return h(x(((n=b.players.find(r=>r.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function Ac(){return b.tournaments.length>0||b.records.length>0||b.opponents.length>0?`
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
    ${Jc({state:b})}
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function ub(){return`
    <div class="honoursGrid">
      ${b.honours.map(t=>{const e=t.image||$t(),n=!t.image||e===$t()||e===q.logoPath||/rdm-logo/i.test(e);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${h(e)}" data-zoom-cap="${h(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${n?"is-crest":""}" src="${h(e)}" alt="${h(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}';this.classList.add('is-crest')">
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
  `}function pb(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=b.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return $.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===$.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${$.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${h(n==="ALL"?"All Photos":x(n))}</button>`).join("")}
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
        <span class="moreQuickIcon" aria-hidden="true">${si("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${b.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function fb(){const t=s=>{const a=String(s||"").toLowerCase();return a.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':a.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':a.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':a.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':a.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=Ut(q.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${q.captainPhoneDisplay}`,actionLabel:"Message",url:e})),b.socials.forEach(s=>{const a=Ut(s.url);if(!a||n.has(a.toLowerCase()))return;n.add(a.toLowerCase());const i=x(s.displayName||s.name||"Official Channel"),o=x(s.name||""),l=o&&o.toLowerCase()!==i.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${s.name||""} ${i}`,label:i,sub:l,actionLabel:"Open",url:a})}),`
    <div class="socialChannelList">
      ${r.map(s=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(s.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${h(s.label)}</strong>
              ${s.sub?`<span>${h(s.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${h(s.url)}"><span>${h(s.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function hb(){return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Matchday Selection</span>
        <h2 class="sectionTitle">Playing XI</h2>
        <p class="sectionSub">Official matchday squad &amp; starting eleven lineups.</p>
      </div>
      <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
    </div>
    ${ii()}
  `}function mb(){const t=b.players.find(p=>p.id===$.detailPlayerId);if(!t)return`
      ${me({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Nr()}
    `;const e=cn(t.image),n=b.stats.find(p=>p.playerId===t.id),r=b.availability.find(p=>p.playerId===t.id),s=Gt[t.id]||t.id,a=(Array.isArray(t.socials)?t.socials:[]).filter(p=>Ut((p==null?void 0:p.url)||p)),i=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0),o=String(t.name||"").trim().toUpperCase(),l=b.matches.filter(p=>{const f=String((p==null?void 0:p.potm)||"").trim().toUpperCase();return f&&(f===t.id.toUpperCase()||o&&f===o)}).length,c=yc({stat:n,potmCount:l}),d=ni(n==null?void 0:n.last5),u=`${q.websiteUrl}#player=${encodeURIComponent(t.id||"")}`;return`
    ${me({title:x(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${e.cls}" src="${h(e.src)}" alt="${h(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(s)} · ${h(t.id)}${t.jersey?" · #"+h(t.jersey):""}</span>
          <h1 class="fullProfileName">${h(x(t.name))}</h1>
          <div class="fullProfileRole">${h(x(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(x(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(x(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${h(x(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download ID Card PNG</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${h(t.id)}">${Be(t.id)?"Edit My Profile":"Player Login"}</button>`}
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
            ${c.map(p=>`<span class="rdmMilestoneTag${p.tone==="gold"?" is-gold":p.tone==="accent"?" is-brand":""}">${h(p.label)}</span>`).join("")}
          </div>
        `:""}
        ${d.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${d.map(p=>`<span class="rdmFormBadge">${h(p)}</span>`).join("")}
          </div>
        `:""}
      </section>

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${go(u,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${h(x(t.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${h(s)} · ${h(t.id)})</span>
          </div>
        </div>
      </section>

      ${a.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${a.map((p,f)=>{const m=Ut(typeof p=="string"?p:p.url),g=typeof p=="string"?`Social ${f+1}`:p.name||`Social ${f+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${h(m)}">${h(x(g))}</button>`}).join("")}
          </div>
        </section>
      `:""}
      ${Cu({player:t,stat:n})}
    </div>
    ${Nr()}
  `}function bb(){var r;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[$.morePage]||"Team Info";let n="";if($.morePage==="news")n=b.news.length?`<div class="stackList">${b.news.map(s=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${s.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(x(s.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(s.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if($.morePage==="updates")n=b.updates.length?`<div class="stackList">${b.updates.map(s=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(x(s.category||"Official Update"))}${s.date?" · "+h(s.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(x(s.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(x(s.text||""))}</p>
            ${s.url&&Ut(s.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${h(Ut(s.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if($.morePage==="xi")n=ii();else if($.morePage==="records"){const a=ti(b.players,b.stats,b.matches,b.achievements).bestPlayer,i=Om(b.matches),o=Fm(b.matches),l=(u,p,f)=>`
      <div class="surfaceCard">
        <span class="sectionKicker">${h(p)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${h(u)}</h3>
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
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(((r=a==null?void 0:a.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${a?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${h(x(a.p.name))}</strong> · ${a.mvpPoints} MVP Pts (${a.s.runs} Runs, ${a.s.wickets} Wkts, ${a.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `,d=i.length||o.length?`
      <div class="rdmBreakdownGrid" style="margin-top:12px;">
        ${l("Opponent Breakdown","Head-to-Head Summary",i)}
        ${l("Ground Breakdown","Venue Form Summary",o)}
      </div>
    `:"";n=c+(b.records.length?`<div class="stackList">${b.records.map(u=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(x(u.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${h(x(u.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(x(u.value||""))}${u.player?" · "+h(x(u.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')+d}else if($.morePage==="tournaments")n=Ac();else if($.morePage==="honours")n=ub();else if($.morePage==="socials")n=fb()+Eu();else if($.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${h($t())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:76px;height:76px;aspect-ratio:1/1;border-radius:0;background:transparent;border:0;object-fit:contain;padding:0;overflow:visible;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${h(q.founded)} · ${h(q.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${h(x(q.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${h(q.motto)}</p>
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
    `;else{const s=pd(),a=Cn(),i=a.otaBuild?` · OTA #${a.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${h(a.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${Le()?`You are running the native RDM Official Android App (v${h(a.currentVersion)}${h(i)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${a.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${h(a.latestVersion)} ready — ${h(a.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${Le()?`Installed: v${h(a.currentVersion)} (Code ${Number(a.currentCode)||kt.versionCode})${h(i)}`:`Web Version: v${h(a.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${h(a.latestVersion)} (Code ${Number(a.latestCode)||kt.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${At()?a.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${h(a.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${h(a.latestVersion)})</button>`}
          <button type="button" class="${At()&&!a.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${s?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${me({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${h(e)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${Nr()}
  `}function Pc(){return`
    ${me({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${h($t())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${$.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${h($.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${$.loginBusy?"disabled":""}>
            ${$.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function xc(){const t=b.players.length?b.players:[],e=t.find(i=>i.id===$.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||$.playerAuthSelectedId||"RDM001",r=cn(e==null?void 0:e.image),s=Gt[n]||n,a=$.playerAuthTab!=="firebase";return`
    ${me({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${h(r.src)}" alt="${h((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${h(s)} · ${h(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?h(x(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?h(x(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${a?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${a?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${a?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${a?"false":"true"}">Firebase Account</button>
        </div>

        ${$.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${h($.playerLoginError)}</div>`:""}

        ${a?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(i=>{const o=Gt[i.id]||i.id;return`<option value="${h(i.id)}" ${i.id===n?"selected":""}>${h(x(i.name))} · ${h(i.id)} (${h(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${$.playerLoginBusy?"disabled":""}>
              ${$.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${$.playerLoginBusy?"disabled":""}>
              ${$.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function yb(){var g;const t=$.portalPlayerId||fe();if(!t||!Be(t))return xc();const e=b.players.find(y=>y.id===t);if(!e)return`
      ${me({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=cn(e.image),r=b.stats.find(y=>y.playerId===e.id),s=((g=b.availability.find(y=>y.playerId===e.id))==null?void 0:g.status)||"NOT SET",a=Gt[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).map((y,v)=>typeof y=="string"?{name:`Social ${v+1}`,url:y}:{name:(y==null?void 0:y.name)||`Social ${v+1}`,url:(y==null?void 0:y.url)||""}).filter(y=>Ut(y.url));Or(e.id)||En();const o=cs(e.id),l=ds(e.id),c=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.ballsFaced)>0||Number(r.wickets)>0||Number(r.highScore)>0),d=String(e.name||"").trim().toUpperCase(),u=b.matches.filter(y=>{const v=String((y==null?void 0:y.potm)||"").trim().toUpperCase();return v&&(v===e.id.toUpperCase()||d&&v===d)}).length,p=yc({stat:r,potmCount:u}),f=ni(r==null?void 0:r.last5),m=`${q.websiteUrl}#player=${encodeURIComponent(e.id||"")}`;return`
    ${me({title:`${x(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${h(n.src)}" alt="${h(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(a)} · ${h(e.id)}${e.jersey?" · #"+h(e.jersey):""}</span>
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${h(x(s))}</p>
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
        ${i.length?i.map((y,v)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(x(y.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(y.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${h(Ut(y.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${v}">Remove</button>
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
        ${p.length?`
          <div class="rdmMilestonesStrip">
            ${p.map(y=>`<span class="rdmMilestoneTag${y.tone==="gold"?" is-gold":y.tone==="accent"?" is-brand":""}">${h(y.label)}</span>`).join("")}
          </div>
        `:""}
        ${f.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${f.map(y=>`<span class="rdmFormBadge">${h(y)}</span>`).join("")}
          </div>
        `:""}
      </section>

      ${Tu(e)}

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${go(m,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${h(x(e.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${h(a)} · ${h(e.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${Sc("player")}
  `}function gb(){if(!Pt())return Pc();let t="";return $.adminTab==="overview"?t=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${b.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${b.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${b.news.length+b.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${b.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      ${_u()}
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
            <span class="sectionKicker">APK Admin v${h(ts())} · ${En()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${En()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>

      ${(()=>{const e=[],n=(a,i,o,l)=>{i&&e.push({tag:a,title:String(i),detail:String(o||""),ts:Number(l||0)})};(b.matches||[]).forEach(a=>n("Match",`vs ${a.opponent||"Opponent"}`,a.result||a.date||a.status||"",a.updatedMs||a.createdMs||0)),(b.news||[]).forEach(a=>n("News",a.title||"Team News",a.date||"",a.updatedMs||a.createdMs||0)),(b.updates||[]).forEach(a=>n("Update",a.title||String(a.text||"").slice(0,48)||"Official Update",a.date||"",a.updatedMs||a.createdMs||0)),(b.gallery||[]).forEach(a=>n("Gallery",a.title||a.caption||"Gallery Photo",a.date||"",a.updatedMs||a.createdMs||0)),(b.players||[]).forEach(a=>{a.updatedMs&&n("Squad",a.name||"Player",a.role||"",a.updatedMs)}),e.sort((a,i)=>i.ts-a.ts);const r=e.slice(0,6),s=a=>{if(!a)return"Recent";const i=Math.floor((Date.now()-a)/6e4);if(i<1)return"Just now";if(i<60)return`${i}m ago`;const o=Math.floor(i/60);if(o<24)return`${o}h ago`;const l=Math.floor(o/24);if(l<30)return`${l}d ago`;try{return new Date(a).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}catch{return"Recent"}};return`
          <div class="surfaceCard">
            <span class="sectionKicker">Audit Trail</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">Recent Team Activity</h3>
            ${r.length?r.map(a=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h(a.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--muted);">${h(a.detail?a.detail+" · ":"")}${h(s(a.ts))}</span>
                </div>
                <span class="tagChip">${h(a.tag)}</span>
              </div>
            `).join(""):'<p class="sectionSub">No recent activity yet.</p>'}
          </div>
        `})()}
    `:$.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${b.players.map(e=>{var r;const n=((r=b.availability.find(s=>s.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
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
    `:$.adminTab==="matches"?t=`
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
        ${b.honours.length?b.honours.map(e=>{const n=e.image||$t(),r=!e.image||n===$t()||n===q.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(n)}" alt="${h(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:${r?"0":"50%"};object-fit:${r?"contain":"cover"};background:${r?"transparent":"var(--bg-subtle)"};border:${r?"0":"1.5px solid var(--border-strong)"};padding:0;overflow:${r?"visible":"hidden"};flex-shrink:0;">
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
            <p class="sectionSub">Latest APK: v${h(ts())} (Code ${h(String(b.appVersionCode||kt.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${me({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${$.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${Sc("admin")}
  `}function vb(){let t="";return $.publicTab==="home"?t=ob():$.publicTab==="squad"?t=lb():$.publicTab==="matches"?t=db():$.publicTab==="gallery"?t=pb():t=hb(),`
    ${me({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Nr()}
    ${sb()}
  `}function wb(){const t=typeof navigator<"u"&&navigator.onLine===!1,e=Ma();if(!t&&e<=0)return null;const n=document.createElement("div");n.className=`offlineSyncBar${t?" is-offline":""}`;const r=t?e>0?`Offline Mode · ${e} pending change${e===1?"":"s"} queued`:"Offline Mode · Using cached team records":`Pending Cloud Sync (${e})`,s=t?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineRetry">Retry</button>':e>0?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>':"";n.innerHTML=`<span>${h(r)}</span>${s}`;const a=n.querySelector("#btnApkOfflineRetry");a==null||a.addEventListener("click",async()=>{if(typeof navigator<"u"&&navigator.onLine===!1){N("Still offline — check internet and retry");return}a.disabled=!0,a.textContent="Checking…";const o=await hr();N(o.remaining===0?"Back online — data synced":`${o.remaining} update${o.remaining===1?"":"s"} still queued`),G()});const i=n.querySelector("#btnApkOfflineSyncNow");return i==null||i.addEventListener("click",async()=>{i.disabled=!0,i.textContent="Syncing…";const o=await hr();o.remaining===0?N(o.synced>0?`Synced ${o.synced} queued update${o.synced===1?"":"s"}`:"All data up to date"):N(`${o.remaining} update${o.remaining===1?"":"s"} still waiting`),G()}),n}function G(){const t=document.getElementById("appViewport");if(!t)return;let e="";$.screen==="playerDetail"?e=mb():$.screen==="subpage"?e=bb():$.screen==="playerPortal"?e=yb():$.screen==="playerAuth"?e=xc():$.screen==="portalAuth"?e=Pc():$.screen==="admin"?e=gb():e=vb(),t.innerHTML=e+ab();const n=t.querySelector(".tabContent");if(n){const r=wb();r&&n.prepend(r)}if(Sb(),Nu({root:t,navigateTo:yt,openPlayerDetail:r=>yt({screen:"playerDetail",detailPlayerId:r}),closeDrawer:()=>ee(!1)}),Rn(t),$.screen==="public"&&$.publicTab==="matches"&&$.matchesSubTab==="fixtures"){const r=document.getElementById("androidMatchTrendWrap");r&&Dm(r,hc(b.matches))}}function Sb(){var l,c,d,u,p,f,m,g,y,v,S,w,A,P,E,O,_,R,I,H,C,D,Q,T,B,F,at;const t=M=>document.getElementById(M);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{wc()||yt({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{ee(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",M=>{M.target.id==="drawerOverlay"&&ee(!1)}),e&&n){let M=0,k=0,j=!1;n.addEventListener("touchstart",rt=>{!$.drawerOpen||rt.touches.length!==1||(M=rt.touches[0].clientX,k=0,j=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",rt=>{if(!j||rt.touches.length!==1)return;const z=rt.touches[0].clientX-M;k=Math.min(0,z),n.style.transform=`translateX(${k}px)`},{passive:!0});const Z=()=>{j&&(j=!1,e.classList.remove("dragging"),n.style.transform="",k<=-68&&ee(!1))};n.addEventListener("touchend",Z,{passive:!0}),n.addEventListener("touchcancel",Z,{passive:!0})}const r=async()=>{const M=await An();Wo({perms:M,alerts:Vn(),isNative:At(),onAllowAll:async()=>{hn();const k=await wa();return await Po(),k},onOpenAppSettings:()=>Ao(),onOpenInstallSettings:()=>os(),onMarkAllRead:()=>{tl(),refreshAlertButtonDot()},onClearAlerts:()=>{el(),refreshAlertButtonDot()},onOpenAlertTarget:k=>yt(k)})};(d=t("btnOpenAlerts"))==null||d.addEventListener("click",()=>{r()}),(u=t("btnPickTheme"))==null||u.addEventListener("click",()=>{sa({currentTheme:$.theme,onSelectTheme:gn})}),document.querySelectorAll("[data-pick-theme]").forEach(M=>{M.addEventListener("click",()=>{sa({currentTheme:$.theme,onSelectTheme:gn})})}),(p=t("btnDrawerTheme"))==null||p.addEventListener("click",()=>{ee(!1),sa({currentTheme:$.theme,onSelectTheme:gn})}),document.querySelectorAll("[data-quick-theme]").forEach(M=>{M.addEventListener("click",()=>gn(M.dataset.quickTheme))}),(f=t("btnBrandHome"))==null||f.addEventListener("click",()=>{yt({screen:"public",publicTab:"home"})}),(m=t("btnPortalPublicView"))==null||m.addEventListener("click",()=>{yt({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(M=>{M.addEventListener("click",()=>{yt({screen:"public",publicTab:"home"})})});const s=(M=null)=>{var j;ee(!1);const k=fe();if(M){if(Be(M)){$.portalMode="player",$.portalPlayerId=M,yt({screen:"playerPortal"});return}$.playerLoginError="",$.playerAuthSelectedId=M,yt({screen:"playerAuth",playerAuthSelectedId:M});return}if(k&&Be(k)){$.portalMode="player",$.portalPlayerId=k,yt({screen:"playerPortal"});return}$.playerLoginError="",$.playerAuthSelectedId=$.playerAuthSelectedId||((j=b.players[0])==null?void 0:j.id)||"RDM001",yt({screen:"playerAuth",playerAuthSelectedId:$.playerAuthSelectedId})};(g=t("btnOpenPlayerPortal"))==null||g.addEventListener("click",()=>s()),(y=t("btnFooterPlayerPortal"))==null||y.addEventListener("click",()=>s()),(v=t("btnDetailPlayerPortal"))==null||v.addEventListener("click",()=>{var k;const M=((k=t("btnDetailPlayerPortal"))==null?void 0:k.dataset.detailLoginPlayer)||$.detailPlayerId;s(M)});const a=()=>{ee(!1),yt({screen:Pt()?"admin":"portalAuth",adminTab:"overview"})};(S=t("btnOpenAdminPortal"))==null||S.addEventListener("click",a),(w=t("btnFooterAdminPortal"))==null||w.addEventListener("click",a),(A=t("btnDownloadLatestApk"))==null||A.addEventListener("click",()=>{const M=Cn();if(At()){Rc(M);return}ko(M.apkUrl||Tr()),N(`Downloading RDM Official APK v${M.latestVersion}...`)}),(P=t("btnCheckAppUpdate"))==null||P.addEventListener("click",async()=>{var k;N("Checking for latest update...");const M=await _a();if(G(),(k=M==null?void 0:M.otaResult)!=null&&k.updated){N(`App updated silently to OTA v${M.otaResult.otaVersion||""}`);return}await vn(!0)}),(E=t("btnRetrySync"))==null||E.addEventListener("click",async()=>{await Tt(),G()}),(O=t("btnInstallWebApp"))==null||O.addEventListener("click",async()=>{await fd()&&(G(),N("App installed"))});const i=()=>{tn({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await Lo(),$.drawerOpen=!1,$.portalMode="public",$.portalPlayerId=null,$.screen==="playerPortal"?yt({screen:"playerAuth"},{replace:!0}):G(),N("Player profile locked")}})};(_=t("btnPlayerLogout"))==null||_.addEventListener("click",i),(R=t("btnLogout"))==null||R.addEventListener("click",()=>{tn({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const M=$.portalMode==="admin";await Bo(),$.drawerOpen=!1,$.portalMode="public",$.portalPlayerId=null,M?yt({screen:"portalAuth"},{replace:!0}):$.screen==="admin"?yt({screen:"public",publicTab:"home"},{replace:!0}):G(),N("Signed out")}})}),(I=t("btnTogglePw"))==null||I.addEventListener("click",()=>{const M=t("loginPassword"),k=t("btnTogglePw");if(!M||!k)return;const j=M.type==="password";M.type=j?"text":"password",k.textContent=j?"Hide":"Show"}),(H=t("rdmPortalAuthForm"))==null||H.addEventListener("submit",async M=>{var j;M.preventDefault();const k=((j=t("loginPassword"))==null?void 0:j.value)||"";$.loginBusy=!0,$.loginError="",G();try{const Z=await Zd(k);$.loginBusy=!1,N(Z.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),yt({screen:"admin",adminTab:"overview"},{replace:!0})}catch(Z){$.loginBusy=!1;const rt=String((Z==null?void 0:Z.code)||(Z==null?void 0:Z.message)||"");rt==="INVALID_ADMIN_PASSWORD"||rt==="PASSWORD_REQUIRED"?$.loginError="Incorrect Admin password. Please enter the correct password.":$.loginError="Unable to unlock Admin Panel. Please try again.",G()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(M=>{M.addEventListener("click",()=>{$.playerAuthTab=M.dataset.playerAuthTab==="firebase"?"firebase":"password",$.playerLoginError="",G()})}),(C=t("playerLoginSelect"))==null||C.addEventListener("change",M=>{const k=String(M.target.value||"RDM001").toUpperCase();$.playerAuthSelectedId=k,$.playerLoginError="";const j=b.players.find(Z=>Z.id===k);if(j){const Z=cn(j.image),rt=t("playerLoginAvatar");rt&&(rt.src=Z.src,rt.className=Z.cls,rt.alt=j.name);const z=t("playerLoginMeta");z&&(z.textContent=`${Gt[j.id]||j.id} · ${j.id}`);const tt=t("playerLoginTitle");tt&&(tt.textContent=x(j.name));const K=t("playerLoginRole");K&&(K.textContent=x(j.role))}}),(D=t("btnTogglePlayerPw"))==null||D.addEventListener("click",()=>{const M=t("playerLoginPassword"),k=t("btnTogglePlayerPw");if(!M||!k)return;const j=M.type==="password";M.type=j?"text":"password",k.textContent=j?"Hide":"Show"}),(Q=t("btnTogglePlayerFbPw"))==null||Q.addEventListener("click",()=>{const M=t("playerFbPassword"),k=t("btnTogglePlayerFbPw");if(!M||!k)return;const j=M.type==="password";M.type=j?"text":"password",k.textContent=j?"Hide":"Show"}),(T=t("btnPlayerForgotPw"))==null||T.addEventListener("click",()=>{var k,j;const M=((j=(k=t("playerFbEmail"))==null?void 0:k.value)==null?void 0:j.trim())||"";pe({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:M,required:!0}],submitLabel:"Send Reset Link",onSubmit:async Z=>{await au(Z.email),N("Password reset email sent")}})}),(B=t("rdmPlayerPasswordForm"))==null||B.addEventListener("submit",async M=>{var Z,rt;M.preventDefault();const k=((Z=t("playerLoginSelect"))==null?void 0:Z.value)||$.playerAuthSelectedId||"RDM001",j=((rt=t("playerLoginPassword"))==null?void 0:rt.value)||"";$.playerAuthSelectedId=k,$.playerLoginBusy=!0,$.playerLoginError="",G();try{const z=await tu(k,j);$.playerLoginBusy=!1,$.portalMode="player",$.portalPlayerId=z.playerId;const tt=b.players.find(K=>K.id===z.playerId);N(`${x((tt==null?void 0:tt.name)||z.playerId)} profile unlocked`),yt({screen:"playerPortal"},{replace:!0})}catch(z){$.playerLoginBusy=!1;const tt=String((z==null?void 0:z.code)||(z==null?void 0:z.message)||"");if(tt==="INVALID_PLAYER_PASSWORD"||tt==="PASSWORD_REQUIRED"){const K=b.players.find(dt=>dt.id===k);$.playerLoginError=`Incorrect password for ${x((K==null?void 0:K.name)||k)}. Please try again.`}else $.playerLoginError="Unable to unlock player profile. Please try again.";G()}}),(F=t("rdmPlayerFirebaseForm"))==null||F.addEventListener("submit",async M=>{var Z,rt,z;M.preventDefault();const k=((rt=(Z=t("playerFbEmail"))==null?void 0:Z.value)==null?void 0:rt.trim())||"",j=((z=t("playerFbPassword"))==null?void 0:z.value)||"";$.playerLoginBusy=!0,$.playerLoginError="",G();try{const tt=await nu(k,j);$.playerLoginBusy=!1,$.portalMode="player",$.portalPlayerId=tt.playerId;const K=b.players.find(dt=>dt.id===tt.playerId);N(`Signed in as ${x((K==null?void 0:K.name)||tt.playerId)}`),yt({screen:"playerPortal"},{replace:!0})}catch(tt){$.playerLoginBusy=!1;const K=String((tt==null?void 0:tt.message)||(tt==null?void 0:tt.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(K)?$.playerLoginError="Invalid email or password. Please check your credentials.":$.playerLoginError=K||"Unable to sign in with Firebase account.",G()}}),kb(),document.querySelectorAll("[data-public-tab]").forEach(M=>{M.addEventListener("click",()=>{yt({screen:"public",publicTab:M.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(M=>{M.addEventListener("click",()=>{if(M.dataset.openSubpage==="alerts"){ee(!1),r();return}yt({screen:"subpage",morePage:M.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(M=>{M.addEventListener("click",()=>{M.dataset.openPlayer&&yt({screen:"playerDetail",detailPlayerId:M.dataset.openPlayer})}),M.tagName!=="BUTTON"&&M.addEventListener("keydown",k=>{(k.key==="Enter"||k.key===" ")&&M.dataset.openPlayer&&(k.preventDefault(),yt({screen:"playerDetail",detailPlayerId:M.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(M=>{M.addEventListener("click",()=>{Pb(M.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(M=>{M.addEventListener("click",()=>{Cc(M.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(M=>{M.addEventListener("click",()=>{oi(M.dataset.openLiveScorer||"")})}),document.querySelectorAll("[data-match-poster]").forEach(M=>{M.addEventListener("click",async()=>{const k=b.matches.find(j=>j._docId===M.dataset.matchPoster);if(k)try{await Ss({match:k,liveState:Kn(k),brandLogo:$t()})}catch{N("Unable to export match poster")}})}),Qc({state:b,logoPath:$t(),showToast:N,rerender:G}),(at=t("btnDownloadDetailCard"))==null||at.addEventListener("click",()=>{const M=b.players.find(k=>k.id===$.detailPlayerId);if(M)try{Xo(M.id)}catch{N("Unable to export profile card")}});const o=t("squadSearchInput");o&&o.addEventListener("input",M=>{const k=M.target.selectionStart;$.squadQuery=M.target.value,G();const j=document.getElementById("squadSearchInput");if(j){j.focus();try{j.setSelectionRange(k,k)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(M=>{M.addEventListener("click",()=>{$.squadFilter=M.dataset.squadFilter,G()})}),document.querySelectorAll("[data-matches-sub]").forEach(M=>{M.addEventListener("click",()=>{$.matchesSubTab=M.dataset.matchesSub,G()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(M=>{M.addEventListener("click",()=>{$.matchesStatusFilter=M.dataset.matchesStatusFilter||"ALL",G()})}),document.querySelectorAll("[data-gallery-album]").forEach(M=>{M.addEventListener("click",()=>{$.galleryAlbum=M.dataset.galleryAlbum,G()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(M=>{M.addEventListener("click",()=>{const j=b.gallery.filter(Z=>{const rt=String(Z.album||"MEMORIES").toUpperCase();return $.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(rt):rt===$.galleryAlbum})[Number(M.dataset.zoomGallery)];j!=null&&j.image&&Ra(j.image,x(j.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(M=>{M.addEventListener("click",()=>Ra(M.dataset.zoomSrc,M.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(M=>{M.addEventListener("click",()=>Ze(M.dataset.extUrl))}),$b()}function we(t){pe({title:`Connect Sync · ${x(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await gs(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await Lo(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);G(),N("Cloud sync connected")}})}function kb(){var o,l,c,d,u,p,f,m,g,y,v,S;const t=$.portalPlayerId||fe();if($.screen!=="playerPortal"||!t||!Be(t))return;const e=b.players.find(w=>w.id===t);if(!e)return;const n=w=>document.getElementById(w),r=()=>vs(e.id)?!0:(we(e),!1),s=w=>{$u({player:e,mode:w,cloudSyncDefault:Fd(e.id),verifyPassword:eu,onSavePinCloud:iu,onChanged:()=>G()})},a=w=>{if(!Bd(e.id))return w();ku({player:e,biometricAvailable:$.biometricAvailable,onBiometricUnlock:async()=>(await Pd({title:"Unlock Profile Editing",subtitle:`${x(e.name)} · Verify Biometrics`}),qd(e.id),G(),!0),onUnlocked:()=>{G(),w()},onOpenPasswordReset:()=>s("reset")})};(o=n("btnPlayerPortalVerify"))==null||o.addEventListener("click",()=>we(e)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>s("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>s("change")),(d=n("btnPortalRemovePin"))==null||d.addEventListener("click",()=>s("remove")),(u=n("btnPortalTogglePinLock"))==null||u.addEventListener("click",()=>{ds(e.id)?(Id(e.id),G(),N("Profile editing locked with 4-digit PIN")):a(()=>{})}),(p=n("btnDownloadPortalCard"))==null||p.addEventListener("click",async()=>{var w;try{const A=b.stats.find(_=>_.playerId===e.id)||null,P=((w=b.availability.find(_=>_.playerId===e.id))==null?void 0:w.status)||"",E=String(e.name||"").trim().toUpperCase(),O=b.matches.filter(_=>{const R=String((_==null?void 0:_.potm)||"").trim().toUpperCase();return R&&(R===e.id.toUpperCase()||E&&R===E)}).length;await wu({player:e,stat:A,availability:P,potmCount:O,brandLogo:$t()})}catch{N("Unable to export profile card")}}),(f=n("btnPortalPhoto"))==null||f.addEventListener("click",()=>{r()&&a(()=>{vu({onSaveDataUrl:async w=>{try{await un(e.id,{image:w}),G(),N("Profile photo updated live")}catch(A){if(It(A)){we(e);return}throw A}}})})}),(m=n("btnPortalResetPhoto"))==null||m.addEventListener("click",()=>{r()&&a(()=>{tn({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await un(e.id,{image:""}),G(),N("Photo reset to RDM logo")},onPermissionDenied:()=>we(e)})})}),(g=n("btnPortalEditProfile"))==null||g.addEventListener("click",()=>{r()&&a(()=>{let w=null;pe({title:`Edit ${x(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async A=>{w={jersey:A.jersey,nick:A.nick,bio:A.bio},await un(e.id,w),G(),N("Profile updated live")},onPermissionDenied:()=>we(e)})})});const i=w=>{r()&&a(async()=>{try{await Do(e.id,w),G(),N(`Availability: ${w}`)}catch(A){if(It(A)){we(e);return}N((A==null?void 0:A.message)||"Failed to save availability")}})};(y=n("btnPortalAvailYes"))==null||y.addEventListener("click",()=>i("AVAILABLE")),(v=n("btnPortalAvailNo"))==null||v.addEventListener("click",()=>i("UNAVAILABLE")),(S=n("btnPortalAddSocial"))==null||S.addEventListener("click",()=>{r()&&a(()=>{const w=Array.isArray(e.socials)?e.socials:[];if(w.length>=3)return N("Maximum 3 social links allowed");pe({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async A=>{const P=Ut(A.url);if(!P)throw new Error("Valid https:// link required");const E=[...w,{name:A.name,url:P}].slice(0,3);await un(e.id,{socials:E}),G(),N("Social link added live")},onPermissionDenied:()=>we(e)})})}),document.querySelectorAll("[data-portal-ext]").forEach(w=>{w.addEventListener("click",()=>Ze(w.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(w=>{w.addEventListener("click",()=>{r()&&a(()=>{const A=Number(w.dataset.portalDelSocial),P=Array.isArray(e.socials)?[...e.socials]:[];P.splice(A,1),tn({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await un(e.id,{socials:P}),G(),N("Social link removed")},onPermissionDenied:()=>we(e)})})})})}function $b(){var t;Pt()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{yt({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>Ab(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=b.players.find(r=>r.id===e.dataset.adminEditPlayer);n&&xt({title:`Edit ${x(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const s={...r};r.photo&&(s.image=await Ce(r.photo,700,.74)),await ou(n.id,s),G(),N("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,r=b.players.find(a=>a.id===n),s=async()=>{await pu(n),G(),N("Player removed")};tn({title:"Remove Player",message:`Remove ${x((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:s,onPermissionDenied:()=>ue(s)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{ue()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,r=b.players.find(a=>a.id===n),s=b.stats.find(a=>a.playerId===n)||{};xt({title:`Stats · ${x((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:s.matches||0},{name:"runs",label:"Runs",type:"number",value:s.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:s.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:s.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:s.wickets||0},{name:"fours",label:"Fours",type:"number",value:s.fours||0},{name:"sixes",label:"Sixes",type:"number",value:s.sixes||0},{name:"fifties",label:"50s",type:"number",value:s.fifties||0},{name:"hundreds",label:"100s",type:"number",value:s.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:s.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:s.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:s.economy||0},{name:"bestBowling",label:"Best Bowling",value:s.bestBowling||""},{name:"season",label:"Season",value:s.season||"2027"}],onSubmit:async a=>{const i=o=>Number(o||0)||0;await Mt("PlayerStats",n,{playerId:n,matches:i(a.matches),runs:i(a.runs),ballsFaced:i(a.ballsFaced),highScore:i(a.highScore),wickets:i(a.wickets),fours:i(a.fours),sixes:i(a.sixes),fifties:i(a.fifties),hundreds:i(a.hundreds),runOuts:i(a.runOuts),strikeRate:i(a.strikeRate),economy:i(a.economy),bestBowling:String(a.bestBowling||"").trim(),season:String(a.season||"2027").trim()}),G(),N("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var s;const n=e.dataset.adminAvail,r=((s=b.availability.find(a=>a.playerId===n))==null?void 0:s.status)||"AVAILABLE";xt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async a=>{await Do(n,a.status),G(),N("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=b.matches.find(r=>r._docId===e.dataset.adminEditMatch);n&&_c(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=b.lineups.find(r=>r._docId===e.dataset.adminEditLineup);n&&Mc(n)})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),r=n.indexOf(":"),s=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(s==="Tournaments"){const i=b.tournaments.find(o=>o._docId===a);if(!i)return;xt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:i.name||"",required:!0},{name:"season",label:"Season / Year",value:i.season||""},{name:"status",label:"Status",type:"select",value:i.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:i.position||""},{name:"venueName",label:"Venue",value:i.venueName||i.venue||""}],onSubmit:async o=>{await Mt("Tournaments",i._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:i.createdMs||Date.now()}),G(),N("Tournament updated")}})}else if(s==="TeamRecords"){const i=b.records.find(o=>o._docId===a);if(!i)return;xt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:i.title||"",required:!0},{name:"value",label:"Record Value",value:i.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:i.player||""},{name:"season",label:"Season / Year",value:i.season||""}],onSubmit:async o=>{await Mt("TeamRecords",i._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:i.createdMs||Date.now()}),G(),N("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),r=n.indexOf(":"),s=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(s==="News"){const i=b.news.find(o=>o._docId===a);if(!i)return;xt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!i.pinned}],onSubmit:async o=>{await Mt("News",i._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:i.createdMs||Date.now()}),G(),N("News updated")}})}else if(s==="Updates"){const i=b.updates.find(o=>o._docId===a);if(!i)return;xt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:i.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:i.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!i.pinned}],onSubmit:async o=>{await Mt("Updates",i._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:i.date||new Date().toISOString().slice(0,10),createdMs:i.createdMs||Date.now()}),G(),N("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=b.honours.find(r=>r._docId===e.dataset.adminEditHonour);n&&xt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const s=r.photo?await Ce(r.photo,900,.78):n.image||q.logoPath;await Mt("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:s,order:n.order||99}),G(),N("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=b.gallery.find(r=>r._docId===e.dataset.adminEditGallery);n&&xt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const s=r.photo?await Ce(r.photo,960,.72):n.image;await Mt("Gallery",n._docId,{image:s,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),G(),N("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=b.socials.find(r=>r._docId===e.dataset.adminEditSocial);n&&xt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await Mt("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),G(),N("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),r=n[0]||"",s=n[1]||"",a=n[2]||"0";if(!r||!s)return;const i=async()=>{await fu(r,s,a==="1"),G(),N(a==="1"?"Pinned to Home":"Unpinned")};try{await i()}catch(o){if(It(o)){ue(i);return}N((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),r=n.indexOf(":"),s=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(!s||!a){N("Invalid record identifier");return}const i=async()=>{await uu(s,a),G(),N("Deleted")};tn({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:i,onPermissionDenied:()=>ue(i)})})}))}function ue(t){pe({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await ru(e.email,e.password),typeof t=="function"?await t():(G(),N("Firebase Cloud Sync connected"))}})}function xt(t){let e=null;pe({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>ue(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function Mc(t=null){const e=new Map((b.availability||[]).map(d=>[d.playerId,String(d.status||"").toUpperCase()])),n=d=>{const u=e.get(d)||"";return u==="AVAILABLE"?0:u==="UNAVAILABLE"?2:1},r=[...b.players].sort((d,u)=>{const p=n(d.id)-n(u.id);return p!==0?p:Number(d.order||999)-Number(u.order||999)}),s=new Set(Array.isArray(t==null?void 0:t.players)?t.players:[]),a=new Set(Array.isArray(t==null?void 0:t.subs)?t.subs.filter(d=>!s.has(d)):[]);!t&&!s.size&&(r.filter(d=>e.get(d.id)!=="UNAVAILABLE").slice(0,11).forEach(d=>s.add(d.id)),r.filter(d=>!s.has(d.id)&&e.get(d.id)!=="UNAVAILABLE").slice(0,4).forEach(d=>a.add(d.id)));let i=(t==null?void 0:t.title)||"Playing XI",o=(t==null?void 0:t.match)||"",l=!1;const c=()=>`
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${h(i)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${h(o)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${s.size}/11 · Subs: ${a.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${r.map(d=>{const u=e.get(d.id)||"NOT SET",p=s.has(d.id),f=a.has(d.id),m=u==="AVAILABLE"?"Available":u==="UNAVAILABLE"?"Unavailable":"Not Set";return`
            <div class="rdmSmartXiRow${p?" is-xi":f?" is-sub":""}">
              <div class="rdmSmartXiInfo">
                <strong>${h(x(d.name))} <span style="font-weight:500;color:var(--ink-muted);">(${h(d.id)})</span></strong>
                <small>${h(x(d.role))} · ${h(m)}</small>
              </div>
              <div class="rdmSmartXiPicks">
                <button type="button" class="rdmXiToggleBtn${p?" is-active":""}" data-smart-xi="${h(d.id)}">XI</button>
                <button type="button" class="rdmXiToggleBtn${f?" is-sub-active":""}" data-smart-sub="${h(d.id)}">Sub</button>
              </div>
            </div>
          `}).join("")}
      </div>
      <div class="equalBtnGrid" style="margin-top:8px;">
        <button type="button" class="btnPrimary btnSm" id="btnSmartXiSave">${t?"Update Playing XI":"Publish Playing XI"}</button>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiCancel">Cancel</button>
      </div>
    </div>
  `;Ot({title:t?"Smart Playing XI · Edit":"Smart Playing XI Selector",subtitle:"Players sorted by Match Availability — pick 11 XI + up to 4 Subs",wide:!0,bodyHtml:c(),onReady:(d,u)=>{const p=d.querySelector(".customSheetBody"),f=()=>{var g,y;i=((g=p.querySelector("#smartXiTitle"))==null?void 0:g.value)??i,o=((y=p.querySelector("#smartXiMatch"))==null?void 0:y.value)??o,p.innerHTML=c(),m()},m=()=>{var g,y,v;(g=p.querySelector("#btnSmartXiAutoFill"))==null||g.addEventListener("click",()=>{s.clear(),a.clear(),r.filter(S=>e.get(S.id)!=="UNAVAILABLE").slice(0,11).forEach(S=>s.add(S.id)),r.filter(S=>!s.has(S.id)&&e.get(S.id)!=="UNAVAILABLE").slice(0,4).forEach(S=>a.add(S.id)),f()}),p.querySelectorAll("[data-smart-xi]").forEach(S=>{S.addEventListener("click",()=>{const w=S.dataset.smartXi;if(s.has(w))s.delete(w);else{if(s.size>=11){N("Playing XI already has 11 players");return}a.delete(w),s.add(w)}f()})}),p.querySelectorAll("[data-smart-sub]").forEach(S=>{S.addEventListener("click",()=>{const w=S.dataset.smartSub;if(a.has(w))a.delete(w);else{if(a.size>=4){N("Maximum 4 substitutes allowed");return}s.delete(w),a.add(w)}f()})}),(y=p.querySelector("#btnSmartXiCancel"))==null||y.addEventListener("click",u),(v=p.querySelector("#btnSmartXiSave"))==null||v.addEventListener("click",async()=>{var E,O;if(l)return;const S=String(((E=p.querySelector("#smartXiTitle"))==null?void 0:E.value)||"Playing XI").trim()||"Playing XI",w=String(((O=p.querySelector("#smartXiMatch"))==null?void 0:O.value)||"").trim(),A=r.map(_=>_.id).filter(_=>s.has(_)).slice(0,11),P=r.map(_=>_.id).filter(_=>a.has(_)&&!A.includes(_)).slice(0,4);if(A.length!==11){N(`Select 11 players for Playing XI (${A.length}/11 selected)`);return}l=!0;try{await Mt("PlayingXI",(t==null?void 0:t._docId)||null,{title:S,match:w,players:A,subs:P,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),u(),G(),N(t?"Playing XI updated":"Playing XI published")}catch(_){It(_)?ue(async()=>{await Mt("PlayingXI",(t==null?void 0:t._docId)||null,{title:S,match:w,players:A,subs:P,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),u(),G(),N(t?"Playing XI updated":"Playing XI published")}):N((_==null?void 0:_.message)||"Unable to save Playing XI")}finally{l=!1}})};m()}})}function _c(t=null){xt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await Mt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),G(),N("Match saved")}})}function Ab(t){if(t==="liveScorer")return oi("");if(t==="addMatch")return _c(null);if(t==="addNews")return xt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await Mt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),G(),N("News added")}});if(t==="addUpdate")return xt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await Mt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),G(),N("Update saved")}});if(t==="addGallery")return xt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await Ce(e.photo,960,.72);await Mt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),G(),N("Photo uploaded")}});if(t==="addPlayer"){const e=b.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return xt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const s=r.photo?await Ce(r.photo,700,.74):"",a=Date.now();await Mt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:s,socials:[],order:b.players.length+1,active:!0,createdMs:a,updatedMs:a}),G(),N("Player added")}})}if(t==="addLineup")return Mc(null);if(t==="addHonour")return xt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await Ce(e.photo,900,.78):q.logoPath;await Mt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:b.honours.length+1}),G(),N("Honour saved")}});if(t==="addTournament")return xt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await Mt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),G(),N("Tournament added")}});if(t==="addRecord")return xt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await Mt("TeamRecords",null,{...e,createdMs:Date.now()}),G(),N("Record saved")}});if(t==="editAppConfig")return xt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:ts(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(b.appVersionCode||kt.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:b.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Tr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:rb()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!b.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await Ce(e.logoPhoto,600,.8):"";await lu({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),G(),N("APK update settings synced to all devices")}});if(t==="addSocial")return xt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await Mt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:b.socials.length+1}),G(),N("Social channel added")}})}function Pb(t=""){const n=ti(b.players,b.stats,b.matches,b.achievements).ranked;if(!n.length){N("No squad players available to compare");return}let r=t&&n.some(i=>i.p.id===t)?t:n[0].p.id,s=(n.find(i=>i.p.id!==r)||n[0]).p.id;const a=()=>{const i=n.find(f=>f.p.id===r)||n[0],o=n.find(f=>f.p.id===s)||n[Math.min(1,n.length-1)]||i,l=Fn(i.p.image,$t()),c=Fn(o.p.image,$t()),d=f=>n.map(m=>`
      <option value="${h(m.p.id)}" ${m.p.id===f?"selected":""}>${h(x(m.p.name))} (${h(Gt[m.p.id]||m.p.id)})</option>
    `).join(""),p=[["MVP Points",i.mvpPoints,o.mvpPoints,"high"],["Matches",i.s.matches,o.s.matches,"high"],["Runs",i.s.runs,o.s.runs,"high"],["Balls Faced",i.s.ballsFaced||0,o.s.ballsFaced||0,"high"],["High Score",i.s.highScore,o.s.highScore,"high"],["Wickets",i.s.wickets,o.s.wickets,"high"],["4s / 6s",`${i.s.fours}/${i.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",i.s.fours+i.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${i.s.fifties}/${i.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",i.s.fifties+i.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",i.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",i.s.economy||"—",o.s.economy||"—",i.s.economy>0&&o.s.economy>0?"low":"none",i.s.economy||0,o.s.economy||0],["Best Bowling",i.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",i.potmCount,o.potmCount,"high"]].map(([f,m,g,y,v,S])=>{const w=Number(v!==void 0?v:m),A=Number(S!==void 0?S:g);let P=!1,E=!1;return y==="high"||y==="none"&&v!==void 0?w>A?P=!0:A>w&&(E=!0):y==="low"&&w>0&&A>0&&(w<A?P=!0:A<w&&(E=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${P?" is-leader":""}">${h(String(m))}</div>
          <div class="compareMetricLabel">${h(f)}</div>
          <div class="compareVal num${E?" is-leader":""}">${h(String(g))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${d(i.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${d(o.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${h(l.src)}" alt="${h(i.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            ${i.potmCount>0?On(i.potmCount,`${i.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(x(i.p.name))}</strong>
            <span>${h(x(i.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${h(c.src)}" alt="${h(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${q.logoPath}'">
            ${o.potmCount>0?On(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(x(o.p.name))}</strong>
            <span>${h(x(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${p}</div>
    `};Ot({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:a(),onReady:i=>{const o=i.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",u=>{r=u.target.value,o.innerHTML=a(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",u=>{s=u.target.value,o.innerHTML=a(),l()})};l()}})}const es="RDM_SCORER_UNDO_";function ba(t){if(!t)return[];try{const e=localStorage.getItem(`${es}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function lo(t,e){if(t)try{localStorage.setItem(`${es}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${es}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function co(t){var n,r,s,a;const e=new Set;return b.players.forEach(i=>{i!=null&&i.name&&e.add(x(i.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((s=t==null?void 0:t.bw)==null?void 0:s.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),[...e].map(i=>`<option value="${h(i)}">`).join("")}function xb(t,e=new Set){var a,i,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),s=c=>{const d=String(c||"").trim();if(!d)return;const u=d.toLowerCase();r.has(u)||(r.add(u),n.push(d))};return b.players.forEach(c=>s(x((c==null?void 0:c.name)||""))),(((a=t==null?void 0:t.bt)==null?void 0:a.R)||[]).forEach(c=>s(c==null?void 0:c.n)),(((i=t==null?void 0:t.bt)==null?void 0:i.O)||[]).forEach(c=>s(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>s(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>s(c==null?void 0:c.n)),n.slice(0,14)}async function Ec(t,e){const n=Zm(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${x(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),N("Scorecard summary copied to share!")}catch{N("Unable to copy scorecard")}}function Cc(t){const e=()=>b.matches.find(i=>i._docId===t),n=e();if(!n){N("Match not found");return}let r="strategy",s="ALL";const a=i=>{const l=Ft(i)==="LIVE",c=x(i.opponent||"Opponent"),d=sn(i),u=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),p=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),f=qm(i.partnerships||""),m=(v,S,w,A)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(S)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${v.map(P=>{var _;const E=P.b>0?(P.r/P.b*100).toFixed(1):"0.0",O=l&&((_=d.live)==null?void 0:_.str)&&P.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${h(P.n)}${O?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${h(P.out||"not out")}</div></td><td><strong>${P.r}</strong></td><td>${P.b}</td><td>${P.f4}</td><td>${P.f6}</td><td>${E}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${A} (Wd ${w.wd}, Nb ${w.nb}, B ${w.b}, Lb ${w.lb}${w.p?`, Pen ${w.p}`:""})</div>
        </div>
      `,g=(v,S)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(S)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${v.map(w=>{const A=w.b>0?(w.r/(w.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${h(w.n)}</strong></td><td>${jt(w.b)}</td><td>${w.m}</td><td>${w.r}</td><td><strong>${w.w}</strong></td><td>${A}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let y="";if(r==="strategy"){const v=d.lastCompletedOver;y=`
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
              <small>${d.bowlerRow?`${jt(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(Lr).join("")}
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
          ${i.date?`<div><strong>Schedule:</strong> ${h([i.date,i.time,i.venueName||i.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${i.tossWinner&&i.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${h(i.tossWinner)} opted to ${h(i.tossDecision||"bat")}</div>`:""}
          ${i.result?`<div><strong>Result:</strong> ${h(x(`${i.result}${i.margin?" · "+i.margin:""}`))}</div>`:""}
          ${i.potm?`<div><strong>Player of the Match:</strong> ${h(x(i.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const v=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,S=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&S.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const w=S.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${S.map(E=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${E.w}${E.w===1?"st":E.w===2?"nd":E.w===3?"rd":"th"} wkt</strong> · ${h(E.b1)} &amp; ${h(E.b2)}${E.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${E.r} (${E.b}b)</strong>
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
      `:"",P=v?"":`
        ${i.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(i.batting)}</pre></div>`:""}
        ${i.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(i.bowling)}</pre></div>`:""}
        ${f?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(f)}</pre></div>`:""}
        ${i.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(i.fow)}</pre></div>`:""}
      `;y=v?`${m(d.batters.R,"RDM",d.rSide.x,u)}${g(d.bowlers.O,c)}${m(d.batters.O,c,d.oSide.x,p)}${g(d.bowlers.R,"RDM")}${w}${A}`:P||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")y=Qm(d,c);else{const v=[...d.recentBalls].reverse().filter(w=>s==="BOUNDARY"?w.code==="4"||w.code==="6":s==="WICKET"?w.code.startsWith("W"):!0);y=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${s==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${s==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${s==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${v.length?`<div class="stackList">${v.map(w=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${Lr(w.code)}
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
      <div class="filterRow filterRowAuto" style="margin-bottom:10px;">
        <button type="button" class="segTab ${r==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${r==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${r==="graphs"?"active":""}" data-live-sc-tab="graphs">Overs &amp; Stats</button>
        <button type="button" class="segTab ${r==="balls"?"active":""}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${y}
      <div class="liveActionBar" style="margin-top:12px;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${Ft(i)==="COMPLETED"||i.ourScore||i.oppScore?'<button type="button" class="btnSecondary btnSm" data-sheet-match-poster>Result Poster</button>':""}
        ${Pt()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};Ot({title:`RDM vs ${x(n.opponent||"Opponent")}`,subtitle:`${Ft(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:a(n),onReady:(i,o)=>{const l=i.querySelector(".customSheetBody"),c=()=>{var p,f,m;l.querySelectorAll("[data-live-sc-tab]").forEach(g=>{g.addEventListener("click",()=>{r=g.dataset.liveScTab||"strategy";const y=e();y&&(l.innerHTML=a(y),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(g=>{g.addEventListener("click",()=>{s=g.dataset.ballFilter||"ALL";const y=e();y&&(l.innerHTML=a(y),c())})}),(p=l.querySelector("[data-sheet-share-scorecard]"))==null||p.addEventListener("click",()=>{const g=e();g&&Ec(g,sn(g))}),(f=l.querySelector("[data-sheet-match-poster]"))==null||f.addEventListener("click",async()=>{const g=e();if(g)try{await Ss({match:g,liveState:Kn(g),brandLogo:$t()})}catch{N("Unable to export match poster")}}),(m=l.querySelector("[data-sheet-open-scorer]"))==null||m.addEventListener("click",()=>{o(),oi(t)})};c();const d=()=>{if(!i.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const p=e();p&&(l.innerHTML=a(p),c())};window.addEventListener("rdm-matches-updated",d);const u=new MutationObserver(()=>{i.isConnected||(window.removeEventListener("rdm-matches-updated",d),u.disconnect())});u.observe(document.body,{childList:!0})}})}function oi(t=""){if(!Pt()){N("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,s="",a="",i=!1;const o=()=>b.matches.find(p=>p._docId===e)||null,l=p=>Kn(p)||Qa(p),c=(p,f)=>{if(!p||!f)return;const m=ba(p);m.push(JSON.stringify(f)),lo(p,m)},d=()=>{var g,y;const p=b.matches.filter(v=>Ft(v)!=="CANCELLED"),f=(g=b.players[0])!=null&&g.name?x(b.players[0].name):"Rehan Akhtar",m=(y=b.players[2])!=null&&y.name?x(b.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${h(f)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${h(m)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${co(null)}</datalist>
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
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${h(x(v.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${h(x(v.matchStatus||v.status||"Match"))} · ${h(v.ourScore||"0/0")} vs ${h(v.oppScore||"0/0")} · ${h(v.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${h(v._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},u=p=>{const f=l(p),m=sn(p),g=x(p.opponent||"Opponent"),y=ba(e).length,v=co(f),S=m.batKey,w=S==="R"?"O":"R",A=(f.bt[S]||[]).filter(C=>C.out==="retired hurt"||C.out==="not out"&&C.n!==f.str&&C.n!==f.nstr),P=(f.bw[w]||[]).map(C=>C.n).filter(C=>C&&C.toLowerCase()!==(f.bwl||"").toLowerCase()),E=new Set((f.bt[S]||[]).filter(C=>C.out&&C.out!=="not out"&&C.out!=="retired hurt").map(C=>C.n)),O=xb(f,E),_=n!=="NONE"?`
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
        ${P.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${P.slice(0,6).map(C=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${h(C)}">${h(C)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",I=s==="STR"?`Edit / Change Striker (${f.str||"TBA"})`:s==="NSTR"?`Edit / Change Non-Striker (${f.nstr||"TBA"})`:s==="BWL"?`Edit / Change Bowler (${f.bwl||"TBA"})`:"",H=s?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${h(I)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${h(s==="STR"?f.str:s==="NSTR"?f.nstr:f.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${O.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${O.slice(0,8).map(C=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${h(C)}">${h(C)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${f.inn} · ${f.bat==="RDM"?"RDM Batting":`${h(g)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${f.ov} Ov${f.tgt>0?` · Target ${f.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${h(m.ourDisplay)}</span>
          <span>${h(g)}: ${h(m.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${m.tone==="win"?"is-win":m.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${h(m.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${h(m.crrText)}${m.target>0?` · RRR ${h(m.rrrText)}`:""} · P'ship ${f.pt.r} (${f.pt.b}b)</div>
        </div>
        ${f.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${f.cor||0}r)</span>${f.co.map(Lr).join("")}</div>`:""}
      </div>

      ${R}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${s==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${h(f.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${m.strikerRow?`${m.strikerRow.r} (${m.strikerRow.b}) · ${m.strikerRow.f4}×4 ${m.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${s==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${h(f.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${m.nonStrikerRow?`${m.nonStrikerRow.r} (${m.nonStrikerRow.b}) · ${m.nonStrikerRow.f4}×4 ${m.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${s==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${h(f.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${m.bowlerRow?`${jt(m.bowlerRow.b)}-${m.bowlerRow.m}-${m.bowlerRow.r}-${m.bowlerRow.w}`:"0.0-0-0-0"}</div>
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

      ${a==="WICKET"?`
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
            ${A.length?`<div class="kdmChipRow" style="margin-top:4px;">${A.map(C=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${h(C.n)}">${h(C.n)} (resume)</button>`).join("")}</div>`:""}
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnDanger btnSm" id="btnScrConfirmWicket">Confirm Wicket</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      ${a==="RETIRE"?`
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

      ${a==="PENALTY"?`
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

      ${a==="INNINGS"?`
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

      ${a==="FINISH"?`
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${h(p.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          ${p.statsSynced||(()=>{try{return localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"}catch{return!1}})()?'<p class="sectionSub" style="margin:8px 0;color:var(--success-text);font-weight:700;">Career stats already synced for this match.</p>':`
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
    `};Ot({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?u(o()):d(),onReady:(p,f)=>{const m=p.querySelector(".customSheetBody"),g=()=>{const S=e?o():null;m.innerHTML=S?u(S):d(),v()},y=async(S,w={})=>{if(i||!e)return;const A=o();if(A){i=!0;try{const P=ma(A,S,w);await ta(e,P),G(),g(),w.complete&&N("Match completed & synced live!")}catch(P){It(P)?ue(()=>g()):N((P==null?void 0:P.message)||"Unable to sync ball")}finally{i=!1}}},v=()=>{var P,E,O,_,R,I,H,C,D,Q,T,B,F,at,M,k,j,Z,rt,z,tt,K,dt,Y,et;const S=m.querySelector("#liveQuickStartForm");if(S){m.querySelectorAll("[data-qs-overs]").forEach(U=>{U.addEventListener("click",()=>{const V=m.querySelector("#qsOversInput");V&&(V.value=U.dataset.qsOvers)})});const L=()=>{var ot,mt;const U=(ot=m.querySelector("#qsTossWinner"))==null?void 0:ot.value,V=(mt=m.querySelector("#qsTossDecision"))==null?void 0:mt.value,J=m.querySelector("#qsBattingSide");J&&U&&V&&(J.value=U==="RDM"&&V==="BAT"||U==="OPP"&&V==="BOWL"?"RDM":"OPP")};(P=m.querySelector("#qsTossWinner"))==null||P.addEventListener("change",L),(E=m.querySelector("#qsTossDecision"))==null||E.addEventListener("change",L),S.addEventListener("submit",async U=>{if(U.preventDefault(),!i){i=!0;try{const V=new FormData(S),J=String(V.get("opponent")||"").trim(),ot=Math.max(1,Math.min(50,Number(V.get("overs"))||20)),mt=String(V.get("tossWinner")||"RDM"),W=String(V.get("tossDecision")||"BAT"),nt=String(V.get("battingSide")||"RDM"),ut=String(V.get("venueName")||"Mahuawan Ground").trim(),bt=String(V.get("striker")||"").trim(),pt=String(V.get("nonStriker")||"").trim(),st=String(V.get("bowler")||"").trim(),Xt={opponent:J,overs:ot,tossWinner:mt==="OPP"?"OPPONENT":"RDM",tossDecision:W==="BOWL"?"BOWLING":"BATTING",venueName:ut,venue:ut,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},Ht=Qa(Xt,{battingSide:nt,oversLimit:ot,tossWinner:mt,tossDecision:W,striker:bt,nonStriker:pt,bowler:st}),qe={...Xt,...ma(Xt,Ht)};e=await ta(null,qe),G(),g(),N("Live match started!")}catch(V){It(V)?ue(()=>g()):N((V==null?void 0:V.message)||"Unable to start live match")}finally{i=!1}}})}m.querySelectorAll("[data-pick-live-match]").forEach(L=>{L.addEventListener("click",()=>{e=L.dataset.pickLiveMatch,g()})});const w=o();if(!w)return;m.querySelectorAll("[data-tap-edit-slot]").forEach(L=>{L.addEventListener("click",()=>{const U=L.dataset.tapEditSlot;s=s===U?"":U,g()})}),(O=m.querySelector("#btnCloseEditSlot"))==null||O.addEventListener("click",()=>{s="",g()}),m.querySelectorAll("[data-fill-edit-name]").forEach(L=>{L.addEventListener("click",()=>{const U=m.querySelector("#inpEditSlotName");U&&(U.value=L.dataset.fillEditName)})});const A=async L=>{var ot,mt;const U=(mt=(ot=m.querySelector("#inpEditSlotName"))==null?void 0:ot.value)==null?void 0:mt.trim();if(!U){N("Enter a player name");return}const V=l(w);c(e,V);const J=ha(V,s,U,L);s="",await y(J),N(L==="RENAME"?"Player renamed":"Player switched")};(_=m.querySelector("#btnEditSlotRename"))==null||_.addEventListener("click",()=>A("RENAME")),(R=m.querySelector("#btnEditSlotReplace"))==null||R.addEventListener("click",()=>A("REPLACE")),m.querySelectorAll("[data-quick-next-bowler]").forEach(L=>{L.addEventListener("click",async()=>{const U=l(w);c(e,U),await y(ha(U,"BWL",L.dataset.quickNextBowler,"REPLACE")),N(`Bowler: ${L.dataset.quickNextBowler}`)})}),(I=m.querySelector("#btnConfirmNextBowler"))==null||I.addEventListener("click",async()=>{var V,J;const L=(J=(V=m.querySelector("#inpNextBowlerPrompt"))==null?void 0:V.value)==null?void 0:J.trim();if(!L){N("Select next bowler");return}const U=l(w);c(e,U),await y(ha(U,"BWL",L,"REPLACE"))}),m.querySelectorAll("[data-toggle-extra]").forEach(L=>{L.addEventListener("click",()=>{const U=L.dataset.toggleExtra;n=n===U?"NONE":U,n!=="NB"&&(r=!1),g()})}),(H=m.querySelector("#btnClearExtraMod"))==null||H.addEventListener("click",()=>{n="NONE",r=!1,g()}),(C=m.querySelector("#btnToggleNbBye"))==null||C.addEventListener("click",()=>{r=!r,g()}),m.querySelectorAll("[data-score-runs]").forEach(L=>{L.addEventListener("click",async()=>{const U=Number(L.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&U===0){N("Bye/Leg Bye needs at least 1 run");return}const V=l(w);c(e,V);const J=ir(V,{runs:U,extraType:n,nbBye:r});n="NONE",r=!1,await y(J)})}),(D=m.querySelector("[data-score-custom-5]"))==null||D.addEventListener("click",async()=>{const L=l(w);c(e,L);const U=ir(L,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await y(U)}),(Q=m.querySelector("#btnScrSwapStrike"))==null||Q.addEventListener("click",async()=>{const L=l(w);c(e,L),await y(Vm(L))}),(T=m.querySelector("#btnScrUndo"))==null||T.addEventListener("click",async()=>{const L=ba(e),U=L.pop();U&&(lo(e,L),await y(JSON.parse(U)),N("Undid last action"))}),m.querySelectorAll("[data-close-subpanel]").forEach(L=>{L.addEventListener("click",()=>{a="",g()})}),(B=m.querySelector("#btnScrToggleWicket"))==null||B.addEventListener("click",()=>{a=a==="WICKET"?"":"WICKET",g()}),(F=m.querySelector("#scrDismissal"))==null||F.addEventListener("change",L=>{const U=m.querySelector("#scrOutBatterWrap");U&&(U.style.display=L.target.value==="run out"?"block":"none")}),m.querySelectorAll("[data-fill-next-batter]").forEach(L=>{L.addEventListener("click",()=>{const U=m.querySelector("#scrNextBatter");U&&(U.value=L.dataset.fillNextBatter)})}),(at=m.querySelector("#btnScrConfirmWicket"))==null||at.addEventListener("click",async()=>{var ut,bt,pt,st,Xt,Ht,qe;const L=l(w),U=((ut=m.querySelector("#scrDismissal"))==null?void 0:ut.value)||"b",V=((bt=m.querySelector("#scrOutSide"))==null?void 0:bt.value)||"STR",J=((st=(pt=m.querySelector("#scrFielder"))==null?void 0:pt.value)==null?void 0:st.trim())||"",ot=Number((Xt=m.querySelector("#scrWicketRuns"))==null?void 0:Xt.value)||0,mt=((qe=(Ht=m.querySelector("#scrNextBatter"))==null?void 0:Ht.value)==null?void 0:qe.trim())||"";c(e,L),a="";const W=n;n="NONE",r=!1;const nt=ir(L,{runs:ot,extraType:W,isWicket:!0,dismissal:U,fielder:J,outSide:V,nextBatter:mt});await y(nt)}),(M=m.querySelector("#btnScrRetireToggle"))==null||M.addEventListener("click",()=>{a=a==="RETIRE"?"":"RETIRE",g()}),(k=m.querySelector("#btnScrConfirmRetire"))==null||k.addEventListener("click",async()=>{var J,ot,mt;const L=l(w),U=((J=m.querySelector("#scrRetireWho"))==null?void 0:J.value)||"STR",V=((mt=(ot=m.querySelector("#scrRetireNext"))==null?void 0:ot.value)==null?void 0:mt.trim())||"";c(e,L),a="",await y(jm(L,{who:U,nextBatter:V}))}),(j=m.querySelector("#btnScrPenaltyToggle"))==null||j.addEventListener("click",()=>{a=a==="PENALTY"?"":"PENALTY",g()}),(Z=m.querySelector("#btnScrConfirmPenalty"))==null||Z.addEventListener("click",async()=>{var J,ot,mt;const L=l(w),U=Math.max(1,Number((J=m.querySelector("#scrPenaltyRuns"))==null?void 0:J.value)||5),V=((mt=(ot=m.querySelector("#scrPenaltyNote"))==null?void 0:ot.value)==null?void 0:mt.trim())||"";c(e,L),a="",await y(ir(L,{runs:U,extraType:"PEN",commentary:V?`Penalty +${U} (${V})`:""}))}),(rt=m.querySelector("#btnScrSwitchInnings"))==null||rt.addEventListener("click",()=>{a=a==="INNINGS"?"":"INNINGS",g()}),(z=m.querySelector("#btnScrConfirmInnings"))==null||z.addEventListener("click",async()=>{var V,J,ot,mt,W,nt;const L=l(w);c(e,L),a="";const U=zm(L,{striker:((J=(V=m.querySelector("#scrInnStriker"))==null?void 0:V.value)==null?void 0:J.trim())||"",nonStriker:((mt=(ot=m.querySelector("#scrInnNonStriker"))==null?void 0:ot.value)==null?void 0:mt.trim())||"",bowler:((nt=(W=m.querySelector("#scrInnBowler"))==null?void 0:W.value)==null?void 0:nt.trim())||""});await y(U),N("2nd Innings started")}),(tt=m.querySelector("#btnScrFinishToggle"))==null||tt.addEventListener("click",()=>{a=a==="FINISH"?"":"FINISH",g()}),(K=m.querySelector("#btnScrFinishPoster"))==null||K.addEventListener("click",async()=>{try{await Ss({match:w,liveState:l(w),brandLogo:$t()})}catch{N("Unable to export match poster")}}),(dt=m.querySelector("#btnScrConfirmFinish"))==null||dt.addEventListener("click",async()=>{var W,nt,ut,bt;const L=l(w),U=((W=m.querySelector("#scrFinishResult"))==null?void 0:W.value)||"",V=((ut=(nt=m.querySelector("#scrFinishPotm"))==null?void 0:nt.value)==null?void 0:ut.trim())||"",J=!!((bt=m.querySelector("#scrFinishAutoSync"))!=null&&bt.checked);let ot=!!w.statsSynced;try{!ot&&localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"&&(ot=!0)}catch{}a="";const mt=ma(w,L,{complete:!0,result:U,potm:V});J&&!ot&&(mt.statsSynced=!0,mt.note=w.note||"");try{if(await ta(e,mt),J&&!ot){const pt=Um({match:w,liveState:L,players:b.players,stats:b.stats});for(const st of pt)await Mt("PlayerStats",st.playerId,st.payload);try{localStorage.setItem(`rdm_apk_stats_synced_${e}`,"1")}catch{}pt.length?N(`Match finished · ${pt.length} player stats synced!`):N("Match completed & synced live!")}else N("Match completed & synced live!");G(),f()}catch(pt){It(pt)?ue(()=>g()):N((pt==null?void 0:pt.message)||"Unable to finish match")}}),(Y=m.querySelector("#btnScrShare"))==null||Y.addEventListener("click",()=>{Ec(w,sn(w))}),(et=m.querySelector("#btnScrViewPublic"))==null||et.addEventListener("click",()=>{f(),Cc(e)})};v()}})}async function Rc(t){const e=At(),n=e?await bd():!0;Su({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>os(),onSubscribeProgress:r=>vd(r),onDownload:async()=>e?await gd(t.apkUrl||Tr()):(ko(t.apkUrl||Tr()),N(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function vn(t=!1){const e=Cn();if(!e.hasUpdate)return t&&N(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await Rd({checkResult:e,forcePrompt:t,onPrompt:r=>Rc(r)});return!!(n!=null&&n.prompted)}function Mb(){if(wc())return;const t=Date.now();if(t-$.lastBackPressAt<2e3){md();return}$.lastBackPressAt=t,N("Press back again to exit RDM Official")}function _b(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:1450)}async function Eb(){gn($.theme),hu(a=>{const i=(b.players||[]).find(o=>String((o==null?void 0:o.id)||"")===String(a||"").trim());return i!=null&&i.image?Hn(i.image):""}),gu(),_b(),requestAnimationFrame(()=>Zn());try{const a=new URLSearchParams(window.location.search).get("key")||"";if(a.trim()){const i=await Fc(a);(i==null?void 0:i.role)==="admin"?($.portalMode="admin",$.screen="portalAuth"):(i==null?void 0:i.role)==="player"&&i.playerId&&($.portalMode="player",$.portalPlayerId=i.playerId,$.screen="playerPortal")}}catch{}const t=ai();lt.length=0,t.screen==="public"&&(t.publicTab||"home")!=="home"?lt.push({...t,screen:"public",publicTab:"home",detailPlayerId:null},t):lt.push(t);try{window.history.replaceState({rdmIdx:lt.length-1},"",Wt(t))}catch{}window.addEventListener("popstate",()=>{if(ie()){Uo();try{window.history.pushState({rdmIdx:lt.length-1},"",Wt(lt[lt.length-1]))}catch{}return}if($.drawerOpen){ee(!1);try{window.history.pushState({rdmIdx:lt.length-1},"",Wt(lt[lt.length-1]))}catch{}return}lt.length>1&&(lt.pop(),Rr(lt[lt.length-1]))}),await hd(Mb),Ad().then(a=>{$.biometricAvailable=!!a}).catch(()=>{}),window.addEventListener("rdm-pwa-ready",()=>{$.screen==="subpage"&&$.morePage==="download"&&G()}),await Tt();const e=async()=>{try{if(await Po(),!Bu())return;if((await An()).allRuntimeGranted){hn();return}if(At()){hn(),await wa();return}setTimeout(async()=>{if(ie())return;const i=await An();if(i.notifications){hn();return}hn(),Wo({perms:i,alerts:Vn(),isNative:At(),onAllowAll:async()=>await wa(),onOpenAppSettings:()=>Ao(),onOpenInstallSettings:()=>os(),onMarkAllRead:()=>{tl(),n()},onClearAlerts:()=>{el(),n()},onOpenAlertTarget:o=>yt(o)})},1800)}catch{}};function n(){const a=document.getElementById("btnOpenAlerts");if(!a)return;const i=Zo();let o=a.querySelector(".topAlertDot");i>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),a.appendChild(o)):i===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),s=!1;er(b).catch(()=>{}),e(),_a().then(a=>{var i;(i=a==null?void 0:a.otaResult)!=null&&i.updated&&N(`Updated silently to v${a.otaResult.otaVersion||""}`),vn(!1)}).catch(()=>{}),wd(()=>{Tt().then(()=>{er(b).catch(()=>{}),ie()?s=!0:G()}).catch(()=>{});const a=Date.now();a-r<3e4||(r=a,_a().then(()=>{vn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{hr().catch(()=>{}),Tt().then(()=>{er(b).catch(()=>{}),ie()?s=!0:G()}).catch(()=>{})}),window.addEventListener("offline",()=>{ie()||G()}),window.addEventListener("rdm-sync-queue-changed",()=>{ie()||G()}),window.addEventListener("rdm-overlay-closed",()=>{s&&!ie()&&(s=!1,G(),vn(!1))}),Qd(()=>{er(b).catch(()=>{});const a=document.activeElement,i=a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT");!ie()&&!i?(s=!1,G(),vn(!1)):s=!0}),su(({role:a,playerId:i,verified:o})=>{if(o&&a==="player"&&i&&($.portalPlayerId=i,$.screen==="playerAuth")){$.portalMode="player",yt({screen:"playerPortal"},{replace:!0}),Zn();return}$.portalMode==="admin"?o&&a==="admin"?yt({screen:"admin",adminTab:"overview"},{replace:!0}):yt({screen:"portalAuth"},{replace:!0}):$.screen==="portalAuth"&&o&&a==="admin"?yt({screen:"admin",adminTab:"overview"},{replace:!0}):$.screen==="admin"&&!(o&&a==="admin")?yt({screen:"portalAuth"},{replace:!0}):$.screen==="playerPortal"&&!Be($.portalPlayerId||fe())?yt({screen:"playerAuth",playerAuthSelectedId:$.portalPlayerId||fe()||"RDM001"},{replace:!0}):G(),Zn()}),setTimeout(()=>Zn(),1200)}Eb();export{as as W};
