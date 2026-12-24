(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();const Mt={versionName:"1.3.1",versionCode:6},Ai="https://rehandominatorsmahuawan.github.io/metadata.json",jc="https://rehandominatorsmahuawan.github.io/version.json",zc="https://rehandominatorsmahuawan.github.io/ota/manifest.json",Kc=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],$o={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Pi(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call($o,n)?$o[n]:e}function Cr(t="0.0.0",e="0.0.0"){const n=o=>String(o||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),a=n(t),i=n(e),s=Math.max(a.length,i.length,3);for(let o=0;o<s;o++){const r=a[o]||0,l=i[o]||0;if(r<l)return-1;if(r>l)return 1}return 0}const Y={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:Mt.versionName,metadataUrl:Ai,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png?v=38000",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},oe={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Er={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},Ae=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,a;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=Er[t[0]])==null?void 0:n.nick)||"",bio:((a=Er[t[0]])==null?void 0:a.bio)||"",socials:[],order:e+1,_docId:t[0]}}),ta=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],ea=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function M(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},a=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,i=>n[i]||i);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(a)?a.toUpperCase():a===a.toUpperCase()&&/[A-Z]{2,}/.test(a)&&a.length>4?a.toLowerCase().replace(/\b([a-z])/g,(s,o,r,l)=>{var d;const c=((d=l.slice(r).match(/^[a-z]+/i))==null?void 0:d[0])||"";return r>0&&l[r-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):o.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,s=>s.toUpperCase()).replace(/\bSk\./gi,"SK."):a}function h(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Qt(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function dn(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function na(t,e=""){const n=String(t||"").trim();return dn(n)?e&&!dn(e)?e:Y.logoPath:n}const ms=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],xi=new Map(ms.map(t=>[t.id,t]));function bs(t){return t==="copper"||t==="leather"||t==="turf"||t==="azure"||t==="alabaster"||t==="daylight"?"crimson":t==="carbon"||t==="night"?"floodlight":xi.has(t)?t:"crimson"}function Mi(t){return xi.get(bs(t))||ms[0]}async function Yc(){return null}const Nn=new Uint8Array(512),_r=new Uint8Array(256);(()=>{let t=1;for(let e=0;e<255;e++)Nn[e]=t,_r[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)Nn[e]=Nn[e-255]})();function Ci(t,e){return t===0||e===0?0:Nn[_r[t]+_r[e]]}function Xc(t){let e=[1];for(let n=0;n<t;n++){const a=new Array(e.length+1).fill(0),i=Nn[n];for(let s=0;s<e.length;s++)a[s]^=e[s],a[s+1]^=Ci(e[s],i);e=a}return e}function Jc(t,e){const n=Xc(e),a=new Uint8Array(t.length+e);a.set(t,0);for(let i=0;i<t.length;i++){const s=a[i];if(s!==0)for(let o=0;o<n.length;o++)a[i+o]^=Ci(n[o],s)}return a.slice(t.length)}const Ei={1:{size:21,cap:17,total:26,ec:7,blocks:1,align:[]},2:{size:25,cap:32,total:44,ec:10,blocks:1,align:[6,18]},3:{size:29,cap:53,total:70,ec:15,blocks:1,align:[6,22]},4:{size:33,cap:78,total:100,ec:20,blocks:1,align:[6,26]},5:{size:37,cap:106,total:134,ec:26,blocks:1,align:[6,30]},6:{size:41,cap:134,total:172,ec:18,blocks:2,align:[6,34]}};function Qc(t){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(t));const e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n)&255);return e}function Zc(t){for(let e=1;e<=6;e++)if(t<=Ei[e].cap)return e;return 6}function td(t,e){const n=e.total-e.ec*e.blocks,a=Math.min(t.length,e.cap),i=[],s=(f,m)=>{for(let y=m-1;y>=0;y--)i.push(f>>y&1)};s(4,4),s(a,8);for(let f=0;f<a;f++)s(t[f],8);const o=n*8-i.length;for(let f=0;f<Math.min(4,Math.max(0,o));f++)i.push(0);for(;i.length%8!==0;)i.push(0);const r=[];for(let f=0;f<i.length;f+=8){let m=0;for(let y=0;y<8;y++)m=m<<1|i[f+y];r.push(m)}let l=0;for(;r.length<n;)r.push(l%2===0?236:17),l++;const c=Math.floor(n/e.blocks),d=[],u=[];for(let f=0;f<e.blocks;f++){const m=new Uint8Array(r.slice(f*c,(f+1)*c));d.push(m),u.push(Jc(m,e.ec))}const p=[];for(let f=0;f<c;f++)for(let m=0;m<e.blocks;m++)p.push(d[m][f]);for(let f=0;f<e.ec;f++)for(let m=0;m<e.blocks;m++)p.push(u[m][f]);return p}function ed(t){const e=8|t&7;let n=e<<10;const a=1335;for(let i=14;i>=10;i--)n>>i&1&&(n^=a<<i-10);return(e<<10|n)^21522}function nd(t){const e=t.size,n=Array.from({length:e},()=>new Int8Array(e).fill(-1)),a=Array.from({length:e},()=>new Uint8Array(e)),i=(r,l,c)=>{r<0||r>=e||l<0||l>=e||(n[r][l]=c?1:0,a[r][l]=1)},s=(r,l)=>{for(let c=-1;c<=7;c++)for(let d=-1;d<=7;d++){const u=r+c,p=l+d;if(u<0||u>=e||p<0||p>=e)continue;const f=c===0||c===6||d===0||d===6,m=c>=2&&c<=4&&d>=2&&d<=4,y=c>=0&&c<=6&&d>=0&&d<=6;i(u,p,y&&(f||m)?1:0)}};s(0,0),s(0,e-7),s(e-7,0);for(let r=8;r<e-8;r++){const l=r%2===0?1:0;a[6][r]||i(6,r,l),a[r][6]||i(r,6,l)}const o=t.align;for(const r of o)for(const l of o)if(!(r===6&&l===6||r===6&&l===e-7||r===e-7&&l===6))for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){const u=Math.max(Math.abs(c),Math.abs(d))===2||c===0&&d===0;i(r+c,l+d,u?1:0)}i(e-8,8,1);for(let r=0;r<9;r++)a[8][r]||(a[8][r]=1),a[r][8]||(a[r][8]=1);for(let r=0;r<8;r++)a[8][e-1-r]=1,r<7&&(a[e-1-r][8]=1);return{n:e,grid:n,reserved:a}}function ad(t,e,n){const a=t.n,i=t.grid.map(p=>Int8Array.from(p)),s=t.reserved;let o=0;const r=e.length*8,l=(p,f)=>{switch(n){case 0:return(p+f)%2===0;case 1:return p%2===0;case 2:return f%3===0;case 3:return(p+f)%3===0;case 4:return(Math.floor(p/2)+Math.floor(f/3))%2===0;case 5:return p*f%2+p*f%3===0;case 6:return(p*f%2+p*f%3)%2===0;default:return((p+f)%2+p*f%3)%2===0}};let c=!0;for(let p=a-1;p>0;p-=2){p===6&&p--;for(let f=0;f<a;f++){const m=c?a-1-f:f;for(let y=0;y<2;y++){const b=p-y;if(s[m][b])continue;let S=0;o<r&&(S=e[o>>3]>>7-(o&7)&1,o++),i[m][b]=l(m,b)?S^1:S}}c=!c}const d=ed(n),u=p=>d>>p&1;for(let p=0;p<=5;p++)i[8][p]=u(14-p);i[8][7]=u(8),i[8][8]=u(7),i[7][8]=u(6);for(let p=0;p<=5;p++)i[5-p][8]=u(p);for(let p=0;p<=7;p++)i[8][a-1-p]=u(p);for(let p=0;p<=6;p++)i[a-1-p][8]=u(14-p);return i}function rd(t){const e=t.length;let n=0;for(let a=0;a<e;a++){let i=1;for(let s=1;s<e;s++)t[a][s]===t[a][s-1]?i++:(i>=5&&(n+=3+(i-5)),i=1);i>=5&&(n+=3+(i-5))}for(let a=0;a<e;a++){let i=1;for(let s=1;s<e;s++)t[s][a]===t[s-1][a]?i++:(i>=5&&(n+=3+(i-5)),i=1);i>=5&&(n+=3+(i-5))}for(let a=0;a<e-1;a++)for(let i=0;i<e-1;i++){const s=t[a][i];s===t[a][i+1]&&s===t[a+1][i]&&s===t[a+1][i+1]&&(n+=3)}return n}function _i(t){const e=Qc(String(t||"https://rehandominatorsmahuawan.github.io/")),n=Zc(e.length),a=Ei[n],i=td(e,a),s=nd(a);let o=null,r=1/0;for(let l=0;l<8;l++){const c=ad(s,i,l),d=rd(c);d<r&&(r=d,o=c)}return o}function Ga(t,e,n,a,i,s={}){const o=_i(e),r=o.length,l=s.quietModules??2,c=r+l*2,d=i/c,u=s.fg||"#0F172A",p=s.bg||"#FFFFFF";t.save(),t.fillStyle=p,t.fillRect(n,a,i,i),t.fillStyle=u;for(let f=0;f<r;f++)for(let m=0;m<r;m++)if(o[f][m]===1){const y=n+(m+l)*d,b=a+(f+l)*d;t.fillRect(y,b,Math.ceil(d*1.02),Math.ceil(d*1.02))}t.restore()}function Ri(t,e=112,n={}){const a=_i(t),i=a.length,s=n.quietModules??2,o=i+s*2,r=n.fg||"#0F172A",l=n.bg||"#FFFFFF";let c="";for(let d=0;d<i;d++)for(let u=0;u<i;u++)a[d][u]===1&&(c+=`M${u+s},${d+s}h1v1h-1z`);return`<svg viewBox="0 0 ${o} ${o}" width="${e}" height="${e}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${o}" height="${o}" fill="${l}"/><path d="${c}" fill="${r}"/></svg>`}const At={matchTab:"commentary",commFilter:"ALL",recordsTab:"leaderboards",calYear:new Date().getFullYear(),calMonth:new Date().getMonth(),calSelected:""};function Ao(t){const e=String(t||"").trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);return e?{runs:Number(e[1])||0,wkts:e[2]!==void 0?Number(e[2]):null}:null}function Bn(t){const e=String((t==null?void 0:t.result)||(t==null?void 0:t.matchResult)||"").toLowerCase(),n=Ao(t==null?void 0:t.ourScore),a=Ao(t==null?void 0:t.oppScore);return/\b(won|win|beat|victory|champion)\b/.test(e)&&!/\b(lost|loss)\b/.test(e)?"W":/\b(lost|loss|defeat)\b/.test(e)?"L":/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(e)?"T":n&&a&&String((t==null?void 0:t.ourScore)||"").trim()&&String((t==null?void 0:t.oppScore)||"").trim()?n.runs>a.runs?"W":n.runs<a.runs?"L":"T":""}function sd(t){const e=String((t==null?void 0:t.date)||(t==null?void 0:t.matchDate)||"").trim();if(!e)return"";if(/^\d{4}-\d{2}-\d{2}/.test(e))return e.slice(0,10);const n=Date.parse(e);if(!Number.isFinite(n))return"";const a=new Date(n);return`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`}function Po(t){const e=String(t||"").trim().toUpperCase();return e==="4"?"is-four":e==="6"?"is-six":e.includes("W")&&!e.startsWith("WD")?"is-wicket":e.startsWith("WD")||e.startsWith("NB")||e.startsWith("LB")||e.startsWith("B")?"is-extra":""}function or(t,e){const n=String(t||"").trim().toUpperCase(),a=e?` by ${e}`:"";return n==="6"?["SIX! Over the boundary!",`Massive hit${a}`]:n==="4"?["FOUR! Crisp boundary!",`Raced to the rope${a}`]:n.includes("W")&&!n.startsWith("WD")?["WICKET! Breakthrough!",`Batter departs${a}`]:n.startsWith("WD")?["Wide ball",`Extra run${a}`]:n.startsWith("NB")?["No ball",`Extra run & free hit${a}`]:n==="0"||n==="•"||n==="."?["Dot ball",`Tight delivery${a}`]:/^[123]$/.test(n)?[`${n} run${n==="1"?"":"s"}`,`Rotating strike${a}`]:[`Ball: ${t||"0"}`,`Match update${a}`]}function od({state:t,parseLiveMatchState:e}){var l,c;const n=t.matches||[],a=t.players||[],i=t.honours||[],s=t.availability||[],o=n.find(d=>/live|progress|innings/i.test(String(d.status||d.matchStatus||"")))||n.find(d=>e==null?void 0:e(d))||n[0]||null;let r="";if(At.matchTab==="commentary")if(!o)r='<p class="sectionSub">No matches added yet.</p>';else{const d=e==null?void 0:e(o),u=[];if(d){(d.oh||[]).forEach((y,b)=>{const S=y.o??y.over??b+1;(Array.isArray(y.bl||y.balls)?y.bl||y.balls:[]).forEach((k,$)=>{const[A,C]=or(k,y.b||y.bowler||"");u.push({over:`${Math.max(0,Number(S)-1)}.${$+1}`,tok:String(k),t:A,s:C})})});const m=Math.floor((((c=(l=d.s)==null?void 0:l[d.bat])==null?void 0:c.b)||0)/6);(d.co||[]).forEach((y,b)=>{const[S,w]=or(y,d.bwl||"");u.push({over:`${m}.${b+1}`,tok:String(y),t:S,s:w})}),!u.length&&Array.isArray(d.rb)&&d.rb.forEach((y,b)=>{const[S,w]=or(y,d.bwl||"");u.push({over:`#${b+1}`,tok:String(y),t:S,s:w})})}const p=u.reverse().filter(m=>{const y=m.tok.toUpperCase();return At.commFilter==="BOUNDARY"?y==="4"||y==="6":At.commFilter==="WICKET"?y.includes("W")&&!y.startsWith("WD"):!0}),f=d?((d.rb&&d.rb.length?d.rb:d.co)||[]).slice(-10):[];r=`
        <div class="suiteSubHead">
          <div>
            <strong>RDM vs ${h(o.opponent||"Opponent")}</strong>
            <span>${h(o.ourScore||"0/0")} vs ${h(o.oppScore||"0/0")}</span>
          </div>
          <div class="filterRow filterRowAuto" style="margin:0;">
            ${[["ALL","All"],["BOUNDARY","4s/6s"],["WICKET","Wkts"]].map(([m,y])=>`<button type="button" class="segTab ${At.commFilter===m?"active":""}" data-suite-comm="${m}">${y}</button>`).join("")}
          </div>
        </div>
        ${f.length?`<div class="suiteBalls">${f.map(m=>`<span class="suiteBallPill ${Po(m)}">${h(m)}</span>`).join("")}</div>`:""}
        <div class="suiteCommList">
          ${p.length?p.slice(0,32).map(m=>`
            <div class="suiteCommRow">
              <span class="suiteCommOver num">${h(m.over)}</span>
              <span class="suiteBallPill ${Po(m.tok)}">${h(m.tok)}</span>
              <div class="suiteCommCopy"><strong>${h(m.t)}</strong><span>${h(m.s)}</span></div>
            </div>
          `).join(""):'<p class="sectionSub">Use Live Match Scorer to stream ball-by-ball commentary here.</p>'}
        </div>
      `}else if(At.matchTab==="poll"){const d={in:[],out:[],pending:[]};a.forEach(S=>{const w=s.find($=>String($.playerId||"").toUpperCase()===String(S.id||"").toUpperCase()),k=String((w==null?void 0:w.status)||"").toUpperCase();k==="AVAILABLE"||k==="IN"||k==="YES"?d.in.push(S):k==="UNAVAILABLE"||k==="OUT"||k==="NO"?d.out.push(S):d.pending.push(S)});const u=Math.max(1,a.length),p=n.find(S=>!Bn(S))||o,f=(p==null?void 0:p.opponent)||"Next Match",m=(p==null?void 0:p.date)||"Date TBA",y=d.pending.map(S=>S.name).join(", "),b=encodeURIComponent(`Assalamu Alaikum Team RDM! Confirm availability for vs ${f} (${m}).
In: ${d.in.length} | Out: ${d.out.length} | Pending: ${d.pending.length}${y?`
Waiting: ${y}`:""}`);r=`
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
      <div class="suiteChipWrap">${d.pending.length?d.pending.map(S=>`<span class="suiteChip pending">${h(S.name)}</span>`).join(""):'<span class="suiteChip in">All players responded!</span>'}</div>
      <a class="btnPrimary btnSm" href="https://wa.me/?text=${b}" target="_blank" rel="noopener" style="width:100%;justify-content:center;display:inline-flex;margin-top:8px;">Send WhatsApp Poll Reminder</a>
    `}else if(At.matchTab==="calendar"){const d=At.calYear,u=At.calMonth,p=new Date(d,u,1).toLocaleDateString("en-IN",{month:"long",year:"numeric"}),f=new Date(d,u,1).getDay(),m=new Date(d,u+1,0).getDate(),y=new Map;n.forEach(w=>{const k=sd(w);k&&(y.has(k)||y.set(k,[]),y.get(k).push(w))});let b=["S","M","T","W","T","F","S"].map(w=>`<div class="suiteCalHead">${w}</div>`).join("");for(let w=0;w<f;w++)b+='<div class="suiteCalCell empty"></div>';for(let w=1;w<=m;w++){const k=`${d}-${String(u+1).padStart(2,"0")}-${String(w).padStart(2,"0")}`,A=(y.get(k)||[]).length>0;b+=`<button type="button" class="suiteCalCell ${A?"has-match":""} ${At.calSelected===k?"selected":""}" data-suite-day="${k}"><span>${w}</span>${A?'<i class="suiteCalDot"></i>':""}</button>`}const S=At.calSelected?y.get(At.calSelected)||[]:n.filter(w=>!Bn(w)).slice(0,3);r=`
      <div class="suiteCalNav">
        <button type="button" class="btnSecondary btnSm" data-suite-cal="-1">‹</button>
        <strong>${h(p)}</strong>
        <button type="button" class="btnSecondary btnSm" data-suite-cal="1">›</button>
      </div>
      <div class="suiteCalGrid">${b}</div>
      <div style="margin-top:10px;">
        ${S.length?S.map(w=>`
          <div class="listRowItem">
            <div><strong style="font-size:0.86rem;">RDM vs ${h(w.opponent||"Opponent")}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${h(w.date||"TBA")}${w.venue?" · "+h(w.venue):""}</span></div>
            <span class="tagChip">${Bn(w)?"Done":"Match"}</span>
          </div>
        `).join(""):'<p class="sectionSub">No fixtures on this date.</p>'}
      </div>
    `}else{const d=n.filter(p=>String(p.potm||"").trim()).slice(0,4),u=i.slice(0,4);r=`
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
        ${[["commentary","Commentary"],["poll","Availability"],["calendar","Calendar"],["posters","Posters"]].map(([d,u])=>`<button type="button" class="segTab ${At.matchTab===d?"active":""}" data-suite-mtab="${d}">${u}</button>`).join("")}
      </div>
      ${r}
    </article>
  `}function id({state:t}){const e=t.players||[],n=t.stats||[],a=t.matches||[];let i="";if(At.recordsTab==="leaderboards"){const s=e.map(r=>{const l=n.find(y=>String(y.playerId||"").toUpperCase()===String(r.id||"").toUpperCase())||{},c=Number(l.runs||0),d=Number(l.balls||l.ballsFaced||0),u=Number(l.wickets||0),p=Number(l.sixes||0),f=String(r.name||"").trim().toUpperCase(),m=a.filter(y=>String(y.potm||"").trim().toUpperCase()===f||String(y.potm||"").trim().toUpperCase()===String(r.id||"").toUpperCase()).length;return{name:r.name,runs:c,wkts:u,sixes:p,sr:d>0?c*100/d:0,motm:m}}),o=(r,l,c)=>`
      <div class="suiteBoardCard" style="margin-bottom:8px;">
        <h4>${h(r)}</h4>
        ${l.length?l.map((d,u)=>`<div class="suiteLeaderRow"><span>${u+1}. ${h(d.name)}</span><strong class="num">${h(c(d))}</strong></div>`).join(""):'<p class="sectionSub">No data yet</p>'}
      </div>
    `;i=o("Orange Cap · Top Runs",s.filter(r=>r.runs>0).sort((r,l)=>l.runs-r.runs).slice(0,5),r=>`${r.runs} R`)+o("Purple Cap · Top Wickets",s.filter(r=>r.wkts>0).sort((r,l)=>l.wkts-r.wkts).slice(0,5),r=>`${r.wkts} W`)+o("Most Sixes",s.filter(r=>r.sixes>0).sort((r,l)=>l.sixes-r.sixes).slice(0,5),r=>`${r.sixes} × 6`)+o("MOTM Leaders",s.filter(r=>r.motm>0).sort((r,l)=>l.motm-r.motm).slice(0,5),r=>`${r.motm} ★`)}else if(At.recordsTab==="h2h"){const s=new Map;a.forEach(r=>{const l=String(r.opponent||"").trim();if(!l)return;const c=l.toUpperCase();s.has(c)||s.set(c,{opp:l,p:0,w:0,l:0,t:0});const d=s.get(c),u=Bn(r);d.p++,u==="W"?d.w++:u==="L"?d.l++:u==="T"&&d.t++});const o=Array.from(s.values()).sort((r,l)=>l.p-r.p);i=o.length?o.map(r=>{const l=r.w+r.l+r.t?Math.round(r.w/(r.w+r.l+r.t)*100):0;return`<div class="listRowItem"><div><strong style="font-size:0.88rem;">vs ${h(r.opp)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${r.p}P · ${r.w}W · ${r.l}L</span></div><span class="tagChip num">${l}%</span></div>`}).join(""):'<p class="sectionSub">No opponent history yet.</p>'}else{const s=new Map,o=l=>{const c=l.toUpperCase();return s.has(c)||s.set(c,{name:l,p:0,w:0,l:0,t:0,pts:0}),s.get(c)};a.forEach(l=>{const c=Bn(l);if(!c)return;const d=o("Rehan Dominators"),u=o(String(l.opponent||"Opponent").trim());d.p++,u.p++,c==="W"?(d.w++,d.pts+=2,u.l++):c==="L"?(d.l++,u.w++,u.pts+=2):(d.t++,u.t++,d.pts++,u.pts++)});const r=Array.from(s.values()).sort((l,c)=>c.pts-l.pts||c.w-l.w);i=r.length?r.map((l,c)=>`<div class="listRowItem"><div><strong style="font-size:0.88rem;">${c+1}. ${h(l.name)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${l.p}P · ${l.w}W · ${l.l}L · ${l.t}T</span></div><span class="tagChip num">${l.pts} pts</span></div>`).join(""):'<p class="sectionSub">Completed matches build the points table automatically.</p>'}return`
    <article class="surfaceCard suiteCard" style="margin-top:12px;">
      <span class="sectionKicker">Season Analytics</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Leaderboards, Head-to-Head &amp; Points</h3>
      <div class="filterRow filterRowAuto" style="margin-bottom:12px;">
        ${[["leaderboards","Leaders"],["h2h","H2H"],["points","Points"]].map(([s,o])=>`<button type="button" class="segTab ${At.recordsTab===s?"active":""}" data-suite-rtab="${s}">${o}</button>`).join("")}
      </div>
      ${i}
    </article>
  `}async function xo({kicker:t,title:e,subtitle:n,highlight:a,logoPath:i,fileName:s,showToast:o}){const r=document.createElement("canvas");r.width=1080,r.height=1350;const l=r.getContext("2d"),c=l.createLinearGradient(0,0,1080,1350);c.addColorStop(0,"#090D16"),c.addColorStop(.55,"#1B0E17"),c.addColorStop(1,"#4A0D18"),l.fillStyle=c,l.fillRect(0,0,1080,1350),l.strokeStyle="rgba(251, 191, 36, 0.55)",l.lineWidth=6,l.strokeRect(44,44,992,1262),await new Promise(f=>{const m=new Image;m.crossOrigin="anonymous",m.onload=()=>{l.drawImage(m,390,104,300,300),f()},m.onerror=f,m.src=i||"assets/rdm-logo.png"}),l.textAlign="center",l.fillStyle="#FBBF24",l.font='700 30px "Outfit", sans-serif',l.fillText(String(t).toUpperCase(),540,470),l.fillStyle="#FFFFFF",l.font='800 66px "Outfit", sans-serif',l.fillText(String(e).slice(0,26),540,580),l.fillStyle="#FCA5A5",l.font='700 34px "Plus Jakarta Sans", sans-serif',l.fillText(String(n).slice(0,40),540,650),l.fillStyle="rgba(255,255,255,0.1)",l.fillRect(140,720,800,150),l.fillStyle="#FFFFFF",l.font='700 36px "Plus Jakarta Sans", sans-serif',l.fillText(String(a).slice(0,38),540,806);try{l.fillStyle="#FFFFFF",l.fillRect(468,1020,144,144),Ga(l,"https://rehandominatorsmahuawan.github.io/",478,1030,124,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}l.fillStyle="#E2E8F0",l.font='700 24px "Plus Jakarta Sans", sans-serif',l.fillText("REHAN DOMINATORS MAHUAWAN",540,1218);const d=await new Promise(f=>{try{r.toBlob(f,"image/png")}catch{f(null)}});if(d&&typeof File=="function"&&navigator.share&&navigator.canShare)try{const f=new File([d],s,{type:"image/png"});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:e}),o==null||o("Poster shared!");return}}catch(f){if((f==null?void 0:f.name)==="AbortError")return}const u=d?URL.createObjectURL(d):r.toDataURL("image/png"),p=document.createElement("a");p.href=u,p.download=s,document.body.appendChild(p),p.click(),p.remove(),d&&setTimeout(()=>URL.revokeObjectURL(u),5e3),o==null||o("Poster saved!")}function ld({state:t,logoPath:e,showToast:n,rerender:a}){document.querySelectorAll("[data-suite-mtab]").forEach(i=>i.addEventListener("click",()=>{At.matchTab=i.dataset.suiteMtab,a()})),document.querySelectorAll("[data-suite-comm]").forEach(i=>i.addEventListener("click",()=>{At.commFilter=i.dataset.suiteComm,a()})),document.querySelectorAll("[data-suite-rtab]").forEach(i=>i.addEventListener("click",()=>{At.recordsTab=i.dataset.suiteRtab,a()})),document.querySelectorAll("[data-suite-cal]").forEach(i=>i.addEventListener("click",()=>{At.calMonth+=Number(i.dataset.suiteCal||0),At.calMonth<0&&(At.calMonth=11,At.calYear--),At.calMonth>11&&(At.calMonth=0,At.calYear++),a()})),document.querySelectorAll("[data-suite-day]").forEach(i=>i.addEventListener("click",()=>{const s=i.dataset.suiteDay;At.calSelected=At.calSelected===s?"":s,a()})),document.querySelectorAll("[data-suite-motm]").forEach(i=>i.addEventListener("click",()=>{const s=(t.matches||[]).filter(o=>String(o.potm||"").trim())[Number(i.dataset.suiteMotm)];s&&xo({kicker:"Player of the Match",title:s.potm,subtitle:`RDM vs ${s.opponent||"Opponent"}`,highlight:s.result||`${s.ourScore||"—"} vs ${s.oppScore||"—"}`,logoPath:e,fileName:`RDM-MOTM-${String(s.potm).replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})})),document.querySelectorAll("[data-suite-champ]").forEach(i=>i.addEventListener("click",()=>{const s=(t.honours||[])[Number(i.dataset.suiteChamp)];s&&xo({kicker:"Champions · Official Honour",title:s.title||s.tournament||"Champions",subtitle:`Season ${s.year||""}`,highlight:s.detail||"Trophy Winners",logoPath:e,fileName:`RDM-Champion-${String(s.year||"Poster").replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})}))}/*! Capacitor: https://capacitorjs.com/ - MIT License */var mn;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(mn||(mn={}));class ir extends Error{constructor(e,n,a){super(e),this.message=e,this.code=n,this.data=a}}const cd=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},dd=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},a=n.Plugins=n.Plugins||{},i=()=>e!==null?e.name:cd(t),s=()=>i()!=="web",o=u=>{const p=c.get(u);return!!(p!=null&&p.platforms.has(i())||r(u))},r=u=>{var p;return(p=n.PluginHeaders)===null||p===void 0?void 0:p.find(f=>f.name===u)},l=u=>t.console.error(u),c=new Map,d=(u,p={})=>{const f=c.get(u);if(f)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),f.proxy;const m=i(),y=r(u);let b;const S=async()=>(!b&&m in p?b=typeof p[m]=="function"?b=await p[m]():b=p[m]:e!==null&&!b&&"web"in p&&(b=typeof p.web=="function"?b=await p.web():b=p.web),b),w=(E,T)=>{var O,W;if(y){const _=y==null?void 0:y.methods.find(F=>T===F.name);if(_)return _.rtype==="promise"?F=>n.nativePromise(u,T.toString(),F):(F,tt)=>n.nativeCallback(u,T.toString(),F,tt);if(E)return(O=E[T])===null||O===void 0?void 0:O.bind(E)}else{if(E)return(W=E[T])===null||W===void 0?void 0:W.bind(E);throw new ir(`"${u}" plugin is not implemented on ${m}`,mn.Unimplemented)}},k=E=>{let T;const O=(...W)=>{const _=S().then(F=>{const tt=w(F,E);if(tt){const L=tt(...W);return T=L==null?void 0:L.remove,L}else throw new ir(`"${u}.${E}()" is not implemented on ${m}`,mn.Unimplemented)});return E==="addListener"&&(_.remove=async()=>T()),_};return O.toString=()=>`${E.toString()}() { [capacitor code] }`,Object.defineProperty(O,"name",{value:E,writable:!1,configurable:!1}),O},$=k("addListener"),A=k("removeListener"),C=(E,T)=>{const O=$({eventName:E},T).then(F=>F),W=async()=>{const F=await O;await A({eventName:E,callbackId:F})},_=new Promise(F=>O.then(()=>F({remove:W})));return _.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await W()},_},H=new Proxy({},{get(E,T){switch(T){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return y?C:$;case"removeListener":return A;default:return k(T)}}});return a[u]=H,c.set(u,{name:u,proxy:H,platforms:new Set([...Object.keys(p),...y?[m]:[]])}),H};return n.convertFileSrc||(n.convertFileSrc=u=>u),n.getPlatform=i,n.handleError=l,n.isNativePlatform=s,n.isPluginAvailable=o,n.registerPlugin=d,n.Exception=ir,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},ud=t=>t.Capacitor=dd(t),Vt=ud(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),_e=Vt.registerPlugin;class gs{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let a=!1;this.listeners[e]||(this.listeners[e]=[],a=!0),this.listeners[e].push(n);const s=this.windowListeners[e];s&&!s.registered&&this.addWindowListener(s),a&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,n);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,a){const i=this.listeners[e];if(!i){if(a){let s=this.retainedEventArguments[e];s||(s=[]),s.push(n),this.retainedEventArguments[e]=s}return}i.forEach(s=>s(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:a=>{this.notifyListeners(n,a)}}}unimplemented(e="not implemented"){return new Vt.Exception(e,mn.Unimplemented)}unavailable(e="not available"){return new Vt.Exception(e,mn.Unavailable)}async removeListener(e,n){const a=this.listeners[e];if(!a)return;const i=a.indexOf(n);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(a=>{this.notifyListeners(e,a)}))}}const Mo=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Co=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class pd extends gs{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(a=>{if(a.length<=0)return;let[i,s]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Co(i).trim(),s=Co(s).trim(),n[i]=s}),n}async setCookie(e){try{const n=Mo(e.key),a=Mo(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",s=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${a||""}${i}; path=${s}; ${o};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}_e("CapacitorCookies",{web:()=>new pd});const fd=async t=>new Promise((e,n)=>{const a=new FileReader;a.onload=()=>{const i=a.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>n(i),a.readAsDataURL(t)}),hd=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(i=>i.toLocaleLowerCase()).reduce((i,s,o)=>(i[s]=t[e[o]],i),{})},md=(t,e=!0)=>t?Object.entries(t).reduce((a,i)=>{const[s,o]=i;let r,l;return Array.isArray(o)?(l="",o.forEach(c=>{r=e?encodeURIComponent(c):c,l+=`${s}=${r}&`}),l.slice(0,-1)):(r=e?encodeURIComponent(o):o,l=`${s}=${r}`),`${a}&${l}`},"").substr(1):null,bd=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),i=hd(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(i.includes("application/x-www-form-urlencoded")){const s=new URLSearchParams;for(const[o,r]of Object.entries(t.data||{}))s.set(o,r);n.body=s.toString()}else if(i.includes("multipart/form-data")||t.data instanceof FormData){const s=new FormData;if(t.data instanceof FormData)t.data.forEach((r,l)=>{s.append(l,r)});else for(const r of Object.keys(t.data))s.append(r,t.data[r]);n.body=s;const o=new Headers(n.headers);o.delete("content-type"),n.headers=o}else(i.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class gd extends gs{async request(e){const n=bd(e,e.webFetchExtra),a=md(e.params,e.shouldEncodeUrlParams),i=a?`${e.url}?${a}`:e.url,s=await fetch(i,n),o=s.headers.get("content-type")||"";let{responseType:r="text"}=s.ok?e:{};o.includes("application/json")&&(r="json");let l,c;switch(r){case"arraybuffer":case"blob":c=await s.blob(),l=await fd(c);break;case"json":l=await s.json();break;case"document":case"text":default:l=await s.text()}const d={};return s.headers.forEach((u,p)=>{d[p]=u}),{data:l,headers:d,status:s.status,url:s.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}_e("CapacitorHttp",{web:()=>new gd});var Eo;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Eo||(Eo={}));var _o;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(_o||(_o={}));class yd extends gs{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}_e("SystemBars",{web:()=>new yd});const vd="modulepreload",Sd=function(t,e){return new URL(t,e).href},Ro={},ys=function(e,n,a){let i=Promise.resolve();if(n&&n.length>0){let o=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const r=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=o(n.map(d=>{if(d=Sd(d,a),d in Ro)return;Ro[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(!!a)for(let y=r.length-1;y>=0;y--){const b=r[y];if(b.href===d&&(!u||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${p}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":vd,u||(m.as="script"),m.crossOrigin="",m.href=d,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((y,b)=>{m.addEventListener("load",y),m.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return i.then(o=>{for(const r of o||[])r.status==="rejected"&&s(r.reason);return e().catch(s)})},vs=_e("App",{web:()=>ys(()=>import("./web-DQMRSsvp.js"),[],import.meta.url).then(t=>new t.AppWeb)});var wa;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(wa||(wa={}));var To;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(To||(To={}));const lr=_e("StatusBar"),wd=_e("SplashScreen",{web:()=>ys(()=>import("./web-SfpU5Het.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var Lo;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Lo||(Lo={}));var No;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(No||(No={}));const Bo=_e("Keyboard"),Ti=_e("Browser",{web:()=>ys(()=>import("./web-DPL5UGAH.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),kt=Vt.isNativePlatform()?_e("RdmUpdater"):null;let Io=!1,on=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),on=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function Et(){return Vt.isNativePlatform()&&Vt.getPlatform()==="android"}function Ye(){return Vt.isNativePlatform()}function kd(){return!Vt.isNativePlatform()&&!!on}async function $d(){if(!on)return!1;try{await on.prompt();const t=await on.userChoice;if((t==null?void 0:t.outcome)==="accepted")return on=null,!0}catch{}return!1}async function Li(t="crimson"){const e=Mi(t),n=e.statusBg||"#F5F5F7",a=document.getElementById("rdmThemeMeta");if(a&&(a.content=n),!!Vt.isNativePlatform())try{await lr.setOverlaysWebView({overlay:!1}),await lr.setBackgroundColor({color:n}),await lr.setStyle({style:e.dark?wa.Dark:wa.Light})}catch{}}async function Ad(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await Li(e),Vt.isNativePlatform()){try{Bo.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),Bo.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!Io&&typeof t=="function"){Io=!0;try{vs.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function ca(){if(Vt.isNativePlatform())try{await wd.hide({fadeOutDuration:220})}catch{}}async function Pd(){if(Vt.isNativePlatform())try{await vs.exitApp()}catch{}}async function bn(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Vt.isNativePlatform())try{return await Ti.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Ni(){if(!Et()||!kt)return null;try{return await kt.getVersionInfo()}catch{return null}}async function xd(){if(!Et()||!kt)return!1;try{const t=await kt.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function Ss(){if(!Et()||!kt)return!1;try{const t=await kt.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Md(t){if(!Et()||!kt)return{updated:!1};try{return await kt.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Cd(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!Et()||!kt)throw new Error("Native APK updater is only available inside the Android app.");return await kt.downloadAndInstallApk({url:e})}function Ed(t){if(!Et()||!kt||typeof t!="function")return()=>{};let e=null,n=!1;try{const a=kt.addListener("apkDownloadProgress",i=>{n||t(i||{})});Promise.resolve(a).then(i=>{var s;if(n)try{(s=i==null?void 0:i.remove)==null||s.call(i)}catch{}else e=i}).catch(()=>{})}catch{}return()=>{var a;n=!0;try{(a=e==null?void 0:e.remove)==null||a.call(e)}catch{}}}function _d(t){if(!Vt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const a=vs.addListener("appStateChange",({isActive:i})=>{i&&!n&&t()});Promise.resolve(a).then(i=>{var s;if(n)try{(s=i==null?void 0:i.remove)==null||s.call(i)}catch{}else e=i}).catch(()=>{})}catch{}return()=>{var a;n=!0;try{(a=e==null?void 0:e.remove)==null||a.call(e)}catch{}}}async function Bi(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Et()&&kt)return await kt.downloadAndInstallApk({url:e});if(Vt.isNativePlatform())try{return await Ti.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Rd(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function Td(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const a=/^data:([^;]+);base64/i.exec(n[0]),i=a?a[1]:e,s=atob(n[1]),o=new Uint8Array(s.length);for(let r=0;r<s.length;r++)o[r]=s.charCodeAt(r);return new Blob([o],{type:i})}catch{return null}}async function Ii({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png",playerId:a=""}){var d;const i=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),s=t||(e?await Rd(e):""),o=e||(s?Td(s):null);if(Et()&&kt&&s)try{const u=await kt.saveImageToGallery({dataUrl:s,fileName:i});if(u!=null&&u.saved)return{ok:!0,method:u.shared?"share":"gallery",fileName:u.fileName||i}}catch{}if(typeof window<"u"&&((d=window.RdmAndroidBridge)!=null&&d.saveImageToGallery)&&s)try{if(window.RdmAndroidBridge.saveImageToGallery(s,i))return{ok:!0,method:"gallery",fileName:i}}catch{}if(o&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const u=new File([o],i,{type:o.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[u]}))return await navigator.share({files:[u],title:i,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:i}}catch(u){if(u&&u.name==="AbortError")return{ok:!1,method:"cancelled",fileName:i}}if(Vt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:s,blob:o,fileName:i,playerId:String(a||"").trim()};let r=s||"",l=!1;if(o&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(r=URL.createObjectURL(o),l=!0),!r)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=r,c.download=i,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(r)}catch{}},1e4),{ok:!0,method:"downloads",fileName:i}}async function On(){if(Et()&&kt)try{const e=await kt.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function Rr(){if(Et()&&kt)try{return await kt.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await On()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await On()}async function Di(){if(Et()&&kt)try{const t=await kt.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function Ld({title:t,body:e,tag:n="updates",id:a}){var o;const i=String(t||"Rehan Dominators Mahuawan"),s=String(e||"New update available in RDM Official.");if(Et()&&kt)try{const r=await kt.showNotification({title:i,body:s,tag:n,id:Number(a)||Math.floor(Date.now()%1e5)});if(r!=null&&r.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((o=navigator.serviceWorker)!=null&&o.ready){const r=await navigator.serviceWorker.ready;if(r!=null&&r.showNotification)return await r.showNotification(i,{body:s,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(i,{body:s,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function Oi(){if(!Et()||!kt)return!1;try{const t=await kt.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}async function Nd(){if(!Et()||!kt)return!1;try{const t=await kt.getBiometricStatus();return!!(t!=null&&t.available)}catch{return!1}}async function Bd({title:t="Unlock RDM Profile Editing",subtitle:e="Verify with fingerprint, face, or device lock"}={}){if(!Et()||!kt)throw new Error("Biometric unlock requires the native Android APK.");const n=await kt.authenticateBiometric({title:t,subtitle:e});return!!(n!=null&&n.verified)}const Fn=Ai;function Tr(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function Un(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function Id(t,e){const n=String(t||"").trim()||"0.0.0",a=Un(e);return`rdm-dismiss-update-${n}-${a}`}function Dd(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),a=Un(n),i=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),s=String(i||"").trim();if(!a&&!s)return null;const o=String(e.versionName||Mt.versionName).trim(),r=Un(e.versionCode)||Mt.versionCode;return{versionCode:a||r,versionName:s||o,apkDownloadUrl:Tr(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||Y.apkDownloadUrl),apkReleasesUrl:Tr(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||Y.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function Od({metadataUrl:t=Fn,isNative:e=Ye(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:a=typeof window<"u"?window.location.hostname:"",cacheBust:i=Date.now()}={}){const s=Tr(t,Fn),o=c=>`${c}${c.includes("?")?"&":"?"}t=${i}`,r=[];return!(e||/^capacitor:/i.test(n)||a==="localhost"&&!n.startsWith("http:")||e&&a==="localhost")&&/^https?:$/i.test(n)&&r.push(o("./metadata.json")),r.push(o(s)),[...new Set(r)]}async function Fi({metadataUrl:t=Fn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:a=Ye(),fallback:i=Mt}={}){if(typeof e!="function")return null;const s=Od({metadataUrl:t,isNative:a}),o=typeof AbortController<"u"?new AbortController:null,r=o?setTimeout(()=>o.abort(),n):null;try{for(const l of s)try{const c=await e(l,{cache:"no-store",signal:o==null?void 0:o.signal});if(!c||!c.ok)continue;const d=await c.json(),u=Dd(d,i);if(u)return{...u,fetchedFrom:l.split("?")[0]}}catch{}}finally{r&&clearTimeout(r)}return null}function Ui({installedVersionCode:t=Mt.versionCode,installedVersionName:e=Mt.versionName,remoteVersionCode:n=0,remoteVersionName:a=""}={}){const i=Number(t)||0,s=Number(n)||0;if(s>0&&i>0){if(s>i)return!0;if(s<i)return!1}return a&&e?Cr(e,a)<0:!1}async function Fd({metadataUrl:t=Fn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:a=Ni,installedFallback:i=Mt,isNative:s=Ye()}={}){const o=await Promise.resolve().then(()=>typeof a=="function"?a():null).catch(()=>null),r=Un(o==null?void 0:o.versionCode)||Un(i==null?void 0:i.versionCode)||Mt.versionCode,l=String((o==null?void 0:o.versionName)||(i==null?void 0:i.versionName)||Mt.versionName).trim(),c=await Fi({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:s,fallback:{versionCode:r,versionName:l,apkDownloadUrl:Y.apkDownloadUrl,apkReleasesUrl:Y.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Ui({installedVersionCode:r,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:r,installedVersionName:l,currentCode:r,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(o==null?void 0:o.otaBuild)||0,otaVersion:String((o==null?void 0:o.otaVersion)||""),canInstallPackages:!!(o!=null&&o.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Fn}:{ok:!1,hasUpdate:!1,installedVersionCode:r,installedVersionName:l,currentCode:r,currentVersion:l,latestVersionCode:r,latestVersionName:l,latestCode:r,latestVersion:l,apkUrl:Y.apkDownloadUrl,releasesUrl:Y.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(o==null?void 0:o.otaBuild)||0,otaVersion:String((o==null?void 0:o.otaVersion)||""),canInstallPackages:!!(o!=null&&o.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Ud(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=Id(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),a=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(a)==="1"}catch{return!1}}async function qd({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:a=typeof sessionStorage<"u"?sessionStorage:null,...i}={}){const s=t||await Fd(i);return!s||!s.hasUpdate?{prompted:!1,result:s}:!e&&!s.forceUpdate&&Ud(s,a)?{prompted:!1,dismissed:!0,result:s}:typeof n=="function"?(await n(s),{prompted:!0,result:s}):{prompted:!1,result:s}}const ja="rdm_apk_player_edit_pin_v1_",ka="rdm_apk_player_pin_attempts_v1_",ws=900*1e3,Do=5,Oo=60*1e3,De=new Map;function le(t){return String(t||"").trim().toUpperCase()}function $a(t){return String(t??"").replace(/\D+/g,"").slice(0,4)}function za(t){return/^\d{4}$/.test(String(t??""))}function Hd(t){function e(u,p){return u>>>p|u<<32-p}const n=Math.pow,a=n(2,32);let i="";const s=[],o=t.length*8,r=[],l=[];let c=0;const d={};for(let u=2;c<64;u++)if(!d[u]){for(let p=0;p<313;p+=u)d[p]=u;r[c]=n(u,.5)*a|0,l[c++]=n(u,1/3)*a|0}for(t+="";t.length%64-56;)t+="\0";for(let u=0;u<t.length;u++){const p=t.charCodeAt(u);s[u>>2]|=p<<(3-u)%4*8}s[s.length]=o/a|0,s[s.length]=o;for(let u=0;u<s.length;){const p=s.slice(u,u+=16),f=r.slice(0);for(let m=0;m<64;m++){const y=p[m-15],b=p[m-2],S=r[0],w=r[4],k=r[7]+(e(w,6)^e(w,11)^e(w,25))+(w&r[5]^~w&r[6])+l[m]+(p[m]=m<16?p[m]:p[m-16]+(e(y,7)^e(y,18)^y>>>3)+p[m-7]+(e(b,17)^e(b,19)^b>>>10)|0),$=(e(S,2)^e(S,13)^e(S,22))+(S&r[1]^S&r[2]^r[1]&r[2]);r[7]=r[6],r[6]=r[5],r[5]=r[4],r[4]=r[3]+k|0,r[3]=r[2],r[2]=r[1],r[1]=r[0],r[0]=k+$|0}for(let m=0;m<8;m++)r[m]=r[m]+f[m]|0}for(let u=0;u<8;u++)for(let p=3;p+1;p--){const f=r[u]>>p*8&255;i+=(f<16?0:"")+f.toString(16)}return i}async function Wd(t){var a,i;const e=String(t??"");try{if((i=(a=globalThis.crypto)==null?void 0:a.subtle)!=null&&i.digest){const s=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(s),o=>o.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return Hd(n)}function Vd(t=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const a=new Uint8Array(t);return globalThis.crypto.getRandomValues(a),Array.from(a,i=>i.toString(16).padStart(2,"0")).join("")}}catch{}let e="";for(let a=0;a<t;a++)e+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return e}function qn(t){const e=le(t);if(!e)return null;try{const n=localStorage.getItem(ja+e);if(!n)return null;const a=JSON.parse(n);if(a&&typeof a.salt=="string"&&typeof a.hash=="string"&&a.hash.length===64)return a}catch{}return null}function qi(t){const e=le(t);if(!e)return{count:0,lockUntil:0};try{const n=localStorage.getItem(ka+e);if(n){const a=JSON.parse(n);return{count:Number(a==null?void 0:a.count)||0,lockUntil:Number(a==null?void 0:a.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function un(t,e,n){const a=le(t);if(a)try{e<=0&&n<=0?localStorage.removeItem(ka+a):localStorage.setItem(ka+a,JSON.stringify({count:e,lockUntil:n}))}catch{}}async function Hi(t,e,n){const a=le(t);return Wd(`rdm-edit-pin-v1:${a}:${e}:${n}`)}function ks(t){return!!qn(t)}function $s(t){const e=le(t);if(!e)return!1;if(!ks(e))return!0;const n=De.get(e);return n?Date.now()>n.expiresAt?(De.delete(e),!1):!0:!1}function Gd(t){const e=le(t);return e?ks(e)&&!$s(e):!1}function jd(t){const e=le(t);e&&De.delete(e)}function Wi(){De.clear()}function Lr(t){const n=qi(t).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}function zd(t,e){const n=String(t||"").trim(),a=String(e||"").trim();return!n||a.length!==64?"":`epin1:${n}:${a}`}function Kd(t){const e=String(t||"").trim();if(!e.startsWith("epin1:"))return null;const n=e.split(":");if(n.length!==3)return null;const a=n[1],i=n[2];return!a||!/^[a-f0-9]{64}$/i.test(i)?null:{v:1,salt:a,hash:i.toLowerCase(),cloudSync:!0}}function Yd(t){const e=qn(t);return e?e.cloudSync!==!1:!0}function Xd(t,e){const n=le(t);if(!n||e===void 0||e===null)return;const a=String(e).trim();if(a.startsWith("epin1:")){const i=Kd(a);if(!i)return;const s=qn(n);if(!s||s.hash!==i.hash||s.salt!==i.salt)try{localStorage.setItem(ja+n,JSON.stringify({v:1,salt:i.salt,hash:i.hash,cloudSync:!0,updatedMs:Date.now()})),un(n,0,0)}catch{}}else if(a===""){const i=qn(n);i&&i.cloudSync===!0&&Vi(n)}}function Jd(t){const e=le(t);return e?(un(e,0,0),De.set(e,{expiresAt:Date.now()+ws}),!0):!1}async function Qd(t,e,{cloudSync:n=!0}={}){const a=le(t),i=String(e??"").trim();if(!a)throw new Error("PLAYER_ID_REQUIRED");if(!za(i))throw new Error("INVALID_PIN_FORMAT");const s=Vd(16),o=await Hi(a,s,i);return localStorage.setItem(ja+a,JSON.stringify({v:1,salt:s,hash:o,cloudSync:!!n,updatedMs:Date.now()})),un(a,0,0),De.set(a,{expiresAt:Date.now()+ws}),n?zd(s,o):""}function Vi(t){const e=le(t);if(e){try{localStorage.removeItem(ja+e),localStorage.removeItem(ka+e)}catch{}De.delete(e)}}async function Zd(t,e){const n=le(t),a=qn(n);if(!a)return{ok:!0,skipped:!0};const i=Lr(n);if(i>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:i};const s=String(e??"").trim();if(!za(s))return{ok:!1,code:"INVALID_FORMAT"};if(await Hi(n,a.salt,s)===a.hash)return un(n,0,0),De.set(n,{expiresAt:Date.now()+ws}),{ok:!0};const r=qi(n),l=r.lockUntil>0&&Date.now()>=r.lockUntil?1:r.count+1;if(l>=Do){const c=Date.now()+Oo;return un(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(Oo/1e3)}}return un(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,Do-l)}}const tu="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",Nr="rdm_apk_admin_unlocked_v1",Br="rdm_apk_player_unlocked_v1",As={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function eu(t){function e(u,p){return u>>>p|u<<32-p}const n=Math.pow,a=n(2,32);let i="";const s=[],o=t.length*8,r=[],l=[];let c=0;const d={};for(let u=2;c<64;u++)if(!d[u]){for(let p=0;p<313;p+=u)d[p]=u;r[c]=n(u,.5)*a|0,l[c++]=n(u,1/3)*a|0}for(t+="";t.length%64-56;)t+="\0";for(let u=0;u<t.length;u++){const p=t.charCodeAt(u);s[u>>2]|=p<<(3-u)%4*8}s[s.length]=o/a|0,s[s.length]=o;for(let u=0;u<s.length;){const p=s.slice(u,u+=16),f=r.slice(0);for(let m=0;m<64;m++){const y=p[m-15],b=p[m-2],S=r[0],w=r[4],k=r[7]+(e(w,6)^e(w,11)^e(w,25))+(w&r[5]^~w&r[6])+l[m]+(p[m]=m<16?p[m]:p[m-16]+(e(y,7)^e(y,18)^y>>>3)+p[m-7]+(e(b,17)^e(b,19)^b>>>10)|0),$=(e(S,2)^e(S,13)^e(S,22))+(S&r[1]^S&r[2]^r[1]&r[2]);r[7]=r[6],r[6]=r[5],r[5]=r[4],r[4]=r[3]+k|0,r[3]=r[2],r[2]=r[1],r[1]=r[0],r[0]=k+$|0}for(let m=0;m<8;m++)r[m]=r[m]+f[m]|0}for(let u=0;u<8;u++)for(let p=3;p+1;p--){const f=r[u]>>p*8&255;i+=(f<16?0:"")+f.toString(16)}return i}async function Hn(t){var a,i;const e=String(t??"");try{if((i=(a=globalThis.crypto)==null?void 0:a.subtle)!=null&&i.digest){const s=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(s),o=>o.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return eu(n)}function nu(){try{return localStorage.getItem(Nr)==="1"}catch{return!1}}function Ps(t){try{t?localStorage.setItem(Nr,"1"):localStorage.removeItem(Nr)}catch{}}function au(){try{const t=String(localStorage.getItem(Br)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(As,t)?t:null}catch{return null}}function aa(t){try{t?localStorage.setItem(Br,String(t).trim().toUpperCase()):localStorage.removeItem(Br)}catch{}}function Re(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function zt(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function xs(){var t,e,n,a;return((a=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:a.call(n))||new Date}const ru=/\s*\[\[RDM_BEST\]\]\s*/g,su=/\s*\[\[RDM_STATS_SYNCED\]\]\s*/g,ou={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function Ms(t){return String(t??"").replace(ru," ").replace(su," ").replace(/[ \t]+\n/g,`
`).trim()}function Gi(t){const e={};if(!t||typeof t!="object")return e;for(const[n,a]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||a!=null&&(typeof a=="number"&&!Number.isFinite(a)||(e[n]=a));return e}function Pt(t,e,{includeTimestamp:n=!0}={}){const a=Gi(e);if(t==="Matches"){const o=a.isBestMatch===!0||a.bestMatch===!0||String(a.isBestMatch||"").toUpperCase()==="YES",r=a.statsSynced===!0||typeof a.note=="string"&&/\[\[RDM_STATS_SYNCED\]\]/.test(a.note);if("isBestMatch"in a||"bestMatch"in a||"statsSynced"in a||typeof a.note=="string"&&(/\[\[RDM_BEST\]\]/.test(a.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(a.note))){let c=Ms(a.note||"");o&&(c=`${c}${c?" ":""}[[RDM_BEST]]`),r&&(c=`${c}${c?" ":""}[[RDM_STATS_SYNCED]]`),a.note=c.slice(0,4e3)}delete a.isBestMatch,delete a.bestMatch,delete a.statsSynced,typeof a.opponent=="string"&&(a.opponent=a.opponent.slice(0,160)),typeof a.note=="string"&&(a.note=a.note.slice(0,4e3)),typeof a.batting=="string"&&(a.batting=a.batting.slice(0,8e3)),typeof a.bowling=="string"&&(a.bowling=a.bowling.slice(0,8e3)),typeof a.partnerships=="string"&&(a.partnerships=a.partnerships.slice(0,4e3)),typeof a.fow=="string"&&(a.fow=a.fow.slice(0,4e3))}if(t==="Availability"){const o=String(a.status||"AVAILABLE").toUpperCase();a.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(o)?o:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(a.socials)&&(a.socials=a.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(a.players)&&(a.players=a.players.slice(0,15)),Array.isArray(a.subs)&&(a.subs=a.subs.slice(0,15)));const i=ou[t],s={};if(Array.isArray(i))for(const o of i)o in a&&a[o]!==void 0&&a[o]!==null&&(s[o]=a[o]);else Object.assign(s,a);return n&&!("updatedAt"in s)&&(s.updatedAt=xs()),s}function Gt(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function Te(t){if(Gt(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Ht=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&(/\[\[RDM_BEST\]\]/.test(n.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(n.note))&&(/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(n.note)&&(n.statsSynced=!0),n.note=Ms(n.note)),n},g={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:nu(),apkPlayerId:au(),user:null,account:null,role:"guest",playerId:null,brandLogo:Y.logoPath,apkDownloadUrl:Y.apkDownloadUrl,apkReleasesUrl:Y.apkReleasesUrl,appVersion:Mt.versionName,appVersionCode:Mt.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:Ae.map(t=>({...t})),matches:[],news:[],updates:[],honours:ta.map(t=>({...t})),gallery:[],socials:ea.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function Wn(){return!!(g.user&&g.account&&g.account.active===!0&&g.account.role==="admin"&&g.role==="admin")}function Lt(){return!!(Wn()||g.apkAdminUnlocked)}function Ka(t=""){return!(g.user&&g.account&&g.account.active===!0&&g.role==="player"&&g.playerId)?!1:t?g.playerId===t:!0}function Me(){return Ka()?g.playerId:g.apkPlayerId?g.apkPlayerId:null}function Xe(t=""){const e=Me();return e?t?e===t:!0:!1}function ji(){const t=Me();return t&&g.players.find(e=>e.id===t)||null}function iu(t,e,n){const a=new Map(Ae.map((l,c)=>[l.id,c+1])),i=new Map(Ae.map(l=>[l.id,l])),s=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let o;return t.length>0?(o=t.map(l=>{if("pass"in l)try{Xd(l.id,l.pass)}catch{}const c=i.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:dn(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:a.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:s(l),_docId:l._docId||l.id}}),Ae.forEach(l=>{o.some(c=>c.id===l.id)||o.push({...l,_teamUpdatedMs:0})})):o=Ae.map(l=>({...l,_teamUpdatedMs:0})),o.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const d=s(l)-s(c);if(d!==0)return d;const u=n&&l._docId===n?1:0,p=n&&c._docId===n?1:0;return u-p}).forEach(l=>{const c=o.find(f=>f.id===l.playerId);if(!c)return;const d=s(l),u=Number(c._teamUpdatedMs||0);d===0||u===0||d>=u?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=dn(l.image)?"":String(l.image))):!c.image&&l.image&&!dn(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),o.forEach(l=>{const c=Er[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),o.filter(l=>l.active!==!1)}let Cs=[],Es=[],rn=[];function Ir(){var e,n;const t=((n=(e=Re())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";g.players=iu(Cs,Es,t)}function lu(t){const e=zt();if(!e)return()=>{};rn.forEach(s=>{try{s()}catch{}}),rn=[];let n=null;const a=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{g.ready=!0,t()},50))},i=(s,o)=>{try{const r=e.collection(s).onSnapshot(l=>{o(l.docs.map(Ht)),a()},()=>{});rn.push(r)}catch{}};i("TeamPlayers",s=>{Cs=s,Ir()}),i("PlayerProfiles",s=>{Es=s,Ir()}),i("Matches",s=>{if(g.matches=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),i("News",s=>{g.news=s.sort((o,r)=>(r.pinned?1:0)-(o.pinned?1:0)||(r.createdMs||0)-(o.createdMs||0))}),i("Honours",s=>{g.honours=s.length?s.sort((o,r)=>(o.order||999)-(r.order||999)):ta.map(o=>({...o}))}),i("Gallery",s=>{g.gallery=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0))}),i("Socials",s=>{g.socials=s.length?s.sort((o,r)=>(o.order||999)-(r.order||999)):ea.map(o=>({...o}))}),i("PlayerStats",s=>{g.stats=s}),i("Achievements",s=>{g.achievements=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0))}),i("Availability",s=>{g.availability=s}),i("PlayingXI",s=>{g.lineups=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0))}),i("TeamRecords",s=>{g.records=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0))}),i("Tournaments",s=>{g.tournaments=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0))}),i("Opponents",s=>{g.opponents=s.sort((o,r)=>(r.createdMs||0)-(o.createdMs||0))}),i("Updates",s=>{g.updates=s.filter(o=>o._docId!=="_news_updates_swap_v1").sort((o,r)=>(r.pinned?1:0)-(o.pinned?1:0)||(r.createdMs||0)-(o.createdMs||0))});try{const s=e.collection("BrandSettings").doc("main").onSnapshot(o=>{o.exists&&(Ji(o.data()||{}),a())},()=>{});rn.push(s)}catch{}return()=>{clearTimeout(n),rn.forEach(s=>{try{s()}catch{}}),rn=[]}}async function Ut(){const t=zt();if(!t)return g.loadError="Firebase is unavailable. Check your internet connection and retry.",g.ready=!0,!1;g.loadingData=!0,g.loadError="";try{const[e,n,a,i,s,o,r,l,c,d,u,p,f,m,y]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);Cs=e.docs.map(Ht),Es=r.docs.map(Ht),Ir(),g.matches=n.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.news=a.docs.map(Ht).sort((b,S)=>(S.pinned?1:0)-(b.pinned?1:0)||(S.createdMs||0)-(b.createdMs||0)),g.honours=i.empty?ta.map(b=>({...b})):i.docs.map(Ht).sort((b,S)=>(b.order||999)-(S.order||999)),g.gallery=s.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.socials=o.empty?ea.map(b=>({...b})):o.docs.map(Ht).sort((b,S)=>(b.order||999)-(S.order||999)),g.stats=l.docs.map(Ht),g.achievements=c.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.availability=d.docs.map(Ht),g.lineups=u.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.records=p.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.tournaments=f.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.opponents=m.docs.map(Ht).sort((b,S)=>(S.createdMs||0)-(b.createdMs||0)),g.updates=y.docs.filter(b=>b.id!=="_news_updates_swap_v1").map(Ht).sort((b,S)=>(S.pinned?1:0)-(b.pinned?1:0)||(S.createdMs||0)-(b.createdMs||0));try{const b=await t.collection("BrandSettings").doc("main").get();b.exists&&Ji(b.data()||{})}catch{g.brandLogo=Y.logoPath}return g.ready=!0,!0}catch(e){return console.error("Team data load failed",e),g.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",g.ready=!0,!1}finally{g.loadingData=!1}}async function _s(t){var a,i,s,o;const e=Re(),n=zt();if(!t||!n)return g.user=null,g.account=null,g.role="guest",g.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const r=await n.collection("Accounts").doc(t.uid).get();if(!r.exists)return await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),g.user=null,g.account=null,g.role="guest",g.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=r.data()||{};if(l.active!==!0)return await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),g.user=null,g.account=null,g.role="guest",g.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return g.user=t,g.account=l,g.role="admin",g.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(g.players.some(u=>u.id===c)||Ae.some(u=>u.id===c))?(g.user=t,g.account=l,g.role="player",g.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),g.user=null,g.account=null,g.role="guest",g.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(r){return console.error("Account verification failed",r),await((o=e==null?void 0:e.signOut)==null?void 0:o.call(e)),g.user=null,g.account=null,g.role="guest",g.playerId=null,{ok:!1,reason:(r==null?void 0:r.code)||"VERIFICATION_ERROR"}}}async function Rs(t,e){const n=Re();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const a=Pi(t),i=String(e||"");if(!a||!i)throw new Error("EMAIL_PASSWORD_REQUIRED");const s=await n.signInWithEmailAndPassword(a,i),o=await _s(s.user);if(!o.ok){const r=new Error(o.reason||"ACCOUNT_NOT_AUTHORIZED");throw r.code=o.reason,r}return await Ut(),o}async function cu(t){const e=String(t||"");if(!e){const o=new Error("PASSWORD_REQUIRED");throw o.code="PASSWORD_REQUIRED",o}const n=await Hn(e);if(!(n?n===tu:!1)){const o=new Error("INVALID_ADMIN_PASSWORD");throw o.code="INVALID_ADMIN_PASSWORD",o}g.apkAdminUnlocked=!0,g.role="admin",Ps(!0);let i=Wn();const s=Re();if(s&&!i)for(const o of Kc)try{const r=await s.signInWithEmailAndPassword(o,e),l=await _s(r.user);if(l.ok&&l.role==="admin"){i=!0;break}}catch{}try{await Ut()}catch{}return{ok:!0,role:"admin",cloudSynced:i}}async function du(t,e){const n=String(t).trim().toUpperCase(),a=As[n];if(!a){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const i=String(e||""),s=i.trim();if(!s){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const o=await Hn(i),r=s!==i?await Hn(s):o;if(!(o===a||r===a)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}g.apkPlayerId=n,aa(n),Lt()||(g.role="player",g.playerId=n);try{await Ut()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:Ka(n)}}async function uu(t,e){var r,l,c;const n=String(t||"").trim().toUpperCase(),a=String(e||""),i=a.trim();if(!n||!i)return!1;const s=As[n];if(s){const d=await Hn(a),u=i!==a?await Hn(i):d;if(d===s||u===s)return!0}const o=Re();if((r=o==null?void 0:o.currentUser)!=null&&r.email&&Ka(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const d=window.firebase.auth.EmailAuthProvider.credential(o.currentUser.email,a);return await o.currentUser.reauthenticateWithCredential(d),!0}catch{return!1}return!1}async function pu(t,e){const n=await Rs(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const i=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw i.code="NOT_PLAYER_ACCOUNT",i}const a=new Error("This Firebase account is not linked to an active Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}return g.apkPlayerId=n.playerId,aa(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function fu(t,e){const n=await Rs(t,e);if(n.role!=="admin"){await Ki();const a=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw a.code="NOT_ADMIN_ACCOUNT",a}return g.apkAdminUnlocked=!0,g.role="admin",Ps(!0),n}async function hu(t){const e=Re();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=Pi(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function zi(){if(Wi(),g.apkPlayerId=null,aa(null),g.role==="player"||g.account&&g.account.role==="player"){const t=Re();if(t)try{await t.signOut()}catch{}g.user=null,g.account=null}g.apkAdminUnlocked?(g.role="admin",g.playerId=null):(g.role="guest",g.playerId=null)}async function Ki(){Wi(),g.apkAdminUnlocked=!1,g.apkPlayerId=null,Ps(!1),aa(null);const t=Re();if(t)try{await t.signOut()}catch{}g.user=null,g.account=null,g.role="guest",g.playerId=null}function mu(t){const e=Re();return e?e.onAuthStateChanged(async n=>{if(!n){if(g.user=null,g.account=null,g.apkAdminUnlocked){g.role="admin",g.playerId=null,g.authChecked=!0,t({role:"admin",verified:!0});return}if(g.apkPlayerId){g.role="player",g.playerId=g.apkPlayerId,g.authChecked=!0,t({role:"player",playerId:g.apkPlayerId,verified:!0});return}g.role="guest",g.playerId=null,g.authChecked=!0,t({role:"guest",verified:!1});return}const a=await _s(n);if(g.authChecked=!0,a.ok&&a.role==="player"&&a.playerId&&(g.apkPlayerId=a.playerId,aa(a.playerId)),!a.ok&&g.apkAdminUnlocked){g.role="admin",t({role:"admin",verified:!0});return}if(!a.ok&&g.apkPlayerId){g.role="player",g.playerId=g.apkPlayerId,t({role:"player",playerId:g.apkPlayerId,verified:!0});return}t({role:a.ok?a.role:"guest",playerId:a.ok?a.playerId:null,verified:a.ok,reason:a.ok?"":a.reason})}):(g.authChecked=!0,g.apkAdminUnlocked?(g.role="admin",t({role:"admin",verified:!0})):g.apkPlayerId?(g.role="player",g.playerId=g.apkPlayerId,t({role:"player",playerId:g.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function Ts(t){return t?Lt()||Me()===t?!0:!!(g.user&&g.account&&g.account.active===!0&&g.role==="player"&&g.playerId===t):!1}const Dr="rdm_apk_pending_sync_v1";let cr=!1;function Ls(){try{const t=JSON.parse(localStorage.getItem(Dr)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function Yi(t){try{!Array.isArray(t)||!t.length?localStorage.removeItem(Dr):localStorage.setItem(Dr,JSON.stringify(t.slice(-40)))}catch{}if(typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-sync-queue-changed"))}catch{}}function Or(){return Ls().length}function ie(t){const e=Ls(),n=`${t.type}:${t.collection||""}:${t.docId||t.playerId||""}`,a=n&&!n.endsWith(":")?e.filter(i=>`${i.type}:${i.collection||""}:${i.docId||i.playerId||""}`!==n):e;a.push({...t,queuedAt:Date.now()}),Yi(a)}async function Aa(){var i,s;if(cr)return{synced:0,remaining:Or()};const t=zt();if(!t||typeof navigator<"u"&&navigator.onLine===!1)return{synced:0,remaining:Or()};const e=Ls();if(!e.length)return{synced:0,remaining:0};cr=!0;const n=[];let a=0;try{for(const o of e)try{if(o.type==="profile"&&o.playerId){const r=g.players.find(c=>c.id===o.playerId)||Ae.find(c=>c.id===o.playerId),l=o.docId||(r==null?void 0:r._profileUid)||`profile_${o.playerId}`;await t.collection("PlayerProfiles").doc(l).set(Pt("PlayerProfiles",o.payload),{merge:!0}),o.teamPatch&&await t.collection("TeamPlayers").doc(o.playerId).set(Pt("TeamPlayers",o.teamPatch),{merge:!0}).catch(()=>{}),a++}else if(o.type==="availability"&&o.playerId)await t.collection("Availability").doc(o.playerId).set(Pt("Availability",o.payload),{merge:!0}),a++;else if(o.type==="cloudPin"&&o.playerId)await t.collection("TeamPlayers").doc(o.playerId).set(Pt("TeamPlayers",{id:o.playerId,pass:String(o.token||""),updatedMs:Date.now()}),{merge:!0}),a++;else if(o.type==="upsert"&&o.collection){const r=Pt(o.collection,o.payload),l=o.docId&&!String(o.docId).startsWith("loc_")?String(o.docId):"";l?await t.collection(o.collection).doc(l).set(r,{merge:!0}):await t.collection(o.collection).add(Pt(o.collection,{...o.payload,createdMs:((i=o.payload)==null?void 0:i.createdMs)||Date.now()})),a++}else if(o.type==="match"){const r=Pt("Matches",o.payload),l=o.docId&&!String(o.docId).startsWith("loc_")?String(o.docId):"";l?await t.collection("Matches").doc(l).set(r,{merge:!0}):await t.collection("Matches").add(Pt("Matches",{...o.payload,createdMs:((s=o.payload)==null?void 0:s.createdMs)||Date.now()})),a++}else o.type==="player"&&o.playerId&&(await t.collection("TeamPlayers").doc(o.playerId).set(Pt("TeamPlayers",o.playerPayload),{merge:!0}),await t.collection("PlayerProfiles").doc(o.profileDocId||`profile_${o.playerId}`).set(Pt("PlayerProfiles",o.profPayload),{merge:!0}),a++)}catch(r){Gt(r)||n.push(o)}Yi(n),a>0&&await Ut().catch(()=>{})}finally{cr=!1}return{synced:a,remaining:n.length}}typeof window<"u"&&!window.__rdmApkQueueOnlineBound&&(window.__rdmApkQueueOnlineBound=!0,window.addEventListener("online",()=>{Aa().catch(()=>{})}));async function bu(t,e){const n=String(t||"").trim().toUpperCase();if(!n)return!1;const a=zt();if(!a||typeof navigator<"u"&&navigator.onLine===!1)return ie({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0};try{return await a.collection("TeamPlayers").doc(n).set(Pt("TeamPlayers",{id:n,pass:String(e||""),updatedMs:Date.now()}),{merge:!0}),!0}catch(i){return Gt(i)?!1:(ie({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0})}}async function Pn(t,e){const n=zt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Ts(t))throw new Error("NOT_ALLOWED");const a=g.players.find(l=>l.id===t)||Ae.find(l=>l.id===t);if(!a)throw new Error("PLAYER_NOT_FOUND");const i=a._profileUid||`profile_${t}`,s=Array.isArray(e.socials)?e.socials.slice(0,3).map(l=>({name:String((l==null?void 0:l.name)||"").trim()||"Social",url:String((l==null?void 0:l.url)||"").trim()})):(a.socials||[]).slice(0,3),o={playerId:t,jersey:String(e.jersey??a.jersey??"").trim(),nick:String(e.nick??a.nick??"").trim(),bio:String(e.bio??a.bio??"").trim(),socials:s,updatedMs:Date.now(),updatedAt:xs()};"image"in e&&(o.image=String(e.image||""));const r="jersey"in e||"image"in e?{id:t,jersey:o.jersey,updatedMs:o.updatedMs,..."image"in e?{image:o.image}:{}}:null;if(Object.assign(a,{jersey:o.jersey,nick:o.nick,bio:o.bio,socials:s,..."image"in e?{image:o.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return ie({type:"profile",playerId:t,docId:i,payload:o,teamPatch:r}),{queued:!0};try{if(await n.collection("PlayerProfiles").doc(i).set(Pt("PlayerProfiles",o),{merge:!0}),r)try{await n.collection("TeamPlayers").doc(t).set(Pt("TeamPlayers",r),{merge:!0})}catch{}return await Ut(),!0}catch(l){if(!Gt(l))return ie({type:"profile",playerId:t,docId:i,payload:o,teamPatch:r}),{queued:!0};throw Te(l)}}async function Xi(t,e){const n=zt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const a=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(a))throw new Error("INVALID_STATUS");if(!Ts(t))throw new Error("NOT_ALLOWED");const i=g.availability.findIndex(s=>s.playerId===t);if(i>=0?g.availability[i]={...g.availability[i],status:a}:g.availability.push({playerId:t,status:a,_docId:t}),typeof navigator<"u"&&navigator.onLine===!1)return ie({type:"availability",playerId:t,payload:{playerId:t,status:a}}),{queued:!0};try{return await n.collection("Availability").doc(t).set(Pt("Availability",{playerId:t,status:a}),{merge:!0}),await Ut(),!0}catch(s){if(!Gt(s))return ie({type:"availability",playerId:t,payload:{playerId:t,status:a}}),{queued:!0};throw Te(s)}}async function Tt(t,e,n){const a=zt();if(!a||!Lt())throw new Error("ADMIN_REQUIRED");const i=Pt(t,n),s=e&&!String(e).startsWith("loc_")?String(e):"";if(typeof navigator<"u"&&navigator.onLine===!1)return ie({type:"upsert",collection:t,docId:s,payload:n}),{queued:!0};try{if((t==="Honours"||t==="Socials")&&(await a.collection(t).limit(1).get()).empty){const r=t==="Honours"?ta:ea,l=a.batch();r.forEach(c=>{if(c._docId&&c._docId!==s){const{_docId:d,...u}=c;l.set(a.collection(t).doc(d),Pt(t,u),{merge:!0})}}),await l.commit()}return s?await a.collection(t).doc(s).set(i,{merge:!0}):await a.collection(t).add(Pt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Ut(),!0}catch(o){if(!Gt(o))return ie({type:"upsert",collection:t,docId:s,payload:n}),{queued:!0};throw Te(o)}}async function dr(t,e){const n=zt();if(!n||!Lt())throw new Error("ADMIN_REQUIRED");const a=Pt("Matches",e),i=t&&!String(t).startsWith("loc_")?String(t):"",s=o=>{const r={...e};typeof r.note=="string"&&(/\[\[RDM_BEST\]\]/.test(r.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(r.note))&&(/\[\[RDM_BEST\]\]/.test(r.note)&&(r.isBestMatch=!0,r.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(r.note)&&(r.statsSynced=!0),r.note=Ms(r.note));const l=g.matches.findIndex(c=>c._docId===o||t&&c._docId===t);if(l>=0?g.matches[l]={...g.matches[l],...r,_docId:o}:g.matches.unshift({...r,_docId:o,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}};if(typeof navigator<"u"&&navigator.onLine===!1){const o=t||`loc_${Date.now()}`;return s(o),ie({type:"match",docId:i,payload:e}),o}try{let o=i;return i?await n.collection("Matches").doc(i).set(a,{merge:!0}):o=(await n.collection("Matches").add(Pt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id,s(o),o}catch(o){if(!Gt(o)){const r=t||`loc_${Date.now()}`;return s(r),ie({type:"match",docId:i,payload:e}),r}throw Te(o)}}async function gu(t,e){const n=zt();if(!n||!Lt())throw new Error("ADMIN_REQUIRED");const a=Date.now(),i=g.players.find(u=>u.id===t),s=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(i==null?void 0:i.socials)?i.socials.slice(0,3):[],o={id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:a,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},r=Pt("TeamPlayers",o),l=(i==null?void 0:i._profileUid)||`profile_${t}`,c={playerId:t,name:r.name,role:r.role,detail:r.detail,jersey:r.jersey,nick:String(e.nick??(i==null?void 0:i.nick)??"").trim(),bio:String(e.bio??(i==null?void 0:i.bio)??"").trim(),socials:s,updatedMs:a,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},d=Pt("PlayerProfiles",c);if(i&&Object.assign(i,{name:o.name,role:o.role,detail:o.detail,jersey:o.jersey,nick:c.nick,bio:c.bio,socials:s,..."image"in o?{image:o.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return ie({type:"player",playerId:t,profileDocId:l,playerPayload:o,profPayload:c}),{queued:!0};try{return await n.collection("TeamPlayers").doc(t).set(r,{merge:!0}),await n.collection("PlayerProfiles").doc(l).set(d,{merge:!0}),await Ut(),!0}catch(u){if(!Gt(u))return ie({type:"player",playerId:t,profileDocId:l,playerPayload:o,profPayload:c}),{queued:!0};throw Te(u)}}async function yu(t){const e=zt();if(!e||!Lt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),a=Pt("BrandSettings",{appVersion:String(t.appVersion||Y.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:g.appVersionCode||Mt.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||Y.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||Y.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(a,{merge:!0}),await Ut()}catch(i){throw Te(i)}}function Ji(t){t&&(t.logo&&!dn(t.logo)&&(g.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(g.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(g.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(g.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(g.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(g.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(g.forceUpdate=!!t.forceUpdate))}async function vu(){const t=await Ni();return t&&(t.versionName||t.versionCode)&&(g.nativeVersionName=String(t.versionName||Mt.versionName).trim(),g.nativeVersionCode=Number(t.versionCode)||Mt.versionCode,g.otaBuild=Number(t.otaBuild)||0,g.otaVersion=String(t.otaVersion||""),g.canInstallPackages=!!t.canInstallPackages),t}function Vn(){var s;const t=g.nativeVersionName||Mt.versionName,e=Number(g.nativeVersionCode)||Mt.versionCode,n=[];(g.appVersion||g.appVersionCode)&&n.push({versionName:g.appVersion||t,versionCode:Number(g.appVersionCode)||e,apkDownloadUrl:g.apkDownloadUrl||Y.apkDownloadUrl,apkReleasesUrl:g.apkReleasesUrl||Y.apkReleasesUrl,notes:g.updateNotes||"",forceUpdate:!!g.forceUpdate}),g.remoteVersionInfo&&n.push(g.remoteVersionInfo);let a={versionName:t,versionCode:e,apkDownloadUrl:g.apkDownloadUrl||Y.apkDownloadUrl,apkReleasesUrl:g.apkReleasesUrl||Y.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(o=>{const r=String(o.versionName||"0.0.0").trim(),l=Number(o.versionCode)||0,c=Cr(a.versionName,r)<0,d=Cr(a.versionName,r)===0&&l>a.versionCode;(c||d||l>a.versionCode)&&(a={versionName:r||a.versionName,versionCode:Math.max(l,a.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(o.apkDownloadUrl||""))?String(o.apkDownloadUrl).trim():a.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(o.apkReleasesUrl||""))?String(o.apkReleasesUrl).trim():a.apkReleasesUrl,notes:o.notes||a.notes,forceUpdate:!!(o.forceUpdate||a.forceUpdate)})}),{hasUpdate:Ui({installedVersionCode:e,installedVersionName:t,remoteVersionCode:a.versionCode,remoteVersionName:a.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(g.otaBuild)||0,otaVersion:g.otaVersion||"",canInstallPackages:!!g.canInstallPackages,latestVersion:a.versionName,latestCode:a.versionCode,apkUrl:a.apkDownloadUrl,releasesUrl:a.apkReleasesUrl,notes:a.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:a.forceUpdate,source:((s=g.remoteVersionInfo)==null?void 0:s.source)||"metadata.json"}}async function Su(){await vu().catch(()=>null);const t=await Fi({isNative:Ye()}).catch(()=>null);if(t)return g.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},Vn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,a=[];!Ye()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&a.push(`./version.json?t=${Date.now()}`),a.push(`${jc}?t=${Date.now()}`);for(const i of a)try{const s=await fetch(i,{cache:"no-store",signal:e==null?void 0:e.signal});if(!s.ok)continue;const o=await s.json();if(o&&(o.versionName||o.versionCode)){g.remoteVersionInfo={versionName:String(o.versionName||Mt.versionName).trim(),versionCode:Number(o.versionCode)||Mt.versionCode,apkDownloadUrl:String(o.apkDownloadUrl||Y.apkDownloadUrl).trim(),apkReleasesUrl:String(o.apkReleasesUrl||Y.apkReleasesUrl).trim(),notes:String(o.notes||""),forceUpdate:!!o.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),Vn()}async function Fr(){const t=await Md(zc).catch(()=>({updated:!1})),e=await Su();return{otaResult:t,apkUpdate:e}}async function wu(t,e){const n=zt();if(!n||!Lt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const i=t==="Honours"?ta:ea,s=n.batch();i.forEach(o=>{if(o._docId&&o._docId!==String(e)){const{_docId:r,...l}=o;s.set(n.collection(t).doc(r),Gi({...l,updatedAt:xs()}),{merge:!0})}}),await s.commit(),await Ut();return}await n.collection(t).doc(String(e)).delete(),await Ut()}catch(a){throw Te(a)}}async function ku(t){const e=zt();if(!e||!Lt()||!t)throw new Error("ADMIN_REQUIRED");const n=Ae.some(a=>a.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(Pt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Ut()}catch(a){throw Te(a)}}async function $u(t,e,n){const a=zt();if(!a||!Lt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const i=await a.collection(t).where("pinned","==",!0).get();if(!i.empty){const s=a.batch();i.docs.forEach(o=>{o.id!==e&&s.set(o.ref,Pt(t,{pinned:!1}),{merge:!0})}),await s.commit()}}await a.collection(t).doc(e).set(Pt(t,{pinned:!!n}),{merge:!0}),await Ut()}catch(i){throw Te(i)}}function Ge(t,e=960,n=.74){return new Promise((a,i)=>{if(!t)return a("");const s=new FileReader;s.onerror=()=>i(new Error("READ_FAILED")),s.onload=()=>{const o=new Image;o.onerror=()=>i(new Error("IMAGE_INVALID")),o.onload=()=>{const r=Math.min(1,e/Math.max(o.width,o.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(o.width*r)),l.height=Math.max(1,Math.round(o.height*r)),l.getContext("2d").drawImage(o,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return i(new Error("IMAGE_TOO_LARGE"));a(c)},o.src=s.result},s.readAsDataURL(t)})}const Ur="__rdmPremiumSelectAttached";let ga=null,ur=null,qr=null,pr=!1;function Au(t){qr=typeof t=="function"?t:null}function Le(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function fr(t){const e=String(t||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!e)return"RD";const n=e.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}function Qi(t,e){var r;const n=String(t||"").trim(),a=String((e==null?void 0:e.value)??""),i=((r=e==null?void 0:e.getAttribute)==null?void 0:r.call(e,"data-sub"))||"",s=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(s)return{title:s[1].trim(),sub:i||s[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(a)||/\bRDM\d+\b/i.test(n),initials:fr(s[1])};const o=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return o?{title:o[1].trim(),sub:i||o[2].trim(),isEntity:/\bRDM\d+\b/i.test(a),initials:fr(o[1])}:{title:n||"Select Option",sub:i,isEntity:/^RDM\d+$/i.test(a),initials:fr(n)}}function Pu(t){const e=t.getAttribute("data-select-title");if(e)return e.trim();const n=t.getAttribute("aria-label");if(n)return n.trim();const a=t.closest("label");if(a){const i=a.querySelector(":scope > span, :scope > .proLabel");if(i!=null&&i.textContent)return i.textContent.replace(/\*/g,"").trim();const s=a.cloneNode(!0);s.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(r=>r.remove());const o=s.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(o)return o}if(t.id){const i=document.querySelector(`label[for="${CSS.escape(t.id)}"]`);if(i!=null&&i.textContent)return i.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function xu(t){var e;return(e=t==null?void 0:t.options)!=null&&e.length?t.selectedIndex>=0&&t.options[t.selectedIndex]?t.options[t.selectedIndex]:t.options[0]||null:null}function Ve(t){if(!t||!t._rdmTrigger)return;const e=t._rdmTrigger,n=t._rdmWrap,a=xu(t),i=a?a.textContent.trim():"Select…",s=Qi(i,a),o=e.querySelector(".rdmSelectTriggerValue"),r=e.querySelector(".rdmSelectTriggerMeta");o&&(o.textContent=s.title),r&&(s.sub?(r.textContent=s.sub,r.hidden=!1):(r.textContent="",r.hidden=!0));const l=!!t.disabled;e.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!t.hidden)}function xn(t=!0){if(!ga)return;const{overlay:e,trigger:n,cleanup:a}=ga;if(ga=null,a==null||a(),e.classList.remove("is-open"),setTimeout(()=>e.remove(),180),t&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function hr(t){var y;if(!t||t.disabled||!((y=t.options)!=null&&y.length))return;xn(!1);const e=Pu(t),n=Array.from(t.options),a=t.value,i=t.selectedIndex,s=n.length>=7||t.getAttribute("data-searchable")==="true",o=document.createElement("div");o.className="rdmSelectOverlay",o.setAttribute("role","presentation");const r=n.map((b,S)=>{const w=Qi(b.textContent,b),k=b.getAttribute("data-avatar")||(qr?qr(b.value,b):""),$=S===i||i<0&&b.value===a;return{idx:S,value:b.value,disabled:!!b.disabled,rawText:b.textContent.trim(),title:w.title,sub:w.sub,isEntity:w.isEntity||!!k,initials:w.initials,avatarUrl:k||"",selected:$}}),l=b=>b.length?b.map(S=>`
      <button
        type="button"
        class="rdmSelectOption${S.selected?" is-selected":""}"
        role="option"
        aria-selected="${S.selected?"true":"false"}"
        data-opt-idx="${S.idx}"
        ${S.disabled?"disabled":""}
      >
        ${S.isEntity?`
          <span class="rdmSelectAvatar" aria-hidden="true">
            ${S.avatarUrl?`<img src="${Le(S.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}
            <span>${Le(S.initials)}</span>
          </span>
        `:""}
        <span class="rdmSelectOptionText">
          <span class="rdmSelectOptionTitle">${Le(S.title)}</span>
          ${S.sub?`<span class="rdmSelectOptionSub">${Le(S.sub)}</span>`:""}
        </span>
        <span class="rdmSelectCheck" aria-hidden="true">
          ${S.selected?'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':""}
        </span>
      </button>
    `).join(""):'<div class="rdmSelectEmpty">No matching option found</div>';o.innerHTML=`
    <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${Le(e)}">
      <div class="rdmSelectHandle" aria-hidden="true"></div>
      <div class="rdmSelectHead">
        <div class="rdmSelectHeadText">
          <span class="rdmSelectKicker">Choose Option</span>
          <h3 class="rdmSelectTitle">${Le(e)}</h3>
          <span class="rdmSelectCount">${r.length} ${r.length===1?"option":"options"}</span>
        </div>
        <button type="button" class="rdmSelectClose" aria-label="Close selector">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      ${s?`
        <div class="rdmSelectSearchWrap">
          <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" class="rdmSelectSearchInput" placeholder="Search ${Le(e.toLowerCase())}..." autocomplete="off">
        </div>
      `:""}
      <div class="rdmSelectList" role="listbox" aria-label="${Le(e)}">
        ${l(r)}
      </div>
    </div>
  `,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("is-open"));const c=o.querySelector(".rdmSelectList"),d=o.querySelector(".rdmSelectSearchInput"),u=o.querySelector(".rdmSelectClose"),p=t._rdmTrigger;p&&p.setAttribute("aria-expanded","true");const f=b=>{const S=Number(b),w=t.options[S];if(!w||w.disabled)return;const k=t.selectedIndex!==S||t.value!==w.value;t.selectedIndex=S,t.value!==w.value&&(t.value=w.value),Ve(t),xn(!0),k&&(t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",b=>{const S=b.target.closest(".rdmSelectOption");S&&!S.disabled&&f(S.dataset.optIdx)}),d&&d.addEventListener("input",()=>{const b=d.value.trim().toLowerCase(),S=b?r.filter(w=>`${w.rawText} ${w.title} ${w.sub} ${w.value}`.toLowerCase().includes(b)):r;c.innerHTML=l(S)}),u==null||u.addEventListener("click",()=>xn(!0)),o.addEventListener("click",b=>{b.target===o&&xn(!0)});const m=b=>{var S;if(b.key==="Escape"){b.preventDefault(),b.stopPropagation(),xn(!0);return}if(b.key==="ArrowDown"||b.key==="ArrowUp"){const w=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!w.length)return;b.preventDefault();const k=w.findIndex(A=>A===document.activeElement),$=b.key==="ArrowDown"?k<w.length-1?k+1:0:k>0?k-1:w.length-1;(S=w[$])==null||S.focus()}};document.addEventListener("keydown",m,!0),ga={overlay:o,trigger:p,cleanup:()=>{document.removeEventListener("keydown",m,!0),p&&p.setAttribute("aria-expanded","false")}},setTimeout(()=>{var S,w;const b=c.querySelector(".rdmSelectOption.is-selected");b&&b.scrollIntoView({block:"center",behavior:"instant"}),d&&((S=window.matchMedia)!=null&&S.call(window,"(pointer: fine)").matches)?d.focus({preventScroll:!0}):(w=b||c.querySelector(".rdmSelectOption"))==null||w.focus({preventScroll:!0})},45)}function Mu(t){var s;if(!t||t[Ur]||t.hasAttribute("data-native-select")||t.multiple)return;t[Ur]=!0;const e=document.createElement("div");e.className="rdmSelectWrap",t.className&&(e.dataset.sourceClass=t.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(s=t.parentNode)==null||s.insertBefore(e,t),e.appendChild(n),e.appendChild(t),t.classList.add("rdmNativeSelectHidden"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-hidden","true"),t._rdmTrigger=n,t._rdmWrap=e,n.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation(),hr(t)}),n.addEventListener("keydown",o=>{(o.key==="ArrowDown"||o.key==="ArrowUp"||o.key===" "||o.key==="Enter")&&(o.preventDefault(),hr(t))}),t.addEventListener("change",()=>Ve(t)),t.addEventListener("invalid",o=>{o.preventDefault(),n.focus({preventScroll:!1}),hr(t)});const a=t.form;a&&!a.__rdmSelectResetBound&&(a.__rdmSelectResetBound=!0,a.addEventListener("reset",()=>{requestAnimationFrame(()=>Gn(a))}));try{const o=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),r=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");o!=null&&o.get&&(o!=null&&o.set)&&Object.defineProperty(t,"value",{configurable:!0,get(){return o.get.call(this)},set(l){o.set.call(this,l),Ve(this)}}),r!=null&&r.get&&(r!=null&&r.set)&&Object.defineProperty(t,"selectedIndex",{configurable:!0,get(){return r.get.call(this)},set(l){r.set.call(this,l),Ve(this)}})}catch{}new MutationObserver(()=>Ve(t)).observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),Ve(t)}function Gn(t=document){if(!t)return;(t instanceof Element||t instanceof Document?t:document).querySelectorAll("select").forEach(a=>{a[Ur]?Ve(a):Mu(a)})}function Cu(){Gn(document),!(ur||!document.body)&&(ur=new MutationObserver(t=>{var e;for(const n of t)if(n.type==="childList"&&((e=n.addedNodes)!=null&&e.length)){pr||(pr=!0,requestAnimationFrame(()=>{pr=!1,Gn(document)}));break}}),ur.observe(document.body,{childList:!0,subtree:!0}))}let In=[];function D(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function ke(){return!!document.querySelector(".rdmSelectOverlay")||In.length>0}function Zi(){const t=document.querySelector(".rdmSelectOverlay");if(t){const n=t.querySelector(".rdmSelectClose");return n?n.click():t.remove(),!0}const e=In.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function pe(t){return In.push(t),()=>{In=In.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function tl(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function gn({title:t,message:e,confirmLabel:n="Confirm",danger:a=!1,onConfirm:i,onPermissionDenied:s}){const o=document.createElement("div");o.className="sheetOverlay show",o.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${h(t)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${h(e)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${a?"btnDanger":"btnPrimary"}" data-ok>${h(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(o);const r=pe(o);o.querySelector("[data-cancel]").onclick=r,o.querySelector("[data-close-sheet]").onclick=r,o.addEventListener("click",l=>{l.target===o&&r()}),o.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await i(),r()}catch(d){if(tl(d)&&typeof s=="function"){r(),s(d);return}c.disabled=!1,D((d==null?void 0:d.message)||"Action failed")}}}function be({title:t,subtitle:e="",fields:n,submitLabel:a="Save",onSubmit:i,onPermissionDenied:s}){const o=document.createElement("div");o.className="sheetOverlay show";const r=n.map(c=>{const d=c.required?"required":"",u=h(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <textarea name="${h(c.name)}" rows="${c.rows||4}" placeholder="${h(c.placeholder||"")}" ${d}>${u}</textarea>
        </label>
      `;if(c.type==="select"){const p=(c.options||[]).map(f=>{const m=typeof f=="object"?f.value:f,y=typeof f=="object"?f.label:f,b=String(m)===String(c.value??"")?"selected":"";return`<option value="${h(m)}" ${b}>${h(y)}</option>`}).join("");return`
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
    `}).join("");o.innerHTML=`
    <form class="sheetCard formSheet" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(t)}</h3>
          ${e?`<p class="sheetSub">${h(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${r}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${h(a)}</button>
      </div>
    </form>
  `,document.body.appendChild(o),Gn(o);const l=pe(o);o.querySelector("[data-cancel]").onclick=l,o.querySelector("[data-close-sheet]").onclick=l,o.addEventListener("click",c=>{c.target===o&&l()}),o.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,u=d.querySelector('[type="submit"]');u.disabled=!0;try{const p={};n.forEach(f=>{var y;const m=d.elements[f.name];m&&(f.type==="checkbox"?p[f.name]=m.checked:f.type==="file"?p[f.name]=((y=m.files)==null?void 0:y[0])||null:f.type==="textarea"?p[f.name]=String(m.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):p[f.name]=String(m.value??"").trim())}),await i(p),l()}catch(p){if(tl(p)&&typeof s=="function"){l(),s(p);return}u.disabled=!1,D((p==null?void 0:p.message)||"Save failed")}}}function mr({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${ms.map(i=>`
          <button type="button" class="themeChoiceRow ${t===i.id?"active":""}" data-pick-theme="${i.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${i.swatches.map(s=>`<span style="background:${s}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${h(i.label)}</strong>
              <span>${h(i.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===i.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const a=pe(n);n.querySelector("[data-close-sheet]").onclick=a,n.addEventListener("click",i=>{i.target===n&&a()}),n.querySelectorAll("[data-pick-theme]").forEach(i=>{i.addEventListener("click",()=>{e(i.dataset.pickTheme),a()})})}function Hr(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const a=pe(n);n.querySelector(".iconCloseBtn").onclick=a,n.addEventListener("click",i=>{(i.target===n||i.target.classList.contains("lightboxCanvas"))&&a()})}function Eu({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var i;const n=(i=e.files)==null?void 0:i[0];if(!n)return;const a=new FileReader;a.onload=()=>{const s=new Image;s.onload=()=>{const o=document.createElement("div");o.className="sheetOverlay show",o.innerHTML=`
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
        `,document.body.appendChild(o);const r=pe(o);o.querySelector("[data-close-sheet]").onclick=r;const l=o.querySelector("#rdmCropCanvas"),c=o.querySelector("#rdmCropZoom"),d=l.getContext("2d"),u={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},p=()=>{d.clearRect(0,0,300,300);const m=Math.max(300/s.width,300/s.height)*u.scale,y=s.width*m,b=s.height*m,S=(300-y)/2+u.x,w=(300-b)/2+u.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(s,S,w,y,b),d.restore()};p(),c.oninput=f=>{u.scale=Number(f.target.value)||1,p()},l.onpointerdown=f=>{u.drag=!0,u.lx=f.clientX,u.ly=f.clientY,l.setPointerCapture(f.pointerId)},l.onpointermove=f=>{u.drag&&(u.x+=f.clientX-u.lx,u.y+=f.clientY-u.ly,u.lx=f.clientX,u.ly=f.clientY,p())},l.onpointerup=()=>{u.drag=!1},o.querySelector("[data-cancel]").onclick=r,o.addEventListener("click",f=>{f.target===o&&r()}),o.querySelector("[data-save]").onclick=async f=>{const m=f.currentTarget;m.disabled=!0;try{const y=document.createElement("canvas");y.width=320,y.height=320,y.getContext("2d").drawImage(l,0,0,320,320);const b=y.toDataURL("image/jpeg",.72);await t(b),r()}catch(y){m.disabled=!1,D((y==null?void 0:y.message)||"Photo save failed")}}},s.src=a.result},a.readAsDataURL(n)},e.click()}async function _u({player:t,stat:e=null,availability:n="",potmCount:a=0,brandLogo:i}){var J;try{(J=document.fonts)!=null&&J.ready&&await Promise.race([document.fonts.ready,new Promise(X=>setTimeout(X,400))])}catch{}const s=1080,r=document.createElement("canvas").getContext("2d"),l=(X,st,B,j)=>{X.font=j;const nt=String(st||"").replace(/\r/g,"").split(`
`),ot=[];for(const I of nt){const G=I.trim();if(!G){ot.length&&ot[ot.length-1]!==""&&ot.push("");continue}const K=G.split(/\s+/);let at="";for(const dt of K){const yt=at?`${at} ${dt}`:dt;if(X.measureText(yt).width<=B)at=yt;else if(at&&ot.push(at),X.measureText(dt).width<=B)at=dt;else{let z="";for(const lt of dt)X.measureText(z+lt).width<=B?z+=lt:(z&&ot.push(z),z=lt);at=z}}at&&ot.push(at)}for(;ot.length&&ot[ot.length-1]==="";)ot.pop();return ot},c=oe[t.id]||t.id,d=M(t.name||"RDM Player"),u=M(t.role||"Squad Member"),p=M(t.detail||""),f=M(t.nick||""),m=M(n||"Squad Member"),y=M(t.bio||""),b=(Array.isArray(t.socials)?t.socials:[]).filter(X=>X&&(typeof X=="string"||X.url||X.name)),S=l(r,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),w=p?l(r,p,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],k=y?l(r,y,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],$=Math.max(1,S.length)*56,A=w.length?w.length*32+12:0,C=f?34:0,H=a>0?44:0,E=440+$+A+C+H,T=114,O=386,W=k.length?96+k.length*32:120,_=b.length?Math.ceil(b.length/2):0,F=_?88+_*80:0,tt=148,L=68,N=24;let U=24+E+N+T+N+O+N+W;F&&(U+=N+F),U+=N+tt;const et=Math.max(1520,U+88),x=document.createElement("canvas");x.width=s,x.height=et;const v=x.getContext("2d"),q=async X=>{const st=String(X||"").trim();if(!st)throw new Error("empty image");const B=j=>new Promise((nt,ot)=>{const I=new Image;!j.startsWith("data:")&&!j.startsWith("blob:")&&(I.crossOrigin="anonymous");const G=setTimeout(()=>ot(new Error("image timeout")),6500);I.onload=()=>{clearTimeout(G),nt(I)},I.onerror=()=>{clearTimeout(G),ot(new Error("image load failed"))},I.src=j});if(/^https?:\/\//i.test(st)&&typeof fetch=="function"){const j=typeof AbortController<"u"?new AbortController:null,nt=j?setTimeout(()=>{try{j.abort()}catch{}},6e3):null;try{const ot=await fetch(st,{mode:"cors",credentials:"omit",cache:"no-store",signal:j==null?void 0:j.signal});if(ot.ok){const I=await ot.blob(),G=URL.createObjectURL(I);return Q.push(G),await B(G)}}catch{}finally{nt&&clearTimeout(nt)}}return await B(st)},Q=[];try{const X=(ct,ut,xt,Bt,qe)=>{const qt=Math.min(qe,xt/2,Bt/2);v.beginPath(),v.moveTo(ct+qt,ut),v.arcTo(ct+xt,ut,ct+xt,ut+Bt,qt),v.arcTo(ct+xt,ut+Bt,ct,ut+Bt,qt),v.arcTo(ct,ut+Bt,ct,ut,qt),v.arcTo(ct,ut,ct+xt,ut,qt),v.closePath()},st=(ct,ut,xt,Bt,qe,qt,he,sr=1.5)=>{X(ct,ut,xt,Bt,qe),qt&&(v.fillStyle=qt,v.fill()),he&&(v.strokeStyle=he,v.lineWidth=sr,v.stroke())},B=v.createLinearGradient(0,0,0,et);B.addColorStop(0,"#E9EAF0"),B.addColorStop(.45,"#F5F5F7"),B.addColorStop(1,"#E6E7ED"),v.fillStyle=B,v.fillRect(0,0,s,et);const j=v.createRadialGradient(s/2,160,40,s/2,160,560);j.addColorStop(0,"rgba(200, 30, 37, 0.10)"),j.addColorStop(1,"rgba(200, 30, 37, 0)"),v.fillStyle=j,v.fillRect(0,0,s,720),v.save(),v.shadowColor="rgba(15, 23, 42, 0.14)",v.shadowBlur=42,v.shadowOffsetY=16,st(44,44,s-88,et-88,44,"#FFFFFF",null),v.restore(),st(44,44,s-88,et-88,44,null,"#DCDCE3",2);const nt=68,ot=L,I=s-136;v.save(),X(nt,ot,I,E,34),v.clip();const G=v.createLinearGradient(nt,ot,nt+I,ot+E);G.addColorStop(0,"#101217"),G.addColorStop(.55,"#1D0A10"),G.addColorStop(1,"#2D0D16"),v.fillStyle=G,v.fillRect(nt,ot,I,E);const K=v.createRadialGradient(s/2,ot+250,20,s/2,ot+250,340);K.addColorStop(0,"rgba(225, 29, 72, 0.28)"),K.addColorStop(1,"rgba(225, 29, 72, 0)"),v.fillStyle=K,v.fillRect(nt,ot,I,E);let at=null;try{at=await q(i||Y.logoPath)}catch{try{at=await q(Y.logoPath)}catch{}}at?(v.save(),v.drawImage(at,nt+30,ot+26,60,60),v.restore()):(v.save(),v.beginPath(),v.arc(nt+60,ot+56,28,0,Math.PI*2),v.fillStyle="#C81E25",v.fill(),v.fillStyle="#FFFFFF",v.font='700 18px "Outfit", sans-serif',v.textAlign="center",v.fillText("RDM",nt+60,ot+62),v.restore()),v.strokeStyle="rgba(255,255,255,0.28)",v.lineWidth=2,v.beginPath(),v.arc(nt+60,ot+56,28,0,Math.PI*2),v.stroke(),v.textAlign="left",v.fillStyle="#FFFFFF",v.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Rehan Dominators Mahuawan",nt+102,ot+52),v.fillStyle="rgba(255, 255, 255, 0.68)",v.font='600 15px "Plus Jakarta Sans", sans-serif',v.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",nt+102,ot+75);const dt=`${c} · ${t.id}`;v.font='700 16px "JetBrains Mono", monospace';const yt=Math.max(150,v.measureText(dt).width+36);st(nt+I-yt-30,ot+34,yt,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),v.textAlign="center",v.fillStyle="#F8FAFC",v.fillText(dt,nt+I-yt/2-30,ot+60);let z=null;try{z=await q(na(t.image,i))}catch{z=at}const lt=ot+236,ft=118;if(v.save(),v.beginPath(),v.arc(s/2,lt,ft,0,Math.PI*2),v.fillStyle="#18181B",v.fill(),v.clip(),z){const ct=Math.max(ft*2/z.width,ft*2/z.height);v.drawImage(z,s/2-z.width*ct/2,lt-z.height*ct/2,z.width*ct,z.height*ct)}else{const ct=d.split(/\s+/).filter(Boolean).slice(0,2).map(ut=>ut[0].toUpperCase()).join("")||"RD";v.fillStyle="#E11D48",v.fillRect(s/2-ft,lt-ft,ft*2,ft*2),v.fillStyle="#FFFFFF",v.font='700 72px "Outfit", sans-serif',v.textAlign="center",v.fillText(ct,s/2,lt+24)}v.restore(),v.strokeStyle="#E11D48",v.lineWidth=6,v.beginPath(),v.arc(s/2,lt,ft+5,0,Math.PI*2),v.stroke(),v.strokeStyle="rgba(255,255,255,0.22)",v.lineWidth=2,v.beginPath(),v.arc(s/2,lt,ft+13,0,Math.PI*2),v.stroke(),v.font='700 18px "Plus Jakarta Sans", sans-serif';const vt=Math.min(I-80,Math.max(200,v.measureText(u).width+48));st(s/2-vt/2,ot+372,vt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),v.fillStyle="#FECDD3",v.textAlign="center",v.fillText(u,s/2,ot+397);let ht=ot+462;v.fillStyle="#FFFFFF",v.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const ct of S)v.fillText(ct,s/2,ht),ht+=56;if(a>0){const ct=`★ ${a}× Player of the Match`;v.font='700 17px "Plus Jakarta Sans", sans-serif';const ut=Math.max(210,v.measureText(ct).width+40);st(s/2-ut/2,ht-22,ut,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),v.fillStyle="#FDE68A",v.fillText(ct,s/2,ht+2),ht+=44}if(f&&(v.fillStyle="rgba(255, 255, 255, 0.78)",v.font='600 19px "Plus Jakarta Sans", sans-serif',v.fillText(`Nickname: "${f}"`,s/2,ht),ht+=34),w.length){v.fillStyle="rgba(255, 255, 255, 0.86)",v.font='500 22px "Plus Jakarta Sans", sans-serif';for(const ct of w)v.fillText(ct,s/2,ht+6),ht+=32}v.restore(),st(nt,ot,I,E,34,null,"rgba(255,255,255,0.12)",1.5);let R=ot+E+N;const V=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",m]],rt=(I-36)/4;V.forEach(([ct,ut],xt)=>{const Bt=nt+xt*(rt+12);st(Bt,R,rt,T,22,"#F5F5F7","#E4E4EA",1.5),v.textAlign="center",v.fillStyle="#C81E25",v.font='700 13px "Plus Jakarta Sans", sans-serif',v.fillText(ct,Bt+rt/2,R+38),v.fillStyle="#0F172A",v.font=ut.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',v.fillText(ut,Bt+rt/2,R+78,rt-20)}),R+=T+N,st(nt,R,I,O,28,"#F5F5F7","#E4E4EA",1.5),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("PERFORMANCE RECORD",nt+28,R+38),v.fillStyle="#0F172A",v.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Verified Career Statistics",nt+28,R+70),v.textAlign="right",v.fillStyle="#64748B",v.font='600 15px "JetBrains Mono", monospace',v.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",nt+I-28,R+56);const mt=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],It=(I-56-36)/4,_t=R+94;mt.forEach(([ct,ut],xt)=>{const Bt=nt+28+xt*(It+12);st(Bt,_t,It,118,20,"#FFFFFF","#E4E4EA",1.5),v.textAlign="center",v.fillStyle="#0F172A",v.font='700 42px "Outfit", sans-serif',v.fillText(ut,Bt+It/2,_t+62),v.fillStyle="#64748B",v.font='700 13px "Plus Jakarta Sans", sans-serif',v.fillText(ct,Bt+It/2,_t+94)});const te=[["BALLS FACED",String(Number((e==null?void 0:e.ballsFaced)||0))],["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["RUN OUTS",String(Number((e==null?void 0:e.runOuts)||0))],["POTM AWARDS",String(a)]],Kt=(I-56-36)/4,jt=_t+134;if(te.forEach(([ct,ut],xt)=>{const Bt=xt%4,qe=Math.floor(xt/4),qt=nt+28+Bt*(Kt+12),he=jt+qe*68;st(qt,he,Kt,58,16,"#FFFFFF","#E4E4EA",1.2),v.textAlign="left",v.fillStyle="#64748B",v.font='700 12px "Plus Jakarta Sans", sans-serif',v.fillText(ct,qt+12,he+34),v.textAlign="right",v.fillStyle="#0F172A",v.font='700 17px "JetBrains Mono", monospace',v.fillText(ut,qt+Kt-12,he+35)}),R+=O+N,st(nt,R,I,W,28,"#F5F5F7","#E4E4EA",1.5),st(nt+24,R+26,6,W-52,3,"#C81E25",null),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("ABOUT PLAYER",nt+44,R+42),v.fillStyle="#0F172A",v.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Player Biography & Squad Profile",nt+44,R+70),k.length){v.fillStyle="#334155",v.font='500 22px "Plus Jakarta Sans", sans-serif';let ct=R+104;for(const ut of k)ut&&v.fillText(ut,nt+44,ct),ct+=32}else v.fillStyle="#475569",v.font='500 21px "Plus Jakarta Sans", sans-serif',v.fillText(`Official squad member of Rehan Dominators Mahuawan (${u}).`,nt+44,R+102);if(R+=W+N,F){st(nt,R,I,F,28,"#F5F5F7","#E4E4EA",1.5),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("OFFICIAL CONNECTIONS",nt+28,R+38),v.fillStyle="#0F172A",v.font='700 22px "Outfit", sans-serif',v.fillText("Verified Social Profiles",nt+28,R+66);const ct=(I-56-14)/2;b.forEach((ut,xt)=>{const Bt=xt%2,qe=Math.floor(xt/2),qt=nt+28+Bt*(ct+14),he=R+84+qe*74,sr=M(typeof ut=="string"?`Social ${xt+1}`:ut.name||`Social ${xt+1}`),Gc=String(typeof ut=="string"?ut:ut.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");st(qt,he,ct,64,18,"#FFFFFF","#E4E4EA",1.2),v.textAlign="left",v.fillStyle="#0F172A",v.font='700 17px "Plus Jakarta Sans", sans-serif',v.fillText(sr,qt+18,he+27,ct-36),v.fillStyle="#64748B",v.font='500 14px "JetBrains Mono", monospace',v.fillText(Gc||"Verified RDM Link",qt+18,he+49,ct-36)}),R+=F+N}v.strokeStyle="#E4E4EA",v.lineWidth=1.5,v.beginPath(),v.moveTo(nt,R+4),v.lineTo(nt+I,R+4),v.stroke();const Ft=`${Y.websiteUrl}#player=${encodeURIComponent(t.id||"")}`,Yt=104,ee=nt+I-Yt-10,Nt=R+18;try{st(ee-6,Nt-6,Yt+12,Yt+12,14,"#FFFFFF","#D4D4DD",1.5),Ga(v,Ft,ee,Nt,Yt,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}v.textAlign="left",v.fillStyle="#B45309",v.font='700 19px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",nt+8,R+44),v.fillStyle="#0F172A",v.font='700 15px "JetBrains Mono", monospace',v.fillText("REHAN DOMINATORS MAHUWAN · EST. 2024",nt+8,R+74),v.fillStyle="#64748B",v.font='600 14px "Plus Jakarta Sans", sans-serif',v.fillText("Scan QR on right for Live Stats & Official Squad Profile",nt+8,R+102);const Ue=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let Se=null;try{Se=await new Promise(ct=>{try{x.toBlob(ct,"image/png")}catch{ct(null)}})}catch{}let an="";try{an=x.toDataURL("image/png")}catch{Se&&typeof FileReader<"u"&&(an=await new Promise(ut=>{const xt=new FileReader;xt.onload=()=>ut(String(xt.result||"")),xt.onerror=()=>ut(""),xt.readAsDataURL(Se)}))}const $t=await Ii({dataUrl:an,blob:Se,fileName:Ue,playerId:t.id});($t==null?void 0:$t.method)==="gallery"?D("Player card saved to Gallery"):($t==null?void 0:$t.method)==="share"?D("Choose Photos / Gallery to save card"):($t==null?void 0:$t.method)==="downloads"?D("Player card saved to Downloads"):($t==null?void 0:$t.method)==="cancelled"?D("Card save cancelled"):($t==null?void 0:$t.method)==="preview"?el({dataUrl:$t.dataUrl||an,blob:$t.blob||Se,fileName:$t.fileName||Ue,playerName:d,playerId:$t.playerId||t.id}):D("Unable to save card to Gallery")}finally{setTimeout(()=>{Q.forEach(X=>{try{URL.revokeObjectURL(X)}catch{}})},4e3)}}async function Ns({match:t,liveState:e=null,brandLogo:n=""}){var st,B,j,nt,ot,I,G,K,at,dt,yt;if(!t){D("Match record unavailable");return}try{(st=document.fonts)!=null&&st.ready&&await Promise.race([document.fonts.ready,new Promise(z=>setTimeout(z,450))])}catch{}const a=1080,i=1350,s=document.createElement("canvas");s.width=a,s.height=i;const o=s.getContext("2d"),r=(z,lt,ft,vt,ht)=>{const R=Math.min(ht,ft/2,vt/2);o.beginPath(),o.moveTo(z+R,lt),o.arcTo(z+ft,lt,z+ft,lt+vt,R),o.arcTo(z+ft,lt+vt,z,lt+vt,R),o.arcTo(z,lt+vt,z,lt,R),o.arcTo(z,lt,z+ft,lt,R),o.closePath()},l=(z,lt,ft,vt,ht,R,V,rt=1.5)=>{r(z,lt,ft,vt,ht),R&&(o.fillStyle=R,o.fill()),V&&(o.strokeStyle=V,o.lineWidth=rt,o.stroke())},c=z=>new Promise((lt,ft)=>{if(!z)return ft(new Error("empty"));const vt=new Image;!z.startsWith("data:")&&!z.startsWith("blob:")&&(vt.crossOrigin="anonymous");const ht=setTimeout(()=>ft(new Error("timeout")),5e3);vt.onload=()=>{clearTimeout(ht),lt(vt)},vt.onerror=()=>{clearTimeout(ht),ft(new Error("failed"))},vt.src=z}),d=o.createLinearGradient(0,0,0,i);d.addColorStop(0,"#0F1117"),d.addColorStop(.5,"#190B11"),d.addColorStop(1,"#0F1117"),o.fillStyle=d,o.fillRect(0,0,a,i),l(38,38,a-76,i-76,36,"#FFFFFF","#E2E4EB",2);const u=64,p=64,f=a-128,m=420;o.save(),r(u,p,f,m,28),o.clip();const y=o.createLinearGradient(u,p,u+f,p+m);y.addColorStop(0,"#101218"),y.addColorStop(.6,"#230A13"),y.addColorStop(1,"#3D0F1C"),o.fillStyle=y,o.fillRect(u,p,f,m);let b=null;try{b=await c(n||Y.logoPath)}catch{try{b=await c(Y.logoPath)}catch{}}b&&(o.save(),o.drawImage(b,u+30,p+26,56,56),o.restore()),o.textAlign="left",o.fillStyle="#FFFFFF",o.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',o.fillText("REHAN DOMINATORS MAHUAWAN",u+98,p+50),o.fillStyle="rgba(255,255,255,0.72)",o.font='600 14px "Plus Jakarta Sans", sans-serif',o.fillText("OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR",u+98,p+72);const S=M(t.tournament||t.matchType||"OFFICIAL MATCH").slice(0,30);o.font='700 14px "JetBrains Mono", monospace';const w=Math.min(340,Math.max(150,o.measureText(S).width+32));l(u+f-w-26,p+34,w,36,18,"rgba(255,255,255,0.12)","rgba(255,255,255,0.25)",1.2),o.textAlign="center",o.fillStyle="#F8FAFC",o.fillText(S,u+f-w/2-26,p+57);const k=[M(t.date||t.matchDate||""),M(t.venueName||t.venue||"Mahuawan Ground")].filter(Boolean).join(" · ");o.fillStyle="#FCA5A5",o.font='700 16px "Plus Jakarta Sans", sans-serif',o.fillText(k.slice(0,68),a/2,p+128);const $=M(t.opponent||"Opponent XI").slice(0,24);o.fillStyle="#FFFFFF",o.font='800 34px "Outfit", "Plus Jakarta Sans", sans-serif',o.fillText(`RDM  vs  ${$}`,a/2,p+178);const A=(f-76)/2,C=p+206;l(u+26,C,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),l(u+50+A,C,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),o.textAlign="center",o.fillStyle="rgba(255,255,255,0.75)",o.font='700 15px "Plus Jakarta Sans", sans-serif',o.fillText("REHAN DOMINATORS",u+26+A/2,C+34),o.fillText($.toUpperCase(),u+50+A+A/2,C+34);const H=String(t.ourScore||(e?`${((j=(B=e.s)==null?void 0:B.R)==null?void 0:j.r)??0}/${((ot=(nt=e.s)==null?void 0:nt.R)==null?void 0:ot.w)??0}`:"—")),E=String(t.oppScore||(e?`${((G=(I=e.s)==null?void 0:I.O)==null?void 0:G.r)??0}/${((at=(K=e.s)==null?void 0:K.O)==null?void 0:at.w)??0}`:"—"));o.fillStyle="#FFFFFF",o.font='800 44px "JetBrains Mono", monospace',o.fillText(H,u+26+A/2,C+86),o.fillText(E,u+50+A+A/2,C+86);const T=t.ourOvers?`${t.ourOvers} Ov`:t.overs?`${t.overs} Ov`:"",O=t.oppOvers?`${t.oppOvers} Ov`:t.overs?`${t.overs} Ov`:"";o.fillStyle="rgba(255,255,255,0.68)",o.font='600 15px "JetBrains Mono", monospace',T&&o.fillText(T,u+26+A/2,C+112),O&&o.fillText(O,u+50+A+A/2,C+112);const W=M([t.result,t.margin].filter(Boolean).join(" · ")||t.matchStatus||"Match Result"),_=/won|win|victory|champion/i.test(String(t.result||""));l(u+26,p+352,f-52,48,14,_?"rgba(16, 185, 129, 0.24)":"rgba(225, 29, 72, 0.28)",_?"rgba(52, 211, 153, 0.55)":"rgba(251, 113, 133, 0.5)",1.5),o.fillStyle=_?"#A7F3D0":"#FECDD3",o.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',o.fillText(W.slice(0,56),a/2,p+383),o.restore();let F=p+m+28;const tt=(f-22)/2,L=440;l(u,F,tt,L,24,"#F6F7FA","#E4E6EE",1.5),l(u+tt+22,F,tt,L,24,"#F6F7FA","#E4E6EE",1.5),o.textAlign="left",o.fillStyle="#C81E25",o.font='700 14px "Plus Jakarta Sans", sans-serif',o.fillText("RDM TOP BATTERS",u+24,F+38),o.fillText("RDM TOP BOWLERS",u+tt+46,F+38),o.fillStyle="#0F172A",o.font='700 22px "Outfit", sans-serif',o.fillText("Batting Leaders",u+24,F+68),o.fillText("Bowling Leaders",u+tt+46,F+68);const N=[...((dt=e==null?void 0:e.bt)==null?void 0:dt.R)||[]].filter(z=>z&&z.n).sort((z,lt)=>Number(lt.r||0)-Number(z.r||0)||Number(z.b||0)-Number(lt.b||0)).slice(0,3),U=[...((yt=e==null?void 0:e.bw)==null?void 0:yt.R)||[]].filter(z=>z&&z.n).sort((z,lt)=>Number(lt.w||0)-Number(z.w||0)||Number(z.r||0)-Number(lt.r||0)).slice(0,3);for(let z=0;z<3;z++){const lt=F+94+z*106,ft=N[z];l(u+20,lt,tt-40,92,16,"#FFFFFF","#E4E6EE",1.2),ft?(o.textAlign="left",o.fillStyle="#0F172A",o.font='700 19px "Plus Jakarta Sans", sans-serif',o.fillText(M(ft.n).slice(0,20),u+36,lt+36),o.fillStyle="#64748B",o.font='600 14px "JetBrains Mono", monospace',o.fillText(`${Number(ft.f4||0)}×4 · ${Number(ft.f6||0)}×6`,u+36,lt+66),o.textAlign="right",o.fillStyle="#C81E25",o.font='800 24px "JetBrains Mono", monospace',o.fillText(`${Number(ft.r||0)}(${Number(ft.b||0)})`,u+tt-36,lt+54)):z===0&&(o.textAlign="center",o.fillStyle="#64748B",o.font='600 16px "Plus Jakarta Sans", sans-serif',o.fillText(t.batting?String(t.batting).slice(0,28):"Scorecard summary recorded",u+tt/2,lt+52));const vt=U[z],ht=u+tt+42;if(l(ht,lt,tt-40,92,16,"#FFFFFF","#E4E6EE",1.2),vt){const R=`${Math.floor(Number(vt.b||0)/6)}.${Number(vt.b||0)%6}`;o.textAlign="left",o.fillStyle="#0F172A",o.font='700 19px "Plus Jakarta Sans", sans-serif',o.fillText(M(vt.n).slice(0,20),ht+16,lt+36),o.fillStyle="#64748B",o.font='600 14px "JetBrains Mono", monospace',o.fillText(`${R} Overs · ${Number(vt.m||0)}M`,ht+16,lt+66),o.textAlign="right",o.fillStyle="#0F172A",o.font='800 24px "JetBrains Mono", monospace',o.fillText(`${Number(vt.w||0)}/${Number(vt.r||0)}`,ht+tt-56,lt+54)}else z===0&&(o.textAlign="center",o.fillStyle="#64748B",o.font='600 16px "Plus Jakarta Sans", sans-serif',o.fillText(t.bowling?String(t.bowling).slice(0,28):"Bowling summary recorded",ht+(tt-40)/2,lt+52))}F+=L+26,l(u,F,f,110,22,"#FFFBEB","#FCD34D",1.5),o.textAlign="left",o.fillStyle="#B45309",o.font='700 14px "Plus Jakarta Sans", sans-serif',o.fillText("PLAYER OF THE MATCH",u+26,F+38),o.fillStyle="#0F172A",o.font='800 30px "Outfit", "Plus Jakarta Sans", sans-serif',o.fillText(t.potm?`★ ${M(t.potm)}`:"Team Effort · Rehan Dominators Mahuawan",u+26,F+80),F+=132,o.strokeStyle="#E4E6EE",o.lineWidth=1.5,o.beginPath(),o.moveTo(u,F),o.lineTo(u+f,F),o.stroke();const et=114,x=u+f-et-6,v=F+18;try{l(x-6,v-6,et+12,et+12,12,"#FFFFFF","#D4D4DD",1.5),Ga(o,`${Y.websiteUrl}#matches`,x,v,et,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}o.textAlign="left",o.fillStyle="#C81E25",o.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',o.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",u+8,F+48),o.fillStyle="#0F172A",o.font='700 15px "JetBrains Mono", monospace',o.fillText("REHAN DOMINATORS MAHUWAN · MATCH POSTER",u+8,F+80),o.fillStyle="#64748B",o.font='600 14px "Plus Jakarta Sans", sans-serif',o.fillText("Scan QR for complete ball-by-ball scorecard & league tables",u+8,F+108);const q=`RDM-vs-${String(t.opponent||"Match").replace(/[^a-zA-Z0-9]+/g,"-")}-Poster.png`;let Q=null;try{Q=await new Promise(z=>{try{s.toBlob(z,"image/png")}catch{z(null)}})}catch{}let J="";try{J=s.toDataURL("image/png")}catch{}const X=await Ii({dataUrl:J,blob:Q,fileName:q,playerId:""});(X==null?void 0:X.method)==="gallery"?D("Match poster saved to Gallery"):(X==null?void 0:X.method)==="share"?D("Choose Photos / Gallery to save poster"):(X==null?void 0:X.method)==="downloads"?D("Match poster downloaded"):(X==null?void 0:X.method)==="preview"&&el({dataUrl:X.dataUrl||J,blob:X.blob||Q,fileName:X.fileName||q,playerName:`vs ${$}`,playerId:""})}function el({dataUrl:t,blob:e,fileName:n,playerName:a="Player",playerId:i=""}){var c,d;const s=document.createElement("div");s.className="sheetOverlay show";const o=t||(e&&typeof URL<"u"?URL.createObjectURL(e):""),r=i?`${Y.websiteUrl}?downloadCard=${encodeURIComponent(i)}`:Y.websiteUrl;s.innerHTML=`
    <div class="sheetCard is-wide" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(a)} · Player Card</h3>
          <p class="sheetSub">Tap Open in Chrome to save PNG immediately, or update the APK once for direct 1-tap Gallery saving.</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="cardPreviewImgWrap">
        <img src="${h(o)}" alt="${h(a)} Card">
      </div>
      <div class="equalBtnGrid">
        <button type="button" class="btnPrimary btnSm" id="btnCardOpenChrome">Open in Chrome &amp; Save</button>
        <button type="button" class="btnSecondary btnSm" id="btnCardPreviewShare">Share / Save via App</button>
      </div>
    </div>
  `,document.body.appendChild(s);const l=pe(s);s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",u=>{u.target===s&&l()}),(c=s.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await bn(r)||D("Unable to open browser — check internet connection")}),(d=s.querySelector("#btnCardPreviewShare"))==null||d.addEventListener("click",async()=>{var u;try{if(typeof window<"u"&&((u=window.RdmAndroidBridge)!=null&&u.saveImageToGallery)&&t&&window.RdmAndroidBridge.saveImageToGallery(t,n||"RDM-Player-Card.png")){D("Player card saved to Gallery"),l();return}if(e&&typeof File<"u"&&navigator.share){const p=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[p]})){await navigator.share({files:[p],title:n||"RDM Player Card"}),D("Choose Photos / Gallery to save card"),l();return}}}catch(p){if(p&&p.name==="AbortError")return}D('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function nl({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:a,onOpenAppSettings:i,onOpenInstallSettings:s,onMarkAllRead:o,onClearAlerts:r,onOpenAlertTarget:l}){var f,m,y,b,S;const c=document.createElement("div");c.className="sheetOverlay show";const d=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],u=w=>w.length?`
      <div class="alertList">
        ${w.map((k,$)=>`
          <button type="button" class="alertRow ${k.read?"":"is-unread"}" data-alert-idx="${$}">
            <div class="alertRowTop">
              <strong>${h(M(k.title||"RDM Update"))}</strong>
              <span>${k.timeMs?new Date(k.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${h(M(k.body||""))}</p>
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
        ${d.map(w=>`
          <div class="permRow">
            <div class="permCopy">
              <strong>${h(w.label)}</strong>
              <span>${h(w.desc)}</span>
            </div>
            <span class="permBadge ${w.granted?"is-ok":"is-needed"}">${w.granted?"Allowed":"Needed"}</span>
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
  `,document.body.appendChild(c);const p=pe(c);c.querySelector("[data-close-sheet]").onclick=p,c.addEventListener("click",w=>{w.target===c&&p()}),(f=c.querySelector("[data-allow-all]"))==null||f.addEventListener("click",async w=>{const k=w.currentTarget;k.disabled=!0;try{const $=await(a==null?void 0:a());D($!=null&&$.notifications?"All permissions updated":"Please allow permissions when prompted"),p()}catch{k.disabled=!1}}),(m=c.querySelector("[data-open-settings]"))==null||m.addEventListener("click",()=>{i==null||i()}),(y=c.querySelector("[data-install-perm]"))==null||y.addEventListener("click",()=>{s==null||s()}),(b=c.querySelector("[data-mark-read]"))==null||b.addEventListener("click",()=>{o==null||o(),c.querySelectorAll(".alertRow.is-unread").forEach(w=>w.classList.remove("is-unread")),D("All alerts marked read")}),(S=c.querySelector("[data-clear-alerts]"))==null||S.addEventListener("click",()=>{r==null||r();const w=c.querySelector("#rdmAlertsInboxWrap");w&&(w.innerHTML=u([])),D("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(w=>{w.addEventListener("click",()=>{const k=e[Number(w.dataset.alertIdx)];o==null||o(),p(),k!=null&&k.target&&typeof l=="function"&&l(k.target)})})}function Ru({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:a=0,notes:i,forceUpdate:s=!1,isNative:o=!1,needsInstallPermission:r=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const u=document.createElement("div");u.id="rdmUpdateSheetOverlay",u.className="sheetOverlay show";let p=!!(o&&r);const f=o?p?"Allow App Updates Setting":`Update App In-Place (v${h(n)})`:`Download APK v${h(n)}`,m=Number(e)>0?` (Code ${Number(e)})`:"",y=Number(a)>0?` (Code ${Number(a)})`:"",b=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(a)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};u.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${o?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
        ${s?"":'<button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${h(t)}${h(m)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${h(n)}${h(y)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${h(i||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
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
      <div class="sheetActions"${s?' style="grid-template-columns:1fr;"':""}>
        ${s?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${f}</button>
      </div>
    </div>
  `,document.body.appendChild(u);const S=pe(u),w=u.querySelector("#rdmUpdatePermBox"),k=u.querySelector("#rdmUpdateProgressWrap"),$=u.querySelector("#rdmUpdateStatusText"),A=u.querySelector("#rdmUpdatePercentText"),C=u.querySelector("#rdmUpdateProgressFill"),H=u.querySelector("#rdmUpdateErrorBox"),E=u.querySelector("[data-download]"),T=u.querySelector("[data-later]");let O=()=>{};const W=()=>{O(),S()};typeof d=="function"&&(O=d(({percent:F=0,downloadedBytes:tt=0,totalBytes:L=0})=>{k.style.display="block",H.style.display="none";const N=Math.max(0,Math.min(100,Number(F)||0));C.style.width=`${N}%`,A.textContent=`${N}%`;const U=(tt/(1024*1024)).toFixed(1);if(L>0){const et=(L/1048576).toFixed(1);$.textContent=N>=100?"Verifying & opening Android updater...":`Downloading ${U} / ${et} MB...`}else $.textContent=`Downloading ${U} MB...`}));const _=u.querySelector("[data-close-sheet]");_&&!s&&(_.onclick=()=>{b(),W()}),T&&(T.onclick=()=>{b(),W()}),s||u.addEventListener("click",F=>{F.target===u&&(b(),W())}),E.onclick=async()=>{if(H.style.display="none",o&&p){p=!1,w.style.display="none",E.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!o){typeof l=="function"&&l(),s||W();return}E.disabled=!0,E.textContent="Downloading Update...",k.style.display="block",$.textContent="Starting secure download...";try{const F=await(l==null?void 0:l());if(F&&F.needsPermission){p=!0,w.style.display="flex",k.style.display="none",E.disabled=!1,E.textContent="Allow App Updates Setting";return}$.textContent="Installer ready. Confirm Update on Android prompt.",A.textContent="100%",C.style.width="100%",E.disabled=!1,E.textContent=`Install Update v${n}`,s||setTimeout(()=>W(),900)}catch(F){E.disabled=!1,E.textContent=`Retry Update (v${n})`,H.textContent=(F==null?void 0:F.message)||"Unable to download update. Please check your connection and try again.",H.style.display="block"}}}function Xt({title:t,subtitle:e="",bodyHtml:n="",wide:a=!1,onReady:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard${a?" is-wide":""}" role="dialog" aria-modal="true">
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
  `,document.body.appendChild(s);const o=pe(s);return s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",r=>{r.target===s&&o()}),typeof i=="function"&&i(s,o),o}function Wr(t,{label:e="4-Digit Edit PIN",allowReveal:n=!0}={}){return`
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
  `}function Vr(t,e,n){const a=t.querySelector(`#${e}`),i=t.querySelector(`[data-pin-wrap="${e}"]`),s=t.querySelector(`[data-pin-reveal="${e}"]`),o=Array.from((i==null?void 0:i.querySelectorAll("[data-pin-slot]"))||[]);let r=!1;const l=()=>{const c=$a((a==null?void 0:a.value)||"");a&&a.value!==c&&(a.value=c),o.forEach((d,u)=>{const p=c[u]||"";d.textContent=p?r?p:"•":"",d.classList.toggle("is-filled",!!p),d.classList.toggle("is-active",u===Math.min(c.length,3))})};return a==null||a.addEventListener("input",()=>{l(),typeof n=="function"&&n(a.value)}),a==null||a.addEventListener("focus",()=>{i==null||i.classList.add("is-focused"),l()}),a==null||a.addEventListener("blur",()=>{i==null||i.classList.remove("is-focused")}),s==null||s.addEventListener("click",()=>{r=!r,a&&(a.type=r?"text":"password"),s.textContent=r?"Hide":"Show",l(),a==null||a.focus()}),l(),{input:a,syncVisual:l}}function Tu({player:t,biometricAvailable:e=!1,onBiometricUnlock:n,onUnlocked:a,onOpenPasswordReset:i}){var S;const s=document.createElement("div");s.className="sheetOverlay show";const o=M((t==null?void 0:t.name)||"Player");s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Edit Security Lock</span>
          <h3>Enter 4-Digit Edit PIN</h3>
          <p class="sheetSub">${h(o)} · Verify PIN before editing profile</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinVerifyForm" class="formStack">
        <div class="pinSecurityShieldRow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>Editing unlocks for 15 minutes during this session and locks automatically on sign-out.</span>
        </div>
        ${Wr("rdmApkPinInput",{label:"4-Digit Profile Edit PIN",allowReveal:!0})}
        <div class="pinErrorBanner" id="rdmApkPinErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary" id="rdmApkPinSubmit">Unlock Editing</button>
          ${e?'<button type="button" class="btnSecondary" id="rdmApkPinBiometric">Use Fingerprint / Face</button>':""}
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
        <button type="button" class="linkInlineBtn" id="rdmApkPinForgot">Forgot PIN? Reset with Player Password</button>
      </form>
    </div>
  `,document.body.appendChild(s);const r=pe(s);let l=null;const c=()=>{clearInterval(l),r()},d=s.querySelector("#rdmApkPinVerifyForm"),u=s.querySelector("#rdmApkPinErr"),p=s.querySelector("#rdmApkPinSubmit"),f=s.querySelector("#rdmApkPinBiometric"),{input:m,syncVisual:y}=Vr(s,"rdmApkPinInput",()=>{Lr(t==null?void 0:t.id)<=0&&(u.hidden=!0)}),b=()=>{const w=Lr(t==null?void 0:t.id);return w>0?(u.textContent=`Too many wrong attempts. Try again in ${w}s or reset PIN with your Password.`,u.hidden=!1,p.disabled=!0):p.disabled&&!l&&(p.disabled=!1),w};return b()>0&&(l=setInterval(()=>{if(!s.isConnected)return clearInterval(l);b()<=0&&(clearInterval(l),l=null,u.hidden=!0,p.disabled=!1)},1e3)),s.querySelector("[data-close-sheet]").onclick=c,s.querySelector("[data-cancel-pin]").onclick=c,s.addEventListener("click",w=>{w.target===s&&c()}),(S=s.querySelector("#rdmApkPinForgot"))==null||S.addEventListener("click",()=>{c(),typeof i=="function"&&i()}),f==null||f.addEventListener("click",async()=>{if(typeof n=="function"){f.disabled=!0;try{if(await n()){c(),D("Unlocked via biometrics"),typeof a=="function"&&a();return}}catch(w){u.textContent=(w==null?void 0:w.message)||"Biometric verification cancelled.",u.hidden=!1}f.disabled=!1}}),d==null||d.addEventListener("submit",async w=>{w.preventDefault();const k=$a((m==null?void 0:m.value)||"");if(m&&(m.value=k),y(),!za(k)){u.textContent="Enter your exact 4-digit numeric PIN.",u.hidden=!1,m==null||m.focus();return}p.disabled=!0;try{const $=await Zd(t==null?void 0:t.id,k);if($.ok){c(),D("Editing unlocked"),typeof a=="function"&&a();return}$.code==="LOCKED_OUT"?(clearInterval(l),b(),l=setInterval(()=>{if(!s.isConnected)return clearInterval(l);b()<=0&&(clearInterval(l),l=null,u.hidden=!0,p.disabled=!1)},1e3)):(u.textContent=`Incorrect PIN. ${$.attemptsLeft} attempt${$.attemptsLeft===1?"":"s"} remaining.`,u.hidden=!1,p.disabled=!1,m&&(m.value=""),y(),m==null||m.focus())}catch($){u.textContent=($==null?void 0:$.message)||"Unable to verify PIN right now.",u.hidden=!1,p.disabled=!1}}),setTimeout(()=>m==null?void 0:m.focus(),60),c}function Lu({player:t,mode:e="setup",cloudSyncDefault:n=!0,verifyPassword:a,onSavePinCloud:i,onChanged:s}){const o=document.createElement("div");o.className="sheetOverlay show";const r=M((t==null?void 0:t.name)||"Player"),l=e==="remove",c={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},d={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};o.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${h(c[e]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${h(c[e]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${h(r)} · ${h(d[e]||"")}</p>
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
          ${Wr("rdmApkPinNew",{label:e==="setup"?"New 4-Digit Edit PIN":"New 4-Digit PIN",allowReveal:!0})}
          ${Wr("rdmApkPinConfirm",{label:"Confirm 4-Digit PIN",allowReveal:!1})}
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
  `,document.body.appendChild(o);const u=pe(o);o.querySelector("[data-close-sheet]").onclick=u,o.querySelector("[data-cancel-pin]").onclick=u,o.addEventListener("click",C=>{C.target===o&&u()});const p=o.querySelector("#rdmApkPinManageForm"),f=o.querySelector("#rdmApkPinPw"),m=o.querySelector("#rdmApkPinPwToggle"),y=o.querySelector("#rdmApkPinManageErr"),b=o.querySelector("#rdmApkPinManageSubmit"),S=o.querySelector("#rdmApkPinCloudSync");m==null||m.addEventListener("click",()=>{if(!f)return;const C=f.type==="password";f.type=C?"text":"password",m.textContent=C?"Hide":"Show"});const w=l?null:Vr(o,"rdmApkPinNew",()=>{y.hidden=!0}),k=l?null:Vr(o,"rdmApkPinConfirm",()=>{y.hidden=!0}),$=w==null?void 0:w.input,A=k==null?void 0:k.input;return p==null||p.addEventListener("submit",async C=>{C.preventDefault(),y.hidden=!0;const H=String((f==null?void 0:f.value)||"");if(!H.trim()){y.textContent="Enter your Player Password to continue.",y.hidden=!1,f==null||f.focus();return}let E="";if(!l){E=$a(($==null?void 0:$.value)||"");const T=$a((A==null?void 0:A.value)||"");if(!za(E)){y.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",y.hidden=!1,$==null||$.focus();return}if(E!==T){y.textContent="PIN confirmation does not match.",y.hidden=!1,A==null||A.focus();return}}b.disabled=!0;try{if(!await(a==null?void 0:a(t==null?void 0:t.id,H))){y.textContent="Incorrect Player Password.",y.hidden=!1,b.disabled=!1,f==null||f.focus();return}if(l)Vi(t==null?void 0:t.id),typeof i=="function"&&await i(t==null?void 0:t.id,"").catch(()=>{}),u(),D("Edit PIN lock removed");else{const O=await Qd(t==null?void 0:t.id,E,{cloudSync:!!(S!=null&&S.checked)});S!=null&&S.checked&&typeof i=="function"&&O&&await i(t==null?void 0:t.id,O).catch(()=>{}),u(),D(e==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")}typeof s=="function"&&s()}catch(T){y.textContent=(T==null?void 0:T.message)||"Unable to save PIN settings.",y.hidden=!1,b.disabled=!1}}),setTimeout(()=>f==null?void 0:f.focus(),60),u}const al="RDM_APPLE_SUITE_V1",Nu=new Set(["ledger","attendance","kits","scouting","reminder"]),ce={calc:{target:128,overs:12,runs:64,wickets:2,bowled:36},remLang:"HI"};function Bu(){try{return JSON.parse(localStorage.getItem(al)||"{}")||{}}catch{return{}}}function He(t){try{localStorage.setItem(al,JSON.stringify(t))}catch{}}function Bs(){const t=Bu();return{ledger:[{date:"2026-12-01",item:"MPL Entry Fund Collected",type:"IN",amt:2500},{date:"2026-12-05",item:"Match Balls & Tape",type:"OUT",amt:650}],attendance:{},kits:{},scouting:[{team:"Mahuawan Lions XI",danger:"Aggressive powerplay openers",plan:"Hard length early, yorkers at death"}],...t}}function Wt(t,e,n,a,i,s){t.beginPath(),t.moveTo(e+s,n),t.arcTo(e+a,n,e+a,n+i,s),t.arcTo(e+a,n+i,e,n+i,s),t.arcTo(e,n+i,e,n,s),t.arcTo(e,n,e+a,n,s),t.closePath()}function rl(t){const n=(Array.isArray(g.stats)?g.stats:[]).find(a=>String(a.playerId||a.id||a._docId||"")===String(t))||{};return{matches:+n.matches||0,runs:+n.runs||0,balls:+n.ballsFaced||0,hs:+n.highScore||0,sr:+n.strikeRate||0,wkts:+n.wickets||0,econ:+n.economy||0,last5:String(n.last5||"")}}function da(t){return String(t||"").replace(/[A-Za-z]/g,e=>{const n=e.charCodeAt(0);return String.fromCodePoint(n>=97?120406+(n-97):120380+(n-65))})}function sl(t,e){const n=document.createElement("a");n.download=e,n.href=t,n.click()}function ol(t){const e=(g.players||[]).find(m=>m.id===t)||(g.players||[])[0];if(!e)return;const n=rl(e.id),a=oe[e.id]||e.id,i=document.createElement("canvas");i.width=1080,i.height=680;const s=i.getContext("2d"),o=s.createLinearGradient(0,0,1080,680);o.addColorStop(0,"#09090d"),o.addColorStop(.55,"#141522"),o.addColorStop(1,"#0b0d14"),s.fillStyle=o,s.fillRect(0,0,1080,680);const r=s.createRadialGradient(900,110,10,900,110,460);r.addColorStop(0,"rgba(99, 102, 241, 0.28)"),r.addColorStop(1,"rgba(99, 102, 241, 0)"),s.fillStyle=r,s.fillRect(0,0,1080,680),Wt(s,28,28,1024,624,42),s.strokeStyle="rgba(255, 255, 255, 0.16)",s.lineWidth=2,s.stroke();const l=s.createLinearGradient(80,0,1e3,0);l.addColorStop(0,"rgba(245, 200, 105, 0)"),l.addColorStop(.5,"rgba(245, 200, 105, 0.72)"),l.addColorStop(1,"rgba(245, 200, 105, 0)"),s.fillStyle=l,s.fillRect(140,29,800,3),s.fillStyle="rgba(255, 255, 255, 0.62)",s.font="600 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText("OFFICIAL PLAYER PASS",72,86),s.fillStyle="#f5c869",s.textAlign="right",s.font="700 20px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText("REHAN DOMINATORS MAHUAWAN",1008,86),s.textAlign="left",s.fillStyle="rgba(255, 255, 255, 0.10)",s.fillRect(72,112,936,1.5),s.strokeStyle="rgba(255, 255, 255, 0.28)",s.lineWidth=3,s.beginPath(),s.arc(166,266,86,0,Math.PI*2),s.stroke(),s.fillStyle="#ffffff",s.font="700 50px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText(String(e.name||"Player"),288,232),s.fillStyle="rgba(255, 255, 255, 0.74)",s.font="500 24px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText(String(e.role||"Squad Player"),288,272);const c=(m,y,b,S,w)=>{s.font="600 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif";const k=s.measureText(b).width+30;return Wt(s,m,y,k,38,19),s.fillStyle=S,s.fill(),s.fillStyle=w,s.fillText(b,m+15,y+25),m+k+10};let d=288;d=c(d,294,`${e.id} · ${a}`,"rgba(255,255,255,0.12)","#f8fafc"),e.jersey&&c(d,294,`Jersey #${e.jersey}`,"rgba(245,200,105,0.18)","#f5c869"),[["MATCHES",n.matches],["RUNS",n.runs],["STRIKE RATE",n.sr||"—"],["WICKETS",n.wkts]].forEach(([m,y],b)=>{const S=72+b*168,w=410;Wt(s,S,w,154,128,22),s.fillStyle="rgba(255, 255, 255, 0.06)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.12)",s.lineWidth=1.5,s.stroke(),s.fillStyle="rgba(255, 255, 255, 0.56)",s.font="600 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText(m,S+20,w+40),s.fillStyle="#ffffff",s.font="700 40px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText(String(y),S+20,w+98)}),Wt(s,780,296,228,256,28),s.fillStyle="#ffffff",s.fill();try{Ga(s,`${Y.websiteUrl}#player=${encodeURIComponent(e.id)}`,804,314,180,{fg:"#09090d",bg:"#ffffff",quietModules:1})}catch{}s.fillStyle="#334155",s.textAlign="center",s.font="700 15px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText("SCAN FOR LIVE STATS",894,528),s.textAlign="left",s.fillStyle="rgba(255, 255, 255, 0.45)",s.font="500 18px -apple-system, BlinkMacSystemFont, system-ui, sans-serif",s.fillText("Mahuawan · Gopalganj, Bihar · rehandominatorsmahuawan.github.io",72,608);const p=()=>{sl(i.toDataURL("image/png"),`RDM-Pass-${e.id}.png`),D(`${e.name} Apple-style ID Card downloaded!`)},f=new Image;f.crossOrigin="anonymous",f.onload=()=>{s.save(),s.beginPath(),s.arc(166,266,82,0,Math.PI*2),s.closePath(),s.clip(),s.drawImage(f,84,184,164,164),s.restore(),p()},f.onerror=p,f.src=na(e.image)||Y.logoPath}const Gr={royal:{label:"Royal",bg0:"#030611",bg1:"#0C1736",bg2:"#040710",glowA:"rgba(99, 102, 241, 0.38)",glowB:"rgba(56, 189, 248, 0.24)",beam:"rgba(186, 220, 255, 0.14)",turf:"rgba(16, 185, 129, 0.16)",turfDeep:"rgba(6, 78, 59, 0.34)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#C68E28",cardA:"#818CF8",cardB:"#38BDF8",swatch:"#4F46E5"},gold:{label:"Gold",bg0:"#090602",bg1:"#231807",bg2:"#080502",glowA:"rgba(245, 158, 11, 0.36)",glowB:"rgba(253, 224, 71, 0.22)",beam:"rgba(254, 240, 178, 0.15)",turf:"rgba(132, 204, 22, 0.10)",turfDeep:"rgba(54, 83, 20, 0.26)",gold:"#FDE047",goldLight:"#FEF9C3",goldDeep:"#CA8A04",cardA:"#FBBF24",cardB:"#FB923C",swatch:"#D97706"},crimson:{label:"Crimson",bg0:"#0E0207",bg1:"#2D0A18",bg2:"#0B0206",glowA:"rgba(244, 63, 94, 0.40)",glowB:"rgba(245, 200, 105, 0.24)",beam:"rgba(254, 205, 211, 0.14)",turf:"rgba(16, 185, 129, 0.12)",turfDeep:"rgba(6, 78, 59, 0.28)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#B45309",cardA:"#FB7185",cardB:"#FBBF24",swatch:"#E11D48"},emerald:{label:"Turf",bg0:"#020E09",bg1:"#092B1D",bg2:"#020B07",glowA:"rgba(16, 185, 129, 0.38)",glowB:"rgba(56, 189, 248, 0.22)",beam:"rgba(167, 243, 208, 0.14)",turf:"rgba(16, 185, 129, 0.22)",turfDeep:"rgba(6, 78, 59, 0.40)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#CA8A04",cardA:"#34D399",cardB:"#38BDF8",swatch:"#059669"}};let sn=null;const Fo=new Map;function il(t){if(sn&&sn.complete&&sn.naturalWidth>0){t(sn);return}const e=Array.from(document.querySelectorAll("img")).find(s=>/rdm-logo/i.test(s.getAttribute("src")||"")&&s.complete&&s.naturalWidth>0);if(e){sn=e,t(e);return}const n=[Y.logoPath,"assets/rdm-logo.png?v=38000","assets/rdm-logo.png","./assets/rdm-logo.png",g.brandLogo].filter(Boolean);let a=0;const i=()=>{if(a>=n.length){t(null);return}const s=n[a++],o=new Image;/^https?:/i.test(s)&&(o.crossOrigin="anonymous"),o.onload=()=>{sn=o,t(o)},o.onerror=i,o.src=s};i()}function ll(t,e){const n=String(t||"").trim();if(!n){e(null);return}const a=Fo.get(n);if(a&&a.complete&&a.naturalWidth>0){e(a);return}const i=new Image;/^https?:/i.test(n)&&(i.crossOrigin="anonymous"),i.onload=()=>{Fo.set(n,i),e(i)},i.onerror=()=>e(null),i.src=n}function Uo(t,e,n,a,i){const s=e.naturalWidth||e.width,o=e.naturalHeight||e.height;if(!s||!o)return!1;const r=i*2,l=Math.max(r/s,r/o),c=s*l,d=o*l;return t.drawImage(e,n-c/2,a-d/2,c,d),!0}function ne(t,e,n,a,i,s,o){let r=a;for(;r>i&&(t.font=`${s} ${r}px ${o}`,!(t.measureText(e).width<=n));)r-=2;return t.font=`${s} ${r}px ${o}`,e}function Iu(t,e,n,a=2){const i=String(e||"").trim().split(/\s+/).filter(Boolean);if(!i.length)return[""];const s=[];let o=i[0];for(let r=1;r<i.length;r++){const l=`${o} ${i[r]}`;if(t.measureText(l).width<=n)o=l;else if(s.push(o),o=i[r],s.length===a-1){o=[o,...i.slice(r+1)].join(" ");break}}return s.push(o),s.slice(0,a)}let br=null;function cl(t){if(typeof document>"u"||!document.fonts||!document.fonts.load){t();return}if(!br){const e=['800 68px "Barlow Condensed"','700 42px "Barlow Condensed"','700 32px "Oswald"','800 18px "Outfit"','700 18px "Outfit"','600 18px "Plus Jakarta Sans"'],n=Promise.allSettled(e.map(i=>document.fonts.load(i))),a=new Promise(i=>setTimeout(i,1200));br=Promise.race([n,a])}br.then(()=>t(),()=>t())}function St(t,e){try{"letterSpacing"in t&&(t.letterSpacing=`${e}px`)}catch{}}function dl(t,e,n="royal",a=null,i=null){const s=e||(g.matches||[])[0]||{opponent:"Opponent XI",ourScore:"",oppScore:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),result:"One Team · One Dream · One Domination"},o=Gr[n]||Gr.royal;t.width=1080,t.height=1350;const r=t.getContext("2d"),l='"Barlow Condensed", "Oswald", "Outfit", sans-serif',c='"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',d='"Plus Jakarta Sans", "Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';St(r,0);const u=R=>{const V=String(R||"").trim();return!V||/^(tbd|tba|-|—)$/i.test(V)?"":V},p=R=>{const V=String(R||"").trim();if(!V)return"MATCHDAY";const rt=V.match(/^(\d{4})-(\d{2})-(\d{2})/);if(rt){const mt=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];return`${Number(rt[3])} ${mt[Number(rt[2])-1]||""} ${rt[1]}`}return V.toUpperCase().slice(0,18)},f=R=>{const V=String(R||"").match(/^(\d+)/);return V?Number(V[1]):-1},m=u(s.ourScore),y=u(s.oppScore),b=!!(m||y),S=String(s.result||"").trim(),w=f(m),k=f(y),$=b&&(/\b(rdm|rehan|dominators)\s+won\b/i.test(S)||w>=0&&k>=0&&w>k&&!/lost|opp.*won/i.test(S)),A=b&&!$&&(/\b(won|beat)\b/i.test(S)&&!/rdm|rehan|dominators/i.test(S)||w>=0&&k>=0&&k>w),C=r.createLinearGradient(0,0,0,1350);C.addColorStop(0,o.bg0),C.addColorStop(.28,o.bg1),C.addColorStop(.56,o.bg0),C.addColorStop(.84,o.bg1),C.addColorStop(1,o.bg2),r.fillStyle=C,r.fillRect(0,0,1080,1350),r.save();const H=r.createRadialGradient(540,995,40,540,995,620);H.addColorStop(0,"rgba(255, 255, 255, 0.08)"),H.addColorStop(.45,o.beam),H.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=H,r.fillRect(0,620,1080,460),r.strokeStyle="rgba(255,255,255,0.035)",r.lineWidth=2;for(let R=0;R<4;R++)r.beginPath(),r.ellipse(540,1020+R*28,760-R*55,190-R*20,0,Math.PI,Math.PI*2),r.stroke();r.restore(),r.save(),r.strokeStyle="rgba(255,255,255,0.018)",r.lineWidth=1;for(let R=-500;R<1600;R+=36)r.beginPath(),r.moveTo(R,0),r.lineTo(R+420,1350),r.stroke();r.restore();const E=r.createRadialGradient(268,735,30,268,735,520);E.addColorStop(0,o.glowA),E.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=E,r.fillRect(0,340,680,820);const T=r.createRadialGradient(812,735,30,812,735,520);T.addColorStop(0,o.glowB),T.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=T,r.fillRect(400,340,680,820);const O=(R,V,rt)=>{r.save(),r.beginPath(),r.moveTo(R,0),r.lineTo(rt,1060),r.lineTo(V,1060),r.closePath();const mt=r.createLinearGradient(R,0,(V+rt)/2,1060);mt.addColorStop(0,o.beam),mt.addColorStop(.5,"rgba(255,255,255,0.032)"),mt.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=mt,r.fill();const It=r.createRadialGradient(R,18,4,R,18,195);It.addColorStop(0,"rgba(255,252,240,0.72)"),It.addColorStop(.24,o.beam),It.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=It,r.fillRect(R-195,0,390,240);const _t=r.createLinearGradient(R-170,18,R+170,18);_t.addColorStop(0,"rgba(255,255,255,0)"),_t.addColorStop(.5,"rgba(255,250,235,0.38)"),_t.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=_t,r.fillRect(R-170,15,340,6),r.restore()};O(92,-180,630),O(988,450,1260),r.save();const W=968,_=r.createLinearGradient(0,W,0,1350);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(.24,o.turf),_.addColorStop(1,o.turfDeep),r.fillStyle=_,r.fillRect(0,W,1080,382);for(let R=-6;R<6;R++)Math.abs(R)%2!==0&&(r.fillStyle="rgba(255,255,255,0.025)",r.beginPath(),r.moveTo(540+R*56,W+18),r.lineTo(540+(R+1)*56,W+18),r.lineTo(540+(R+1)*168,1350),r.lineTo(540+R*168,1350),r.closePath(),r.fill());r.strokeStyle="rgba(245, 200, 105, 0.28)",r.lineWidth=2,r.beginPath(),r.ellipse(540,1020,560,68,0,Math.PI,Math.PI*2),r.stroke(),r.setLineDash([12,12]),r.strokeStyle="rgba(255,255,255,0.14)",r.lineWidth=1.5,r.beginPath(),r.ellipse(540,1090,340,44,0,Math.PI,Math.PI*2),r.stroke(),r.setLineDash([]);const F=r.createLinearGradient(0,994,0,1350);F.addColorStop(0,"rgba(245, 200, 105, 0.06)"),F.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),F.addColorStop(1,"rgba(245, 200, 105, 0.05)"),r.fillStyle=F,r.beginPath(),r.moveTo(494,994),r.lineTo(586,994),r.lineTo(682,1350),r.lineTo(398,1350),r.closePath(),r.fill(),r.strokeStyle="rgba(255,255,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(456,1058),r.lineTo(624,1058),r.stroke(),r.restore(),r.save(),r.strokeStyle="rgba(255,255,255,0.042)",r.lineWidth=2.5;for(let R=0;R<5;R++){const V=42+R*24;r.beginPath(),r.moveTo(V,560),r.lineTo(V+56,738),r.lineTo(V,916),r.stroke(),r.beginPath(),r.moveTo(1080-V,560),r.lineTo(1080-V-56,738),r.lineTo(1080-V,916),r.stroke()}r.restore(),r.save(),[[158,196,3.2,.58],[236,332,2.2,.42],[318,154,2.8,.52],[788,168,3.2,.58],[886,288,2.4,.46],[938,402,3,.48],[132,438,2.6,.4],[408,302,1.8,.5],[682,286,2,.48],[540,492,3.4,.54],[198,956,2.4,.36],[872,946,2.8,.4],[342,1034,2,.32],[748,1026,2.2,.36]].forEach(([R,V,rt,mt])=>{r.fillStyle=`rgba(253, 224, 130, ${mt})`,r.beginPath(),r.arc(R,V,rt,0,Math.PI*2),r.fill()}),r.restore(),Wt(r,28,28,1024,1294,42),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=2,r.stroke(),Wt(r,44,44,992,1262,32);const L=r.createLinearGradient(44,44,1036,1306);L.addColorStop(0,"rgba(245, 200, 105, 0.42)"),L.addColorStop(.5,"rgba(255, 255, 255, 0.14)"),L.addColorStop(1,"rgba(245, 200, 105, 0.42)"),r.strokeStyle=L,r.lineWidth=1.8,r.stroke();const N=(R,V,rt,mt)=>{r.save(),r.strokeStyle=o.gold,r.lineWidth=6,r.lineCap="round",r.beginPath(),r.moveTo(R+rt*56,V),r.lineTo(R,V),r.lineTo(R,V+mt*56),r.stroke(),r.restore()};N(64,64,1,1),N(1016,64,-1,1),N(64,1286,1,-1),N(1016,1286,-1,-1);const U=b?"OFFICIAL MATCH RESULT":String(s.status||"").toUpperCase().includes("LIVE")?"LIVE MATCHDAY":"UPCOMING FIXTURE";r.save(),r.strokeStyle="rgba(245, 200, 105, 0.52)",r.lineWidth=2,r.beginPath(),r.moveTo(146,104),r.lineTo(304,104),r.stroke(),r.beginPath(),r.moveTo(776,104),r.lineTo(934,104),r.stroke(),[[304,104],[776,104]].forEach(([R,V])=>{r.fillStyle=o.gold,r.beginPath(),r.moveTo(R,V-6),r.lineTo(R+6,V),r.lineTo(R,V+6),r.lineTo(R-6,V),r.closePath(),r.fill()}),Wt(r,322,78,436,52,26);const et=r.createLinearGradient(322,78,758,130);et.addColorStop(0,o.gold),et.addColorStop(.5,o.goldLight),et.addColorStop(1,o.goldDeep),r.fillStyle=et,r.fill(),r.textAlign="center",r.fillStyle="#110C04",St(r,2.5),ne(r,U,392,17,13,800,c),r.fillText(U,540,110),St(r,0),r.restore(),r.save();const x=250,v=r.createRadialGradient(540,x,24,540,x,178);v.addColorStop(0,"rgba(245, 200, 105, 0.36)"),v.addColorStop(.52,o.glowA),v.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=v,r.beginPath(),r.arc(540,x,178,0,Math.PI*2),r.fill();for(let R=0;R<40;R++){const V=R/40*Math.PI*2,rt=98,mt=R%5===0?112:105;r.strokeStyle=R%5===0?o.gold:"rgba(245, 200, 105, 0.32)",r.lineWidth=R%5===0?3:1.4,r.beginPath(),r.moveTo(540+Math.cos(V)*rt,x+Math.sin(V)*rt),r.lineTo(540+Math.cos(V)*mt,x+Math.sin(V)*mt),r.stroke()}const q=r.createLinearGradient(454,x-86,626,x+86);if(q.addColorStop(0,o.goldLight),q.addColorStop(.5,o.gold),q.addColorStop(1,o.goldDeep),r.beginPath(),r.arc(540,x,88,0,Math.PI*2),r.strokeStyle=q,r.lineWidth=6,r.stroke(),r.beginPath(),r.arc(540,x,82,0,Math.PI*2),r.fillStyle="#090F1E",r.fill(),r.clip(),a)try{Uo(r,a,540,x,82)}catch{}else r.fillStyle=o.gold,St(r,2),r.font=`800 56px ${l}`,r.textAlign="center",r.fillText("RDM",540,x+19),St(r,0);r.restore(),r.save(),r.textAlign="center",r.shadowColor="rgba(0,0,0,0.72)",r.shadowBlur=24,r.shadowOffsetY=8;const Q=r.createLinearGradient(0,372,0,442);Q.addColorStop(0,"#FFFFFF"),Q.addColorStop(.58,"#F8FAFC"),Q.addColorStop(1,"#CBD5E1"),r.fillStyle=Q,St(r,1.8),ne(r,"REHAN DOMINATORS MAHUAWAN",944,68,40,800,l),r.fillText("REHAN DOMINATORS MAHUAWAN",540,428),St(r,0),r.restore(),r.save(),r.textAlign="center",r.fillStyle=o.gold,St(r,3.6),ne(r,"◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",880,18,13,700,c),r.fillText("◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",540,466),St(r,0),r.restore();const J=r.createLinearGradient(220,488,860,488);J.addColorStop(0,"rgba(245,200,105,0)"),J.addColorStop(.5,"rgba(245,200,105,0.48)"),J.addColorStop(1,"rgba(245,200,105,0)"),r.strokeStyle=J,r.lineWidth=1.5,r.beginPath(),r.moveTo(220,488),r.lineTo(860,488),r.stroke();const X=String(s.opponent||"Opponent XI").trim(),st=X.split(/\s+/).slice(0,2).map(R=>R[0]||"").join("").toUpperCase()||"OP",B=m?s.ourOvers||s.overs?`${s.ourOvers||s.overs} OVERS`:"OFFICIAL INNINGS":s.overs?`${s.overs} OVERS · HOME`:"HOME TEAM",j=y?s.oppOvers||s.overs?`${s.oppOvers||s.overs} OVERS`:"OFFICIAL INNINGS":s.overs?`${s.overs} OVERS · AWAY`:"VISITING TEAM",nt=(R,V)=>{const rt=String(R||"").trim();if(rt.startsWith("rgba("))return rt;if(rt.startsWith("rgb("))return rt.replace(/^rgb\((.+)\)$/i,(It,_t)=>`rgba(${_t}, ${V})`);const mt=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(rt);if(mt){const It=mt[1].length===3?mt[1].split("").map(jt=>jt+jt).join(""):mt[1],_t=parseInt(It.slice(0,2),16),te=parseInt(It.slice(2,4),16),Kt=parseInt(It.slice(4,6),16);return`rgba(${_t}, ${te}, ${Kt}, ${V})`}return`rgba(255, 255, 255, ${V})`},ot=(R,V,rt,mt,It,_t,te)=>{r.save();const Kt=r.createRadialGradient(R,V,rt*.45,R,V,rt*1.58);Kt.addColorStop(0,te?"rgba(245, 200, 105, 0.42)":nt(_t,.34)),Kt.addColorStop(.45,te?"rgba(245, 200, 105, 0.22)":nt(_t,.14)),Kt.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=Kt,r.beginPath(),r.arc(R,V,rt*1.58,0,Math.PI*2),r.fill(),r.save(),r.strokeStyle=te?"rgba(245, 200, 105, 0.55)":"rgba(255, 255, 255, 0.22)",r.lineWidth=1.6,r.setLineDash([5,6]),r.beginPath(),r.arc(R,V,rt+11,0,Math.PI*2),r.stroke(),r.restore();const jt=rt-4;r.save(),r.beginPath(),r.arc(R,V,jt,0,Math.PI*2);const Ft=r.createRadialGradient(R-jt*.28,V-jt*.28,6,R,V,jt);mt?(Ft.addColorStop(0,"#141E35"),Ft.addColorStop(1,"#070C18")):(Ft.addColorStop(0,_t),Ft.addColorStop(1,"#0B1222")),r.fillStyle=Ft,r.fill(),r.clip();let Yt=!1;if(mt)try{Yt=Uo(r,mt,R,V,jt)}catch{Yt=!1}Yt||(r.textAlign="center",r.fillStyle="#FFFFFF",r.shadowColor="rgba(0,0,0,0.45)",r.shadowBlur=10,St(r,1.5),r.font=`800 46px ${l}`,r.fillText(It,R,V+16),St(r,0)),r.restore();const ee=r.createLinearGradient(R-rt,V-rt,R+rt,V+rt);te||Yt?(ee.addColorStop(0,o.goldLight),ee.addColorStop(.5,o.gold),ee.addColorStop(1,o.goldDeep)):(ee.addColorStop(0,"rgba(255,255,255,0.88)"),ee.addColorStop(.5,_t),ee.addColorStop(1,"rgba(255,255,255,0.34)")),r.beginPath(),r.arc(R,V,rt-2,0,Math.PI*2),r.strokeStyle=ee,r.lineWidth=te?5.5:4.5,r.stroke(),r.beginPath(),r.arc(R,V,jt-1,0,Math.PI*2),r.strokeStyle="rgba(255,255,255,0.22)",r.lineWidth=1.2,r.stroke(),r.restore()},I=(R,V,rt,mt,It,_t,te,Kt,jt,Ft,Yt,ee=null)=>{const Nt=R+rt/2;r.save(),r.shadowColor="rgba(0, 0, 0, 0.45)",r.shadowBlur=28,r.shadowOffsetY=14,Wt(r,R,V,rt,mt,36);const Ue=r.createLinearGradient(R,V,R,V+mt);Ue.addColorStop(0,"rgba(18, 26, 48, 0.80)"),Ue.addColorStop(.5,"rgba(10, 16, 32, 0.84)"),Ue.addColorStop(1,"rgba(6, 10, 22, 0.90)"),r.fillStyle=Ue,r.fill(),r.shadowColor="transparent",r.save(),Wt(r,R,V,rt,mt,36),r.clip();const Se=r.createRadialGradient(Nt,V+mt-20,10,Nt,V+mt-20,220);if(Se.addColorStop(0,Ft?"rgba(245, 200, 105, 0.24)":"rgba(255, 255, 255, 0.08)"),Se.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=Se,r.fillRect(R,V+mt-240,rt,240),r.restore(),Wt(r,R,V,rt,mt,36),r.strokeStyle=Ft?o.gold:Yt?"rgba(245, 200, 105, 0.44)":"rgba(255, 255, 255, 0.20)",r.lineWidth=Ft?3.5:2,r.stroke(),Wt(r,R+94,V+0,rt-188,7,3.5),r.fillStyle=Ft?o.gold:jt,r.fill(),Ft){Wt(r,Nt-76,V+20,152,30,15);const ut=r.createLinearGradient(Nt-76,V+20,Nt+76,V+50);ut.addColorStop(0,o.gold),ut.addColorStop(.5,o.goldLight),ut.addColorStop(1,o.goldDeep),r.fillStyle=ut,r.fill(),r.textAlign="center",r.fillStyle="#110C04",St(r,2),r.font=`800 12.5px ${c}`,r.fillText("★  WINNER",Nt,V+40),St(r,0)}else r.textAlign="center",r.fillStyle=Yt?"rgba(245, 200, 105, 0.86)":"rgba(255, 255, 255, 0.56)",St(r,2.2),r.font=`700 12.5px ${c}`,r.fillText(Yt?"HOME TEAM":"OPPONENT",Nt,V+39),St(r,0);ot(Nt,V+124,58,ee,_t,jt,Ft);const an=String(It).toUpperCase();r.textAlign="center",r.fillStyle="#FFFFFF",St(r,1),r.font=`800 34px ${l}`;const $t=Iu(r,an,rt-44,2);$t.length===1?(ne(r,$t[0],rt-40,38,22,800,l),r.fillText($t[0],Nt,V+232)):(ne(r,$t[0],rt-40,31,19,800,l),r.fillText($t[0],Nt,V+219),ne(r,$t[1],rt-40,29,18,800,l),r.fillText($t[1],Nt,V+249)),St(r,0);const ct=r.createLinearGradient(R+48,V+266,R+rt-48,V+266);if(ct.addColorStop(0,"rgba(255,255,255,0)"),ct.addColorStop(.5,Ft?"rgba(245,200,105,0.45)":"rgba(255,255,255,0.20)"),ct.addColorStop(1,"rgba(255,255,255,0)"),r.strokeStyle=ct,r.lineWidth=1.5,r.beginPath(),r.moveTo(R+48,V+266),r.lineTo(R+rt-48,V+266),r.stroke(),te){r.save(),r.shadowColor=Ft?"rgba(245, 200, 105, 0.36)":"rgba(0,0,0,0.45)",r.shadowBlur=18,r.fillStyle=Ft?o.gold:"#FFFFFF";const ut=te.toUpperCase();St(r,1.5),ne(r,ut,rt-38,96,52,800,l),r.fillText(ut,Nt,V+352),St(r,0),r.restore()}else r.fillStyle="rgba(255,255,255,0.34)",r.font=`700 58px ${l}`,r.fillText("—",Nt,V+344);Wt(r,Nt-108,V+378,216,38,19),r.fillStyle="rgba(255,255,255,0.09)",r.fill(),r.strokeStyle="rgba(255,255,255,0.12)",r.lineWidth=1,r.stroke(),r.fillStyle="rgba(255,255,255,0.88)",St(r,1.4),ne(r,Kt,192,14,11,700,c),r.fillText(Kt,Nt,V+402),St(r,0),r.restore()};I(66,514,434,448,"Rehan Dominators Mahuawan","RDM",m,B,o.cardA,$,!0,a),I(580,514,434,448,X,st,y,j,o.cardB,A,!1,i),r.save();const G=r.createLinearGradient(540,498,540,976);G.addColorStop(0,"rgba(245,200,105,0)"),G.addColorStop(.5,o.gold),G.addColorStop(1,"rgba(245,200,105,0)"),r.strokeStyle=G,r.lineWidth=3.5,r.beginPath(),r.moveTo(540,498),r.lineTo(540,976),r.stroke();const K=r.createRadialGradient(540,738,12,540,738,86);K.addColorStop(0,"rgba(245, 200, 105, 0.56)"),K.addColorStop(1,"rgba(245, 200, 105, 0)"),r.fillStyle=K,r.beginPath(),r.arc(540,738,86,0,Math.PI*2),r.fill(),r.beginPath(),r.arc(540,738,52,0,Math.PI*2),r.strokeStyle="rgba(245, 200, 105, 0.34)",r.lineWidth=2,r.stroke(),r.beginPath(),r.arc(540,738,43,0,Math.PI*2);const at=r.createRadialGradient(540,728,6,540,738,44);at.addColorStop(0,"#1B2542"),at.addColorStop(1,o.bg0),r.fillStyle=at,r.fill(),r.strokeStyle=o.gold,r.lineWidth=4.5,r.stroke(),r.textAlign="center",r.fillStyle=o.goldLight,St(r,1.5),r.font=`800 38px ${l}`,r.fillText("VS",540,751),St(r,0),r.restore();const dt=String(s.potm||s.mom||s.playerOfMatch||"").trim(),yt=String(S||"One Team · One Dream · One Domination").trim(),z=dt?992:1018;r.save(),Wt(r,84,z,912,76,38);const lt=r.createLinearGradient(84,z,996,z+76);lt.addColorStop(0,"rgba(245, 200, 105, 0.28)"),lt.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),lt.addColorStop(1,"rgba(245, 200, 105, 0.28)"),r.fillStyle=lt,r.fill(),r.strokeStyle=o.gold,r.lineWidth=2.5,r.stroke(),r.strokeStyle="rgba(255,255,255,0.22)",r.lineWidth=1.2,r.beginPath(),r.moveTo(148,z+3),r.lineTo(932,z+3),r.stroke(),r.textAlign="center",r.fillStyle="#FFF5CC",St(r,1.4),ne(r,yt.toUpperCase(),856,36,20,800,l),r.fillText(yt.toUpperCase(),540,z+50),St(r,0),r.restore(),dt&&(r.save(),Wt(r,202,1084,676,56,28),r.fillStyle="rgba(10, 15, 30, 0.62)",r.fill(),r.strokeStyle="rgba(245, 200, 105, 0.50)",r.lineWidth=1.6,r.stroke(),r.textAlign="center",r.fillStyle=o.goldLight,St(r,1.2),ne(r,`★  PLAYER OF THE MATCH:  ${dt.toUpperCase()}`,628,19,13,700,c),r.fillText(`★  PLAYER OF THE MATCH:  ${dt.toUpperCase()}`,540,1118),St(r,0),r.restore());const ft=1158;Wt(r,68,ft,944,92,24),r.fillStyle="rgba(8, 12, 24, 0.78)",r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.16)",r.lineWidth=1.5,r.stroke(),[["DATE",p(s.date)],["VENUE",String(s.venue||"Mahuawan Ground").toUpperCase().slice(0,24)],["FORMAT",s.overs?`${s.overs} OVERS`:String(s.format||"MATCHDAY").toUpperCase()]].forEach(([R,V],rt)=>{const mt=68+314.6666666666667*(rt+.5);rt>0&&(r.strokeStyle="rgba(255,255,255,0.16)",r.beginPath(),r.moveTo(68+944/3*rt,ft+20),r.lineTo(68+944/3*rt,ft+72),r.stroke()),r.textAlign="center",r.fillStyle=o.gold,St(r,2.4),r.font=`700 13px ${c}`,r.fillText(R,mt,ft+33),r.fillStyle="#FFFFFF",St(r,.8),ne(r,V,278,28,17,700,l),r.fillText(V,mt,ft+70),St(r,0)}),r.save(),r.textAlign="center",r.fillStyle="rgba(255, 255, 255, 0.72)";const ht="rehandominatorsmahuawan.github.io  ·  @itsrehandominatorsmahuawan";St(r,.6),ne(r,ht,920,17,13,600,d),r.fillText(ht,540,1283),St(r,0),r.restore()}function jr(t,e="royal",n=""){const a=document.createElement("canvas"),i=n||(t==null?void 0:t.oppLogo)||(t==null?void 0:t.opponentLogo)||"";cl(()=>{il(s=>{ll(i,o=>{dl(a,t,e,s,o),sl(a.toDataURL("image/png"),`RDM-Match-Poster-${e}.png`),D("Match Poster PNG downloaded!")})})})}function Du({navigateTo:t,openPlayerDetail:e}){Lt();const n=a=>{const i=String(a||"").trim().toLowerCase(),s=[];return[["home","Home","Team overview & captaincy",()=>t({screen:"public",publicTab:"home"})],["squad","Squad","17 registered players",()=>t({screen:"public",publicTab:"squad"})],["matches","Matches","Fixtures, live scores & results",()=>t({screen:"public",publicTab:"matches"})],["gallery","Gallery","Photos & album highlights",()=>t({screen:"public",publicTab:"gallery"})],["xi","Playing XI","Matchday XI & availability",()=>t({screen:"public",publicTab:"xi"})],["records","Records","Leaderboards & MVP rankings",()=>t({screen:"subpage",morePage:"records"})],["tournaments","Tournaments","Campaigns & head-to-head",()=>t({screen:"subpage",morePage:"tournaments"})],["honours","Honours","2× MPL trophy cabinet",()=>t({screen:"subpage",morePage:"honours"})],["news","News","Team desk & announcements",()=>t({screen:"subpage",morePage:"news"})],["updates","Updates","Releases & changelog",()=>t({screen:"subpage",morePage:"updates"})],["socials","Socials","Channels & Captain desk",()=>t({screen:"subpage",morePage:"socials"})],["download","Get App","Android APK & updates",()=>t({screen:"subpage",morePage:"download"})]].forEach(([l,c,d,u])=>{(!i||c.toLowerCase().includes(i)||d.toLowerCase().includes(i)||l.includes(i))&&s.push({kind:"Page",title:c,sub:d,run:u})}),[["calc","RRR & Chase Calculator","Match Centre tool · required run rate"],["poster","Match Result Poster PNG","Apple Sports 1080×1350 card"],["challenge","Challenge RDM","Book a friendly match with Captain"]].forEach(([l,c,d])=>{(!i||c.toLowerCase().includes(i)||d.toLowerCase().includes(i))&&s.push({kind:"Tool",title:c,sub:d,run:()=>Be(l)})}),(g.players||[]).forEach(l=>{const c=`${l.id} ${l.name} ${l.role||""} ${l.nick||""} ${l.jersey||""}`.toLowerCase();(!i&&s.length<18||i&&c.includes(i))&&s.push({kind:"Player",title:l.name,sub:`${l.id}${l.jersey?" · #"+l.jersey:""} · ${l.role||""}`,run:()=>e(l.id)})}),(g.matches||[]).forEach(l=>{const c=`${l.opponent||""} ${l.venue||""} ${l.date||""} ${l.result||""}`.toLowerCase();i&&c.includes(i)&&s.push({kind:"Match",title:`RDM vs ${l.opponent||"Opponent"}`,sub:`${l.date||""} · ${l.result||l.venue||""}`,run:()=>t({screen:"public",publicTab:"matches"})})}),(g.honours||[]).forEach(l=>{i&&`${l.year} ${l.title} ${l.sub}`.toLowerCase().includes(i)&&s.push({kind:"Trophy",title:`${l.year} · ${l.title}`,sub:l.sub||"",run:()=>t({screen:"subpage",morePage:"honours"})})}),(g.news||[]).forEach(l=>{i&&`${l.title||""} ${l.text||""}`.toLowerCase().includes(i)&&s.push({kind:"News",title:l.title||"Announcement",sub:(l.text||"").slice(0,48),run:()=>t({screen:"subpage",morePage:"news"})})}),s.slice(0,22)};Xt({title:"Spotlight Search",subtitle:"Search players, matches, records, trophies & tools",bodyHtml:`
      <div class="rdmApkSpotWrap">
        <input type="search" id="rdmApkSpotInput" class="rdmApkInput" placeholder="Search RDM app..." autocomplete="off">
        <div id="rdmApkSpotList" class="rdmApkSpotList"></div>
      </div>
    `,onReady:(a,i)=>{const s=a.querySelector("#rdmApkSpotInput"),o=a.querySelector("#rdmApkSpotList"),r=l=>{const c=n(l);o.innerHTML=c.map((d,u)=>`
          <button type="button" class="rdmApkSpotRow" data-spot-i="${u}">
            <span class="rdmApkSpotTag">${h(d.kind)}</span>
            <div class="rdmApkSpotCopy"><strong>${h(d.title)}</strong><small>${h(d.sub)}</small></div>
            <span class="rdmApkSpotChev">›</span>
          </button>
        `).join("")||'<div class="emptyState" style="margin:8px 0;">Nothing matched your search.</div>',o.querySelectorAll("[data-spot-i]").forEach(d=>{d.onclick=()=>{var p;const u=c[Number(d.dataset.spotI)];i(),(p=u==null?void 0:u.run)==null||p.call(u)}})};r(""),s.addEventListener("input",l=>r(l.target.value)),setTimeout(()=>s.focus(),60)}})}function Be(t){if(Nu.has(t)&&!Lt()){D("Admin login required for this tool");return}const e=Bs(),n={calc:"D/L & Run Rate Calculator",poster:"Match Result Poster",challenge:"Challenge RDM",ledger:"Match Fee & Expense Tracker",attendance:"Practice & Match Attendance",kits:"Jersey & Kit Size Sheet",scouting:"Opponent Scouting Notes",reminder:"WhatsApp Match Reminder"};if(t==="calc"){const a=()=>{const i=ce.calc,s=Math.max(6,Math.round(i.overs*6)),o=Math.max(0,Math.min(s,i.bowled)),r=Math.max(0,s-o),l=Math.max(0,i.target-i.runs),c=o?(i.runs/o*6).toFixed(2):"0.00",d=r?(l/r*6).toFixed(2):"—",u=o?Math.round(i.runs/o*s):i.target;return`
        <div class="rdmApkGrid2">
          <label class="rdmApkField">Target Runs<input type="number" class="rdmApkInput" data-tc="target" value="${i.target}"></label>
          <label class="rdmApkField">Total Overs<input type="number" class="rdmApkInput" data-tc="overs" value="${i.overs}"></label>
          <label class="rdmApkField">Current Runs<input type="number" class="rdmApkInput" data-tc="runs" value="${i.runs}"></label>
          <label class="rdmApkField">Balls Bowled<input type="number" class="rdmApkInput" data-tc="bowled" value="${o}"></label>
        </div>
        <div class="rdmApkStat4">
          <div><span>Runs Needed</span><strong>${l}</strong></div>
          <div><span>Balls Left</span><strong>${r}</strong></div>
          <div><span>Current RR</span><strong>${c}</strong></div>
          <div><span>Required RR</span><strong>${d}</strong></div>
        </div>
        <div class="rdmApkFootNote">Projected Score at Current Pace: <b>${u}</b></div>
      `};Xt({title:n[t],bodyHtml:`<div id="rdmApkCalcWrap" class="rdmApkStack">${a()}</div>`,onReady:i=>{const s=i.querySelector("#rdmApkCalcWrap"),o=()=>s.querySelectorAll("[data-tc]").forEach(r=>{r.oninput=()=>{ce.calc[r.dataset.tc]=Number(r.value)||0,s.innerHTML=a(),o()}});o()}});return}if(t==="poster"){const a=g.matches||[],i=p=>!p||/^(tbd|tba)$/i.test(String(p).trim())?"":String(p),s={opponent:"Opponent XI",ourScore:"",oppScore:"",ourOvers:"",oppOvers:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),overs:"10",result:"One Team · One Dream · One Domination",potm:"",oppLogo:""},o=a.length?a:[s];let r=0,l="royal",c={...s,...o[0],ourScore:i(o[0].ourScore),oppScore:i(o[0].oppScore),oppLogo:o[0].oppLogo||o[0].opponentLogo||""};const d=p=>String(p||"Opponent XI").trim().split(/\s+/).slice(0,2).map(f=>f[0]||"").join("").toUpperCase()||"OP",u=()=>{const p=!!(c.ourScore||c.oppScore),f=d(c.opponent);return`
      <div class="rdmApkStack rdmApkCenter rdmPosterStudio">
        ${o.length>1?`<label class="rdmApkField rdmPosterMatchPick">Select Match
          <select id="rdmApkPosterMatchSel" class="rdmApkInput rdmPosterSelect">
            ${o.map((m,y)=>`<option value="${y}" ${y===r?"selected":""}>vs ${h(m.opponent||"Opponent XI")} · ${h(m.date||"TBA")}</option>`).join("")}
          </select>
        </label>`:""}
        <div class="rdmPosterThemes" role="tablist" aria-label="Poster Theme">
          ${Object.entries(Gr).map(([m,y])=>`<button type="button" class="rdmPosterThemeBtn ${l===m?"is-on":""}" data-apk-ptheme="${m}"><i style="background:${y.swatch}"></i>${y.label}</button>`).join("")}
        </div>
        <div class="rdmPosterCanvasWrap">
          <canvas id="rdmApkPosterPreviewCanvas" width="1080" height="1350"></canvas>
        </div>
        <details class="rdmPosterEditBox" ${p?"":"open"}>
          <summary>Edit Details (Opponent, Logo, Score, Result)</summary>
          <div class="rdmPosterLogoRow">
            <div class="rdmPosterLogoThumb" id="rdmApkPosterOppThumb">
              ${c.oppLogo?`<img src="${h(c.oppLogo)}" alt="Opponent logo">`:`<span>${h(f)}</span>`}
            </div>
            <div class="rdmPosterLogoMeta">
              <strong>Opponent Logo</strong>
              <small>Optional · circular crest on right side</small>
            </div>
            <div class="rdmPosterLogoBtns">
              <label class="rdmPosterLogoUploadBtn">
                <input type="file" id="rdmApkPosterOppLogoInput" accept="image/*" hidden>
                ${c.oppLogo?"Change":"Upload"}
              </label>
              ${c.oppLogo?'<button type="button" class="rdmPosterLogoClearBtn" id="rdmApkPosterOppLogoClear">Remove</button>':""}
            </div>
          </div>
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Opponent<input type="text" class="rdmApkInput" data-apk-pf="opponent" value="${h(c.opponent||"")}" placeholder="Opponent XI"></label>
            <label class="rdmApkField">Overs / Format<input type="text" class="rdmApkInput" data-apk-pf="overs" value="${h(c.overs||"")}" placeholder="10"></label>
            <label class="rdmApkField">RDM Score<input type="text" class="rdmApkInput" data-apk-pf="ourScore" value="${h(c.ourScore||"")}" placeholder="e.g. 142/4"></label>
            <label class="rdmApkField">Opponent Score<input type="text" class="rdmApkInput" data-apk-pf="oppScore" value="${h(c.oppScore||"")}" placeholder="e.g. 128/8"></label>
            <label class="rdmApkField">Venue<input type="text" class="rdmApkInput" data-apk-pf="venue" value="${h(c.venue||"")}" placeholder="Mahuawan Ground"></label>
            <div class="rdmApkField">
              <span>Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkPosterDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkPosterDateText">${h(c.date||"Select Date")}</span>
                </span>
                <svg class="rdmDateChev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="rdmIosCalPop" id="rdmApkPosterCalPop" hidden></div>
            <label class="rdmApkField">Result / Headline<input type="text" class="rdmApkInput" data-apk-pf="result" value="${h(c.result||"")}" placeholder="RDM Won by 14 Runs"></label>
            <label class="rdmApkField">Player of the Match<input type="text" class="rdmApkInput" data-apk-pf="potm" value="${h(c.potm||c.mom||"")}" placeholder="Optional"></label>
          </div>
        </details>
        <div class="rdmPosterBtnRow">
          <button type="button" class="btnPrimary btnSm" id="rdmApkDlPosterBtn">Download PNG</button>
          <button type="button" class="btnSecondary btnSm" id="rdmApkSharePosterBtn">Share Poster</button>
        </div>
        <small class="rdmApkMuted">1080×1350 HD Broadcast Poster · Ready for WhatsApp Status &amp; Stories.</small>
      </div>
    `};Xt({title:n[t],bodyHtml:`<div id="rdmApkPosterHost">${u()}</div>`,onReady:p=>{const f=p.querySelector("#rdmApkPosterHost"),m=()=>{const y=f.querySelector("#rdmApkPosterPreviewCanvas"),b=()=>cl(()=>{il(v=>{ll(c.oppLogo||"",q=>dl(y,c,l,v,q))})});b();const S=f.querySelector("#rdmApkPosterOppLogoInput");S&&(S.onchange=()=>{const v=S.files&&S.files[0];if(!v)return;const q=new FileReader;q.onload=()=>{typeof q.result=="string"&&(c.oppLogo=q.result,f.innerHTML=u(),m())},q.readAsDataURL(v)});const w=f.querySelector("#rdmApkPosterOppLogoClear");w&&(w.onclick=()=>{c.oppLogo="",f.innerHTML=u(),m()});const k=["January","February","March","April","May","June","July","August","September","October","November","December"],$=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],A=new Date;A.setHours(0,0,0,0);const C=v=>{const q=String(v||"").match(/^(\d{4})-(\d{2})-(\d{2})/);if(q)return new Date(Number(q[1]),Number(q[2])-1,Number(q[3]));const Q=new Date(v);return Number.isNaN(Q.getTime())?new Date(A):Q},H=v=>`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`,E=v=>`${v.getDate()} ${$[v.getMonth()]} ${v.getFullYear()}`,T=(v,q)=>v.getFullYear()===q.getFullYear()&&v.getMonth()===q.getMonth()&&v.getDate()===q.getDate();let O=C(c.date),W=O.getFullYear(),_=O.getMonth(),F=!1;const tt=f.querySelector("#rdmApkPosterDateBtn"),L=f.querySelector("#rdmApkPosterDateText"),N=f.querySelector("#rdmApkPosterCalPop");L&&(L.textContent=E(O));const U=v=>{O=v,W=v.getFullYear(),_=v.getMonth(),c.date=H(v),L&&(L.textContent=E(v)),F=!1,N&&(N.hidden=!0),tt&&(tt.setAttribute("aria-expanded","false"),tt.classList.remove("is-open")),b()},et=()=>{if(!N)return;const v=new Date(W,_,1).getDay(),q=new Date(W,_+1,0).getDate(),Q=[];for(let J=0;J<v;J++)Q.push('<span class="rdmCalEmpty"></span>');for(let J=1;J<=q;J++){const X=new Date(W,_,J);Q.push(`<button type="button" class="rdmCalDay${T(X,O)?" is-sel":""}${T(X,A)?" is-today":""}" data-apkpday="${J}">${J}</button>`)}N.innerHTML=`
              <div class="rdmCalHead">
                <button type="button" class="rdmCalNav" data-apkpmov="-1" aria-label="Previous month">‹</button>
                <strong>${k[_]} ${W}</strong>
                <button type="button" class="rdmCalNav" data-apkpmov="1" aria-label="Next month">›</button>
              </div>
              <div class="rdmCalQuick">
                <button type="button" data-apkpq="yesterday">Yesterday</button>
                <button type="button" data-apkpq="today">Today</button>
                <button type="button" data-apkpq="tomorrow">Tomorrow</button>
              </div>
              <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
              <div class="rdmCalGrid">${Q.join("")}</div>
            `,N.querySelectorAll("[data-apkpmov]").forEach(J=>J.onclick=()=>{_+=Number(J.dataset.apkpmov),_<0&&(_=11,W--),_>11&&(_=0,W++),et()}),N.querySelectorAll("[data-apkpq]").forEach(J=>J.onclick=()=>{const X=new Date(A);J.dataset.apkpq==="yesterday"?X.setDate(A.getDate()-1):J.dataset.apkpq==="tomorrow"&&X.setDate(A.getDate()+1),U(X)}),N.querySelectorAll("[data-apkpday]").forEach(J=>J.onclick=()=>{U(new Date(W,_,Number(J.dataset.apkpday)))})};tt&&N&&(tt.onclick=()=>{F=!F,N.hidden=!F,tt.setAttribute("aria-expanded",F?"true":"false"),tt.classList.toggle("is-open",F),F&&et()});const x=f.querySelector("#rdmApkPosterMatchSel");x&&(x.onchange=()=>{r=Number(x.value)||0;const v=o[r]||s;c={...s,...v,ourScore:i(v.ourScore),oppScore:i(v.oppScore),oppLogo:v.oppLogo||v.opponentLogo||""},f.innerHTML=u(),m()}),f.querySelectorAll("[data-apk-pf]").forEach(v=>{v.oninput=()=>{if(c[v.dataset.apkPf]=v.value,v.dataset.apkPf==="opponent"&&!c.oppLogo){const q=f.querySelector("#rdmApkPosterOppThumb span");q&&(q.textContent=d(c.opponent))}b()}}),f.querySelectorAll("[data-apk-ptheme]").forEach(v=>{v.onclick=()=>{l=v.dataset.apkPtheme,f.innerHTML=u(),m()}}),f.querySelector("#rdmApkDlPosterBtn").onclick=()=>jr(c,l,c.oppLogo),f.querySelector("#rdmApkSharePosterBtn").onclick=async()=>{try{const v=await new Promise(Q=>y.toBlob(Q,"image/png")),q=new File([v],`RDM-Match-Poster-${l}.png`,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[q]})){await navigator.share({files:[q],title:"RDM Match Poster",text:`RDM vs ${c.opponent||"Opponent XI"}`});return}}catch(v){if(v&&v.name==="AbortError")return}jr(c,l,c.oppLogo)}};m()}});return}if(t==="challenge"){const a=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],i=["January","February","March","April","May","June","July","August","September","October","November","December"],s=f=>`${a[f.getDay()]}, ${f.getDate()} ${i[f.getMonth()]} ${f.getFullYear()}`,o=(f,m)=>f.getFullYear()===m.getFullYear()&&f.getMonth()===m.getMonth()&&f.getDate()===m.getDate(),r=new Date;r.setHours(0,0,0,0);const l=new Date(r);l.setDate(r.getDate()+((7-r.getDay())%7||7));let c=new Date(l),d=c.getFullYear(),u=c.getMonth(),p=!1;Xt({title:n[t],subtitle:"Send a friendly match challenge to Captain Rehan Akhtar",bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Team Name<input id="rdmApkChTeam" class="rdmApkInput" placeholder="e.g. Royal Strikers XI"></label>
            <div class="rdmApkField">
              <span>Preferred Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkChDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkChDateText">${h(s(c))}</span>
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
      `,onReady:f=>{const m=f.querySelector("#rdmApkChDateBtn"),y=f.querySelector("#rdmApkChDateText"),b=f.querySelector("#rdmApkChCalPop"),S=()=>{p=!1,b.hidden=!0,m.setAttribute("aria-expanded","false"),m.classList.remove("is-open")},w=()=>{const k=new Date(d,u,1).getDay(),$=new Date(d,u+1,0).getDate(),A=[];for(let C=0;C<k;C++)A.push('<span class="rdmCalEmpty"></span>');for(let C=1;C<=$;C++){const H=new Date(d,u,C),E=H<r,T=o(H,c),O=o(H,r);A.push(`<button type="button" class="rdmCalDay${T?" is-sel":""}${O?" is-today":""}${E?" is-past":""}" data-cday="${C}" ${E?"disabled":""}>${C}</button>`)}b.innerHTML=`
            <div class="rdmCalHead">
              <button type="button" class="rdmCalNav" data-cmov="-1" aria-label="Previous month">‹</button>
              <strong>${i[u]} ${d}</strong>
              <button type="button" class="rdmCalNav" data-cmov="1" aria-label="Next month">›</button>
            </div>
            <div class="rdmCalQuick">
              <button type="button" data-cq="tomorrow">Tomorrow</button>
              <button type="button" data-cq="sun">This Sunday</button>
              <button type="button" data-cq="nextsun">Next Sunday</button>
            </div>
            <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
            <div class="rdmCalGrid">${A.join("")}</div>
          `,b.querySelectorAll("[data-cmov]").forEach(C=>{C.onclick=()=>{u+=Number(C.dataset.cmov),u<0&&(u=11,d--),u>11&&(u=0,d++),w()}}),b.querySelectorAll("[data-cq]").forEach(C=>{C.onclick=()=>{const H=new Date(r);C.dataset.cq==="tomorrow"?H.setDate(r.getDate()+1):C.dataset.cq==="sun"?H.setDate(r.getDate()+((7-r.getDay())%7||7)):C.dataset.cq==="nextsun"&&H.setDate(r.getDate()+((7-r.getDay())%7||7)+7),c=H,d=H.getFullYear(),u=H.getMonth(),y.textContent=s(c),S()}}),b.querySelectorAll("[data-cday]").forEach(C=>{C.onclick=()=>{c=new Date(d,u,Number(C.dataset.cday)),y.textContent=s(c),S()}})};m.onclick=()=>{p=!p,b.hidden=!p,m.setAttribute("aria-expanded",String(p)),m.classList.toggle("is-open",p),p&&w()},f.querySelector("#rdmApkChSendBtn").onclick=()=>{const k=(f.querySelector("#rdmApkChTeam").value||"").trim()||"Royal Strikers XI",$=s(c),A=(f.querySelector("#rdmApkChOv").value||"").trim()||"T-10 Match",C=(f.querySelector("#rdmApkChVen").value||"").trim()||"Mahuawan Cricket Ground",H=["━━━━━━━━━━━━━━━━━━━━","🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏","━━━━━━━━━━━━━━━━━━━━","","🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑","🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!","","┌─── 🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔 ───",`│ 🔹 𝑻𝒆𝒂𝒎   : ${da(k)}`,`│ 📅 𝑫𝒂𝒕𝒆   : ${da($)}`,`│ 🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${da(A)}`,`│ 📍 𝑽𝒆𝒏𝒖𝒆  : ${da(C)}`,"└────────────────────","","📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!","✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:","🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥","","━━━━━━━━━━━━━━━━━━━━","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.","","🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!","🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑","━━━━━━━━━━━━━━━━━━━━"].join(`
`);bn(`https://wa.me/918521254605?text=${encodeURIComponent(H)}`)}}});return}if(t==="ledger"){const a=e.ledger.filter(s=>s.type==="IN").reduce((s,o)=>s+(+o.amt||0),0),i=e.ledger.filter(s=>s.type==="OUT").reduce((s,o)=>s+(+o.amt||0),0);Xt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Collected</span><strong>₹${a}</strong></div>
            <div><span>Spent</span><strong>₹${i}</strong></div>
            <div><span>Balance</span><strong>₹${a-i}</strong></div>
          </div>
          <div class="rdmApkList">
            ${e.ledger.map((s,o)=>`<div class="rdmApkRow"><div><strong>${h(s.item)}</strong><small>${h(s.date)}</small></div><span class="${s.type==="IN"?"is-pos":"is-neg"}">${s.type==="IN"?"+":"-"}₹${s.amt}</span><button type="button" class="btnGhost btnSm" data-ldel="${o}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddLedgerBtn">+ Add Entry</button>
        </div>
      `,onReady:(s,o)=>{s.querySelectorAll("[data-ldel]").forEach(r=>r.onclick=()=>{e.ledger.splice(+r.dataset.ldel,1),He(e),o(),Be("ledger")}),s.querySelector("#rdmApkAddLedgerBtn").onclick=()=>{o(),be({title:"Add Fund / Expense",fields:[{name:"item",label:"Description",type:"text",required:!0},{name:"amt",label:"Amount (₹)",type:"number",value:"500",required:!0},{name:"type",label:"Type (IN or OUT)",type:"text",value:"IN",required:!0}],onSubmit:async r=>{e.ledger.unshift({date:new Date().toISOString().slice(0,10),item:r.item||"Team Fund",type:String(r.type).toUpperCase()==="OUT"?"OUT":"IN",amt:+r.amt||0}),He(e),Be("ledger")}})}}});return}if(t==="attendance"){Xt({title:n[t],subtitle:"Tap any player to record +1 session",bodyHtml:`
        <div class="rdmApkGrid2">
          ${(g.players||[]).map(a=>`<button type="button" class="rdmApkTile" data-att="${h(a.id)}"><strong>${h(a.name)}</strong><span>${+e.attendance[a.id]||0} sessions · +1</span></button>`).join("")}
        </div>
      `,onReady:(a,i)=>{a.querySelectorAll("[data-att]").forEach(s=>s.onclick=()=>{e.attendance[s.dataset.att]=(+e.attendance[s.dataset.att]||0)+1,He(e),i(),Be("attendance")})}});return}if(t==="kits"){Xt({title:n[t],bodyHtml:`
        <div class="rdmApkList">
          ${(g.players||[]).map(a=>{const i=e.kits[a.id]||{size:"M / L",status:"Issued"};return`<div class="rdmApkRow"><div><strong>${h(a.name)} ${a.jersey?"#"+h(a.jersey):""}</strong><small>Size: ${h(i.size)} · ${h(i.status)}</small></div><button type="button" class="btnSecondary btnSm" data-kedit="${h(a.id)}">Edit</button></div>`}).join("")}
        </div>
      `,onReady:(a,i)=>{a.querySelectorAll("[data-kedit]").forEach(s=>s.onclick=()=>{const o=s.dataset.kedit,r=e.kits[o]||{size:"M",status:"Issued"};i(),be({title:`Kit · ${o}`,fields:[{name:"size",label:"Jersey Size (S/M/L/XL)",type:"text",value:r.size},{name:"status",label:"Status (Issued / Pending)",type:"text",value:r.status}],onSubmit:async l=>{e.kits[o]={size:l.size||"M",status:l.status||"Issued"},He(e),Be("kits")}})})}});return}if(t==="scouting"){Xt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${e.scouting.map((a,i)=>`<div class="rdmApkRow"><div><strong>${h(a.team)}</strong><small>Danger: ${h(a.danger)} · Plan: ${h(a.plan)}</small></div><button type="button" class="btnGhost btnSm" data-sdel="${i}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddScoutBtn">+ Add Scouting Note</button>
        </div>
      `,onReady:(a,i)=>{a.querySelectorAll("[data-sdel]").forEach(s=>s.onclick=()=>{e.scouting.splice(+s.dataset.sdel,1),He(e),i(),Be("scouting")}),a.querySelector("#rdmApkAddScoutBtn").onclick=()=>{i(),be({title:"Opponent Scouting Note",fields:[{name:"team",label:"Opponent Team",type:"text",required:!0},{name:"danger",label:"Key Danger Player",type:"text"},{name:"plan",label:"Winning Plan",type:"text"}],onSubmit:async s=>{e.scouting.unshift({team:s.team||"Opponent",danger:s.danger||"—",plan:s.plan||"—"}),He(e),Be("scouting")}})}}});return}if(t==="reminder"){const a=c=>String(c||"").replace(/[A-Za-z]/g,d=>{const u=d.charCodeAt(0);return String.fromCodePoint(u>=97?119938+(u-97):119912+(u-65))}),i=(g.matches||[])[0]||{opponent:"Opponent XI",date:"Sunday Morning",venue:"Mahuawan Ground"},s=i.opponent||"Opponent XI",o=i.date||"Sunday Morning",r=i.venue||"Mahuawan Ground",l=()=>ce.remLang==="HN"?["🏏✨ 𝑹𝑫𝑴 *मैच दिवस सूचना* ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 *मैच की जानकारी*",`🆚 *विपक्षी टीम :* ${s}`,`📅 *तारीख :* ${o}`,`📍 *मैदान :* ${r}`,"","⏰ *ज़रूरी सूचना*","📢 *_सभी खिलाड़ी टॉस से 30 मिनट पहले मैदान पर पहुँचें।_*","","🤲 _इंशाअल्लाह, मुलाकात मैदान पर होगी!_","","🔥 *एक टीम · एक सपना · एक दबदबा* 👑🏏"].join(`
`):ce.remLang==="EN"?["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉𝒅𝒂𝒚 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${a(s)}`,`📅 𝑫𝒂𝒕𝒆 : ${a(o)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${a(r)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","📢 𝑷𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒐𝒓𝒕 30 𝒎𝒊𝒏𝒖𝒕𝒆𝒔 𝒃𝒆𝒇𝒐𝒓𝒆 𝒕𝒐𝒔𝒔.","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒔𝒆𝒆 𝒚𝒐𝒖 𝒂𝒍𝒍 𝒐𝒏 𝒎𝒂𝒕𝒄𝒉𝒅𝒂𝒚!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`):["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${a(s)}`,`📅 𝑫𝒂𝒕𝒆 : ${a(o)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${a(r)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","⚡ 𝑻𝒐𝒔𝒔 𝒔𝒆 30 𝒎𝒊𝒏𝒖𝒕𝒆 𝒑𝒆𝒉𝒍𝒆 𝒈𝒓𝒐𝒖𝒏𝒅 𝒑𝒂𝒓 𝒛𝒂𝒓𝒐𝒐𝒓 𝒑𝒂𝒉𝒖𝒏𝒄𝒉𝒆𝒏!","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒍𝒆𝒕'𝒔 𝒎𝒂𝒌𝒆 𝒊𝒕 𝒂 𝒈𝒓𝒆𝒂𝒕 𝒎𝒂𝒕𝒄𝒉!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`);Xt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkSeg">
            <button type="button" class="${ce.remLang==="HI"?"is-on":""}" data-rl="HI">Hinglish</button>
            <button type="button" class="${ce.remLang==="EN"?"is-on":""}" data-rl="EN">English</button>
            <button type="button" class="${ce.remLang==="HN"?"is-on":""}" data-rl="HN">Hindi</button>
          </div>
          <pre class="rdmApkPre${ce.remLang==="HN"?" is-hindi":""}" id="rdmApkRemPre">${h(l())}</pre>
          <div class="rdmApkBtnRow">
            <button type="button" class="btnPrimary btnSm" id="rdmApkRemWaBtn">Share on WhatsApp</button>
            <button type="button" class="btnSecondary btnSm" id="rdmApkRemCopyBtn">Copy Text</button>
          </div>
        </div>
      `,onReady:c=>{c.querySelectorAll("[data-rl]").forEach(d=>d.onclick=()=>{ce.remLang=d.dataset.rl,c.querySelectorAll("[data-rl]").forEach(p=>p.classList.toggle("is-on",p.dataset.rl===ce.remLang));const u=c.querySelector("#rdmApkRemPre");u.textContent=l(),u.classList.toggle("is-hindi",ce.remLang==="HN")}),c.querySelector("#rdmApkRemWaBtn").onclick=()=>bn(`https://wa.me/?text=${encodeURIComponent(l())}`),c.querySelector("#rdmApkRemCopyBtn").onclick=()=>{var d;(d=navigator.clipboard)==null||d.writeText(l()),D("Copied for WhatsApp!")}}})}}function Ou(){const t=(e,n)=>`<button type="button" class="drawerNavBtn" data-apk-tool="${e}"><span class="drawerNavLeft"><span>${h(n)}</span></span><span aria-hidden="true">›</span></button>`;return`
    <div class="drawerGroupLabel" style="margin-top:12px;">Quick Tools</div>
    ${t("calc","RRR Calculator")}
    ${t("poster","Match Poster PNG")}
    ${t("challenge","Challenge RDM")}
  `}function Fu(){return`
    <div class="rdmApkToolsBar">
      <span class="rdmApkToolsLbl">Match Utilities</span>
      <div class="rdmApkToolsBtns">
        <button type="button" class="btnSecondary btnSm" data-apk-tool="calc">RRR Calculator</button>
        <button type="button" class="btnSecondary btnSm" data-apk-tool="poster">Match Poster PNG</button>
      </div>
    </div>
  `}function Uu(){return Lt()?`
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
  `:""}function qu(){return`
    <div class="surfaceCard" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="sectionKicker">Friendly Fixtures</span>
        <strong style="display:block;font-size:0.96rem;">Challenge Rehan Dominators</strong>
        <span style="font-size:0.78rem;color:var(--ink-muted);">Send a styled WhatsApp match challenge straight to Captain Rehan.</span>
      </div>
      <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge RDM</button>
    </div>
  `}function Hu({player:t,stat:e}){if(!t)return"";const n=rl(t.id),a=n.last5?n.last5.split(/[\s,|/]+/).map(l=>parseInt(l,10)||0).slice(-5):[],i=a.length?Math.max(...a,10):10,s=[];/captain/i.test(t.role||"")&&!/vice/i.test(t.role||"")&&s.push("Skipper"),((e==null?void 0:e.runs)||n.runs)>=50&&s.push("50+ Runs Club"),((e==null?void 0:e.wickets)||n.wkts)>=5&&s.push("5+ Wkts Haul"),((e==null?void 0:e.economy)||n.econ)>0&&((e==null?void 0:e.economy)||n.econ)<6&&s.push("Economy < 6");const o=String(t.name||"").toLowerCase(),r=(g.gallery||[]).filter(l=>String(l.caption||"").toLowerCase().includes(o));return`
    ${s.length?`<div class="rdmMilestonesStrip" style="margin-top:8px;">${s.map(l=>`<span class="rdmMilestoneTag is-gold">${h(l)}</span>`).join("")}</div>`:""}
    ${a.length?`
      <section class="surfaceCard rdmApkMiniChartCard">
        <span class="sectionKicker">Form Trend</span>
        <div class="rdmApkMiniBars">${a.map(l=>`<div class="rdmApkMiniCol"><div class="rdmApkMiniFill" style="height:${Math.max(12,Math.round(l/i*100))}%"></div><small>${l}</small></div>`).join("")}</div>
      </section>
    `:""}
    ${r.length?`
      <section class="surfaceCard">
        <span class="sectionKicker">Gallery</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:8px;">Match Photos (${r.length})</h2>
        <div class="rdmApkPhotoStrip">${r.slice(0,6).map(l=>`<img src="${h(l.image)}" alt="${h(l.caption||t.name)}" data-apk-zoom="${h(l.image)}">`).join("")}</div>
      </section>
    `:""}
  `}function Wu(t){if(!t)return"";const e=t.toss?`Toss: ${t.toss}`:t.venue||"Official Match",n=t.fow?` · FoW: ${t.fow}`:"",a=["━━━━━━━━━━━━━━━━━━━━","🏏✨ *𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑼𝒑𝒅𝒂𝒕𝒆* ✨🏏","━━━━━━━━━━━━━━━━━━━━","",`👑 *RDM* : ${t.ourScore||"—"}`,`🆚 *${t.opponent||"Opponent"}* : ${t.oppScore||"—"}`,"",`🏆 *${t.result||t.date||"Official Match"}*`,t.venue?`📍 ${t.venue}`:"","","🌐 rehandominatorsmahuawan.github.io","━━━━━━━━━━━━━━━━━━━━"].filter(Boolean).join(`
`),i=h(t._docId||t.id||"");return`
    <div class="rdmApkSubtleMatch">
      <span>${h(e+n)}</span>
      <div class="rdmApkSubtleBtns">
        <button type="button" class="btnGhost btnSm" data-apk-share-match="${encodeURIComponent(a)}">Share</button>
        <button type="button" class="btnGhost btnSm" data-apk-poster-match="${i}">Poster</button>
      </div>
    </div>
  `}function Vu(t,e){var i;if(!(t!=null&&t.id))return;const n=Bs(),a=((i=n.kits)==null?void 0:i[t.id])||{size:"M / L",status:"Issued"};be({title:"My Jersey Size",subtitle:"Attendance and Kit Status are managed by Admin only.",fields:[{name:"size",label:"Jersey Size (S / M / L / XL / XXL)",type:"text",value:a.size||"M / L",required:!0}],onSubmit:async s=>{n.kits=n.kits||{},n.kits[t.id]={size:(s.size||a.size||"M / L").trim(),status:a.status||"Issued"},He(n),D("Jersey size updated"),e==null||e()}})}function Gu(t){var i,s;if(!t)return"";const e=Bs(),n=Number(((i=e.attendance)==null?void 0:i[t.id])||0),a=((s=e.kits)==null?void 0:s[t.id])||{size:"M / L",status:"Issued"};return`
    <section class="surfaceCard">
      <div class="rdmApkSelfHead">
        <div>
          <span class="sectionKicker">My Team Details</span>
          <h2 class="sectionTitle is-sub">Attendance &amp; Kit Info</h2>
        </div>
        <button type="button" class="btnSecondary btnSm" id="btnPortalEditKitSize">Edit Size</button>
      </div>
      <div class="rdmApkSelfGrid">
        <div class="rdmApkSelfItem"><span>Attendance</span><strong>${n} Sessions</strong></div>
        <div class="rdmApkSelfItem"><span>Jersey Size</span><strong>${h(a.size||"M / L")}</strong></div>
        <div class="rdmApkSelfItem"><span>Kit Status</span><strong>${h(a.status||"Issued")}</strong></div>
      </div>
      <p class="rdmApkSelfNote">Attendance and Kit Status are view-only and updated by Admin in the Admin Portal.</p>
      <button type="button" class="btnSecondary btnSm btnFull" style="margin-top:10px;" data-apk-wallet-pass="${h(t.id)}">Download Wallet ID Pass PNG</button>
    </section>
  `}function ju({root:t,navigateTo:e,openPlayerDetail:n,closeDrawer:a}){var i;t&&((i=t.querySelector("#btnOpenSpotlight"))==null||i.addEventListener("click",()=>Du({navigateTo:e,openPlayerDetail:n})),t.querySelectorAll("[data-apk-tool]").forEach(s=>{s.addEventListener("click",()=>{a==null||a(),Be(s.dataset.apkTool)})}),t.querySelectorAll("[data-apk-wallet-pass]").forEach(s=>{s.addEventListener("click",()=>ol(s.dataset.apkWalletPass))}),t.querySelectorAll("[data-apk-share-match]").forEach(s=>{s.addEventListener("click",o=>{o.stopPropagation(),bn(`https://wa.me/?text=${s.dataset.apkShareMatch}`)})}),t.querySelectorAll("[data-apk-poster-match]").forEach(s=>{s.addEventListener("click",o=>{o.stopPropagation();const r=s.dataset.apkPosterMatch,l=(g.matches||[]).find(c=>String(c._docId||c.id||"")===r)||(g.matches||[])[0];jr(l)})}),t.querySelectorAll("[data-apk-zoom]").forEach(s=>{s.addEventListener("click",()=>Hr(s.dataset.apkZoom,s.alt||"Photo"))}))}const gr="rdm-notify-baseline-v1",Ya="rdm-alerts-history-v1",ul="rdm-perm-prompted-v1",zu=40;function pl(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function jn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function Ku(){try{return localStorage.getItem(ul)!=="1"}catch{return!1}}function Cn(){try{localStorage.setItem(ul,"1")}catch{}}function ra(){const t=pl(Ya,[]);return Array.isArray(t)?t:[]}function fl(){return ra().filter(t=>!t.read).length}function hl(){const t=ra().map(e=>({...e,read:!0}));jn(Ya,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function ml(){jn(Ya,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Yu(t){if(!t.length)return;const e=ra(),n=[...t,...e].slice(0,zu);jn(Ya,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Xu(t){const e={};return(t.matches||[]).forEach(n=>{const a=String(n._docId||n.id||"");if(!a)return;const i=String(n.matchStatus||n.status||n.result||"").trim(),s=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${a}`]={sig:`${n.opponent||""}|${i}|${s}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||s||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const a=String(n._docId||n.id||n.title||"");a&&(e[`news:${a}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const a=String(n._docId||n.id||n.title||"");a&&(e[`update:${a}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official team notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const a=String(n._docId||n.id||n.title||"");a&&(e[`honour:${a}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const a=String(n._docId||n.id||n.title||"");a&&(e[`xi:${a}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"public",publicTab:"xi"}})}),(t.tournaments||[]).forEach(n=>{const a=String(n._docId||n.id||n.name||"");a&&(e[`tourn:${a}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const a=String(n._docId||n.id||"");a&&(e[`gallery:${a}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const a=String(n._docId||n.id||"");a&&(e[`record:${a}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const a=String(n.id||n._docId||"");a&&(e[`player:${a}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function ua(t){var r,l,c;if(!t||!((r=t.players)!=null&&r.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=Xu(t),n=pl(gr,null);if(!n||!n.initialized){const d={};Object.keys(e).forEach(u=>{d[u]=e[u].sig}),jn(gr,{initialized:!0,signatures:d,updatedAt:Date.now()});return}const a=n.signatures||{},i=[],s=Date.now();Object.entries(e).forEach(([d,u])=>{const p=a[d];p!==u.sig&&(p===void 0||!d.startsWith("player:"))&&i.push({id:`${d}:${s}`,title:u.title,body:u.body,tag:u.tag,target:u.target,timeMs:s,read:!1})});const o={};if(Object.keys(e).forEach(d=>{o[d]=e[d].sig}),jn(gr,{initialized:!0,signatures:o,updatedAt:s}),i.length){Yu(i);const d=i.slice(0,3);for(let u=0;u<d.length;u++){const p=d[u];await Ld({title:p.title,body:p.body,tag:p.tag,id:Math.floor(s%1e5+u)})}}}function Dn(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function bl(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Is(t){let e,n,a;t.length!==2?(e=Dn,n=(r,l)=>Dn(t(r),l),a=(r,l)=>t(r)-l):(e=t===Dn||t===bl?t:Ju,n=t,a=t);function i(r,l,c=0,d=r.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;n(r[u],l)<0?c=u+1:d=u}while(c<d)}return c}function s(r,l,c=0,d=r.length){if(c<d){if(e(l,l)!==0)return d;do{const u=c+d>>>1;n(r[u],l)<=0?c=u+1:d=u}while(c<d)}return c}function o(r,l,c=0,d=r.length){const u=i(r,l,c,d-1);return u>c&&a(r[u-1],l)>-a(r[u],l)?u-1:u}return{left:i,center:o,right:s}}function Ju(){return 0}function Qu(t){return t===null?NaN:+t}const Zu=Is(Dn),zr=Zu.right;Is(Qu).center;class Kr extends Map{constructor(e,n=np){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[a,i]of e)this.set(a,i)}get(e){return super.get(qo(this,e))}has(e){return super.has(qo(this,e))}set(e,n){return super.set(tp(this,e),n)}delete(e){return super.delete(ep(this,e))}}function qo({_intern:t,_key:e},n){const a=e(n);return t.has(a)?t.get(a):n}function tp({_intern:t,_key:e},n){const a=e(n);return t.has(a)?t.get(a):(t.set(a,n),n)}function ep({_intern:t,_key:e},n){const a=e(n);return t.has(a)&&(n=t.get(a),t.delete(a)),n}function np(t){return t!==null&&typeof t=="object"?t.valueOf():t}const ap=Math.sqrt(50),rp=Math.sqrt(10),sp=Math.sqrt(2);function Pa(t,e,n){const a=(e-t)/Math.max(0,n),i=Math.floor(Math.log10(a)),s=a/Math.pow(10,i),o=s>=ap?10:s>=rp?5:s>=sp?2:1;let r,l,c;return i<0?(c=Math.pow(10,-i)/o,r=Math.round(t*c),l=Math.round(e*c),r/c<t&&++r,l/c>e&&--l,c=-c):(c=Math.pow(10,i)*o,r=Math.round(t/c),l=Math.round(e/c),r*c<t&&++r,l*c>e&&--l),l<r&&.5<=n&&n<2?Pa(t,e,n*2):[r,l,c]}function gl(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const a=e<t,[i,s,o]=a?Pa(e,t,n):Pa(t,e,n);if(!(s>=i))return[];const r=s-i+1,l=new Array(r);if(a)if(o<0)for(let c=0;c<r;++c)l[c]=(s-c)/-o;else for(let c=0;c<r;++c)l[c]=(s-c)*o;else if(o<0)for(let c=0;c<r;++c)l[c]=(i+c)/-o;else for(let c=0;c<r;++c)l[c]=(i+c)*o;return l}function xa(t,e,n){return e=+e,t=+t,n=+n,Pa(t,e,n)[2]}function yl(t,e,n){e=+e,t=+t,n=+n;const a=e<t,i=a?xa(e,t,n):xa(t,e,n);return(a?-1:1)*(i<0?1/-i:i)}function vl(t,e,n){t=+t,e=+e,n=(i=arguments.length)<2?(e=t,t=0,1):i<3?1:+n;for(var a=-1,i=Math.max(0,Math.ceil((e-t)/n))|0,s=new Array(i);++a<i;)s[a]=t+a*n;return s}function op(t){return t}var ip=4,Ho=1e-6;function lp(t){return"translate(0,"+t+")"}function cp(t){return e=>+t(e)}function dp(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function up(){return!this.__axis}function pp(t,e){var n=[],a=null,i=null,s=6,o=6,r=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",u=lp;function p(f){var m=a??(e.ticks?e.ticks.apply(e,n):e.domain()),y=i??(e.tickFormat?e.tickFormat.apply(e,n):op),b=Math.max(s,0)+r,S=e.range(),w=+S[0]+l,k=+S[S.length-1]+l,$=(e.bandwidth?dp:cp)(e.copy(),l),A=f.selection?f.selection():f,C=A.selectAll(".domain").data([null]),H=A.selectAll(".tick").data(m,e).order(),E=H.exit(),T=H.enter().append("g").attr("class","tick"),O=H.select("line"),W=H.select("text");C=C.merge(C.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),H=H.merge(T),O=O.merge(T.append("line").attr("stroke","currentColor").attr(d+"2",c*s)),W=W.merge(T.append("text").attr("fill","currentColor").attr(d,c*b).attr("dy","0.32em")),f!==A&&(C=C.transition(f),H=H.transition(f),O=O.transition(f),W=W.transition(f),E=E.transition(f).attr("opacity",Ho).attr("transform",function(_){return isFinite(_=$(_))?u(_+l):this.getAttribute("transform")}),T.attr("opacity",Ho).attr("transform",function(_){var F=this.parentNode.__axis;return u((F&&isFinite(F=F(_))?F:$(_))+l)})),E.remove(),C.attr("d",o?"M"+c*o+","+w+"H"+l+"V"+k+"H"+c*o:"M"+l+","+w+"V"+k),H.attr("opacity",1).attr("transform",function(_){return u($(_)+l)}),O.attr(d+"2",c*s),W.attr(d,c*b).text(y),A.filter(up).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),A.each(function(){this.__axis=$})}return p.scale=function(f){return arguments.length?(e=f,p):e},p.ticks=function(){return n=Array.from(arguments),p},p.tickArguments=function(f){return arguments.length?(n=f==null?[]:Array.from(f),p):n.slice()},p.tickValues=function(f){return arguments.length?(a=f==null?null:Array.from(f),p):a&&a.slice()},p.tickFormat=function(f){return arguments.length?(i=f,p):i},p.tickSize=function(f){return arguments.length?(s=o=+f,p):s},p.tickSizeInner=function(f){return arguments.length?(s=+f,p):s},p.tickSizeOuter=function(f){return arguments.length?(o=+f,p):o},p.tickPadding=function(f){return arguments.length?(r=+f,p):r},p.offset=function(f){return arguments.length?(l=+f,p):l},p}function Sl(t){return pp(ip,t)}var fp={value:()=>{}};function Ds(){for(var t=0,e=arguments.length,n={},a;t<e;++t){if(!(a=arguments[t]+"")||a in n||/[\s.]/.test(a))throw new Error("illegal type: "+a);n[a]=[]}return new ya(n)}function ya(t){this._=t}function hp(t,e){return t.trim().split(/^|\s+/).map(function(n){var a="",i=n.indexOf(".");if(i>=0&&(a=n.slice(i+1),n=n.slice(0,i)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:a}})}ya.prototype=Ds.prototype={constructor:ya,on:function(t,e){var n=this._,a=hp(t+"",n),i,s=-1,o=a.length;if(arguments.length<2){for(;++s<o;)if((i=(t=a[s]).type)&&(i=mp(n[i],t.name)))return i;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++s<o;)if(i=(t=a[s]).type)n[i]=Wo(n[i],t.name,e);else if(e==null)for(i in n)n[i]=Wo(n[i],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new ya(t)},call:function(t,e){if((i=arguments.length-2)>0)for(var n=new Array(i),a=0,i,s;a<i;++a)n[a]=arguments[a+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(s=this._[t],a=0,i=s.length;a<i;++a)s[a].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var a=this._[t],i=0,s=a.length;i<s;++i)a[i].value.apply(e,n)}};function mp(t,e){for(var n=0,a=t.length,i;n<a;++n)if((i=t[n]).name===e)return i.value}function Wo(t,e,n){for(var a=0,i=t.length;a<i;++a)if(t[a].name===e){t[a]=fp,t=t.slice(0,a).concat(t.slice(a+1));break}return n!=null&&t.push({name:e,value:n}),t}var Yr="http://www.w3.org/1999/xhtml",Xr={svg:"http://www.w3.org/2000/svg",xhtml:Yr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function sa(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),Xr.hasOwnProperty(e)?{space:Xr[e],local:t}:t}function bp(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===Yr&&e.documentElement.namespaceURI===Yr?e.createElement(t):e.createElementNS(n,t)}}function gp(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function Os(t){var e=sa(t);return(e.local?gp:bp)(e)}function yp(){}function Xa(t){return t==null?yp:function(){return this.querySelector(t)}}function vp(t){typeof t!="function"&&(t=Xa(t));for(var e=this._groups,n=e.length,a=new Array(n),i=0;i<n;++i)for(var s=e[i],o=s.length,r=a[i]=new Array(o),l,c,d=0;d<o;++d)(l=s[d])&&(c=t.call(l,l.__data__,d,s))&&("__data__"in l&&(c.__data__=l.__data__),r[d]=c);return new Zt(a,this._parents)}function Sp(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function wp(){return[]}function Fs(t){return t==null?wp:function(){return this.querySelectorAll(t)}}function kp(t){return function(){return Sp(t.apply(this,arguments))}}function $p(t){typeof t=="function"?t=kp(t):t=Fs(t);for(var e=this._groups,n=e.length,a=[],i=[],s=0;s<n;++s)for(var o=e[s],r=o.length,l,c=0;c<r;++c)(l=o[c])&&(a.push(t.call(l,l.__data__,c,o)),i.push(l));return new Zt(a,i)}function Us(t){return function(){return this.matches(t)}}function wl(t){return function(e){return e.matches(t)}}var Ap=Array.prototype.find;function Pp(t){return function(){return Ap.call(this.children,t)}}function xp(){return this.firstElementChild}function Mp(t){return this.select(t==null?xp:Pp(typeof t=="function"?t:wl(t)))}var Cp=Array.prototype.filter;function Ep(){return Array.from(this.children)}function _p(t){return function(){return Cp.call(this.children,t)}}function Rp(t){return this.selectAll(t==null?Ep:_p(typeof t=="function"?t:wl(t)))}function Tp(t){typeof t!="function"&&(t=Us(t));for(var e=this._groups,n=e.length,a=new Array(n),i=0;i<n;++i)for(var s=e[i],o=s.length,r=a[i]=[],l,c=0;c<o;++c)(l=s[c])&&t.call(l,l.__data__,c,s)&&r.push(l);return new Zt(a,this._parents)}function kl(t){return new Array(t.length)}function Lp(){return new Zt(this._enter||this._groups.map(kl),this._parents)}function Ma(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Ma.prototype={constructor:Ma,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function Np(t){return function(){return t}}function Bp(t,e,n,a,i,s){for(var o=0,r,l=e.length,c=s.length;o<c;++o)(r=e[o])?(r.__data__=s[o],a[o]=r):n[o]=new Ma(t,s[o]);for(;o<l;++o)(r=e[o])&&(i[o]=r)}function Ip(t,e,n,a,i,s,o){var r,l,c=new Map,d=e.length,u=s.length,p=new Array(d),f;for(r=0;r<d;++r)(l=e[r])&&(p[r]=f=o.call(l,l.__data__,r,e)+"",c.has(f)?i[r]=l:c.set(f,l));for(r=0;r<u;++r)f=o.call(t,s[r],r,s)+"",(l=c.get(f))?(a[r]=l,l.__data__=s[r],c.delete(f)):n[r]=new Ma(t,s[r]);for(r=0;r<d;++r)(l=e[r])&&c.get(p[r])===l&&(i[r]=l)}function Dp(t){return t.__data__}function Op(t,e){if(!arguments.length)return Array.from(this,Dp);var n=e?Ip:Bp,a=this._parents,i=this._groups;typeof t!="function"&&(t=Np(t));for(var s=i.length,o=new Array(s),r=new Array(s),l=new Array(s),c=0;c<s;++c){var d=a[c],u=i[c],p=u.length,f=Fp(t.call(d,d&&d.__data__,c,a)),m=f.length,y=r[c]=new Array(m),b=o[c]=new Array(m),S=l[c]=new Array(p);n(d,u,y,b,S,f,e);for(var w=0,k=0,$,A;w<m;++w)if($=y[w]){for(w>=k&&(k=w+1);!(A=b[k])&&++k<m;);$._next=A||null}}return o=new Zt(o,a),o._enter=r,o._exit=l,o}function Fp(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Up(){return new Zt(this._exit||this._groups.map(kl),this._parents)}function qp(t,e,n){var a=this.enter(),i=this,s=this.exit();return typeof t=="function"?(a=t(a),a&&(a=a.selection())):a=a.append(t+""),e!=null&&(i=e(i),i&&(i=i.selection())),n==null?s.remove():n(s),a&&i?a.merge(i).order():i}function Hp(t){for(var e=t.selection?t.selection():t,n=this._groups,a=e._groups,i=n.length,s=a.length,o=Math.min(i,s),r=new Array(i),l=0;l<o;++l)for(var c=n[l],d=a[l],u=c.length,p=r[l]=new Array(u),f,m=0;m<u;++m)(f=c[m]||d[m])&&(p[m]=f);for(;l<i;++l)r[l]=n[l];return new Zt(r,this._parents)}function Wp(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var a=t[e],i=a.length-1,s=a[i],o;--i>=0;)(o=a[i])&&(s&&o.compareDocumentPosition(s)^4&&s.parentNode.insertBefore(o,s),s=o);return this}function Vp(t){t||(t=Gp);function e(u,p){return u&&p?t(u.__data__,p.__data__):!u-!p}for(var n=this._groups,a=n.length,i=new Array(a),s=0;s<a;++s){for(var o=n[s],r=o.length,l=i[s]=new Array(r),c,d=0;d<r;++d)(c=o[d])&&(l[d]=c);l.sort(e)}return new Zt(i,this._parents).order()}function Gp(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function jp(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function zp(){return Array.from(this)}function Kp(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var a=t[e],i=0,s=a.length;i<s;++i){var o=a[i];if(o)return o}return null}function Yp(){let t=0;for(const e of this)++t;return t}function Xp(){return!this.node()}function Jp(t){for(var e=this._groups,n=0,a=e.length;n<a;++n)for(var i=e[n],s=0,o=i.length,r;s<o;++s)(r=i[s])&&t.call(r,r.__data__,s,i);return this}function Qp(t){return function(){this.removeAttribute(t)}}function Zp(t){return function(){this.removeAttributeNS(t.space,t.local)}}function tf(t,e){return function(){this.setAttribute(t,e)}}function ef(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function nf(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function af(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function rf(t,e){var n=sa(t);if(arguments.length<2){var a=this.node();return n.local?a.getAttributeNS(n.space,n.local):a.getAttribute(n)}return this.each((e==null?n.local?Zp:Qp:typeof e=="function"?n.local?af:nf:n.local?ef:tf)(n,e))}function qs(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function sf(t){return function(){this.style.removeProperty(t)}}function of(t,e,n){return function(){this.style.setProperty(t,e,n)}}function lf(t,e,n){return function(){var a=e.apply(this,arguments);a==null?this.style.removeProperty(t):this.style.setProperty(t,a,n)}}function cf(t,e,n){return arguments.length>1?this.each((e==null?sf:typeof e=="function"?lf:of)(t,e,n??"")):Je(this.node(),t)}function Je(t,e){return t.style.getPropertyValue(e)||qs(t).getComputedStyle(t,null).getPropertyValue(e)}function df(t){return function(){delete this[t]}}function uf(t,e){return function(){this[t]=e}}function pf(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function ff(t,e){return arguments.length>1?this.each((e==null?df:typeof e=="function"?pf:uf)(t,e)):this.node()[t]}function $l(t){return t.trim().split(/^|\s+/)}function Hs(t){return t.classList||new Al(t)}function Al(t){this._node=t,this._names=$l(t.getAttribute("class")||"")}Al.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function Pl(t,e){for(var n=Hs(t),a=-1,i=e.length;++a<i;)n.add(e[a])}function xl(t,e){for(var n=Hs(t),a=-1,i=e.length;++a<i;)n.remove(e[a])}function hf(t){return function(){Pl(this,t)}}function mf(t){return function(){xl(this,t)}}function bf(t,e){return function(){(e.apply(this,arguments)?Pl:xl)(this,t)}}function gf(t,e){var n=$l(t+"");if(arguments.length<2){for(var a=Hs(this.node()),i=-1,s=n.length;++i<s;)if(!a.contains(n[i]))return!1;return!0}return this.each((typeof e=="function"?bf:e?hf:mf)(n,e))}function yf(){this.textContent=""}function vf(t){return function(){this.textContent=t}}function Sf(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function wf(t){return arguments.length?this.each(t==null?yf:(typeof t=="function"?Sf:vf)(t)):this.node().textContent}function kf(){this.innerHTML=""}function $f(t){return function(){this.innerHTML=t}}function Af(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function Pf(t){return arguments.length?this.each(t==null?kf:(typeof t=="function"?Af:$f)(t)):this.node().innerHTML}function xf(){this.nextSibling&&this.parentNode.appendChild(this)}function Mf(){return this.each(xf)}function Cf(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Ef(){return this.each(Cf)}function _f(t){var e=typeof t=="function"?t:Os(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function Rf(){return null}function Tf(t,e){var n=typeof t=="function"?t:Os(t),a=e==null?Rf:typeof e=="function"?e:Xa(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),a.apply(this,arguments)||null)})}function Lf(){var t=this.parentNode;t&&t.removeChild(this)}function Nf(){return this.each(Lf)}function Bf(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function If(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function Df(t){return this.select(t?If:Bf)}function Of(t){return arguments.length?this.property("__data__",t):this.node().__data__}function Ff(t){return function(e){t.call(this,e,this.__data__)}}function Uf(t){return t.trim().split(/^|\s+/).map(function(e){var n="",a=e.indexOf(".");return a>=0&&(n=e.slice(a+1),e=e.slice(0,a)),{type:e,name:n}})}function qf(t){return function(){var e=this.__on;if(e){for(var n=0,a=-1,i=e.length,s;n<i;++n)s=e[n],(!t.type||s.type===t.type)&&s.name===t.name?this.removeEventListener(s.type,s.listener,s.options):e[++a]=s;++a?e.length=a:delete this.__on}}}function Hf(t,e,n){return function(){var a=this.__on,i,s=Ff(e);if(a){for(var o=0,r=a.length;o<r;++o)if((i=a[o]).type===t.type&&i.name===t.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=s,i.options=n),i.value=e;return}}this.addEventListener(t.type,s,n),i={type:t.type,name:t.name,value:e,listener:s,options:n},a?a.push(i):this.__on=[i]}}function Wf(t,e,n){var a=Uf(t+""),i,s=a.length,o;if(arguments.length<2){var r=this.node().__on;if(r){for(var l=0,c=r.length,d;l<c;++l)for(i=0,d=r[l];i<s;++i)if((o=a[i]).type===d.type&&o.name===d.name)return d.value}return}for(r=e?Hf:qf,i=0;i<s;++i)this.each(r(a[i],e,n));return this}function Ml(t,e,n){var a=qs(t),i=a.CustomEvent;typeof i=="function"?i=new i(e,n):(i=a.document.createEvent("Event"),n?(i.initEvent(e,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(e,!1,!1)),t.dispatchEvent(i)}function Vf(t,e){return function(){return Ml(this,t,e)}}function Gf(t,e){return function(){return Ml(this,t,e.apply(this,arguments))}}function jf(t,e){return this.each((typeof e=="function"?Gf:Vf)(t,e))}function*zf(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var a=t[e],i=0,s=a.length,o;i<s;++i)(o=a[i])&&(yield o)}var Cl=[null];function Zt(t,e){this._groups=t,this._parents=e}function $n(){return new Zt([[document.documentElement]],Cl)}function Kf(){return this}Zt.prototype=$n.prototype={constructor:Zt,select:vp,selectAll:$p,selectChild:Mp,selectChildren:Rp,filter:Tp,data:Op,enter:Lp,exit:Up,join:qp,merge:Hp,selection:Kf,order:Wp,sort:Vp,call:jp,nodes:zp,node:Kp,size:Yp,empty:Xp,each:Jp,attr:rf,style:cf,property:ff,classed:gf,text:wf,html:Pf,raise:Mf,lower:Ef,append:_f,insert:Tf,remove:Nf,clone:Df,datum:Of,on:Wf,dispatch:jf,[Symbol.iterator]:zf};function El(t){return typeof t=="string"?new Zt([[document.querySelector(t)]],[document.documentElement]):new Zt([[t]],Cl)}var Yf=0;function Vo(){this._="@"+(++Yf).toString(36)}Vo.prototype={constructor:Vo,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function An(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function oa(t,e){var n=Object.create(t.prototype);for(var a in e)n[a]=e[a];return n}function Fe(){}var Qe=.7,yn=1/Qe,pn="\\s*([+-]?\\d+)\\s*",zn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",ge="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Xf=/^#([0-9a-f]{3,8})$/,Jf=new RegExp(`^rgb\\(${pn},${pn},${pn}\\)$`),Qf=new RegExp(`^rgb\\(${ge},${ge},${ge}\\)$`),Zf=new RegExp(`^rgba\\(${pn},${pn},${pn},${zn}\\)$`),th=new RegExp(`^rgba\\(${ge},${ge},${ge},${zn}\\)$`),eh=new RegExp(`^hsl\\(${zn},${ge},${ge}\\)$`),nh=new RegExp(`^hsla\\(${zn},${ge},${ge},${zn}\\)$`),Go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};An(Fe,Oe,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:jo,formatHex:jo,formatHex8:ah,formatHsl:rh,formatRgb:zo,toString:zo});function jo(){return this.rgb().formatHex()}function ah(){return this.rgb().formatHex8()}function rh(){return _l(this).formatHsl()}function zo(){return this.rgb().formatRgb()}function Oe(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=Xf.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?Ko(e):n===3?new Ot(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?pa(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?pa(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=Jf.exec(t))?new Ot(e[1],e[2],e[3],1):(e=Qf.exec(t))?new Ot(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=Zf.exec(t))?pa(e[1],e[2],e[3],e[4]):(e=th.exec(t))?pa(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=eh.exec(t))?Jo(e[1],e[2]/100,e[3]/100,1):(e=nh.exec(t))?Jo(e[1],e[2]/100,e[3]/100,e[4]):Go.hasOwnProperty(t)?Ko(Go[t]):t==="transparent"?new Ot(NaN,NaN,NaN,0):null}function Ko(t){return new Ot(t>>16&255,t>>8&255,t&255,1)}function pa(t,e,n,a){return a<=0&&(t=e=n=NaN),new Ot(t,e,n,a)}function Ws(t){return t instanceof Fe||(t=Oe(t)),t?(t=t.rgb(),new Ot(t.r,t.g,t.b,t.opacity)):new Ot}function Ca(t,e,n,a){return arguments.length===1?Ws(t):new Ot(t,e,n,a??1)}function Ot(t,e,n,a){this.r=+t,this.g=+e,this.b=+n,this.opacity=+a}An(Ot,Ca,oa(Fe,{brighter(t){return t=t==null?yn:Math.pow(yn,t),new Ot(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?Qe:Math.pow(Qe,t),new Ot(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new Ot(ze(this.r),ze(this.g),ze(this.b),Ea(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Yo,formatHex:Yo,formatHex8:sh,formatRgb:Xo,toString:Xo}));function Yo(){return`#${je(this.r)}${je(this.g)}${je(this.b)}`}function sh(){return`#${je(this.r)}${je(this.g)}${je(this.b)}${je((isNaN(this.opacity)?1:this.opacity)*255)}`}function Xo(){const t=Ea(this.opacity);return`${t===1?"rgb(":"rgba("}${ze(this.r)}, ${ze(this.g)}, ${ze(this.b)}${t===1?")":`, ${t})`}`}function Ea(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function ze(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function je(t){return t=ze(t),(t<16?"0":"")+t.toString(16)}function Jo(t,e,n,a){return a<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new de(t,e,n,a)}function _l(t){if(t instanceof de)return new de(t.h,t.s,t.l,t.opacity);if(t instanceof Fe||(t=Oe(t)),!t)return new de;if(t instanceof de)return t;t=t.rgb();var e=t.r/255,n=t.g/255,a=t.b/255,i=Math.min(e,n,a),s=Math.max(e,n,a),o=NaN,r=s-i,l=(s+i)/2;return r?(e===s?o=(n-a)/r+(n<a)*6:n===s?o=(a-e)/r+2:o=(e-n)/r+4,r/=l<.5?s+i:2-s-i,o*=60):r=l>0&&l<1?0:o,new de(o,r,l,t.opacity)}function Rl(t,e,n,a){return arguments.length===1?_l(t):new de(t,e,n,a??1)}function de(t,e,n,a){this.h=+t,this.s=+e,this.l=+n,this.opacity=+a}An(de,Rl,oa(Fe,{brighter(t){return t=t==null?yn:Math.pow(yn,t),new de(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Qe:Math.pow(Qe,t),new de(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*e,i=2*n-a;return new Ot(yr(t>=240?t-240:t+120,i,a),yr(t,i,a),yr(t<120?t+240:t-120,i,a),this.opacity)},clamp(){return new de(Qo(this.h),fa(this.s),fa(this.l),Ea(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=Ea(this.opacity);return`${t===1?"hsl(":"hsla("}${Qo(this.h)}, ${fa(this.s)*100}%, ${fa(this.l)*100}%${t===1?")":`, ${t})`}`}}));function Qo(t){return t=(t||0)%360,t<0?t+360:t}function fa(t){return Math.max(0,Math.min(1,t||0))}function yr(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const Tl=Math.PI/180,Ll=180/Math.PI,_a=18,Nl=.96422,Bl=1,Il=.82521,Dl=4/29,fn=6/29,Ol=3*fn*fn,oh=fn*fn*fn;function Fl(t){if(t instanceof ye)return new ye(t.l,t.a,t.b,t.opacity);if(t instanceof Pe)return Hl(t);t instanceof Ot||(t=Ws(t));var e=kr(t.r),n=kr(t.g),a=kr(t.b),i=vr((.2225045*e+.7168786*n+.0606169*a)/Bl),s,o;return e===n&&n===a?s=o=i:(s=vr((.4360747*e+.3850649*n+.1430804*a)/Nl),o=vr((.0139322*e+.0971045*n+.7141733*a)/Il)),new ye(116*i-16,500*(s-i),200*(i-o),t.opacity)}function Ul(t,e,n,a){return arguments.length===1?Fl(t):new ye(t,e,n,a??1)}function ye(t,e,n,a){this.l=+t,this.a=+e,this.b=+n,this.opacity=+a}An(ye,Ul,oa(Fe,{brighter(t){return new ye(this.l+_a*(t??1),this.a,this.b,this.opacity)},darker(t){return new ye(this.l-_a*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=Nl*Sr(e),t=Bl*Sr(t),n=Il*Sr(n),new Ot(wr(3.1338561*e-1.6168667*t-.4906146*n),wr(-.9787684*e+1.9161415*t+.033454*n),wr(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function vr(t){return t>oh?Math.pow(t,1/3):t/Ol+Dl}function Sr(t){return t>fn?t*t*t:Ol*(t-Dl)}function wr(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function kr(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function ih(t){if(t instanceof Pe)return new Pe(t.h,t.c,t.l,t.opacity);if(t instanceof ye||(t=Fl(t)),t.a===0&&t.b===0)return new Pe(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Ll;return new Pe(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function ql(t,e,n,a){return arguments.length===1?ih(t):new Pe(t,e,n,a??1)}function Pe(t,e,n,a){this.h=+t,this.c=+e,this.l=+n,this.opacity=+a}function Hl(t){if(isNaN(t.h))return new ye(t.l,0,0,t.opacity);var e=t.h*Tl;return new ye(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}An(Pe,ql,oa(Fe,{brighter(t){return new Pe(this.h,this.c,this.l+_a*(t??1),this.opacity)},darker(t){return new Pe(this.h,this.c,this.l-_a*(t??1),this.opacity)},rgb(){return Hl(this).rgb()}}));var Wl=-.14861,Vs=1.78277,Gs=-.29227,Ja=-.90649,Kn=1.97294,Zo=Kn*Ja,ti=Kn*Vs,ei=Vs*Gs-Ja*Wl;function lh(t){if(t instanceof Ke)return new Ke(t.h,t.s,t.l,t.opacity);t instanceof Ot||(t=Ws(t));var e=t.r/255,n=t.g/255,a=t.b/255,i=(ei*a+Zo*e-ti*n)/(ei+Zo-ti),s=a-i,o=(Kn*(n-i)-Gs*s)/Ja,r=Math.sqrt(o*o+s*s)/(Kn*i*(1-i)),l=r?Math.atan2(o,s)*Ll-120:NaN;return new Ke(l<0?l+360:l,r,i,t.opacity)}function Ra(t,e,n,a){return arguments.length===1?lh(t):new Ke(t,e,n,a??1)}function Ke(t,e,n,a){this.h=+t,this.s=+e,this.l=+n,this.opacity=+a}An(Ke,Ra,oa(Fe,{brighter(t){return t=t==null?yn:Math.pow(yn,t),new Ke(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Qe:Math.pow(Qe,t),new Ke(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*Tl,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),a=Math.cos(t),i=Math.sin(t);return new Ot(255*(e+n*(Wl*a+Vs*i)),255*(e+n*(Gs*a+Ja*i)),255*(e+n*(Kn*a)),this.opacity)}}));var Qa=t=>()=>t;function Vl(t,e){return function(n){return t+n*e}}function ch(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(a){return Math.pow(t+a*e,n)}}function dh(t,e){var n=e-t;return n?Vl(t,n>180||n<-180?n-360*Math.round(n/360):n):Qa(isNaN(t)?e:t)}function uh(t){return(t=+t)==1?hn:function(e,n){return n-e?ch(e,n,t):Qa(isNaN(e)?n:e)}}function hn(t,e){var n=e-t;return n?Vl(t,n):Qa(isNaN(t)?e:t)}var Yn=(function t(e){var n=uh(e);function a(i,s){var o=n((i=Ca(i)).r,(s=Ca(s)).r),r=n(i.g,s.g),l=n(i.b,s.b),c=hn(i.opacity,s.opacity);return function(d){return i.r=o(d),i.g=r(d),i.b=l(d),i.opacity=c(d),i+""}}return a.gamma=t,a})(1);function Gl(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,a=e.slice(),i;return function(s){for(i=0;i<n;++i)a[i]=t[i]*(1-s)+e[i]*s;return a}}function ph(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fh(t,e){var n=e?e.length:0,a=t?Math.min(n,t.length):0,i=new Array(a),s=new Array(n),o;for(o=0;o<a;++o)i[o]=Za(t[o],e[o]);for(;o<n;++o)s[o]=e[o];return function(r){for(o=0;o<a;++o)s[o]=i[o](r);return s}}function jl(t,e){var n=new Date;return t=+t,e=+e,function(a){return n.setTime(t*(1-a)+e*a),n}}function re(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function zl(t,e){var n={},a={},i;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(i in e)i in t?n[i]=Za(t[i],e[i]):a[i]=e[i];return function(s){for(i in n)a[i]=n[i](s);return a}}var Jr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,$r=new RegExp(Jr.source,"g");function hh(t){return function(){return t}}function mh(t){return function(e){return t(e)+""}}function js(t,e){var n=Jr.lastIndex=$r.lastIndex=0,a,i,s,o=-1,r=[],l=[];for(t=t+"",e=e+"";(a=Jr.exec(t))&&(i=$r.exec(e));)(s=i.index)>n&&(s=e.slice(n,s),r[o]?r[o]+=s:r[++o]=s),(a=a[0])===(i=i[0])?r[o]?r[o]+=i:r[++o]=i:(r[++o]=null,l.push({i:o,x:re(a,i)})),n=$r.lastIndex;return n<e.length&&(s=e.slice(n),r[o]?r[o]+=s:r[++o]=s),r.length<2?l[0]?mh(l[0].x):hh(e):(e=l.length,function(c){for(var d=0,u;d<e;++d)r[(u=l[d]).i]=u.x(c);return r.join("")})}function Za(t,e){var n=typeof e,a;return e==null||n==="boolean"?Qa(e):(n==="number"?re:n==="string"?(a=Oe(e))?(e=a,Yn):js:e instanceof Oe?Yn:e instanceof Date?jl:ph(e)?Gl:Array.isArray(e)?fh:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?zl:re)(t,e)}function Kl(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var ni=180/Math.PI,Qr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Yl(t,e,n,a,i,s){var o,r,l;return(o=Math.sqrt(t*t+e*e))&&(t/=o,e/=o),(l=t*n+e*a)&&(n-=t*l,a-=e*l),(r=Math.sqrt(n*n+a*a))&&(n/=r,a/=r,l/=r),t*a<e*n&&(t=-t,e=-e,l=-l,o=-o),{translateX:i,translateY:s,rotate:Math.atan2(e,t)*ni,skewX:Math.atan(l)*ni,scaleX:o,scaleY:r}}var ha;function bh(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?Qr:Yl(e.a,e.b,e.c,e.d,e.e,e.f)}function gh(t){return t==null||(ha||(ha=document.createElementNS("http://www.w3.org/2000/svg","g")),ha.setAttribute("transform",t),!(t=ha.transform.baseVal.consolidate()))?Qr:(t=t.matrix,Yl(t.a,t.b,t.c,t.d,t.e,t.f))}function Xl(t,e,n,a){function i(c){return c.length?c.pop()+" ":""}function s(c,d,u,p,f,m){if(c!==u||d!==p){var y=f.push("translate(",null,e,null,n);m.push({i:y-4,x:re(c,u)},{i:y-2,x:re(d,p)})}else(u||p)&&f.push("translate("+u+e+p+n)}function o(c,d,u,p){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),p.push({i:u.push(i(u)+"rotate(",null,a)-2,x:re(c,d)})):d&&u.push(i(u)+"rotate("+d+a)}function r(c,d,u,p){c!==d?p.push({i:u.push(i(u)+"skewX(",null,a)-2,x:re(c,d)}):d&&u.push(i(u)+"skewX("+d+a)}function l(c,d,u,p,f,m){if(c!==u||d!==p){var y=f.push(i(f)+"scale(",null,",",null,")");m.push({i:y-4,x:re(c,u)},{i:y-2,x:re(d,p)})}else(u!==1||p!==1)&&f.push(i(f)+"scale("+u+","+p+")")}return function(c,d){var u=[],p=[];return c=t(c),d=t(d),s(c.translateX,c.translateY,d.translateX,d.translateY,u,p),o(c.rotate,d.rotate,u,p),r(c.skewX,d.skewX,u,p),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,u,p),c=d=null,function(f){for(var m=-1,y=p.length,b;++m<y;)u[(b=p[m]).i]=b.x(f);return u.join("")}}}var Jl=Xl(bh,"px, ","px)","deg)"),Ql=Xl(gh,", ",")",")"),yh=1e-12;function ai(t){return((t=Math.exp(t))+1/t)/2}function vh(t){return((t=Math.exp(t))-1/t)/2}function Sh(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,a){function i(s,o){var r=s[0],l=s[1],c=s[2],d=o[0],u=o[1],p=o[2],f=d-r,m=u-l,y=f*f+m*m,b,S;if(y<yh)S=Math.log(p/c)/e,b=function(H){return[r+H*f,l+H*m,c*Math.exp(e*H*S)]};else{var w=Math.sqrt(y),k=(p*p-c*c+a*y)/(2*c*n*w),$=(p*p-c*c-a*y)/(2*p*n*w),A=Math.log(Math.sqrt(k*k+1)-k),C=Math.log(Math.sqrt($*$+1)-$);S=(C-A)/e,b=function(H){var E=H*S,T=ai(A),O=c/(n*w)*(T*Sh(e*E+A)-vh(A));return[r+O*f,l+O*m,c*T/ai(e*E+A)]}}return b.duration=Math.abs(S)*1e3*e/Math.SQRT2,b}return i.rho=function(s){var o=Math.max(.001,+s),r=o*o,l=r*r;return t(o,r,l)},i})(Math.SQRT2,2,4);function Zl(t){return(function e(n){n=+n;function a(i,s){var o=t((i=Ra(i)).h,(s=Ra(s)).h),r=hn(i.s,s.s),l=hn(i.l,s.l),c=hn(i.opacity,s.opacity);return function(d){return i.h=o(d),i.s=r(d),i.l=l(Math.pow(d,n)),i.opacity=c(d),i+""}}return a.gamma=e,a})(1)}Zl(dh);Zl(hn);var vn=0,En=0,Mn=0,tc=1e3,Ta,_n,La=0,Ze=0,tr=0,Xn=typeof performance=="object"&&performance.now?performance:Date,ec=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function er(){return Ze||(ec(wh),Ze=Xn.now()+tr)}function wh(){Ze=0}function Na(){this._call=this._time=this._next=null}Na.prototype=zs.prototype={constructor:Na,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?er():+n)+(e==null?0:+e),!this._next&&_n!==this&&(_n?_n._next=this:Ta=this,_n=this),this._call=t,this._time=n,Zr()},stop:function(){this._call&&(this._call=null,this._time=1/0,Zr())}};function zs(t,e,n){var a=new Na;return a.restart(t,e,n),a}function nc(){er(),++vn;for(var t=Ta,e;t;)(e=Ze-t._time)>=0&&t._call.call(void 0,e),t=t._next;--vn}function ri(){Ze=(La=Xn.now())+tr,vn=En=0;try{nc()}finally{vn=0,$h(),Ze=0}}function kh(){var t=Xn.now(),e=t-La;e>tc&&(tr-=e,La=t)}function $h(){for(var t,e=Ta,n,a=1/0;e;)e._call?(a>e._time&&(a=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:Ta=n);_n=t,Zr(a)}function Zr(t){if(!vn){En&&(En=clearTimeout(En));var e=t-Ze;e>24?(t<1/0&&(En=setTimeout(ri,Math.ceil(t-Xn.now()-tr)+1)),Mn&&(Mn=clearInterval(Mn))):(Mn||(La=Xn.now(),Mn=setInterval(kh,tc)),vn=1,ec(ri))}}function ts(t,e,n){var a=new Na;return e=e==null?0:+e,a.restart(i=>{a.stop(),t(i+e)},e,n),a}function es(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var Ks=3;(function t(e){e=+e;function n(a){return Math.pow(a,e)}return n.exponent=t,n})(Ks);(function t(e){e=+e;function n(a){return 1-Math.pow(1-a,e)}return n.exponent=t,n})(Ks);(function t(e){e=+e;function n(a){return((a*=2)<=1?Math.pow(a,e):2-Math.pow(2-a,e))/2}return n.exponent=t,n})(Ks);function Ba(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var Ys=1.70158;(function t(e){e=+e;function n(a){return(a=+a)*a*(e*(a-1)+a)}return n.overshoot=t,n})(Ys);(function t(e){e=+e;function n(a){return--a*a*((a+1)*e+a)+1}return n.overshoot=t,n})(Ys);(function t(e){e=+e;function n(a){return((a*=2)<1?a*a*((e+1)*a-e):(a-=2)*a*((e+1)*a+e)+2)/2}return n.overshoot=t,n})(Ys);var Sn=2*Math.PI,Xs=1,Js=.3;(function t(e,n){var a=Math.asin(1/(e=Math.max(1,e)))*(n/=Sn);function i(s){return e*Ba(- --s)*Math.sin((a-s)/n)}return i.amplitude=function(s){return t(s,n*Sn)},i.period=function(s){return t(e,s)},i})(Xs,Js);(function t(e,n){var a=Math.asin(1/(e=Math.max(1,e)))*(n/=Sn);function i(s){return 1-e*Ba(s=+s)*Math.sin((s+a)/n)}return i.amplitude=function(s){return t(s,n*Sn)},i.period=function(s){return t(e,s)},i})(Xs,Js);(function t(e,n){var a=Math.asin(1/(e=Math.max(1,e)))*(n/=Sn);function i(s){return((s=s*2-1)<0?e*Ba(-s)*Math.sin((a-s)/n):2-e*Ba(s)*Math.sin((a+s)/n))/2}return i.amplitude=function(s){return t(s,n*Sn)},i.period=function(s){return t(e,s)},i})(Xs,Js);var Ah=Ds("start","end","cancel","interrupt"),Ph=[],ac=0,si=1,ns=2,va=3,oi=4,as=5,Sa=6;function nr(t,e,n,a,i,s){var o=t.__transition;if(!o)t.__transition={};else if(n in o)return;xh(t,n,{name:e,index:a,group:i,on:Ah,tween:Ph,time:s.time,delay:s.delay,duration:s.duration,ease:s.ease,timer:null,state:ac})}function Qs(t,e){var n=fe(t,e);if(n.state>ac)throw new Error("too late; already scheduled");return n}function ve(t,e){var n=fe(t,e);if(n.state>va)throw new Error("too late; already running");return n}function fe(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function xh(t,e,n){var a=t.__transition,i;a[e]=n,n.timer=zs(s,0,n.time);function s(c){n.state=si,n.timer.restart(o,n.delay,n.time),n.delay<=c&&o(c-n.delay)}function o(c){var d,u,p,f;if(n.state!==si)return l();for(d in a)if(f=a[d],f.name===n.name){if(f.state===va)return ts(o);f.state===oi?(f.state=Sa,f.timer.stop(),f.on.call("interrupt",t,t.__data__,f.index,f.group),delete a[d]):+d<e&&(f.state=Sa,f.timer.stop(),f.on.call("cancel",t,t.__data__,f.index,f.group),delete a[d])}if(ts(function(){n.state===va&&(n.state=oi,n.timer.restart(r,n.delay,n.time),r(c))}),n.state=ns,n.on.call("start",t,t.__data__,n.index,n.group),n.state===ns){for(n.state=va,i=new Array(p=n.tween.length),d=0,u=-1;d<p;++d)(f=n.tween[d].value.call(t,t.__data__,n.index,n.group))&&(i[++u]=f);i.length=u+1}}function r(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=as,1),u=-1,p=i.length;++u<p;)i[u].call(t,d);n.state===as&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Sa,n.timer.stop(),delete a[e];for(var c in a)return;delete t.__transition}}function rc(t,e){var n=t.__transition,a,i,s=!0,o;if(n){e=e==null?null:e+"";for(o in n){if((a=n[o]).name!==e){s=!1;continue}i=a.state>ns&&a.state<as,a.state=Sa,a.timer.stop(),a.on.call(i?"interrupt":"cancel",t,t.__data__,a.index,a.group),delete n[o]}s&&delete t.__transition}}function Mh(t){return this.each(function(){rc(this,t)})}function Ch(t,e){var n,a;return function(){var i=ve(this,t),s=i.tween;if(s!==n){a=n=s;for(var o=0,r=a.length;o<r;++o)if(a[o].name===e){a=a.slice(),a.splice(o,1);break}}i.tween=a}}function Eh(t,e,n){var a,i;if(typeof n!="function")throw new Error;return function(){var s=ve(this,t),o=s.tween;if(o!==a){i=(a=o).slice();for(var r={name:e,value:n},l=0,c=i.length;l<c;++l)if(i[l].name===e){i[l]=r;break}l===c&&i.push(r)}s.tween=i}}function _h(t,e){var n=this._id;if(t+="",arguments.length<2){for(var a=fe(this.node(),n).tween,i=0,s=a.length,o;i<s;++i)if((o=a[i]).name===t)return o.value;return null}return this.each((e==null?Ch:Eh)(n,t,e))}function Zs(t,e,n){var a=t._id;return t.each(function(){var i=ve(this,a);(i.value||(i.value={}))[e]=n.apply(this,arguments)}),function(i){return fe(i,a).value[e]}}function sc(t,e){var n;return(typeof e=="number"?re:e instanceof Oe?Yn:(n=Oe(e))?(e=n,Yn):js)(t,e)}function Rh(t){return function(){this.removeAttribute(t)}}function Th(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Lh(t,e,n){var a,i=n+"",s;return function(){var o=this.getAttribute(t);return o===i?null:o===a?s:s=e(a=o,n)}}function Nh(t,e,n){var a,i=n+"",s;return function(){var o=this.getAttributeNS(t.space,t.local);return o===i?null:o===a?s:s=e(a=o,n)}}function Bh(t,e,n){var a,i,s;return function(){var o,r=n(this),l;return r==null?void this.removeAttribute(t):(o=this.getAttribute(t),l=r+"",o===l?null:o===a&&l===i?s:(i=l,s=e(a=o,r)))}}function Ih(t,e,n){var a,i,s;return function(){var o,r=n(this),l;return r==null?void this.removeAttributeNS(t.space,t.local):(o=this.getAttributeNS(t.space,t.local),l=r+"",o===l?null:o===a&&l===i?s:(i=l,s=e(a=o,r)))}}function Dh(t,e){var n=sa(t),a=n==="transform"?Ql:sc;return this.attrTween(t,typeof e=="function"?(n.local?Ih:Bh)(n,a,Zs(this,"attr."+t,e)):e==null?(n.local?Th:Rh)(n):(n.local?Nh:Lh)(n,a,e))}function Oh(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function Fh(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function Uh(t,e){var n,a;function i(){var s=e.apply(this,arguments);return s!==a&&(n=(a=s)&&Fh(t,s)),n}return i._value=e,i}function qh(t,e){var n,a;function i(){var s=e.apply(this,arguments);return s!==a&&(n=(a=s)&&Oh(t,s)),n}return i._value=e,i}function Hh(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var a=sa(t);return this.tween(n,(a.local?Uh:qh)(a,e))}function Wh(t,e){return function(){Qs(this,t).delay=+e.apply(this,arguments)}}function Vh(t,e){return e=+e,function(){Qs(this,t).delay=e}}function Gh(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Wh:Vh)(e,t)):fe(this.node(),e).delay}function jh(t,e){return function(){ve(this,t).duration=+e.apply(this,arguments)}}function zh(t,e){return e=+e,function(){ve(this,t).duration=e}}function Kh(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?jh:zh)(e,t)):fe(this.node(),e).duration}function Yh(t,e){if(typeof e!="function")throw new Error;return function(){ve(this,t).ease=e}}function Xh(t){var e=this._id;return arguments.length?this.each(Yh(e,t)):fe(this.node(),e).ease}function Jh(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;ve(this,t).ease=n}}function Qh(t){if(typeof t!="function")throw new Error;return this.each(Jh(this._id,t))}function Zh(t){typeof t!="function"&&(t=Us(t));for(var e=this._groups,n=e.length,a=new Array(n),i=0;i<n;++i)for(var s=e[i],o=s.length,r=a[i]=[],l,c=0;c<o;++c)(l=s[c])&&t.call(l,l.__data__,c,s)&&r.push(l);return new Ce(a,this._parents,this._name,this._id)}function tm(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,a=e.length,i=n.length,s=Math.min(a,i),o=new Array(a),r=0;r<s;++r)for(var l=e[r],c=n[r],d=l.length,u=o[r]=new Array(d),p,f=0;f<d;++f)(p=l[f]||c[f])&&(u[f]=p);for(;r<a;++r)o[r]=e[r];return new Ce(o,this._parents,this._name,this._id)}function em(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function nm(t,e,n){var a,i,s=em(e)?Qs:ve;return function(){var o=s(this,t),r=o.on;r!==a&&(i=(a=r).copy()).on(e,n),o.on=i}}function am(t,e){var n=this._id;return arguments.length<2?fe(this.node(),n).on.on(t):this.each(nm(n,t,e))}function rm(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function sm(){return this.on("end.remove",rm(this._id))}function om(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Xa(t));for(var a=this._groups,i=a.length,s=new Array(i),o=0;o<i;++o)for(var r=a[o],l=r.length,c=s[o]=new Array(l),d,u,p=0;p<l;++p)(d=r[p])&&(u=t.call(d,d.__data__,p,r))&&("__data__"in d&&(u.__data__=d.__data__),c[p]=u,nr(c[p],e,n,p,c,fe(d,n)));return new Ce(s,this._parents,e,n)}function im(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Fs(t));for(var a=this._groups,i=a.length,s=[],o=[],r=0;r<i;++r)for(var l=a[r],c=l.length,d,u=0;u<c;++u)if(d=l[u]){for(var p=t.call(d,d.__data__,u,l),f,m=fe(d,n),y=0,b=p.length;y<b;++y)(f=p[y])&&nr(f,e,n,y,p,m);s.push(p),o.push(d)}return new Ce(s,o,e,n)}var lm=$n.prototype.constructor;function cm(){return new lm(this._groups,this._parents)}function dm(t,e){var n,a,i;return function(){var s=Je(this,t),o=(this.style.removeProperty(t),Je(this,t));return s===o?null:s===n&&o===a?i:i=e(n=s,a=o)}}function oc(t){return function(){this.style.removeProperty(t)}}function um(t,e,n){var a,i=n+"",s;return function(){var o=Je(this,t);return o===i?null:o===a?s:s=e(a=o,n)}}function pm(t,e,n){var a,i,s;return function(){var o=Je(this,t),r=n(this),l=r+"";return r==null&&(l=r=(this.style.removeProperty(t),Je(this,t))),o===l?null:o===a&&l===i?s:(i=l,s=e(a=o,r))}}function fm(t,e){var n,a,i,s="style."+e,o="end."+s,r;return function(){var l=ve(this,t),c=l.on,d=l.value[s]==null?r||(r=oc(e)):void 0;(c!==n||i!==d)&&(a=(n=c).copy()).on(o,i=d),l.on=a}}function hm(t,e,n){var a=(t+="")=="transform"?Jl:sc;return e==null?this.styleTween(t,dm(t,a)).on("end.style."+t,oc(t)):typeof e=="function"?this.styleTween(t,pm(t,a,Zs(this,"style."+t,e))).each(fm(this._id,t)):this.styleTween(t,um(t,a,e),n).on("end.style."+t,null)}function mm(t,e,n){return function(a){this.style.setProperty(t,e.call(this,a),n)}}function bm(t,e,n){var a,i;function s(){var o=e.apply(this,arguments);return o!==i&&(a=(i=o)&&mm(t,o,n)),a}return s._value=e,s}function gm(t,e,n){var a="style."+(t+="");if(arguments.length<2)return(a=this.tween(a))&&a._value;if(e==null)return this.tween(a,null);if(typeof e!="function")throw new Error;return this.tween(a,bm(t,e,n??""))}function ym(t){return function(){this.textContent=t}}function vm(t){return function(){var e=t(this);this.textContent=e??""}}function Sm(t){return this.tween("text",typeof t=="function"?vm(Zs(this,"text",t)):ym(t==null?"":t+""))}function wm(t){return function(e){this.textContent=t.call(this,e)}}function km(t){var e,n;function a(){var i=t.apply(this,arguments);return i!==n&&(e=(n=i)&&wm(i)),e}return a._value=t,a}function $m(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,km(t))}function Am(){for(var t=this._name,e=this._id,n=ic(),a=this._groups,i=a.length,s=0;s<i;++s)for(var o=a[s],r=o.length,l,c=0;c<r;++c)if(l=o[c]){var d=fe(l,e);nr(l,t,n,c,o,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Ce(a,this._parents,t,n)}function Pm(){var t,e,n=this,a=n._id,i=n.size();return new Promise(function(s,o){var r={value:o},l={value:function(){--i===0&&s()}};n.each(function(){var c=ve(this,a),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(r),e._.interrupt.push(r),e._.end.push(l)),c.on=e}),i===0&&s()})}var xm=0;function Ce(t,e,n,a){this._groups=t,this._parents=e,this._name=n,this._id=a}function ic(){return++xm}var we=$n.prototype;Ce.prototype={constructor:Ce,select:om,selectAll:im,selectChild:we.selectChild,selectChildren:we.selectChildren,filter:Zh,merge:tm,selection:cm,transition:Am,call:we.call,nodes:we.nodes,node:we.node,size:we.size,empty:we.empty,each:we.each,on:am,attr:Dh,attrTween:Hh,style:hm,styleTween:gm,text:Sm,textTween:$m,remove:sm,tween:_h,delay:Gh,duration:Kh,ease:Xh,easeVarying:Qh,end:Pm,[Symbol.iterator]:we[Symbol.iterator]};var Mm={time:null,delay:0,duration:250,ease:es};function Cm(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function Em(t){var e,n;t instanceof Ce?(e=t._id,t=t._name):(e=ic(),(n=Mm).time=er(),t=t==null?null:t+"");for(var a=this._groups,i=a.length,s=0;s<i;++s)for(var o=a[s],r=o.length,l,c=0;c<r;++c)(l=o[c])&&nr(l,t,e,c,o,n||Cm(l,e));return new Ce(a,this._parents,t,e)}$n.prototype.interrupt=Mh;$n.prototype.transition=Em;const Rn=Math.PI,rs=2*Rn,We=1e-6,_m=rs-We;function lc(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function Rm(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return lc;const n=10**e;return function(a){this._+=a[0];for(let i=1,s=a.length;i<s;++i)this._+=Math.round(arguments[i]*n)/n+a[i]}}function cc(t,e,n,a){return t===n&&e===a}function Tm(t){const e=Math.floor(t);if(!(e<=15))return cc;const n=10**e,a=function(i){return Math.round(i*n)};return function(i,s,o,r){return a(i)===a(o)&&a(s)===a(r)}}class dc{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?lc:Rm(e),this._equal=e==null?cc:Tm(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,a,i){this._append`Q${+e},${+n},${this._x1=+a},${this._y1=+i}`}bezierCurveTo(e,n,a,i,s,o){this._append`C${+e},${+n},${+a},${+i},${this._x1=+s},${this._y1=+o}`}arcTo(e,n,a,i,s){if(e=+e,n=+n,a=+a,i=+i,s=+s,s<0)throw new Error(`negative radius: ${s}`);let o=this._x1,r=this._y1,l=a-e,c=i-n,d=o-e,u=r-n,p=d*d+u*u;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(p>We)if(!(Math.abs(u*l-c*d)>We)||!s)this._append`L${this._x1=e},${this._y1=n}`;else{let f=a-o,m=i-r,y=l*l+c*c,b=f*f+m*m,S=Math.sqrt(y),w=Math.sqrt(p),k=s*Math.tan((Rn-Math.acos((y+p-b)/(2*S*w)))/2),$=k/w,A=k/S;Math.abs($-1)>We&&this._append`L${e+$*d},${n+$*u}`,this._append`A${s},${s},0,0,${+(u*f>d*m)},${this._x1=e+A*l},${this._y1=n+A*c}`}}arc(e,n,a,i,s,o){if(e=+e,n=+n,a=+a,o=!!o,a<0)throw new Error(`negative radius: ${a}`);let r=a*Math.cos(i),l=a*Math.sin(i),c=e+r,d=n+l,u=1^o,p=o?i-s:s-i;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>We||Math.abs(this._y1-d)>We)&&this._append`L${c},${d}`,!!a){if(p<0&&(p=p%rs+rs),p>_m)this._append`A${a},${a},0,1,${u},${e-r},${n-l}A${a},${a},0,1,${u},${this._x1=c},${this._y1=d}`;else if(p>We){const f=e+a*Math.cos(s),m=n+a*Math.sin(s);if(p>=Rn&&this._equal(c,d,f,m)){p/=2;let y=i+p;this._append`A${a},${a},0,${+(p>=Rn)},${u},${e+a*Math.cos(y)},${n+a*Math.sin(y)}`}this._append`A${a},${a},0,${+(p>=Rn)},${u},${this._x1=f},${this._y1=m}`}}}rect(e,n,a,i){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${a=+a}v${+i}h${-a}Z`}toString(){return this._}}function Lm(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Ia(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),a=t.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+t.slice(n+1)]}function wn(t){return t=Ia(Math.abs(t)),t?t[1]:NaN}function Nm(t,e){return function(n,a){for(var i=n.length,s=[],o=0,r=t[0],l=0;i>0&&r>0&&(l+r+1>a&&(r=Math.max(1,a-l)),s.push(n.substring(i-=r,i+r)),!((l+=r+1)>a));)r=t[o=(o+1)%t.length];return s.reverse().join(e)}}function Bm(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var Im=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Jn(t){if(!(e=Im.exec(t)))throw new Error("invalid format: "+t);var e;return new ar({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}Jn.prototype=ar.prototype;function ar(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}ar.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function Dm(t){t:for(var e=t.length,n=1,a=-1,i;n<e;++n)switch(t[n]){case".":a=i=n;break;case"0":a===0&&(a=n),i=n;break;default:if(!+t[n])break t;a>0&&(a=0);break}return a>0?t.slice(0,a)+t.slice(i+1):t}var Da;function Om(t,e){var n=Ia(t,e);if(!n)return Da=void 0,t.toPrecision(e);var a=n[0],i=n[1],s=i-(Da=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,o=a.length;return s===o?a:s>o?a+new Array(s-o+1).join("0"):s>0?a.slice(0,s)+"."+a.slice(s):"0."+new Array(1-s).join("0")+Ia(t,Math.max(0,e+s-1))[0]}function ii(t,e){var n=Ia(t,e);if(!n)return t+"";var a=n[0],i=n[1];return i<0?"0."+new Array(-i).join("0")+a:a.length>i+1?a.slice(0,i+1)+"."+a.slice(i+1):a+new Array(i-a.length+2).join("0")}var li={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:Lm,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>ii(t*100,e),r:ii,s:Om,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function ci(t){return t}var di=Array.prototype.map,ui=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function uc(t){var e=t.grouping===void 0||t.thousands===void 0?ci:Nm(di.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",a=t.currency===void 0?"":t.currency[1]+"",i=t.decimal===void 0?".":t.decimal+"",s=t.numerals===void 0?ci:Bm(di.call(t.numerals,String)),o=t.percent===void 0?"%":t.percent+"",r=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(u,p){u=Jn(u);var f=u.fill,m=u.align,y=u.sign,b=u.symbol,S=u.zero,w=u.width,k=u.comma,$=u.precision,A=u.trim,C=u.type;C==="n"?(k=!0,C="g"):li[C]||($===void 0&&($=12),A=!0,C="g"),(S||f==="0"&&m==="=")&&(S=!0,f="0",m="=");var H=(p&&p.prefix!==void 0?p.prefix:"")+(b==="$"?n:b==="#"&&/[boxX]/.test(C)?"0"+C.toLowerCase():""),E=(b==="$"?a:/[%p]/.test(C)?o:"")+(p&&p.suffix!==void 0?p.suffix:""),T=li[C],O=/[defgprs%]/.test(C);$=$===void 0?6:/[gprs]/.test(C)?Math.max(1,Math.min(21,$)):Math.max(0,Math.min(20,$));function W(_){var F=H,tt=E,L,N,U;if(C==="c")tt=T(_)+tt,_="";else{_=+_;var et=_<0||1/_<0;if(_=isNaN(_)?l:T(Math.abs(_),$),A&&(_=Dm(_)),et&&+_==0&&y!=="+"&&(et=!1),F=(et?y==="("?y:r:y==="-"||y==="("?"":y)+F,tt=(C==="s"&&!isNaN(_)&&Da!==void 0?ui[8+Da/3]:"")+tt+(et&&y==="("?")":""),O){for(L=-1,N=_.length;++L<N;)if(U=_.charCodeAt(L),48>U||U>57){tt=(U===46?i+_.slice(L+1):_.slice(L))+tt,_=_.slice(0,L);break}}}k&&!S&&(_=e(_,1/0));var x=F.length+_.length+tt.length,v=x<w?new Array(w-x+1).join(f):"";switch(k&&S&&(_=e(v+_,v.length?w-tt.length:1/0),v=""),m){case"<":_=F+_+tt+v;break;case"=":_=F+v+_+tt;break;case"^":_=v.slice(0,x=v.length>>1)+F+_+tt+v.slice(x);break;default:_=v+F+_+tt;break}return s(_)}return W.toString=function(){return u+""},W}function d(u,p){var f=Math.max(-8,Math.min(8,Math.floor(wn(p)/3)))*3,m=Math.pow(10,-f),y=c((u=Jn(u),u.type="f",u),{suffix:ui[8+f/3]});return function(b){return y(m*b)}}return{format:c,formatPrefix:d}}var ma,to,eo;pc({thousands:",",grouping:[3],currency:["$",""]});function pc(t){return ma=uc(t),to=ma.format,eo=ma.formatPrefix,ma}function fc(t){return Math.max(0,-wn(Math.abs(t)))}function hc(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(wn(e)/3)))*3-wn(Math.abs(t)))}function mc(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,wn(e)-wn(t))+1}function no(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const ss=Symbol("implicit");function ao(){var t=new Kr,e=[],n=[],a=ss;function i(s){let o=t.get(s);if(o===void 0){if(a!==ss)return a;t.set(s,o=e.push(s)-1)}return n[o%n.length]}return i.domain=function(s){if(!arguments.length)return e.slice();e=[],t=new Kr;for(const o of s)t.has(o)||t.set(o,e.push(o)-1);return i},i.range=function(s){return arguments.length?(n=Array.from(s),i):n.slice()},i.unknown=function(s){return arguments.length?(a=s,i):a},i.copy=function(){return ao(e,n).unknown(a)},no.apply(i,arguments),i}function ro(){var t=ao().unknown(void 0),e=t.domain,n=t.range,a=0,i=1,s,o,r=!1,l=0,c=0,d=.5;delete t.unknown;function u(){var p=e().length,f=i<a,m=f?i:a,y=f?a:i;s=(y-m)/Math.max(1,p-l+c*2),r&&(s=Math.floor(s)),m+=(y-m-s*(p-l))*d,o=s*(1-l),r&&(m=Math.round(m),o=Math.round(o));var b=vl(p).map(function(S){return m+s*S});return n(f?b.reverse():b)}return t.domain=function(p){return arguments.length?(e(p),u()):e()},t.range=function(p){return arguments.length?([a,i]=p,a=+a,i=+i,u()):[a,i]},t.rangeRound=function(p){return[a,i]=p,a=+a,i=+i,r=!0,u()},t.bandwidth=function(){return o},t.step=function(){return s},t.round=function(p){return arguments.length?(r=!!p,u()):r},t.padding=function(p){return arguments.length?(l=Math.min(1,c=+p),u()):l},t.paddingInner=function(p){return arguments.length?(l=Math.min(1,p),u()):l},t.paddingOuter=function(p){return arguments.length?(c=+p,u()):c},t.align=function(p){return arguments.length?(d=Math.max(0,Math.min(1,p)),u()):d},t.copy=function(){return ro(e(),[a,i]).round(r).paddingInner(l).paddingOuter(c).align(d)},no.apply(u(),arguments)}function bc(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return bc(e())},t}function os(){return bc(ro.apply(null,arguments).paddingInner(1))}function Fm(t){return function(){return t}}function Um(t){return+t}var pi=[0,1];function ln(t){return t}function is(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:Fm(isNaN(e)?NaN:.5)}function qm(t,e){var n;return t>e&&(n=t,t=e,e=n),function(a){return Math.max(t,Math.min(e,a))}}function Hm(t,e,n){var a=t[0],i=t[1],s=e[0],o=e[1];return i<a?(a=is(i,a),s=n(o,s)):(a=is(a,i),s=n(s,o)),function(r){return s(a(r))}}function Wm(t,e,n){var a=Math.min(t.length,e.length)-1,i=new Array(a),s=new Array(a),o=-1;for(t[a]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++o<a;)i[o]=is(t[o],t[o+1]),s[o]=n(e[o],e[o+1]);return function(r){var l=zr(t,r,1,a)-1;return s[l](i[l](r))}}function Vm(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function Gm(){var t=pi,e=pi,n=Za,a,i,s,o=ln,r,l,c;function d(){var p=Math.min(t.length,e.length);return o!==ln&&(o=qm(t[0],t[p-1])),r=p>2?Wm:Hm,l=c=null,u}function u(p){return p==null||isNaN(p=+p)?s:(l||(l=r(t.map(a),e,n)))(a(o(p)))}return u.invert=function(p){return o(i((c||(c=r(e,t.map(a),re)))(p)))},u.domain=function(p){return arguments.length?(t=Array.from(p,Um),d()):t.slice()},u.range=function(p){return arguments.length?(e=Array.from(p),d()):e.slice()},u.rangeRound=function(p){return e=Array.from(p),n=Kl,d()},u.clamp=function(p){return arguments.length?(o=p?!0:ln,d()):o!==ln},u.interpolate=function(p){return arguments.length?(n=p,d()):n},u.unknown=function(p){return arguments.length?(s=p,u):s},function(p,f){return a=p,i=f,d()}}function jm(){return Gm()(ln,ln)}function gc(t,e,n,a){var i=yl(t,e,n),s;switch(a=Jn(a??",f"),a.type){case"s":{var o=Math.max(Math.abs(t),Math.abs(e));return a.precision==null&&!isNaN(s=hc(i,o))&&(a.precision=s),eo(a,o)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(s=mc(i,Math.max(Math.abs(t),Math.abs(e))))&&(a.precision=s-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(s=fc(i))&&(a.precision=s-(a.type==="%")*2);break}}return to(a)}function zm(t){var e=t.domain;return t.ticks=function(n){var a=e();return gl(a[0],a[a.length-1],n??10)},t.tickFormat=function(n,a){var i=e();return gc(i[0],i[i.length-1],n??10,a)},t.nice=function(n){n==null&&(n=10);var a=e(),i=0,s=a.length-1,o=a[i],r=a[s],l,c,d=10;for(r<o&&(c=o,o=r,r=c,c=i,i=s,s=c);d-- >0;){if(c=xa(o,r,n),c===l)return a[i]=o,a[s]=r,e(a);if(c>0)o=Math.floor(o/c)*c,r=Math.ceil(r/c)*c;else if(c<0)o=Math.ceil(o*c)/c,r=Math.floor(r*c)/c;else break;l=c}return t},t}function so(){var t=jm();return t.copy=function(){return Vm(t,so())},no.apply(t,arguments),zm(t)}function Dt(t){return function(){return t}}const fi=1e-12;function yc(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);e=a}return t},()=>new dc(e)}function vc(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Sc(t){this._context=t}Sc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function oo(t){return new Sc(t)}function wc(t){return t[0]}function kc(t){return t[1]}function io(t,e){var n=Dt(!0),a=null,i=oo,s=null,o=yc(r);t=typeof t=="function"?t:t===void 0?wc:Dt(t),e=typeof e=="function"?e:e===void 0?kc:Dt(e);function r(l){var c,d=(l=vc(l)).length,u,p=!1,f;for(a==null&&(s=i(f=o())),c=0;c<=d;++c)!(c<d&&n(u=l[c],c,l))===p&&((p=!p)?s.lineStart():s.lineEnd()),p&&s.point(+t(u,c,l),+e(u,c,l));if(f)return s=null,f+""||null}return r.x=function(l){return arguments.length?(t=typeof l=="function"?l:Dt(+l),r):t},r.y=function(l){return arguments.length?(e=typeof l=="function"?l:Dt(+l),r):e},r.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Dt(!!l),r):n},r.curve=function(l){return arguments.length?(i=l,a!=null&&(s=i(a)),r):i},r.context=function(l){return arguments.length?(l==null?a=s=null:s=i(a=l),r):a},r}function $c(t,e,n){var a=null,i=Dt(!0),s=null,o=oo,r=null,l=yc(c);t=typeof t=="function"?t:t===void 0?wc:Dt(+t),e=typeof e=="function"?e:Dt(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?kc:Dt(+n);function c(u){var p,f,m,y=(u=vc(u)).length,b,S=!1,w,k=new Array(y),$=new Array(y);for(s==null&&(r=o(w=l())),p=0;p<=y;++p){if(!(p<y&&i(b=u[p],p,u))===S)if(S=!S)f=p,r.areaStart(),r.lineStart();else{for(r.lineEnd(),r.lineStart(),m=p-1;m>=f;--m)r.point(k[m],$[m]);r.lineEnd(),r.areaEnd()}S&&(k[p]=+t(b,p,u),$[p]=+e(b,p,u),r.point(a?+a(b,p,u):k[p],n?+n(b,p,u):$[p]))}if(w)return r=null,w+""||null}function d(){return io().defined(i).curve(o).context(s)}return c.x=function(u){return arguments.length?(t=typeof u=="function"?u:Dt(+u),a=null,c):t},c.x0=function(u){return arguments.length?(t=typeof u=="function"?u:Dt(+u),c):t},c.x1=function(u){return arguments.length?(a=u==null?null:typeof u=="function"?u:Dt(+u),c):a},c.y=function(u){return arguments.length?(e=typeof u=="function"?u:Dt(+u),n=null,c):e},c.y0=function(u){return arguments.length?(e=typeof u=="function"?u:Dt(+u),c):e},c.y1=function(u){return arguments.length?(n=u==null?null:typeof u=="function"?u:Dt(+u),c):n},c.lineX0=c.lineY0=function(){return d().x(t).y(e)},c.lineY1=function(){return d().x(t).y(n)},c.lineX1=function(){return d().x(a).y(e)},c.defined=function(u){return arguments.length?(i=typeof u=="function"?u:Dt(!!u),c):i},c.curve=function(u){return arguments.length?(o=u,s!=null&&(r=o(s)),c):o},c.context=function(u){return arguments.length?(u==null?s=r=null:r=o(s=u),c):s},c}function Oa(){}function hi(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function lo(t){this._context=t}lo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:hi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:hi(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Ac(t,e){this._basis=new lo(t),this._beta=e}Ac.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var a=t[0],i=e[0],s=t[n]-a,o=e[n]-i,r=-1,l;++r<=n;)l=r/n,this._basis.point(this._beta*t[r]+(1-this._beta)*(a+l*s),this._beta*e[r]+(1-this._beta)*(i+l*o));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(a){return e===1?new lo(a):new Ac(a,e)}return n.beta=function(a){return t(+a)},n})(.85);function Fa(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function co(t,e){this._context=t,this._k=(1-e)/6}co.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Fa(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:Fa(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(a){return new co(a,e)}return n.tension=function(a){return t(+a)},n})(0);function uo(t,e){this._context=t,this._k=(1-e)/6}uo.prototype={areaStart:Oa,areaEnd:Oa,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Fa(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(a){return new uo(a,e)}return n.tension=function(a){return t(+a)},n})(0);function po(t,e){this._context=t,this._k=(1-e)/6}po.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Fa(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(a){return new po(a,e)}return n.tension=function(a){return t(+a)},n})(0);function fo(t,e,n){var a=t._x1,i=t._y1,s=t._x2,o=t._y2;if(t._l01_a>fi){var r=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);a=(a*r-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,i=(i*r-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>fi){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,d=3*t._l23_a*(t._l23_a+t._l12_a);s=(s*c+t._x1*t._l23_2a-e*t._l12_2a)/d,o=(o*c+t._y1*t._l23_2a-n*t._l12_2a)/d}t._context.bezierCurveTo(a,i,s,o,t._x2,t._y2)}function Pc(t,e){this._context=t,this._alpha=e}Pc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,a=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+a*a,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:fo(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(a){return e?new Pc(a,e):new co(a,0)}return n.alpha=function(a){return t(+a)},n})(.5);function xc(t,e){this._context=t,this._alpha=e}xc.prototype={areaStart:Oa,areaEnd:Oa,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,a=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+a*a,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:fo(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(a){return e?new xc(a,e):new uo(a,0)}return n.alpha=function(a){return t(+a)},n})(.5);function Mc(t,e){this._context=t,this._alpha=e}Mc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,a=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+a*a,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:fo(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(a){return e?new Mc(a,e):new po(a,0)}return n.alpha=function(a){return t(+a)},n})(.5);function mi(t){return t<0?-1:1}function bi(t,e,n){var a=t._x1-t._x0,i=e-t._x1,s=(t._y1-t._y0)/(a||i<0&&-0),o=(n-t._y1)/(i||a<0&&-0),r=(s*i+o*a)/(a+i);return(mi(s)+mi(o))*Math.min(Math.abs(s),Math.abs(o),.5*Math.abs(r))||0}function gi(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function Ar(t,e,n){var a=t._x0,i=t._y0,s=t._x1,o=t._y1,r=(s-a)/3;t._context.bezierCurveTo(a+r,i+r*e,s-r,o-r*n,s,o)}function Ua(t){this._context=t}Ua.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Ar(this,this._t0,gi(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,Ar(this,gi(this,n=bi(this,t,e)),n);break;default:Ar(this,this._t0,n=bi(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(Ua.prototype).point=function(t,e){Ua.prototype.point.call(this,e,t)};function ls(t){return new Ua(t)}function cn(t,e,n){this.k=t,this.x=e,this.y=n}cn.prototype={constructor:cn,scale:function(t){return t===1?this:new cn(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new cn(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};cn.prototype;const Km=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:ar,InternMap:Kr,Path:dc,ZoomTransform:cn,area:$c,ascending:Dn,axisLeft:Sl,bisect:zr,bisectRight:zr,bisector:Is,color:Oe,creator:Os,cubehelix:Ra,curveLinear:oo,curveMonotoneX:ls,descending:bl,dispatch:Ds,easeCubic:es,easeCubicInOut:es,get format(){return to},formatDefaultLocale:pc,formatLocale:uc,get formatPrefix(){return eo},formatSpecifier:Jn,hcl:ql,hsl:Rl,interpolate:Za,interpolateDate:jl,interpolateNumber:re,interpolateNumberArray:Gl,interpolateObject:zl,interpolateRgb:Yn,interpolateRound:Kl,interpolateString:js,interpolateTransformCss:Jl,interpolateTransformSvg:Ql,interrupt:rc,lab:Ul,line:io,matcher:Us,namespace:sa,namespaces:Xr,now:er,precisionFixed:fc,precisionPrefix:hc,precisionRound:mc,range:vl,rgb:Ca,scaleBand:ro,scaleImplicit:ss,scaleLinear:so,scaleOrdinal:ao,scalePoint:os,select:El,selection:$n,selector:Xa,selectorAll:Fs,style:Je,tickFormat:gc,tickIncrement:xa,tickStep:yl,ticks:gl,timeout:ts,timer:zs,timerFlush:nc,window:qs},Symbol.toStringTag,{value:"Module"}));function bt(t){const e=Number(t);return Number.isFinite(e)?e:0}function yi(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const a=Number(e[2]),i=Number(e[3]||0),s=(e[4]||"").toUpperCase();return s==="PM"&&n<12&&(n+=12),s==="AM"&&n===12&&(n=0),{hh:n,mm:a,ss:i}}function Ym(t){var u;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const p=e.toDate();return isNaN((u=p==null?void 0:p.getTime)==null?void 0:u.call(p))?null:p}if(typeof e.seconds=="number"){const p=new Date(e.seconds*1e3);return isNaN(p.getTime())?null:p}}const n=String(e||"").trim();if(!n)return null;const a=String(t.time??t.matchTime??"").trim(),i=yi(a),s=yi(n),o=i||s||{hh:9,mm:0,ss:0},r=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(r){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!i){const p=new Date(n);if(!isNaN(p.getTime()))return p}return new Date(Number(r[1]),Number(r[2])-1,Number(r[3]),o.hh,o.mm,o.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),o.hh,o.mm,o.ss,0);const c=a&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${a}`:n,d=new Date(c);return isNaN(d.getTime())?null:(i&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(i.hh,i.mm,i.ss,0):!i&&!s&&d.setHours(9,0,0,0),d)}function Jt(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function tn(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function ho(t){if(!t)return null;const e=Jt(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),a=d=>{const u=String(d||"").trim().toUpperCase();if(!u)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(u))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(u))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(u)||n&&u.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(u)&&!/\bRDM\b/.test(u))return"LOSS";const p=u.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(p){const f=p[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!f||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(f)?"WIN":"LOSS"}return null},i=a(t.result);if(i)return i;const s=a(t.status||t.matchStatus);if(s)return s;const o=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),r=a(o);if(r)return r;const l=tn(t.ourScore),c=tn(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function mo(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let a=0,i=0,s=0,o=0,r=null;const l=[];e.forEach((k,$)=>{var H;const A=Jt(k);A==="LIVE"?n.LIVE++:A==="COMPLETED"?n.COMPLETED++:A==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const C=ho(k);if(C==="WIN"?a++:C==="LOSS"?i++:C==="TIE"?s++:C==="NO_RESULT"&&o++,C==="WIN"||C==="LOSS"||C==="TIE"||C==="NO_RESULT"){const E=Ym(k),T=(E==null?void 0:E.getTime())||Number(k.createdMs||0)||e.length-$,O=String(k.date||k.matchDate||"").trim();let W="";if(E&&!isNaN(E.getTime()))W=E.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(O)W=O;else if(k.updatedAt&&typeof k.updatedAt.toDate=="function"){const F=k.updatedAt.toDate();isNaN((H=F==null?void 0:F.getTime)==null?void 0:H.call(F))||(W=F.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(k.createdMs||0)>0&&(W=new Date(Number(k.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const _=C==="WIN"?"W":C==="LOSS"?"L":C==="TIE"?"T":"NR";l.push({code:_,outcome:C,ts:T,date:O,dateLabel:W||"Result logged",opponent:String(k.opponent||"Opponent").trim()||"Opponent",venue:String(k.venueName||k.venue||"").trim(),potm:String(k.potm||"").trim(),ourScore:String(k.ourScore||"").trim(),oppScore:String(k.oppScore||"").trim(),result:String(k.result||k.margin||k.note||"").trim()})}if(A==="COMPLETED"||A==="LIVE"){const E=tn(k.ourScore);E&&E.runs>=0&&String(k.ourScore||"").trim()&&(!r||E.runs>r.runs||E.runs===r.runs&&(E.wickets??99)<(r.wickets??99))&&(r={runs:E.runs,wickets:E.wickets,display:String(k.ourScore).trim(),opponent:k.opponent||"Opponent"})}});const c=n.COMPLETED,d=a+i+s,u=d>0?d:c>o?c-o:0,p=u>0?Math.round(a/u*1e3)/10:null,f=p===null?"—":Number.isInteger(p)?`${p}%`:`${p.toFixed(1)}%`;l.sort((k,$)=>$.ts-k.ts);let m=0;for(const k of l)if(k.outcome!=="NO_RESULT")if(k.outcome==="WIN")m++;else break;const y=l.slice(0,5);let b=0,S=0;const w=[...l.slice(0,8)].reverse().map((k,$)=>{k.outcome==="WIN"?(b++,S++):(k.outcome==="LOSS"||k.outcome==="TIE")&&S++;const A=S>0?Math.round(b/S*1e3)/10:b>0?100:50;return{...k,index:$+1,runningWinPct:A}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:a,losses:i,ties:s,noResult:o,decided:d,winStreak:m,winPctNum:p,winPctText:f,highestScore:r,recentForm:y,recentTrend:w}}function Cc(t){const e=(t||[]).filter(s=>{const o=Jt(s);return o==="CANCELLED"?!1:o==="COMPLETED"||!!(s.result||s.ourScore||s.oppScore||s.potm)});if(!e.length)return null;const n=e.find(s=>s.isBestMatch===!0||s.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(s.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const i=e.map((s,o)=>{const r=tn(s.ourScore),l=tn(s.oppScore),d=ho(s)==="WIN",u=(r==null?void 0:r.runs)||0,p=(l==null?void 0:l.runs)||0,f=u+p,m=r&&l?Math.abs(u-p):null,y=m!==null&&m<=15,b=d&&m!==null&&m>=40;let S=0;d&&(S+=1e3),S+=f,y&&(S+=120),b&&(S+=80),s.potm&&(S+=60),s.batting&&(S+=40),s.bowling&&(S+=40);let w="Top Logged Match Result";return d&&y?w="Thriller Victory · Narrow Margin Contest":d&&b?w="Commanding RDM Victory":d&&u>0?w=`RDM Victory · ${u} Runs Scored`:s.potm?w=`Standout Performance · POTM ${M(s.potm)}`:f>0&&(w=`High-Scoring Match · ${f} Combined Runs`),{match:s,pts:S,reason:w,idx:o}}).sort((s,o)=>o.pts-s.pts||s.idx-o.idx)[0];return{match:i.match,reason:i.reason,completedCount:e.length}}function rr(t,e,n,a){var r;const i=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),o=[...(t||[]).map(l=>{const c=(e||[]).filter(S=>S.playerId===l.id).reduce((S,w)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach($=>{S[$]=bt(S[$])+bt(w[$])}),S.highScore=Math.max(bt(S.highScore),bt(w.highScore)),S.strikeRate=Math.max(bt(S.strikeRate),bt(w.strikeRate));const k=bt(w.economy);return k>0&&(S.economy=S.economy>0?Math.min(S.economy,k):k),w.bestBowling&&(S.bestBowling=w.bestBowling),S},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=i(l.name),u=i(l.id),p=(n||[]).filter(S=>{const w=i(S.potm);return w&&(d&&w.includes(d)||u&&w.includes(u))}).length,f=(a||[]).filter(S=>{if(!/player of the match|potm/i.test(`${S.title||""} ${S.detail||""}`))return!1;const w=i(S.playerName);return w&&(d&&w.includes(d)||u&&w.includes(u))}).length,m=Math.max(p,f),y=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+m*30,b=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||m>0;return{p:l,s:c,potmCount:m,mvpPoints:y,hasPerformance:b}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:o,bestPlayer:(r=o[0])!=null&&r.hasPerformance?o[0]:null}}function Ec(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const a=r=>String(r||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=a(n);if(!i)return null;const s=e.find(r=>a(r.id)===i||a(r.name)===i);if(s)return s;const o=e.filter(r=>{const l=a(r.name),c=a(r.id);return l&&(i.includes(l)||l.includes(i))||c&&i.includes(c)});return o.sort((r,l)=>a(l.name).length-a(r.name).length),o[0]||null}function Qn(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${h(e)}" aria-label="${h(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${h(String(t))}×</span>`:""}</span>`}function bo(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${h(t)}</span>`}function Zn(t,e=""){const n=na(t,e),a=n===e||n===Y.logoPath;return{src:n,isCrest:a}}function Xm(t,e){if(!t||!Km)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],a=El(t);a.selectAll("svg.matchTrendSvg").remove();const i=680,s=168,o={top:20,right:24,bottom:32,left:42},r=i-o.left-o.right,l=s-o.top-o.bottom,c=a.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${i} ${s}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),u="rdmTrendAreaGrad",p=d.append("linearGradient").attr("id",u).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");p.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),p.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),p.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const f=c.append("g").attr("transform",`translate(${o.left},${o.top})`),m=so().domain([0,100]).range([l,0]);f.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",L=>L===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",r).attr("y1",L=>m(L)).attr("y2",L=>m(L));const y=Sl(m).tickValues([0,50,100]).tickFormat(L=>`${L}%`).tickSize(0).tickPadding(8);if(f.append("g").attr("class","rdmD3Axis").call(y).select(".domain").remove(),!n.length){const L=["M1","M2","M3","M4","M5"],N=os().domain(L).range([28,r-28]);f.selectAll("text.rdmD3XLabel").data(L).join("text").attr("class","rdmD3XLabel").attr("x",U=>N(U)).attr("y",l+20).attr("text-anchor","middle").text(U=>U),f.append("text").attr("class","rdmD3Empty").attr("x",r/2).attr("y",m(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const S=n.map((L,N)=>N),w=os().domain(S).range(n.length===1?[r/2,r/2]:[30,r-30]),k=Math.min(34,Math.max(18,r/Math.max(n.length*2.2,6))),$=L=>L.code==="W"?l*.86:L.code==="T"?l*.52:L.code==="NR"?l*.36:l*.24,A=L=>L.code==="W"?"is-win":L.code==="L"?"is-loss":L.code==="T"?"is-tie":"is-nr";if(f.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",L=>`rdmD3Stem ${A(L)}`).attr("x",(L,N)=>w(N)-k/2).attr("y",L=>l-$(L)).attr("width",k).attr("height",L=>$(L)).attr("rx",5),n.length>1){const L=$c().x((U,et)=>w(et)).y0(l).y1(U=>m(U.runningWinPct)).curve(ls);f.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${u})`).attr("d",L);const N=io().x((U,et)=>w(et)).y(U=>m(U.runningWinPct)).curve(ls);f.append("path").datum(n).attr("class","rdmD3Line").attr("d",N)}const C=L=>{const N=M(L||"Opp");return N.length>10?N.slice(0,9)+"…":N};f.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(L,N)=>`rdmD3XLabel${N===n.length-1?" is-latest":""}`).attr("x",(L,N)=>w(N)).attr("y",l+20).attr("text-anchor","middle").text((L,N)=>`M${N+1} · ${C(L.opponent)}`);const H=f.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),E=t.querySelector(".matchTrendTooltip"),T=L=>{if(f.selectAll("rect.rdmD3Stem").classed("is-hovered",(N,U)=>U===L),f.selectAll("g.rdmD3Node").classed("is-hovered",(N,U)=>U===L),L>=0&&L<n.length){const N=w(L);H.attr("x1",N).attr("x2",N).style("opacity",1)}else H.style("opacity",0)},O=(L,N)=>{if(!E)return;T(N);const U=M(L.opponent||"Opponent"),et=L.dateLabel||L.date||"Result logged",x=L.venue?M(L.venue):"",v=L.ourScore||L.oppScore?`RDM ${L.ourScore||"—"} vs ${L.oppScore||"—"}`:"",q=L.code==="W"?"WIN":L.code==="L"?"LOSS":L.code==="T"?"TIE":"NR",Q=L.result?M(L.result):L.code==="W"?"RDM Won":L.code==="L"?"RDM Lost":L.code==="T"?"Match Tied":"No Result",J=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${h(U)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${h(et)}</strong></div>`];x&&J.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${h(x)}</strong></div>`),v&&J.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${h(v)}</strong></div>`);const X=L.potm?`<span>POTM: <b>${h(M(L.potm))}</b></span>`:"";E.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${A(L)}">${h(q)}</b><span class="matchTrendTipMatchNum">Match ${N+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${J.join("")}</div><div class="matchTrendTipMeta">${h(Q)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${h(String(L.runningWinPct))}%</b></span>${X}</div>`,E.hidden=!1;const st=(o.left+w(N))/i*100,B=(o.top+m(L.runningWinPct))/s*100,j=B<50;E.classList.toggle("is-below",j),E.style.left=`${Math.min(78,Math.max(22,st))}%`,E.style.top=j?`${Math.min(84,B+11)}%`:`${Math.max(14,B-9)}%`},W=()=>{T(-1),E&&(E.hidden=!0,E.classList.remove("is-below"))},_=n.length>1?(r-60)/(n.length-1):r,F=n.length>1?Math.max(44,_):r;f.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(L,N)=>w(N)-F/2).attr("y",0).attr("width",F).attr("height",l).on("mouseenter",function(L,N){O(N,n.indexOf(N))}).on("click",function(L,N){const U=n.indexOf(N);E&&!E.hidden&&E.dataset.activeIdx===String(U)?(W(),delete E.dataset.activeIdx):(E&&(E.dataset.activeIdx=String(U)),O(N,U))});const tt=f.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(L,N)=>`rdmD3Node ${A(L)}${N===n.length-1?" is-latest":""}`).attr("transform",(L,N)=>`translate(${w(N)},${m(L.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(L,N)=>`Match ${N+1}, Opponent ${M(L.opponent)}, Date ${L.dateLabel||"logged date"}, Result ${L.code}, running win rate ${L.runningWinPct}%`);tt.append("circle").attr("class","rdmD3Hit").attr("r",16),tt.append("circle").attr("class","rdmD3Dot").attr("r",(L,N)=>N===n.length-1?7:5.5),tt.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(L=>L.code),tt.on("mouseenter focus",function(L,N){O(N,n.indexOf(N))}).on("click",function(L,N){const U=n.indexOf(N);E&&!E.hidden&&E.dataset.activeIdx===String(U)?(W(),delete E.dataset.activeIdx):(E&&(E.dataset.activeIdx=String(U)),O(N,U))}).on("blur",()=>{E&&delete E.dataset.activeIdx,W()}),c.on("mouseleave",()=>{E&&delete E.dataset.activeIdx,W()})}function go(t){return String(t||"").split(/[\s,|/]+/).map(e=>e.trim()).filter(Boolean).slice(-5)}function _c({stat:t,potmCount:e=0}={}){const n=t||{},a=[],i=bt(n.runs),s=bt(n.highScore),o=bt(n.ballsFaced),r=bt(n.fours),l=bt(n.sixes),c=bt(n.fifties),d=bt(n.hundreds),u=bt(n.wickets),p=bt(n.economy),f=bt(n.strikeRate)||(o>0?Math.round(i/o*1e3)/10:0),m=bt(e);return d>0||s>=100?a.push({label:"100+ Club",tone:"gold"}):(c>0||s>=50)&&a.push({label:`${Math.max(c,1)}× 50+ Knock`,tone:"gold"}),u>=5?a.push({label:`${u} Wicket Haul`,tone:"gold"}):u>=3&&a.push({label:`${u} Wickets`,tone:"accent"}),m>0&&a.push({label:`${m}× POTM Winner`,tone:"gold"}),f>=150&&(i>=20||o>=10)&&a.push({label:`SR ${f} Blaster`,tone:"accent"}),r+l>=8&&a.push({label:`Boundary Blitz (${r}×4 / ${l}×6)`,tone:"neutral"}),p>0&&p<=6.5&&u>=1&&a.push({label:`Economical (${p})`,tone:"accent"}),bt(n.runOuts)>=2&&a.push({label:`${bt(n.runOuts)} Run Outs`,tone:"neutral"}),a}function Rc(t,e){const n=new Map;return(Array.isArray(t)?t:[]).forEach(a=>{const i=String(e(a)||"").trim();if(!i)return;const s=i.toLowerCase(),o=Jt(a);if(o==="CANCELLED")return;const r=ho(a),l=n.get(s)||{name:i,played:0,won:0,lost:0,tied:0,nr:0,runsFor:0,runsAgainst:0};i.length>l.name.length&&(l.name=i),(o==="COMPLETED"||r)&&(l.played++,r==="WIN"?l.won++:r==="LOSS"?l.lost++:r==="TIE"?l.tied++:r==="NO_RESULT"&&l.nr++);const c=tn(a.ourScore),d=tn(a.oppScore);c&&(l.runsFor+=c.runs),d&&(l.runsAgainst+=d.runs),n.set(s,l)}),Array.from(n.values()).filter(a=>a.played>0).map(a=>{const i=a.won+a.lost+a.tied,s=i>0?Math.round(a.won/i*1e3)/10:0;return{...a,winPct:s}}).sort((a,i)=>i.played-a.played||i.won-a.won||a.name.localeCompare(i.name))}function Jm(t){return Rc(t,e=>e.opponent||"")}function Qm(t){return Rc(t,e=>e.venueName||e.venue||"")}function Zm({match:t={},liveState:e=null,stats:n=[],players:a=[]}={}){var f,m;const i=y=>String(y||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=y=>{const b=i(y);return b&&((a||[]).find(S=>i(S.id)===b||i(S.name)===b)||(a||[]).find(S=>b.includes(i(S.name))||i(S.name).includes(b)))||null},o=y=>(n||[]).find(b=>b.playerId===y)||{},r=new Map,l=y=>{if(!y)return null;if(!r.has(y.id)){const b=o(y.id);r.set(y.id,{player:y,prev:b,matchRuns:0,matchBalls:0,matchFours:0,matchSixes:0,matchWkts:0,matchBowlBalls:0,matchBowlRuns:0,batted:!1,bowled:!1})}return r.get(y.id)};(Array.isArray((f=e==null?void 0:e.bt)==null?void 0:f.R)?e.bt.R:[]).forEach(y=>{const b=s(y==null?void 0:y.n),S=l(b);S&&(S.batted=!0,S.matchRuns+=bt(y.r),S.matchBalls+=bt(y.b),S.matchFours+=bt(y.f4),S.matchSixes+=bt(y.f6))}),(Array.isArray((m=e==null?void 0:e.bw)==null?void 0:m.R)?e.bw.R:[]).forEach(y=>{const b=s(y==null?void 0:y.n),S=l(b);S&&(S.bowled=!0,S.matchWkts+=bt(y.w),S.matchBowlBalls+=bt(y.b),S.matchBowlRuns+=bt(y.r))});const u=y=>{const b=String(y||"").match(/(\d+)\s*[\/\-]\s*(\d+)/);return b?{w:Number(b[1])||0,r:Number(b[2])||0}:null},p=[];return r.forEach(y=>{if(!y.batted&&!y.bowled)return;const b=y.prev||{},S=bt(b.matches)+1,w=bt(b.runs)+y.matchRuns,k=bt(b.ballsFaced)+y.matchBalls,$=bt(b.fours)+y.matchFours,A=bt(b.sixes)+y.matchSixes,C=bt(b.wickets)+y.matchWkts,H=bt(b.fifties)+(y.matchRuns>=50&&y.matchRuns<100?1:0),E=bt(b.hundreds)+(y.matchRuns>=100?1:0),T=Math.max(bt(b.highScore),y.matchRuns),O=k>0?Math.round(w/k*1e3)/10:bt(b.strikeRate);let W=String(b.bestBowling||"").trim();if(y.bowled){const N=u(W);(!N||y.matchWkts>N.w||y.matchWkts===N.w&&y.matchBowlRuns<N.r)&&(W=`${y.matchWkts}/${y.matchBowlRuns}`)}let _=bt(b.economy);if(y.bowled&&y.matchBowlBalls>0){const N=Math.round(y.matchBowlRuns/(y.matchBowlBalls/6)*100)/100;_=_>0?Math.round((_+N)/2*100)/100:N}const F=go(b.last5),tt=y.batted?y.matchWkts>0?`${y.matchRuns}r/${y.matchWkts}w`:String(y.matchRuns):`${y.matchWkts}/${y.matchBowlRuns}`,L=[...F,tt].slice(-5).join(", ");p.push({playerId:y.player.id,playerName:y.player.name,summary:`${y.batted?`${y.matchRuns}(${y.matchBalls})`:""}${y.batted&&y.bowled?" · ":""}${y.bowled?`${y.matchWkts}/${y.matchBowlRuns}`:""}`,payload:{playerId:y.player.id,matches:S,runs:w,ballsFaced:k,highScore:T,fours:$,sixes:A,fifties:H,hundreds:E,wickets:C,runOuts:bt(b.runOuts),strikeRate:O,economy:_,bestBowling:W,last5:L,season:String(b.season||t.season||new Date().getFullYear()),updatedMs:Date.now()}})}),p}const Tc=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function gt(t,e=""){return String(t??e).trim()}function it(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function tb(t=""){return String(t||"").replace(Tc,"").trim()}function se(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function cs(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const a=Number(n[1])||0,i=Math.min(5,Number(n[2])||0);return a*6+i}function ds(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const a=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return a?{runs:Number(a[1])||0,wickets:a[2]!==void 0?Math.min(10,Number(a[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function ue(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function ia(t){return t==="R"?"O":"R"}function en(t){return JSON.parse(JSON.stringify(t))}function vi(t="",e="",n=0,a=0){const i=ds(t,n),s=Math.max(0,Math.floor(Number(a)||0));return{r:i.runs,w:i.wickets,b:cs(e),x:{wd:s,nb:0,b:0,lb:0,p:0}}}function Si(t){return!t||!t.n?null:{n:gt(t.n),r:it(t.r),b:it(t.b),f4:it(t.f4),f6:it(t.f6),out:gt(t.out,"not out")}}function wi(t){return!t||!t.n?null:{n:gt(t.n),b:it(t.b),m:it(t.m),r:it(t.r),w:it(t.w)}}function eb(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:ue(t.k||"R"),w:Math.max(1,it(t.w,1)),b1:gt(t.b1,"Batter 1"),b2:gt(t.b2,"Batter 2"),r:Math.max(0,it(t.r)),b:Math.max(0,it(t.b))}}function nb(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:ue(t.k||"R"),o:Math.max(1,it(t.o,1)),b:gt(t.b,"Bowler"),r:Math.max(0,it(t.r)),w:Math.max(0,it(t.w)),m:t.m?1:0,t:Math.max(0,it(t.t)),wt:Math.max(0,it(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function us(t={},e={}){const n=Math.max(1,Math.min(50,it(e.oversLimit??t.overs,20)||20)),a=gt(t.opponent,"Opponent");let i=gt(e.battingSide);const s=gt(e.tossWinner??t.tossWinner).toUpperCase(),o=gt(e.tossDecision??t.tossDecision).toUpperCase();i||(s==="RDM"&&(o==="BOWL"||o==="BOWLING")||(s==="OPPONENT"||s==="OPP")&&(o==="BAT"||o==="BATTING")?i="OPP":i="RDM");const r=ue(i),l=vi(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=vi(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),d=it(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,u=it(e.target,d===2?r==="R"?c.r+1:l.r+1:0),p=gt(e.striker,r==="R"?"Rehan Akhtar":`${a} Batter 1`),f=gt(e.nonStriker,r==="R"?"Saif Ali":`${a} Batter 2`),m=gt(e.bowler,r==="R"?`${a} Bowler 1`:"Rehan Akhtar"),y={R:[],O:[]},b={R:[],O:[]};p&&y[r].push({n:p,r:0,b:0,f4:0,f6:0,out:"not out"}),f&&f.toLowerCase()!==p.toLowerCase()&&y[r].push({n:f,r:0,b:0,f4:0,f6:0,out:"not out"});const S=ia(r);return m&&b[S].push({n:m,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:r==="R"?"RDM":"OPP",ov:n,tgt:u,tw:s==="OPPONENT"?"OPP":s==="RDM"||s==="OPP"?s:"",td:o.startsWith("BOWL")?"BOWL":o.startsWith("BAT")?"BAT":"",str:p,nstr:f,bwl:m,s:{R:l,O:c},pt:{r:0,b:0,b1:p,b2:f},co:[],cor:0,cow:0,rb:[],bt:y,bw:b,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:gt(e.lastEvent,`Match live · ${r==="R"?"RDM":a} batting`),ts:Date.now()}}function la(t={}){var a,i,s,o,r,l,c,d,u,p,f,m,y,b,S,w,k,$,A,C,H,E;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(Tc);if(!n)return null;try{const T=JSON.parse(n[1]);if(!T||typeof T!="object")return null;const O=us(t,{innings:T.inn,battingSide:T.bat,oversLimit:T.ov??t.overs,target:T.tgt,tossWinner:T.tw,tossDecision:T.td,striker:T.str,nonStriker:T.nstr,bowler:T.bwl,lastEvent:T.ev}),W=((a=T.s)==null?void 0:a.R)||{},_=((i=T.s)==null?void 0:i.O)||{};return O.s={R:{r:it(W.r,O.s.R.r),w:it(W.w,O.s.R.w),b:it(W.b,O.s.R.b),x:{wd:it((s=W.x)==null?void 0:s.wd),nb:it((o=W.x)==null?void 0:o.nb),b:it((r=W.x)==null?void 0:r.b),lb:it((l=W.x)==null?void 0:l.lb),p:it((c=W.x)==null?void 0:c.p)}},O:{r:it(_.r,O.s.O.r),w:it(_.w,O.s.O.w),b:it(_.b,O.s.O.b),x:{wd:it((d=_.x)==null?void 0:d.wd),nb:it((u=_.x)==null?void 0:u.nb),b:it((p=_.x)==null?void 0:p.b),lb:it((f=_.x)==null?void 0:f.lb),p:it((m=_.x)==null?void 0:m.p)}}},O.pt={r:it((y=T.pt)==null?void 0:y.r),b:it((b=T.pt)==null?void 0:b.b),b1:gt((S=T.pt)==null?void 0:S.b1,O.str),b2:gt((w=T.pt)==null?void 0:w.b2,O.nstr)},O.co=Array.isArray(T.co)?T.co.map(String).slice(-14):[],O.cor=it(T.cor),O.cow=it(T.cow),O.rb=Array.isArray(T.rb)?T.rb.map(String).slice(-30):[],O.bt={R:Array.isArray((k=T.bt)==null?void 0:k.R)?T.bt.R.map(Si).filter(Boolean).slice(0,12):O.bt.R,O:Array.isArray(($=T.bt)==null?void 0:$.O)?T.bt.O.map(Si).filter(Boolean).slice(0,12):O.bt.O},O.bw={R:Array.isArray((A=T.bw)==null?void 0:A.R)?T.bw.R.map(wi).filter(Boolean).slice(0,10):O.bw.R,O:Array.isArray((C=T.bw)==null?void 0:C.O)?T.bw.O.map(wi).filter(Boolean).slice(0,10):O.bw.O},O.fw={R:Array.isArray((H=T.fw)==null?void 0:H.R)?T.fw.R.map(String).slice(0,10):[],O:Array.isArray((E=T.fw)==null?void 0:E.O)?T.fw.O.map(String).slice(0,10):[]},O.ph=Array.isArray(T.ph)?T.ph.map(eb).filter(Boolean).slice(0,20):[],O.oh=Array.isArray(T.oh)?T.oh.map(nb).filter(Boolean).slice(0,100):[],O.oc=T.oc?1:0,O.ts=it(T.ts,Date.now()),O}catch{return null}}function Ie(t,e,n){const a=gt(n);if(!a)return null;const i=t.bt[e];let s=i.find(o=>o.n.toLowerCase()===a.toLowerCase());return s?s.out==="retired hurt"&&(s.out="not out"):(s={n:a,r:0,b:0,f4:0,f6:0,out:"not out"},i.length<12&&i.push(s)),s}function yo(t,e,n){const a=gt(n);if(!a)return null;const i=t.bw[e];let s=i.find(o=>o.n.toLowerCase()===a.toLowerCase());return s||(s={n:a,b:0,m:0,r:0,w:0},i.length<10&&i.push(s)),s}function ab(t){const e=en(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function Pr(t,e,n,a="RENAME"){var c,d;const i=gt(n);if(!i)return en(t);const s=en(t),o=ue(s.bat),r=ia(o),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const u=l==="STR"?s.str:s.nstr;if(a==="RENAME"&&u){const p=s.bt[o].find(f=>f.n.toLowerCase()===u.toLowerCase());p&&(p.n=i),(c=s.pt)!=null&&c.b1&&s.pt.b1.toLowerCase()===u.toLowerCase()&&(s.pt.b1=i),(d=s.pt)!=null&&d.b2&&s.pt.b2.toLowerCase()===u.toLowerCase()&&(s.pt.b2=i),(s.ph||[]).forEach(f=>{f.k===o&&f.b1.toLowerCase()===u.toLowerCase()&&(f.b1=i),f.k===o&&f.b2.toLowerCase()===u.toLowerCase()&&(f.b2=i)})}l==="STR"?s.str=i:s.nstr=i,Ie(s,o,i),a!=="RENAME"&&(l==="STR"?s.pt.b1=i:s.pt.b2=i)}else if(l==="BWL"){const u=s.bwl;if(a==="RENAME"&&u){const p=s.bw[r].find(f=>f.n.toLowerCase()===u.toLowerCase());p&&(p.n=i),(s.oh||[]).forEach(f=>{f.k===o&&f.b.toLowerCase()===u.toLowerCase()&&(f.b=i)})}s.bwl=i,yo(s,r,i),s.oc=0}return s.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${i}`,s.ts=Date.now(),s}function rb(t,{who:e="STR",nextBatter:n="",status:a="retired hurt"}={}){const i=en(t),s=ue(i.bat),o=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",r=o==="STR"?i.str:i.nstr;if(r){const c=i.bt[s].find(d=>d.n.toLowerCase()===r.toLowerCase());c&&(c.out=gt(a,"retired hurt"))}const l=gt(n);return l&&Ie(i,s,l),o==="STR"?(i.str=l,i.pt.b1=l||i.pt.b1):(i.nstr=l,i.pt.b2=l||i.pt.b2),i.ev=`${r||"Batter"} ${a}${l?` · ${l} in`:""}`,i.ts=Date.now(),i}function sb(t,e,n){const a=Math.max(0,it(t));return n?e==="WD"?a>0?`W+${1+a}wd`:"W+wd":e==="NB"?a>0?`W+${1+a}nb`:"W+nb":a>0?`W+${a}`:"W":e==="WD"?`${1+a}wd`:e==="NB"?`${1+a}nb`:e==="B"?`${Math.max(1,a)}b`:e==="LB"?`${Math.max(1,a)}lb`:e==="PEN"?`${Math.max(1,a)}pen`:String(a)}function ba(t,{runs:e=0,extraType:n="NONE",nbBye:a=!1,isWicket:i=!1,dismissal:s="b",fielder:o="",outSide:r="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:u="",commentary:p=""}={}){const f=en(t),m=ue(f.bat),y=ia(m);d&&(f.str=gt(d)),u&&(f.nstr=gt(u)),c&&(f.bwl=gt(c));const b=f.s[m],S=Ie(f,m,f.str),w=Ie(f,m,f.nstr),k=yo(f,y,f.bwl),$=String(n||"NONE").toUpperCase(),A=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),C=$==="WD",H=$==="NB",E=$==="B",T=$==="LB",O=$==="PEN",W=!C&&!H&&!O;let _=A,F=0,tt=0,L=0,N=0;if(O){const B=Math.max(1,A||5);_=B,b.x.p=it(b.x.p)+B}else if(C)N=1+A,_=N,L=N,b.x.wd+=N;else if(H)N=1,_=1+A,F=a?0:A,tt=1,L=1+(a?0:A),b.x.nb+=1,a&&A>0&&(b.x.b+=A);else if(E){const B=Math.max(1,A);_=B,tt=1,b.x.b+=B}else if(T){const B=Math.max(1,A);_=B,tt=1,b.x.lb+=B}else _=A,F=A,tt=1,L=A;b.r+=_,W&&(b.b+=1),f.pt.r+=_,W&&(f.pt.b+=1),f.pt.b1||(f.pt.b1=f.str),f.pt.b2||(f.pt.b2=f.nstr),S&&(S.r+=F,S.b+=tt,F===4&&(S.f4+=1),F===6&&(S.f6+=1)),k&&(k.r+=L,W&&(k.b+=1));const U=E||T?Math.max(1,A):O?Math.max(1,A||5):A,et=sb(U,$,i);f.co.push(et),f.cor=it(f.cor)+_,i&&(f.cow=it(f.cow)+1),f.oc=0;const x=se(b.b),v=f.str||"Batter",q=f.nstr||"Batter 2",Q=f.bwl||"Bowler",J=gt(o);let X=v;if(i){b.w=Math.min(10,b.w+1);const B=gt(s,"b").toLowerCase(),j=/run\s*out/i.test(B),nt=/retire/i.test(B),ot=j&&String(r||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";X=ot==="NSTR"?q:v;const I=ot==="NSTR"?w:S;k&&!j&&!nt&&(k.w+=1),I&&(nt?I.out="retired out":j?I.out=J?`run out (${J})`:"run out":B==="c&b"||/c\s*&\s*b/i.test(B)?I.out=`c & b ${Q}`:/caught|^c$/i.test(B)?I.out=J?`c ${J} b ${Q}`:`c sub b ${Q}`:/lbw/i.test(B)?I.out=`lbw b ${Q}`:/stump|^st$/i.test(B)?I.out=J?`st ${J} b ${Q}`:`st b ${Q}`:/hit/i.test(B)?I.out=`hit wicket b ${Q}`:I.out=`b ${Q}`),f.fw[m].push(`${b.r}-${b.w} (${X}, ${x} ov)`),f.ph=f.ph||[],f.ph.push({i:f.inn,k:m,w:b.w,b1:f.pt.b1||v,b2:f.pt.b2||q,r:f.pt.r,b:f.pt.b});const G=gt(l);if(ot==="NSTR"?(f.nstr=G,G&&Ie(f,m,G)):(f.str=G,G&&Ie(f,m,G)),A%2===1&&f.str&&f.nstr){const K=f.str;f.str=f.nstr,f.nstr=K}f.pt={r:0,b:0,b1:f.str||"Batter 1",b2:f.nstr||"Batter 2"}}else if(A%2===1&&f.str&&f.nstr){const B=f.str;f.str=f.nstr,f.nstr=B}const st=p?gt(p):i?`WICKET! ${X} out (${x} ov)`:O?`Penalty +${_} runs`:C?`Wide ball${A>0?` + ${A}`:""} (${N} extra${N>1?"s":""})`:H?`No ball + ${A} run${A===1?"":"s"}`:E?`${U} Bye${U>1?"s":""}`:T?`${U} Leg Bye${U>1?"s":""}`:A===6?`SIX! ${v} hits 6 off ${Q}`:A===4?`FOUR! ${v} hits 4 off ${Q}`:A===0?`Dot ball · ${Q} to ${v}`:`${A} run${A===1?"":"s"} · ${v}`;if(f.rb.push(`${x}|${et}|${v}|${Q}|${st.slice(0,60)}`),f.rb.length>30&&(f.rb=f.rb.slice(-30)),f.ev=`${x} · ${st}`,W&&b.b>0&&b.b%6===0){const B=Math.floor(b.b/6),j=f.co.slice(),nt=j.length>=6&&it(f.cor)===0;if(nt&&k&&(k.m+=1),f.oh=f.oh||[],f.oh.push({i:f.inn,k:m,o:B,b:Q,r:it(f.cor),w:it(f.cow),m:nt?1:0,t:b.r,wt:b.w,c:j.slice(0,14)}),f.str&&f.nstr){const ot=f.str;f.str=f.nstr,f.nstr=ot}f.co=[],f.cor=0,f.cow=0,f.oc=1}return f.ts=Date.now(),f}function ob(t,{striker:e="",nonStriker:n="",bowler:a=""}={}){const i=en(t),s=ue(i.bat),o=i.s[s];(i.pt.r>0||i.pt.b>0)&&(i.str||i.nstr)&&(i.ph=i.ph||[],i.ph.push({i:i.inn,k:s,w:o.w+1,b1:i.pt.b1||i.str||"Batter 1",b2:i.pt.b2||i.nstr||"Batter 2",r:i.pt.r,b:i.pt.b})),i.co.length>0&&(i.oh=i.oh||[],i.oh.push({i:i.inn,k:s,o:Math.floor(o.b/6)+1,b:i.bwl||"Bowler",r:it(i.cor),w:it(i.cow),m:0,t:o.r,wt:o.w,c:i.co.slice(0,14)}));const r=ia(s),l=o.r;return i.inn=2,i.bat=r==="R"?"RDM":"OPP",i.tgt=l+1,i.co=[],i.cor=0,i.cow=0,i.oc=0,i.str=gt(e),i.nstr=gt(n),i.bwl=gt(a),i.pt={r:0,b:0,b1:i.str,b2:i.nstr},i.str&&Ie(i,r,i.str),i.nstr&&Ie(i,r,i.nstr),i.bwl&&yo(i,s,i.bwl),i.ev=`2nd Innings started · Target ${i.tgt}`,i.ts=Date.now(),i}function ps(t){return it(t==null?void 0:t.wd)+it(t==null?void 0:t.nb)+it(t==null?void 0:t.b)+it(t==null?void 0:t.lb)+it(t==null?void 0:t.p)}function ib(t,e="Opponent"){const n=[],a=(i,s)=>{const o=t.bt[i]||[],r=t.s[i];if(!(o.length>0||r.r>0||r.b>0))return;const c=ue(t.bat),d=o.map(f=>{const m=f.b>0?(f.r/f.b*100).toFixed(1):"0.0",y=c===i&&t.str&&f.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${f.n}${y} — ${f.r} (${f.b}b, ${f.f4}×4, ${f.f6}×6, SR ${m}) [${f.out}]`}),u=ps(r.x),p=r.x.p?`, Pen ${r.x.p}`:"";d.push(`Extras: ${u} (Wd ${r.x.wd}, Nb ${r.x.nb}, B ${r.x.b}, Lb ${r.x.lb}${p})`),n.push(`[${s} BATTING]
${d.join(`
`)}`)};return a("R","RDM"),a("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function lb(t,e="Opponent"){const n=[],a=(i,s)=>{const o=t.bw[i]||[];if(!o.length)return;const r=o.map(l=>{const c=se(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${s} BOWLING]
${r.join(`
`)}`)};return a("O",e.toUpperCase()),a("R","RDM"),n.join(`

`).slice(0,7900)}function cb(t,e="Opponent"){var a,i;const n=[];return(a=t.fw.R)!=null&&a.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(i=t.fw.O)!=null&&i.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function db(t){var s,o,r;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),a=en(t);let i=JSON.stringify(a);for(;n.length+i.length+18>3820&&a.rb.length>6;)a.rb.shift(),i=JSON.stringify(a);if(n.length+i.length+18>3820&&((s=a.oh)==null?void 0:s.length)>12){for(let l=0;l<a.oh.length-8;l++)(r=(o=a.oh[l])==null?void 0:o.c)!=null&&r.length&&(a.oh[l].c=[]);i=JSON.stringify(a)}return n.length+i.length+18>3850&&(a.rb=a.rb.slice(-4),i=JSON.stringify(a)),`${n?n+`
`:""}[[RDM_LIVE:${i}]]`.slice(0,3980)}function xr(t={},e,{complete:n=!1,result:a="",margin:i="",potm:s=""}={}){const o=gt(t.opponent,"Opponent"),r=e.s.R,l=e.s.O,c=ps(r.x),d=ps(l.x),u={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${r.r}/${r.w}`,ourOvers:se(r.b),ourWickets:r.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:se(l.b),oppWickets:l.w,oppExtras:d,batting:ib(e,o),bowling:lb(e,o),fow:cb(e,o),partnerships:db(e),updatedMs:Date.now()};if(e.tw&&(u.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(u.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let p=gt(a),f=gt(i);p||(r.r>l.r?(p="RDM WON",f||(f=ue(e.bat)==="R"?`by ${Math.max(1,10-r.w)} wicket${10-r.w===1?"":"s"}`:`by ${r.r-l.r} run${r.r-l.r===1?"":"s"}`)):l.r>r.r?(p="RDM LOST",f||(f=ue(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-r.r} run${l.r-r.r===1?"":"s"}`)):p="TIE"),u.result=p,f&&(u.margin=f),s!==void 0&&(u.potm=gt(s))}return u}function kn(t={}){var B,j,nt,ot,I,G;const e=gt(t.opponent,"Opponent"),n=la(t),a=Math.max(1,it((n==null?void 0:n.ov)??t.overs,20)||20),i=a*6,s=ds(t.ourScore,t.ourWickets),o=ds(t.oppScore,t.oppWickets),r=n?n.s.R:{r:s.runs,w:s.wickets,b:cs(t.ourOvers),x:{wd:it(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:o.runs,w:o.wickets,b:cs(t.oppOvers),x:{wd:it(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?ue(n.bat):r.b>0&&l.b===0?"R":l.b>0&&r.b===0?"O":"R",d=c==="R"?r:l,u=c==="R"?l:r,p=(n==null?void 0:n.inn)||(r.b>0&&l.b>0?2:1),f=(n==null?void 0:n.tgt)||(p===2&&u.r>0?u.r+1:0),m=c==="R"?"RDM":e,y=c==="R"?e:"RDM",b=d.b>0?d.r/(d.b/6):0,S=Math.max(0,i-d.b),w=Math.max(0,10-d.w);let k=0,$=0,A="",C="",H="neutral",E=50,T=d.b>0?Math.round(b*a):a*8;T=Math.max(d.r,T);const O=i>0?d.b/i:0,W=O<=.3?"Powerplay":O<=.75?"Middle Overs":"Death Overs";if(p===2&&f>0)if(k=Math.max(0,f-d.r),$=S>0?k/(S/6):k>0?99.99:0,k===0)A=`${m} reached the target of ${f}!`,C=`${m} Winning Target Achieved`,H=c==="R"?"win":"loss",E=c==="R"?98:2;else if(S===0||w===0)A=`${y} defend ${f-1} · Short by ${k} run${k===1?"":"s"}`,C=`${y} Ahead at Close`,H=c==="R"?"loss":"win",E=c==="R"?5:95;else{A=`${m} need ${k} run${k===1?"":"s"} from ${S} ball${S===1?"":"s"} · RRR ${$.toFixed(2)}`;const K=(b||$)-$,at=(w-5)*4.5,dt=Math.max(6,Math.min(94,Math.round(50+K*9+at)));E=c==="R"?dt:100-dt,$<=6.5&&w>=5?(C=`${m} in Control · Easy Chase`,H=c==="R"?"win":"loss"):K>=.75&&w>=4?(C=`${m} Ahead of Required Rate`,H=c==="R"?"win":"loss"):$>12||w<=2?(C=`${y} on Top · Steep Ask (${$.toFixed(2)} RPO)`,H=c==="R"?"loss":"win"):(C=`Tight Finish · ${$.toFixed(2)} RPO Required`,H="neutral")}else{A=`${m} ${d.r}/${d.w} (${se(d.b)} / ${a} ov) · Proj ${T}`;const at=(b||0)-7.5,dt=Math.max(15,Math.min(85,Math.round(50+at*5+(w-6)*3)));E=c==="R"?dt:100-dt,b>=9&&w>=5?(C=`${W} Acceleration · Projected ${T}`,H=c==="R"?"win":"loss"):d.w>=5&&O<.6?(C=`Rebuilding Under Pressure · ${w} wkts left`,H=c==="R"?"loss":"win"):(C=`${W} · Current Rate ${b.toFixed(2)} RPO`,H="neutral")}const _=((n==null?void 0:n.rb)||[]).map(K=>{const at=String(K).split("|");return{over:at[0]||"",code:at[1]||"",batter:at[2]||"",bowler:at[3]||"",text:at[4]||""}}),F=K=>{const dt=String(K||"").toLowerCase().match(/(\d+)/);return dt?Number(dt[1]):0},tt=_.slice(-6),L=_.slice(-12),N=tt.reduce((K,at)=>K+F(at.code),0),U=L.reduce((K,at)=>K+F(at.code),0),et=tt.filter(K=>K.code.startsWith("W")).length,x=((j=(B=n==null?void 0:n.bt)==null?void 0:B[c])==null?void 0:j.find(K=>K.n.toLowerCase()===(n.str||"").toLowerCase()))||null,v=((ot=(nt=n==null?void 0:n.bt)==null?void 0:nt[c])==null?void 0:ot.find(K=>K.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,q=ia(c),Q=((G=(I=n==null?void 0:n.bw)==null?void 0:I[q])==null?void 0:G.find(K=>K.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,J=(n==null?void 0:n.oh)||[],X=J.length?J[J.length-1]:null,st=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:a,maxBalls:i,innings:p,batKey:c,battingTeam:m,bowlingTeam:y,rSide:r,oSide:l,ourDisplay:`${r.r}/${r.w} (${se(r.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${se(l.b)} ov)`,crr:b,crrText:b.toFixed(2),rrr:$,rrrText:$>0?$.toFixed(2):"—",target:f,runsNeeded:k,ballsRemaining:S,wicketsInHand:w,projectedScore:T,phase:W,equation:A,verdict:C,tone:H,rdmMomentumPct:E,oppMomentumPct:100-E,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:st,lastCompletedOver:X,overHistory:J,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:_,last6Runs:N,last6Wkts:et,last12Runs:U,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:x,nonStrikerRow:v,bowlerRow:Q,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function ub(t,e="Opponent"){var N;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],a=t==null?void 0:t.live,i=(t==null?void 0:t.batKey)||"R",s=i==="R"?t.rSide:t.oSide,o=n.map(U=>({...U}));a&&((N=a.co)!=null&&N.length)&&o.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:it(a.cor),w:it(a.cow),m:0,t:s.r,wt:s.w,c:a.co});const r=o.filter(U=>U.k==="R").sort((U,et)=>U.o-et.o),l=o.filter(U=>U.k==="O").sort((U,et)=>U.o-et.o);if(!r.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&r.length?i==="O"?l:r:r.length?r:l,d=c===r?"RDM":e,u=Math.max(12,...c.map(U=>U.r)),p=520,f=158,m=28,y=24,b=16,S=p-m-12,w=f-y-b,k=Math.max(12,Math.min(34,S/Math.max(1,c.length))),$=Math.max(3,Math.min(8,k*.22)),A=Math.max(8,k-$),C=c.map((U,et)=>{const x=m+et*k+$*.5,v=Math.max(2,U.r/u*w),q=b+w-v,Q=U.w>0?"#dc2626":c===r?"#1D4ED8":"#0f766e",J=U.w>0?`<circle cx="${(x+A/2).toFixed(1)}" cy="${Math.max(7,q-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(x+A/2).toFixed(1)}" y="${Math.max(10,q-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${U.w}</text>`:"";return`
      <rect x="${x.toFixed(1)}" y="${q.toFixed(1)}" width="${A.toFixed(1)}" height="${v.toFixed(1)}" rx="3" fill="${Q}" opacity="0.9"></rect>
      <text x="${(x+A/2).toFixed(1)}" y="${(b+w+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${U.o}</text>
      ${J}
    `}).join(""),H=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${p} ${f}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${m}" y1="${b}" x2="${m}" y2="${b+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${b+w}" x2="${p-8}" y2="${b+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${b+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${u}</text>
        <text x="${m-4}" y="${b+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(u/2)}</text>
        <text x="${m-4}" y="${b+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${C}
      </svg>
    </div>
  `,E=Math.max(1,...r.map(U=>U.o),...l.map(U=>U.o)),T=Math.max(20,...r.map(U=>U.t),...l.map(U=>U.t)),O=U=>{if(!U.length)return"";const et=[[m,b+w]];return U.forEach(x=>{const v=m+x.o/E*(S-8),q=b+w-x.t/T*w;et.push([v,q])}),et.map(x=>`${x[0].toFixed(1)},${x[1].toFixed(1)}`).join(" ")},W=O(r),_=O(l),F=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${r.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${p} ${f}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${m}" y1="${b}" x2="${m}" y2="${b+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${b+w}" x2="${p-8}" y2="${b+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${b+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${T}</text>
        <text x="${m-4}" y="${b+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(T/2)}</text>
        <text x="${m-4}" y="${b+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${W?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${W}"/>`:""}
        ${_?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${W?"5 3":""}" points="${_}"/>`:""}
      </svg>
    </div>
  `,L=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...o].reverse().map(U=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${U.k==="R"?"RDM":e} · Ov ${U.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${U.b||"Bowler"} · ${U.r}r, ${U.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(U.c||[]).map(et=>`<span class="ballChip ${et.startsWith("W")?"is-wicket":et==="4"?"is-four":et==="6"?"is-six":/wd|nb|b|lb|pen/i.test(et)?"is-extra":""}">${et}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${U.t}/${U.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${H}${F}${L}`}function pb(t={},e=null){const n=e||kn(t),a=gt(t.opponent,"Opponent"),i=[`🏏 *RDM vs ${a}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${a}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],s=(r,l)=>{if(!(r!=null&&r.length))return;const c=[...r].sort((d,u)=>u.r-d.r).slice(0,3);i.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},o=(r,l)=>{if(!(r!=null&&r.length))return;const c=[...r].sort((d,u)=>u.w-d.w||d.r-u.r).slice(0,3);i.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${se(d.b)})`).join(" · "))};return s(n.batters.R,"RDM"),o(n.bowlers.O,a),s(n.batters.O,a),o(n.bowlers.R,"RDM"),i.filter(Boolean).join(`
`)}const P={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:hb(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,biometricAvailable:!1,lastBackPressAt:0},pt=[];function vo(){return{screen:P.screen,publicTab:P.publicTab,matchesSubTab:P.matchesSubTab,detailPlayerId:P.detailPlayerId,morePage:P.morePage,adminTab:P.adminTab,playerAuthSelectedId:P.playerAuthSelectedId}}function fb(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function ae(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&P.portalPlayerId?`#portal-${P.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function qa(t){let e=t.screen,n=t.publicTab||"home",a=t.morePage||"news";e==="public"&&n==="more"&&(n="xi"),e==="subpage"&&a==="xi"&&(e="public",n="xi"),P.screen=e,P.publicTab=n,P.matchesSubTab=t.matchesSubTab||"fixtures",P.detailPlayerId=t.detailPlayerId||null,P.morePage=a,P.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(P.playerAuthSelectedId=t.playerAuthSelectedId),P.drawerOpen=!1,Z(),window.scrollTo({top:0,behavior:"auto"})}function wt(t,{push:e=!0,replace:n=!1}={}){var o,r,l;if(t.publicTab==="more"&&(t={...t,publicTab:"xi"}),t.screen==="subpage"&&t.morePage==="xi"&&(t={screen:"public",publicTab:"xi"}),t.screen==="admin"&&(Lt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const c=t.portalPlayerId||P.portalPlayerId||Me();!c||!Xe(c)?t={screen:"playerAuth",playerAuthSelectedId:c||P.playerAuthSelectedId||"RDM001"}:(P.portalMode="player",P.portalPlayerId=c)}t.screen,t.screen;const a={...vo(),...t},i=pt[pt.length-1],s=()=>({...a,screen:"public",publicTab:"home",detailPlayerId:null});if(!fb(i,a)){if(a.screen==="public")if((a.publicTab||"home")==="home"){const d=!!((o=window.history.state)!=null&&o.rdmPushed&&((r=window.history.state)==null?void 0:r.rdmIdx)===1);pt.length=0,pt.push(a);try{d?window.history.back():window.history.replaceState({rdmIdx:0,rdmPushed:!1},"",ae(a))}catch{}}else{const d=pt.length===1&&(i==null?void 0:i.screen)==="public"&&((i==null?void 0:i.publicTab)||"home")==="home";pt.length=0,pt.push(s(),a);try{d&&!n&&e?window.history.pushState({rdmIdx:1,rdmPushed:!0},"",ae(a)):window.history.replaceState({rdmIdx:1,rdmPushed:!!((l=window.history.state)!=null&&l.rdmPushed)},"",ae(a))}catch{}}else if(a.screen==="admin"&&(i==null?void 0:i.screen)==="admin"){pt[pt.length-1]=a;try{window.history.replaceState({rdmIdx:pt.length-1},"",ae(a))}catch{}}else if(n&&pt.length>0){pt[pt.length-1]=a;try{window.history.replaceState({rdmIdx:pt.length-1},"",ae(a))}catch{}}else if(a.screen==="subpage"&&(i==null?void 0:i.screen)==="subpage"){pt[pt.length-1]=a;try{window.history.replaceState({rdmIdx:pt.length-1},"",ae(a))}catch{}}else if(e||pt.length===0){pt.push(a),pt.length>4&&pt.splice(1,pt.length-4);try{window.history.pushState({rdmIdx:pt.length-1},"",ae(a))}catch{}}}qa(a)}function me(t){P.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",P.drawerOpen),e.setAttribute("aria-hidden",P.drawerOpen?"false":"true")}else Z()}function Lc(){if(ke())return Zi(),!0;if(P.drawerOpen)return me(!1),!0;if(pt.length>1){pt.pop();const e=pt[pt.length-1];try{window.history.replaceState({rdmIdx:pt.length-1},"",ae(e))}catch{}return qa(e),!0}const t=pt[0]||vo();if(t.screen!=="public"||(t.publicTab||"home")!=="home"){const e={...t,screen:"public",publicTab:"home",detailPlayerId:null};pt.length=0,pt.push(e);try{window.history.replaceState({rdmIdx:0},"",ae(e))}catch{}return qa(e),!0}return!1}function hb(){try{const t=localStorage.getItem("rdm-app-theme")||"crimson",e=bs(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"crimson"}}function mb(t){return Mi(t).label}function Tn(t){const e=bs(t);P.theme=e,document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("rdm-app-theme",e)}catch{}Li(e),Z()}function Ct(){return g.brandLogo||Y.logoPath}function Ha(){return Qt(g.apkDownloadUrl)||Y.apkDownloadUrl}function bb(){return Qt(g.apkReleasesUrl)||Y.apkReleasesUrl}function fs(){return String(g.nativeVersionName||g.appVersion||Mt.versionName||Y.appVersion||"1.3.1").replace(/^v/i,"")}function nn(t){const e=na(t,Ct()),n=e===Ct()||e===Y.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function $e(t){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'}[t]||""}function So(t){return{home:$e("home"),squad:$e("squad"),matches:$e("matches"),gallery:$e("gallery"),xi:$e("xi"),records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[t]||""}function Ee({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:a=""}){const i=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing XI"]],s=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,r=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${fl()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,l='<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>',c='<button type="button" class="topThemeBtn" id="btnOpenSpotlight" aria-label="Search RDM"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>',d=a?`${r}${c}${a}`:`${r}${l}${c}`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${s}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${h(Ct())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            <span class="topBrandText">${h(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${i.map(([u,p])=>`
              <button type="button" class="topNavLink ${P.screen==="public"&&P.publicTab===u?"active":""}" data-public-tab="${u}">${p}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${d?`<div class="topBarActions">${d}</div>`:""}
      </div>
    </header>
  `}function gb(){const t=[["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],e=ji(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${h(M(e.name))}`:"Player Login"}</button>`,a=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Lt()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${P.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${P.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${h(Ct())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${t.map(([i,s])=>`
            <button type="button" class="drawerNavBtn ${P.screen==="subpage"&&P.morePage===i?"active":""}" data-open-subpage="${i}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${So(i)}</span>
                <span>${s}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
          ${Ou()}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${h(mb(P.theme))}</button>
          ${n}
          ${a}
        </div>
      </aside>
    </div>
  `}function Wa(){const t=ji();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${h(Ct())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
          <div>
            <strong>${h(M(Y.orgName))}</strong>
            <span>${h(Y.location)} · Est. ${h(Y.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${h(Y.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function Nc(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${h(Ct())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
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
  `}function yb(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${P.screen==="public"&&P.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${P.screen==="public"&&P.publicTab===e?"page":"false"}">
            <span class="navIconPill">${$e(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function Bc(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,a=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(M).join(" · "),i=[n.result,n.margin].filter(Boolean).map(M).join(" · ")||M(n.note||"Completed Match"),s=n.potm?Ec(n.potm,g.players):null,o=M(s?s.name:n.potm||""),r=Zn((s==null?void 0:s.image)||"",Ct()),l=n.potm?`
    <div class="spotlightPotmRow${s?" is-clickable":""}"${s?` role="button" tabindex="0" data-open-player="${h(s.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${r.isCrest?"is-crest":"is-photo"}" src="${h(r.src)}" alt="${h(o)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
        ${Qn(1,`Player of the Match: ${o}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${bo("Player of the Match")}
        <strong>${h(o)}</strong>
        ${s!=null&&s.role?`<small>${h(M(s.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${h(t.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${h(M(n.opponent||"Opponent"))}</h3>
        </div>
      </div>
      ${a?`<p class="spotlightMeta num">${h(a)}</p>`:""}
      ${l}
      ${n.ourScore||n.oppScore?`
        <div class="spotlightScoreStrip">
          <div class="spotlightScoreCell">
            <span>RDM Score</span>
            <strong class="num">${h(n.ourScore||"—")}${n.ourOvers?` (${h(n.ourOvers)} ov)`:""}</strong>
          </div>
          <div class="spotlightScoreCell">
            <span>${h(M(n.opponent||"Opponent"))}</span>
            <strong class="num">${h(n.oppScore||"—")}${n.oppOvers?` (${h(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${h(i)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function vb(){const t=Cc(g.matches),n=rr(g.players,g.stats,g.matches,g.achievements).bestPlayer;let a="";if(n){const i=Zn(n.p.image,Ct()),s=n.potmCount>0?Qn(n.potmCount,`${n.potmCount}× Player of the Match`):"",o=n.potmCount>0?bo(`${n.potmCount}× Player of the Match`):"",r=oe[n.p.id]||n.p.id;a=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${h(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${i.isCrest?"is-crest":"is-photo"}" src="${h(i.src)}" alt="${h(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            ${s}
          </div>
          <div class="mvpIdentity">
            <small class="num">${h(n.p.id)} · ${h(r)} · ${h(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${h(M(n.p.name))}</h3>
            <b>${h(M(n.p.role))}</b>
            ${o}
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
    `}else a=`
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
        ${Bc(t,{compact:!0})}
        ${a}
      </div>
    </section>
  `}function Sb(){const t=g.matches.find(p=>Jt(p)==="LIVE"),e=t||g.matches.find(p=>Jt(p)==="UPCOMING"),n=g.matches.find(p=>Jt(p)==="COMPLETED"),a=t||e||n,i=g.updates.find(p=>p.pinned)||g.updates[0],s=g.news.find(p=>p.pinned)||g.news[0],o=i||s,r=g.players.find(p=>p.id==="RDM001")||g.players[0],l=g.players.find(p=>p.id==="RDM003"),c=g.players.find(p=>p.id==="RDM006"),d=[r,l,c].filter(Boolean),u=a?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${h(a.date||"Scheduled")}${a.time?" · "+h(a.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${h(M(a.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${h(M(a.venueName||a.venue||Y.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${g.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${h(M(Y.motto))}</div>
      <div class="heroTicketBottom">
        <span>${h(Y.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${g.loadError?`<div class="infoBanner"><span>${h(g.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${h(Y.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${h(Ct())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${h(Y.founded)}</span>
              <h1 class="heroDisplayTitle">${h(M(Y.orgName))}</h1>
              <p>${h(Y.locationLabel)} · Limited Overs &amp; T20</p>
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
          <span class="kpiIconBox" aria-hidden="true">${$e("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${g.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${So("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${g.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${$e("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${g.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${$e("gallery")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${g.gallery.length}</strong>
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
          ${e||n?Ic(e||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${o?h(M(o.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${o?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(M(o.text||""))}</p>
            ${o.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${h(o.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${i!=null&&i.url&&Qt(i.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${h(Qt(i.url))}">Open Link</button>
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
        ${d.map(p=>{const f=nn(p.image),m=oe[p.id]||p.id;return`
            <button type="button" class="leaderCard" data-open-player="${h(p.id)}">
              <div class="leaderCardTop">
                <img class="${f.cls}" src="${h(f.src)}" alt="${h(p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
                <span class="metaCode">${h(p.jersey?"#"+p.jersey:m)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${h(M(p.role))}</div>
                <div class="leaderCardTitle">${h(M(p.name))}</div>
                ${p.detail?`<div class="leaderCardSub">${h(M(p.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${vb()}
    ${wb()}
  `}function wb(){var t,e,n,a,i,s,o,r;try{const l=Array.isArray(g.players)?g.players:[],c=Array.isArray(g.matches)?g.matches:[],d=Array.isArray(g.honours)?g.honours:[],u=rr(l,g.stats||[],c,g.achievements||[]),p=Array.isArray(u==null?void 0:u.ranked)?u.ranked:[],f=mo(c)||{},m={BATSMAN:0,ALLROUNDER:0,BOWLER:0,LEADERS:0};l.forEach(B=>{const j=String((B==null?void 0:B.role)||"").toUpperCase();(j.includes("CAPTAIN")||j.includes("KEEPER")||j.includes("WK"))&&m.LEADERS++,j.includes("ALL-ROUNDER")||j.includes("ALL ROUNDER")?m.ALLROUNDER++:j.includes("BOWLER")?m.BOWLER++:(j.includes("BATSMAN")||j.includes("BATTER"))&&m.BATSMAN++});const y=Math.max(1,l.length||17),b=Number(f.played||0),S=Number(f.wins||0),w=Number(f.losses||0),k=typeof f.winPctNum=="number"&&Number.isFinite(f.winPctNum)?f.winPctNum:0,$=b>0&&typeof f.winPctText=="string"&&f.winPctText!=="—"?f.winPctText:"—",A=Array.isArray(f.recentForm)?f.recentForm.slice(0,5):[],C=2*Math.PI*30,H=b>0?Math.max(0,Math.min(1,k/100)):.72,E=C*(1-H),T=B=>{var j;return Number(((j=B==null?void 0:B.s)==null?void 0:j.runs)||0)},O=B=>{var j;return Number(((j=B==null?void 0:B.s)==null?void 0:j.highScore)||0)},W=B=>{var j;return Number(((j=B==null?void 0:B.s)==null?void 0:j.wickets)||0)},_=B=>{var j;return Number(((j=B==null?void 0:B.s)==null?void 0:j.matches)||0)},F=B=>Number((B==null?void 0:B.mvpPoints)||0),tt=[...p].sort((B,j)=>T(j)-T(B)||O(j)-O(B)||F(j)-F(B)),L=[...p].sort((B,j)=>W(j)-W(B)||_(j)-_(B)||F(j)-F(B)),N=tt[0]||null,U=L.find(B=>{var j,nt;return((j=B==null?void 0:B.p)==null?void 0:j.id)!==((nt=N==null?void 0:N.p)==null?void 0:nt.id)&&W(B)>0})||L[0]||null,et=(u==null?void 0:u.bestPlayer)||p[0]||null,x=p.reduce((B,j)=>B+T(j),0),v=p.reduce((B,j)=>B+W(j),0),q=[{year:"2024",title:"MPL Champions",img:"assets/trophy-2024.png"},{year:"2025",title:"Defending Winners",img:"assets/trophy-2025.png"},{year:"2026",title:"Season Honours",img:"assets/trophy-2026.png"}];d.slice(0,3).forEach((B,j)=>{!q[j]||!B||(B.year&&(q[j].year=String(B.year)),B.title&&(q[j].title=String(B.title)))});const Q=(B,j,nt,ot,I,G)=>{if(!(I!=null&&I.p))return"";const K=nn(I.p.image);return`
        <button type="button" class="apkSpotCard ${G}" data-open-player="${h(I.p.id)}">
          <div class="apkSpotTop">
            <span class="apkSpotLabel">${h(B)}</span>
            <span class="apkSpotCode num">${h(I.p.id||"")}</span>
          </div>
          <div class="apkSpotRow">
            <img class="apkSpotAvatar ${K.cls}" src="${h(K.src)}" alt="${h(I.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            <div class="apkSpotMeta">
              <strong>${h(M(I.p.name))}</strong>
              <span>${h(ot)}</span>
            </div>
            <div class="apkSpotStat">
              <b class="num">${h(j)}</b>
              <small>${h(nt)}</small>
            </div>
          </div>
        </button>
      `},J=N?`${M(((t=N.p)==null?void 0:t.role)||"Batter")}${O(N)>0?` · HS ${O(N)}`:""}`:"Batter",X=U?`${M(((e=U.p)==null?void 0:e.role)||"Bowler")}${(n=U.s)!=null&&n.bestBowling?` · Best ${U.s.bestBowling}`:""}`:"Bowler",st=et?`${M(((a=et.p)==null?void 0:a.role)||"All-Rounder")}${et.potmCount>0?` · ${et.potmCount}× POTM`:""}`:"Core Impact";return`
      <section class="apkProSection" aria-label="Quick Matchday Access">
        <div class="apkQuickGrid">
          <button type="button" class="apkQuickTile" data-public-tab="matches">
            <span class="apkQuickKicker">Center</span>
            <strong>Matches</strong>
            <small class="num">${c.length} Logged</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="xi">
            <span class="apkQuickKicker">Lineup</span>
            <strong>Playing XI</strong>
            <small>Matchday Squad</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="records">
            <span class="apkQuickKicker">Archive</span>
            <strong>Records</strong>
            <small>Career Stats</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="honours">
            <span class="apkQuickKicker">Legacy</span>
            <strong>Honours</strong>
            <small class="num">${Math.max(3,d.length)} Trophies</small>
          </button>
        </div>
      </section>

      <section class="apkProSection">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Team Intelligence</span>
            <h2 class="sectionTitle">Form, Balance &amp; Leaders</h2>
          </div>
          <button type="button" class="btnGhost btnSm" data-open-subpage="records">Records ›</button>
        </div>

        <article class="apkIntelCard">
          <div class="apkIntelTop">
            <div class="apkRingWrap">
              <svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true">
                <circle class="apkRingTrack" cx="37" cy="37" r="30" fill="none" stroke-width="6"/>
                <circle class="apkRingFill" cx="37" cy="37" r="30" fill="none" stroke-width="6" stroke-linecap="round"
                  stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${E.toFixed(1)}" transform="rotate(-90 37 37)"/>
              </svg>
              <div class="apkRingCenter">
                <strong class="num">${h($)}</strong>
                <span>Win Rate</span>
              </div>
            </div>
            <div class="apkIntelNums">
              <div><span>Runs</span><strong class="num">${x>0?x:"—"}</strong></div>
              <div><span>Wickets</span><strong class="num">${v>0?v:"—"}</strong></div>
              <div><span>Played</span><strong class="num">${b>0?b:c.length}</strong></div>
              <div><span>Record</span><strong class="num">${b>0?`${S}W-${w}L`:"Ready"}</strong></div>
            </div>
          </div>
          <div class="apkFormStrip">
            <span class="apkFormLbl">Recent Form</span>
            <div class="apkFormChips">
              ${A.length?A.map(B=>`<span class="apkFormChip is-${h(B.code)}" title="${h(B.opponent||"Match")}">${h(B.code)}</span>`).join(""):'<span class="apkFormMuted">Updates after match results</span>'}
            </div>
          </div>
        </article>

        <article class="apkRolesCard">
          <div class="apkRoleHead">
            <strong>Squad Composition</strong>
            <span class="num">${l.length} Players</span>
          </div>
          <div class="apkRoleBar" aria-hidden="true">
            <span class="is-bat" style="width:${Math.max(10,m.BATSMAN/y*100).toFixed(1)}%"></span>
            <span class="is-all" style="width:${Math.max(10,m.ALLROUNDER/y*100).toFixed(1)}%"></span>
            <span class="is-lead" style="width:${Math.max(10,m.LEADERS/y*100).toFixed(1)}%"></span>
          </div>
          <div class="apkRoleBtns">
            <button type="button" class="apkRoleBtn" data-apk-role="BATSMAN"><i class="is-bat"></i><span>Batters</span><strong class="num">${m.BATSMAN}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="ALLROUNDER"><i class="is-all"></i><span>All-Round</span><strong class="num">${m.ALLROUNDER}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="LEADERS"><i class="is-lead"></i><span>Leaders</span><strong class="num">${m.LEADERS}</strong></button>
          </div>
        </article>

        <div class="apkSpotStack">
          ${Q("Batting Leader",T(N)>0?String(T(N)):"—","Runs",J,N,"is-bat")}
          ${Q("Bowling Leader",W(U)>0?String(W(U)):"—","Wkts",X,U,"is-bowl")}
          ${et&&((i=et.p)==null?void 0:i.id)!==((s=N==null?void 0:N.p)==null?void 0:s.id)&&((o=et.p)==null?void 0:o.id)!==((r=U==null?void 0:U.p)==null?void 0:r.id)?Q("Core Impact",F(et)>0?String(F(et)):"—","MVP",st,et,"is-mvp"):""}
        </div>
      </section>

      <section class="apkProSection">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Silverware Archive</span>
            <h2 class="sectionTitle">Trophy Cabinet</h2>
          </div>
          <button type="button" class="btnGhost btnSm" data-open-subpage="honours">All Honours ›</button>
        </div>
        <div class="apkTrophyRow">
          ${q.map((B,j)=>`
            <button type="button" class="apkTrophyCard ${j===1?"is-featured":""}" data-open-subpage="honours">
              <span class="apkTrophyYear num">${h(B.year)}</span>
              <div class="apkTrophyStage">
                <img src="${h(B.img)}" alt="${h(B.year+" "+B.title)}" loading="lazy" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
              </div>
              <strong>${h(M(B.title))}</strong>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="apkProSection">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Team Journey</span>
            <h2 class="sectionTitle">2024 – 2026 Era</h2>
          </div>
        </div>
        <div class="apkEraRow">
          <div class="apkEraCard"><span class="num">2024</span><strong>First Title</strong><small>Founded in Gopalganj &amp; MPL winners</small></div>
          <div class="apkEraCard"><span class="num">2025</span><strong>Title Defended</strong><small>Back-to-back championship reign</small></div>
          <div class="apkEraCard is-active"><span class="num">2026</span><strong>Pro Digital Hub</strong><small>Live scoring, analytics &amp; OTA APK</small></div>
        </div>
      </section>

      <section class="apkProSection">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Visual Archive</span>
            <h2 class="sectionTitle">Inside RDM</h2>
          </div>
          <button type="button" class="btnGhost btnSm" data-public-tab="gallery">Gallery ›</button>
        </div>
        <div class="apkLookbookRow">
          <button type="button" class="apkLookCard" data-public-tab="squad">
            <img src="src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg" alt="Matchday Craft" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.opacity='0'">
            <span class="apkLookScrim"></span>
            <span class="apkLookText"><small>Matchday Craft</small><strong>${l.length}-Man Squad</strong></span>
          </button>
          <button type="button" class="apkLookCard" data-public-tab="gallery">
            <img src="src/assets/images/club_victory_gallery_scene_1796305990889.jpg" alt="Victory Moments" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.opacity='0'">
            <span class="apkLookScrim"></span>
            <span class="apkLookText"><small>Victory Archive</small><strong>Team Gallery</strong></span>
          </button>
        </div>
      </section>
    `}catch(l){return console.warn("renderApkProShowcaseSections skipped:",l),""}}function Va(t){const e=String(t||"").trim(),n=e.toUpperCase();let a="ballChip num";return n.startsWith("W")?a+=" is-wicket":n==="6"||n.includes("+6")?a+=" is-six":n==="4"||n.includes("+4")?a+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(a+=" is-extra"),`<span class="${a}">${h(e)}</span>`}function Ic(t){var f,m,y,b,S,w;const e=Jt(t),n=e==="LIVE",a=M(t.matchStatus||t.status||"Match"),i=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(M).join(" · "),s=t.potm?Ec(t.potm,g.players):null,o=M(s?s.name:t.potm||""),r=s?Zn(s.image,Ct()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?kn(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),d=!!(Lt()&&t._docId&&(n||e==="UPCOMING")),u=!!(t._docId&&(e==="COMPLETED"||!n&&(t.ourScore||t.oppScore))),p=l&&(n||l.hasLiveState)?`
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
          <strong>${h(((y=l.live)==null?void 0:y.nstr)||((b=l.nonStrikerRow)==null?void 0:b.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${h(((S=l.live)==null?void 0:S.bwl)||((w=l.bowlerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${se(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(Va).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${h(M(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${h(a)}</span>`}
      </div>
      ${i?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${h(i)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${h(t.ourScore||"0/0")}${t.ourOvers?` (${h(t.ourOvers)})`:""}</span>
          <span>${h(M(t.opponent||"Opp"))}: ${h(t.oppScore||"0/0")}${t.oppOvers?` (${h(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${p}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${h(M(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?s?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${h(s.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${r.isCrest?"is-crest":"is-photo"}" src="${h(r.src)}" alt="${h(o)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            ${Qn(1,`Player of the Match: ${o}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${bo("Player of the Match")}
            <strong>${h(o)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${h(o)}</p>`:""}
      ${c||d||u?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${h(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${u?`<button type="button" class="btnSecondary btnSm" data-match-poster="${h(t._docId)}">Result Poster</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${h(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function kb(){const t=P.squadQuery.trim().toLowerCase(),e=g.players.filter(n=>{const a=String(n.role||"").toUpperCase();return P.squadFilter==="ALL"||P.squadFilter==="LEADERS"&&(a.includes("CAPTAIN")||a.includes("KEEPER"))||P.squadFilter==="ALLROUNDER"&&a.includes("ALL-ROUNDER")||P.squadFilter==="BATSMAN"&&a.includes("BATSMAN")&&!a.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${oe[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Official Roster</span>
        <h2 class="sectionTitle">RDM Squad</h2>
        <p class="sectionSub"><span class="num">${g.players.length}</span> registered players</p>
      </div>
      <button type="button" class="btnSecondary btnSm" data-compare-players="">Compare Players</button>
    </div>

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${h(P.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,a])=>`<button type="button" class="segTab ${P.squadFilter===n?"active":""}" data-squad-filter="${n}">${a}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const a=oe[n.id]||n.id,i=nn(n.image);return`
            <button type="button" class="playerCard" data-open-player="${h(n.id)}">
              <img class="playerCardAvatar ${i.cls}" src="${h(i.src)}" alt="${h(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${h(a)}${n.jersey?" · #"+h(n.jersey):""}</span>
                <h3>${h(M(n.name))}</h3>
                <div class="playerCardRole">${h(M(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${h(M(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function $b(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",a=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",i=[`${t.losses} Lost`];t.ties>0&&i.push(`${t.ties} Tied`),t.noResult>0&&i.push(`${t.noResult} NR`);const s=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",o=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),r=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",d=t.highestScore?t.highestScore.display:"—",u=t.highestScore?`vs ${M(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",p=t.recentTrend,f=p.filter($=>$.code==="W").length,m=p.filter($=>$.code==="L").length,y=p.filter($=>$.code==="T").length,b=p.length?`Win / Loss Trend · Last ${p.length} Match${p.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",S=p.length?`${f}W · ${m}L${y?` · ${y}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",w=t.winStreak>0?"is-hot":"is-neutral",k=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${h(a)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${h(i.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${h(t.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${o}%"></i></div>
        <small class="matchSummarySub">${h(s)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${h(r)}</strong>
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
            <span>${h(b)}</span>
            <small class="matchSummarySub">${h(S)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${w}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${h(k)}</strong>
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
  `}function Ab(){let t="";if(P.matchesSubTab==="fixtures"){const e=mo(g.matches),n=Cc(g.matches),a=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],i=g.matches.filter(s=>{const o=Jt(s);return P.matchesStatusFilter==="ALL"||o===P.matchesStatusFilter});t=`
      ${$b(e)}
      ${Fu()}
      ${n?`<div style="margin-bottom:4px;">${Bc(n,{compact:!1})}</div>`:""}
      ${g.matches.length?`
        <div class="filterRow filterRowAuto">
          ${a.map(([s,o,r])=>`<button type="button" class="segTab ${P.matchesStatusFilter===s?"active":""}" data-matches-status-filter="${s}">${o} (${r})</button>`).join("")}
        </div>
      `:""}
      ${i.length?`<div class="stackList">${i.map(s=>`<article class="surfaceCard">${Ic(s)}${Wu(s)}</article>`).join("")}</div>`:`<div class="emptyState">${g.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
      ${od({state:g,parseLiveMatchState:la})}
    `}else P.matchesSubTab==="xi"?t=wo():t=Dc();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([e,n])=>`<button type="button" class="segTab ${P.matchesSubTab===e?"active":""}" data-matches-sub="${e}">${n}</button>`).join("")}
    </div>
    ${t}
  `}function wo(){return g.lineups.length?`<div class="stackList">${g.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${h(M(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${h(M(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const a=g.players.find(s=>s.id===e),i=`${n+1}. ${M((a==null?void 0:a.name)||e)}`;return a?`<button type="button" class="xiPlayerBtn" data-open-player="${h(e)}">${h(i)}</button>`:`<div style="padding:6px 8px;">${h(i)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return h(M(((n=g.players.find(a=>a.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function Dc(){return g.tournaments.length>0||g.records.length>0||g.opponents.length>0?`
    <div class="stackList">
      ${g.tournaments.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(M(e.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(M(e.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[e.season,e.position,e.venueName||e.venue].filter(Boolean).map(M).join(" · ")}</p>
          ${e.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${h(e.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${g.records.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(M(e.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(M(e.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(M(e.value||""))}${e.player?" · "+h(M(e.player)):""}</p>
        </article>
      `).join("")}
      ${g.opponents.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${h(M(e.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(e.played||0)} Played · ${Number(e.won||0)} Won · ${Number(e.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
    ${id({state:g})}
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Pb(){return`
    <div class="honoursGrid">
      ${g.honours.map(t=>{const e=t.image||Ct(),n=!t.image||e===Ct()||e===Y.logoPath||/rdm-logo/i.test(e);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${h(e)}" data-zoom-cap="${h(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${n?"is-crest":""}" src="${h(e)}" alt="${h(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${h(t.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${h(M(t.title))}</h3>
            <p class="honourCardSub">${h(M(t.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function xb(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=g.gallery.filter(n=>{const a=String(n.album||"MEMORIES").toUpperCase();return P.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(a):a===P.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${P.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${h(n==="ALL"?"All Photos":M(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,a)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${a}">
            <img src="${h(n.image)}" alt="${h(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${h(M(n.album||"Memories"))}</strong>
              <span>${h(M(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${So("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${g.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function Mb(){const t=i=>{const s=String(i||"").toLowerCase();return s.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':s.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':s.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':s.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':s.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=Qt(Y.captainContactUrl),n=new Set,a=[];return e&&(n.add(e.toLowerCase()),a.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${Y.captainPhoneDisplay}`,actionLabel:"Message",url:e})),g.socials.forEach(i=>{const s=Qt(i.url);if(!s||n.has(s.toLowerCase()))return;n.add(s.toLowerCase());const o=M(i.displayName||i.name||"Official Channel"),r=M(i.name||""),l=r&&r.toLowerCase()!==o.toLowerCase()?`Official ${r}`:"Official RDM Channel";a.push({iconKey:`${i.name||""} ${o}`,label:o,sub:l,actionLabel:"Open",url:s})}),`
    <div class="socialChannelList">
      ${a.map(i=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(i.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${h(i.label)}</strong>
              ${i.sub?`<span>${h(i.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${h(i.url)}"><span>${h(i.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function Cb(){return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Matchday Selection</span>
        <h2 class="sectionTitle">Playing XI</h2>
        <p class="sectionSub">Official matchday squad &amp; starting eleven lineups.</p>
      </div>
      <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
    </div>
    ${wo()}
  `}function Eb(){const t=g.players.find(p=>p.id===P.detailPlayerId);if(!t)return`
      ${Ee({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Wa()}
    `;const e=nn(t.image),n=g.stats.find(p=>p.playerId===t.id),a=g.availability.find(p=>p.playerId===t.id),i=oe[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).filter(p=>Qt((p==null?void 0:p.url)||p)),o=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0),r=String(t.name||"").trim().toUpperCase(),l=g.matches.filter(p=>{const f=String((p==null?void 0:p.potm)||"").trim().toUpperCase();return f&&(f===t.id.toUpperCase()||r&&f===r)}).length,c=_c({stat:n,potmCount:l}),d=go(n==null?void 0:n.last5),u=`${Y.websiteUrl}#player=${encodeURIComponent(t.id||"")}`;return`
    ${Ee({title:M(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${e.cls}" src="${h(e.src)}" alt="${h(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(i)} · ${h(t.id)}${t.jersey?" · #"+h(t.jersey):""}</span>
          <h1 class="fullProfileName">${h(M(t.name))}</h1>
          <div class="fullProfileRole">${h(M(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(M(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(M(t.nick))}</p>`:""}
          ${a!=null&&a.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${h(M(a.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download ID Card PNG</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${h(t.id)}">${Xe(t.id)?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${h(M(t.bio))}</p>
        </section>
      `:""}

      <section class="surfaceCard">
        <span class="sectionKicker">Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Verified Career Statistics</h2>
        ${o?`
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
          <div class="rdmQrSvgHolder" aria-hidden="true">${Ri(u,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${h(M(t.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${h(i)} · ${h(t.id)})</span>
          </div>
        </div>
      </section>

      ${s.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${s.map((p,f)=>{const m=Qt(typeof p=="string"?p:p.url),y=typeof p=="string"?`Social ${f+1}`:p.name||`Social ${f+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${h(m)}">${h(M(y))}</button>`}).join("")}
          </div>
        </section>
      `:""}
      ${Hu({player:t,stat:n})}
    </div>
    ${Wa()}
  `}function _b(){var a;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[P.morePage]||"Team Info";let n="";if(P.morePage==="news")n=g.news.length?`<div class="stackList">${g.news.map(i=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${i.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(M(i.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(M(i.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(P.morePage==="updates")n=g.updates.length?`<div class="stackList">${g.updates.map(i=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(M(i.category||"Official Update"))}${i.date?" · "+h(i.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(M(i.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(M(i.text||""))}</p>
            ${i.url&&Qt(i.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${h(Qt(i.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(P.morePage==="xi")n=wo();else if(P.morePage==="records"){const s=rr(g.players,g.stats,g.matches,g.achievements).bestPlayer,o=Jm(g.matches),r=Qm(g.matches),l=(u,p,f)=>`
      <div class="surfaceCard">
        <span class="sectionKicker">${h(p)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${h(u)}</h3>
        ${f.length?`
          <div class="rdmBreakdownTableWrap">
            <table class="rdmBreakdownTable num">
              <thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead>
              <tbody>
                ${f.map(m=>`<tr><td><strong>${h(M(m.name))}</strong></td><td class="num">${m.played}</td><td class="num">${m.won}</td><td class="num">${m.lost}</td><td class="num"><strong>${m.winPct}%</strong></td></tr>`).join("")}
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
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(((a=s==null?void 0:s.p)==null?void 0:a.id)||"")}">Compare Players</button>
        </div>
        ${s?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${h(M(s.p.name))}</strong> · ${s.mvpPoints} MVP Pts (${s.s.runs} Runs, ${s.s.wickets} Wkts, ${s.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `,d=o.length||r.length?`
      <div class="rdmBreakdownGrid" style="margin-top:12px;">
        ${l("Opponent Breakdown","Head-to-Head Summary",o)}
        ${l("Ground Breakdown","Venue Form Summary",r)}
      </div>
    `:"";n=c+(g.records.length?`<div class="stackList">${g.records.map(u=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(M(u.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${h(M(u.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(M(u.value||""))}${u.player?" · "+h(M(u.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')+d}else if(P.morePage==="tournaments")n=Dc();else if(P.morePage==="honours")n=Pb();else if(P.morePage==="socials")n=Mb()+qu();else if(P.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${h(Ct())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:76px;height:76px;aspect-ratio:1/1;border-radius:0;background:transparent;border:0;object-fit:contain;padding:0;overflow:visible;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${h(Y.founded)} · ${h(Y.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${h(M(Y.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${h(Y.motto)}</p>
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
    `;else{const i=kd(),s=Vn(),o=s.otaBuild?` · OTA #${s.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${h(s.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${Ye()?`You are running the native RDM Official Android App (v${h(s.currentVersion)}${h(o)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${s.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${h(s.latestVersion)} ready — ${h(s.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${Ye()?`Installed: v${h(s.currentVersion)} (Code ${Number(s.currentCode)||Mt.versionCode})${h(o)}`:`Web Version: v${h(s.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${h(s.latestVersion)} (Code ${Number(s.latestCode)||Mt.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${Et()?s.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${h(s.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${h(s.latestVersion)})</button>`}
          <button type="button" class="${Et()&&!s.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${i?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${Ee({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${h(e)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${Wa()}
  `}function Oc(){return`
    ${Ee({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${h(Ct())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${P.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(P.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${P.loginBusy?"disabled":""}>
            ${P.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function Fc(){const t=g.players.length?g.players:[],e=t.find(o=>o.id===P.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||P.playerAuthSelectedId||"RDM001",a=nn(e==null?void 0:e.image),i=oe[n]||n,s=P.playerAuthTab!=="firebase";return`
    ${Ee({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${a.cls}" src="${h(a.src)}" alt="${h((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${h(i)} · ${h(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?h(M(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?h(M(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${s?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${s?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${s?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${s?"false":"true"}">Firebase Account</button>
        </div>

        ${P.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(P.playerLoginError)}</div>`:""}

        ${s?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(o=>{const r=oe[o.id]||o.id;return`<option value="${h(o.id)}" ${o.id===n?"selected":""}>${h(M(o.name))} · ${h(o.id)} (${h(r)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${P.playerLoginBusy?"disabled":""}>
              ${P.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${P.playerLoginBusy?"disabled":""}>
              ${P.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function Rb(){var y;const t=P.portalPlayerId||Me();if(!t||!Xe(t))return Fc();const e=g.players.find(b=>b.id===t);if(!e)return`
      ${Ee({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=nn(e.image),a=g.stats.find(b=>b.playerId===e.id),i=((y=g.availability.find(b=>b.playerId===e.id))==null?void 0:y.status)||"NOT SET",s=oe[e.id]||e.id,o=(Array.isArray(e.socials)?e.socials:[]).map((b,S)=>typeof b=="string"?{name:`Social ${S+1}`,url:b}:{name:(b==null?void 0:b.name)||`Social ${S+1}`,url:(b==null?void 0:b.url)||""}).filter(b=>Qt(b.url));Ka(e.id)||Wn();const r=ks(e.id),l=$s(e.id),c=a&&(Number(a.matches)>0||Number(a.runs)>0||Number(a.ballsFaced)>0||Number(a.wickets)>0||Number(a.highScore)>0),d=String(e.name||"").trim().toUpperCase(),u=g.matches.filter(b=>{const S=String((b==null?void 0:b.potm)||"").trim().toUpperCase();return S&&(S===e.id.toUpperCase()||d&&S===d)}).length,p=_c({stat:a,potmCount:u}),f=go(a==null?void 0:a.last5),m=`${Y.websiteUrl}#player=${encodeURIComponent(e.id||"")}`;return`
    ${Ee({title:`${M(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${h(n.src)}" alt="${h(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(s)} · ${h(e.id)}${e.jersey?" · #"+h(e.jersey):""}</span>
          <h1 class="fullProfileName">${h(M(e.name))}</h1>
          <div class="fullProfileRole">${h(M(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(M(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(M(e.nick))}</p>`:""}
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
            <p class="sectionSub">${r?l?"Editing unlocked for this session — lock anytime.":"Locked — 4-digit PIN required before any profile edit.":"Add an extra 4-digit numeric PIN alongside your Player Password."}</p>
          </div>
          <span class="pinBadge ${r?l?"is-unlocked":"is-locked":"is-off"}">${r?l?"PIN Unlocked":"PIN Locked":"PIN Off"}</span>
        </div>
        <div class="equalBtnGrid pinSecurityActions">
          ${r?`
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${h(M(i))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+h(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?h(M(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?h(M(e.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
          ${o.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${o.length?o.map((b,S)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(M(b.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(b.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${h(Qt(b.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${S}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
      </section>

      <section class="surfaceCard">
        <span class="sectionKicker">Verified Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Career Statistics</h2>
        ${c?`
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(a.matches||0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(a.runs||0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(a.highScore||0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(a.wickets||0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>Balls: ${Number(a.ballsFaced||0)}</span>
            <span>4s/6s: ${Number(a.fours||0)}/${Number(a.sixes||0)}</span>
            <span>50s/100s: ${Number(a.fifties||0)}/${Number(a.hundreds||0)}</span>
            <span>SR: ${Number(a.strikeRate||0)}</span>
            <span>Econ: ${Number(a.economy||0)}</span>
            <span>Best: ${h(a.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
        ${p.length?`
          <div class="rdmMilestonesStrip">
            ${p.map(b=>`<span class="rdmMilestoneTag${b.tone==="gold"?" is-gold":b.tone==="accent"?" is-brand":""}">${h(b.label)}</span>`).join("")}
          </div>
        `:""}
        ${f.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${f.map(b=>`<span class="rdmFormBadge">${h(b)}</span>`).join("")}
          </div>
        `:""}
      </section>

      ${Gu(e)}

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${Ri(m,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${h(M(e.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${h(s)} · ${h(e.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${Nc("player")}
  `}function Tb(){if(!Lt())return Oc();let t="";return P.adminTab==="overview"?t=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${g.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${g.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${g.news.length+g.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${g.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      ${Uu()}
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
            <span class="sectionKicker">APK Admin v${h(fs())} · ${Wn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${Wn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>

      ${(()=>{const e=[],n=(s,o,r,l)=>{o&&e.push({tag:s,title:String(o),detail:String(r||""),ts:Number(l||0)})};(g.matches||[]).forEach(s=>n("Match",`vs ${s.opponent||"Opponent"}`,s.result||s.date||s.status||"",s.updatedMs||s.createdMs||0)),(g.news||[]).forEach(s=>n("News",s.title||"Team News",s.date||"",s.updatedMs||s.createdMs||0)),(g.updates||[]).forEach(s=>n("Update",s.title||String(s.text||"").slice(0,48)||"Official Update",s.date||"",s.updatedMs||s.createdMs||0)),(g.gallery||[]).forEach(s=>n("Gallery",s.title||s.caption||"Gallery Photo",s.date||"",s.updatedMs||s.createdMs||0)),(g.players||[]).forEach(s=>{s.updatedMs&&n("Squad",s.name||"Player",s.role||"",s.updatedMs)}),e.sort((s,o)=>o.ts-s.ts);const a=e.slice(0,6),i=s=>{if(!s)return"Recent";const o=Math.floor((Date.now()-s)/6e4);if(o<1)return"Just now";if(o<60)return`${o}m ago`;const r=Math.floor(o/60);if(r<24)return`${r}h ago`;const l=Math.floor(r/24);if(l<30)return`${l}d ago`;try{return new Date(s).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}catch{return"Recent"}};return`
          <div class="surfaceCard">
            <span class="sectionKicker">Audit Trail</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">Recent Team Activity</h3>
            ${a.length?a.map(s=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h(s.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--muted);">${h(s.detail?s.detail+" · ":"")}${h(i(s.ts))}</span>
                </div>
                <span class="tagChip">${h(s.tag)}</span>
              </div>
            `).join(""):'<p class="sectionSub">No recent activity yet.</p>'}
          </div>
        `})()}
    `:P.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${g.players.map(e=>{var a;const n=((a=g.availability.find(i=>i.playerId===e.id))==null?void 0:a.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${h(M(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(e.id)} · ${h(M(n))}</span>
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
    `:P.adminTab==="matches"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${g.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${g.matches.length?g.matches.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${h(M(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(M(e.matchStatus||e.status||"Match"))} · ${h(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${h(e.ourScore||"0/0")} vs ${h(e.oppScore||"0/0")}`:""}</span>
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
          <h3 class="sectionTitle is-sub">Playing XI (${g.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${g.lineups.length?g.lineups.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(M(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${h(M(e.match||""))}</span>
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
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${g.tournaments.length+g.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...g.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...g.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(M(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${h(e._col)}${e.sub?" · "+h(M(e.sub)):""}</span>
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
        ${[...g.news.map(e=>({...e,_col:"News"})),...g.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${h(M(e.title||"Item"))}</strong>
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
          <h3 class="sectionTitle is-sub">Team Honours (${g.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${g.honours.length?g.honours.map(e=>{const n=e.image||Ct(),a=!e.image||n===Ct()||n===Y.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(n)}" alt="${h(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:${a?"0":"50%"};object-fit:${a?"contain":"cover"};background:${a?"transparent":"var(--bg-subtle)"};border:${a?"0":"1.5px solid var(--border-strong)"};padding:0;overflow:${a?"visible":"hidden"};flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${h(e.year||"")} · ${h(M(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(M(e.sub||""))}</span>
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
          <h3 class="sectionTitle is-sub">Gallery Photos (${g.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${g.gallery.length?g.gallery.map(e=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${h(M(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(M(e.album||"MEMORIES"))}</span>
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
        ${g.socials.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(M(e.displayName||e.name))}</strong>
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
            <p class="sectionSub">Latest APK: v${h(fs())} (Code ${h(String(g.appVersionCode||Mt.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${Ee({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${P.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${Nc("admin")}
  `}function Lb(){let t="";return P.publicTab==="home"?t=Sb():P.publicTab==="squad"?t=kb():P.publicTab==="matches"?t=Ab():P.publicTab==="gallery"?t=xb():t=Cb(),`
    ${Ee({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Wa()}
    ${yb()}
  `}function Nb(){const t=typeof navigator<"u"&&navigator.onLine===!1,e=Or();if(!t&&e<=0)return null;const n=document.createElement("div");n.className=`offlineSyncBar${t?" is-offline":""}`;const a=t?e>0?`Offline Mode · ${e} pending change${e===1?"":"s"} queued`:"Offline Mode · Using cached team records":`Pending Cloud Sync (${e})`,i=t?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineRetry">Retry</button>':e>0?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>':"";n.innerHTML=`<span>${h(a)}</span>${i}`;const s=n.querySelector("#btnApkOfflineRetry");s==null||s.addEventListener("click",async()=>{if(typeof navigator<"u"&&navigator.onLine===!1){D("Still offline — check internet and retry");return}s.disabled=!0,s.textContent="Checking…";const r=await Aa();D(r.remaining===0?"Back online — data synced":`${r.remaining} update${r.remaining===1?"":"s"} still queued`),Z()});const o=n.querySelector("#btnApkOfflineSyncNow");return o==null||o.addEventListener("click",async()=>{o.disabled=!0,o.textContent="Syncing…";const r=await Aa();r.remaining===0?D(r.synced>0?`Synced ${r.synced} queued update${r.synced===1?"":"s"}`:"All data up to date"):D(`${r.remaining} update${r.remaining===1?"":"s"} still waiting`),Z()}),n}function Z(){const t=document.getElementById("appViewport");if(!t)return;let e="";P.screen==="playerDetail"?e=Eb():P.screen==="subpage"?e=_b():P.screen==="playerPortal"?e=Rb():P.screen==="playerAuth"?e=Fc():P.screen==="portalAuth"?e=Oc():P.screen==="admin"?e=Tb():e=Lb(),t.innerHTML=e+gb();const n=t.querySelector(".tabContent");if(n){const a=Nb();a&&n.prepend(a)}if(Bb(),ju({root:t,navigateTo:wt,openPlayerDetail:a=>wt({screen:"playerDetail",detailPlayerId:a}),closeDrawer:()=>me(!1)}),Gn(t),P.screen==="public"&&P.publicTab==="matches"&&P.matchesSubTab==="fixtures"){const a=document.getElementById("androidMatchTrendWrap");a&&Xm(a,mo(g.matches))}}function Bb(){var l,c,d,u,p,f,m,y,b,S,w,k,$,A,C,H,E,T,O,W,_,F,tt,L,N,U,et;const t=x=>document.getElementById(x);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{Lc()||wt({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{me(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",x=>{x.target.id==="drawerOverlay"&&me(!1)}),e&&n){let x=0,v=0,q=!1;n.addEventListener("touchstart",J=>{!P.drawerOpen||J.touches.length!==1||(x=J.touches[0].clientX,v=0,q=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",J=>{if(!q||J.touches.length!==1)return;const X=J.touches[0].clientX-x;v=Math.min(0,X),n.style.transform=`translateX(${v}px)`},{passive:!0});const Q=()=>{q&&(q=!1,e.classList.remove("dragging"),n.style.transform="",v<=-68&&me(!1))};n.addEventListener("touchend",Q,{passive:!0}),n.addEventListener("touchcancel",Q,{passive:!0})}const a=async()=>{const x=await On();nl({perms:x,alerts:ra(),isNative:Et(),onAllowAll:async()=>{Cn();const v=await Rr();return await Oi(),v},onOpenAppSettings:()=>Di(),onOpenInstallSettings:()=>Ss(),onMarkAllRead:()=>{hl(),refreshAlertButtonDot()},onClearAlerts:()=>{ml(),refreshAlertButtonDot()},onOpenAlertTarget:v=>wt(v)})};(d=t("btnOpenAlerts"))==null||d.addEventListener("click",()=>{a()}),(u=t("btnPickTheme"))==null||u.addEventListener("click",()=>{mr({currentTheme:P.theme,onSelectTheme:Tn})}),document.querySelectorAll("[data-pick-theme]").forEach(x=>{x.addEventListener("click",()=>{mr({currentTheme:P.theme,onSelectTheme:Tn})})}),(p=t("btnDrawerTheme"))==null||p.addEventListener("click",()=>{me(!1),mr({currentTheme:P.theme,onSelectTheme:Tn})}),document.querySelectorAll("[data-quick-theme]").forEach(x=>{x.addEventListener("click",()=>Tn(x.dataset.quickTheme))}),(f=t("btnBrandHome"))==null||f.addEventListener("click",()=>{wt({screen:"public",publicTab:"home"})}),(m=t("btnPortalPublicView"))==null||m.addEventListener("click",()=>{wt({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(x=>{x.addEventListener("click",()=>{wt({screen:"public",publicTab:"home"})})});const i=(x=null)=>{var q;me(!1);const v=Me();if(x){if(Xe(x)){P.portalMode="player",P.portalPlayerId=x,wt({screen:"playerPortal"});return}P.playerLoginError="",P.playerAuthSelectedId=x,wt({screen:"playerAuth",playerAuthSelectedId:x});return}if(v&&Xe(v)){P.portalMode="player",P.portalPlayerId=v,wt({screen:"playerPortal"});return}P.playerLoginError="",P.playerAuthSelectedId=P.playerAuthSelectedId||((q=g.players[0])==null?void 0:q.id)||"RDM001",wt({screen:"playerAuth",playerAuthSelectedId:P.playerAuthSelectedId})};(y=t("btnOpenPlayerPortal"))==null||y.addEventListener("click",()=>i()),(b=t("btnFooterPlayerPortal"))==null||b.addEventListener("click",()=>i()),(S=t("btnDetailPlayerPortal"))==null||S.addEventListener("click",()=>{var v;const x=((v=t("btnDetailPlayerPortal"))==null?void 0:v.dataset.detailLoginPlayer)||P.detailPlayerId;i(x)});const s=()=>{me(!1),wt({screen:Lt()?"admin":"portalAuth",adminTab:"overview"})};(w=t("btnOpenAdminPortal"))==null||w.addEventListener("click",s),(k=t("btnFooterAdminPortal"))==null||k.addEventListener("click",s),($=t("btnDownloadLatestApk"))==null||$.addEventListener("click",()=>{const x=Vn();if(Et()){Vc(x);return}Bi(x.apkUrl||Ha()),D(`Downloading RDM Official APK v${x.latestVersion}...`)}),(A=t("btnCheckAppUpdate"))==null||A.addEventListener("click",async()=>{var v;D("Checking for latest update...");const x=await Fr();if(Z(),(v=x==null?void 0:x.otaResult)!=null&&v.updated){D(`App updated silently to OTA v${x.otaResult.otaVersion||""}`);return}await Ln(!0)}),(C=t("btnRetrySync"))==null||C.addEventListener("click",async()=>{await Ut(),Z()}),(H=t("btnInstallWebApp"))==null||H.addEventListener("click",async()=>{await $d()&&(Z(),D("App installed"))});const o=()=>{gn({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await zi(),P.drawerOpen=!1,P.portalMode="public",P.portalPlayerId=null,P.screen==="playerPortal"?wt({screen:"playerAuth"},{replace:!0}):Z(),D("Player profile locked")}})};(E=t("btnPlayerLogout"))==null||E.addEventListener("click",o),(T=t("btnLogout"))==null||T.addEventListener("click",()=>{gn({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const x=P.portalMode==="admin";await Ki(),P.drawerOpen=!1,P.portalMode="public",P.portalPlayerId=null,x?wt({screen:"portalAuth"},{replace:!0}):P.screen==="admin"?wt({screen:"public",publicTab:"home"},{replace:!0}):Z(),D("Signed out")}})}),(O=t("btnTogglePw"))==null||O.addEventListener("click",()=>{const x=t("loginPassword"),v=t("btnTogglePw");if(!x||!v)return;const q=x.type==="password";x.type=q?"text":"password",v.textContent=q?"Hide":"Show"}),(W=t("rdmPortalAuthForm"))==null||W.addEventListener("submit",async x=>{var q;x.preventDefault();const v=((q=t("loginPassword"))==null?void 0:q.value)||"";P.loginBusy=!0,P.loginError="",Z();try{const Q=await cu(v);P.loginBusy=!1,D(Q.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),wt({screen:"admin",adminTab:"overview"},{replace:!0})}catch(Q){P.loginBusy=!1;const J=String((Q==null?void 0:Q.code)||(Q==null?void 0:Q.message)||"");J==="INVALID_ADMIN_PASSWORD"||J==="PASSWORD_REQUIRED"?P.loginError="Incorrect Admin password. Please enter the correct password.":P.loginError="Unable to unlock Admin Panel. Please try again.",Z()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(x=>{x.addEventListener("click",()=>{P.playerAuthTab=x.dataset.playerAuthTab==="firebase"?"firebase":"password",P.playerLoginError="",Z()})}),(_=t("playerLoginSelect"))==null||_.addEventListener("change",x=>{const v=String(x.target.value||"RDM001").toUpperCase();P.playerAuthSelectedId=v,P.playerLoginError="";const q=g.players.find(Q=>Q.id===v);if(q){const Q=nn(q.image),J=t("playerLoginAvatar");J&&(J.src=Q.src,J.className=Q.cls,J.alt=q.name);const X=t("playerLoginMeta");X&&(X.textContent=`${oe[q.id]||q.id} · ${q.id}`);const st=t("playerLoginTitle");st&&(st.textContent=M(q.name));const B=t("playerLoginRole");B&&(B.textContent=M(q.role))}}),(F=t("btnTogglePlayerPw"))==null||F.addEventListener("click",()=>{const x=t("playerLoginPassword"),v=t("btnTogglePlayerPw");if(!x||!v)return;const q=x.type==="password";x.type=q?"text":"password",v.textContent=q?"Hide":"Show"}),(tt=t("btnTogglePlayerFbPw"))==null||tt.addEventListener("click",()=>{const x=t("playerFbPassword"),v=t("btnTogglePlayerFbPw");if(!x||!v)return;const q=x.type==="password";x.type=q?"text":"password",v.textContent=q?"Hide":"Show"}),(L=t("btnPlayerForgotPw"))==null||L.addEventListener("click",()=>{var v,q;const x=((q=(v=t("playerFbEmail"))==null?void 0:v.value)==null?void 0:q.trim())||"";be({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:x,required:!0}],submitLabel:"Send Reset Link",onSubmit:async Q=>{await hu(Q.email),D("Password reset email sent")}})}),(N=t("rdmPlayerPasswordForm"))==null||N.addEventListener("submit",async x=>{var Q,J;x.preventDefault();const v=((Q=t("playerLoginSelect"))==null?void 0:Q.value)||P.playerAuthSelectedId||"RDM001",q=((J=t("playerLoginPassword"))==null?void 0:J.value)||"";P.playerAuthSelectedId=v,P.playerLoginBusy=!0,P.playerLoginError="",Z();try{const X=await du(v,q);P.playerLoginBusy=!1,P.portalMode="player",P.portalPlayerId=X.playerId;const st=g.players.find(B=>B.id===X.playerId);D(`${M((st==null?void 0:st.name)||X.playerId)} profile unlocked`),wt({screen:"playerPortal"},{replace:!0})}catch(X){P.playerLoginBusy=!1;const st=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");if(st==="INVALID_PLAYER_PASSWORD"||st==="PASSWORD_REQUIRED"){const B=g.players.find(j=>j.id===v);P.playerLoginError=`Incorrect password for ${M((B==null?void 0:B.name)||v)}. Please try again.`}else P.playerLoginError="Unable to unlock player profile. Please try again.";Z()}}),(U=t("rdmPlayerFirebaseForm"))==null||U.addEventListener("submit",async x=>{var Q,J,X;x.preventDefault();const v=((J=(Q=t("playerFbEmail"))==null?void 0:Q.value)==null?void 0:J.trim())||"",q=((X=t("playerFbPassword"))==null?void 0:X.value)||"";P.playerLoginBusy=!0,P.playerLoginError="",Z();try{const st=await pu(v,q);P.playerLoginBusy=!1,P.portalMode="player",P.portalPlayerId=st.playerId;const B=g.players.find(j=>j.id===st.playerId);D(`Signed in as ${M((B==null?void 0:B.name)||st.playerId)}`),wt({screen:"playerPortal"},{replace:!0})}catch(st){P.playerLoginBusy=!1;const B=String((st==null?void 0:st.message)||(st==null?void 0:st.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(B)?P.playerLoginError="Invalid email or password. Please check your credentials.":P.playerLoginError=B||"Unable to sign in with Firebase account.",Z()}}),Ib(),document.querySelectorAll("[data-public-tab]").forEach(x=>{x.addEventListener("click",()=>{wt({screen:"public",publicTab:x.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(x=>{x.addEventListener("click",()=>{if(x.dataset.openSubpage==="alerts"){me(!1),a();return}wt({screen:"subpage",morePage:x.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(x=>{x.addEventListener("click",()=>{x.dataset.openPlayer&&wt({screen:"playerDetail",detailPlayerId:x.dataset.openPlayer})}),x.tagName!=="BUTTON"&&x.addEventListener("keydown",v=>{(v.key==="Enter"||v.key===" ")&&x.dataset.openPlayer&&(v.preventDefault(),wt({screen:"playerDetail",detailPlayerId:x.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(x=>{x.addEventListener("click",()=>{Fb(x.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(x=>{x.addEventListener("click",()=>{Wc(x.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(x=>{x.addEventListener("click",()=>{ko(x.dataset.openLiveScorer||"")})}),document.querySelectorAll("[data-match-poster]").forEach(x=>{x.addEventListener("click",async()=>{const v=g.matches.find(q=>q._docId===x.dataset.matchPoster);if(v)try{await Ns({match:v,liveState:la(v),brandLogo:Ct()})}catch{D("Unable to export match poster")}})}),ld({state:g,logoPath:Ct(),showToast:D,rerender:Z}),(et=t("btnDownloadDetailCard"))==null||et.addEventListener("click",()=>{const x=g.players.find(v=>v.id===P.detailPlayerId);if(x)try{ol(x.id)}catch{D("Unable to export profile card")}});const r=t("squadSearchInput");r&&r.addEventListener("input",x=>{const v=x.target.selectionStart;P.squadQuery=x.target.value,Z();const q=document.getElementById("squadSearchInput");if(q){q.focus();try{q.setSelectionRange(v,v)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(x=>{x.addEventListener("click",()=>{P.squadFilter=x.dataset.squadFilter,Z()})}),document.querySelectorAll("[data-apk-role]").forEach(x=>{x.addEventListener("click",()=>{P.squadFilter=x.dataset.apkRole||"ALL",P.publicTab="squad",Z(),window.scrollTo({top:0,behavior:"smooth"})})}),document.querySelectorAll("[data-matches-sub]").forEach(x=>{x.addEventListener("click",()=>{P.matchesSubTab=x.dataset.matchesSub,Z()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(x=>{x.addEventListener("click",()=>{P.matchesStatusFilter=x.dataset.matchesStatusFilter||"ALL",Z()})}),document.querySelectorAll("[data-gallery-album]").forEach(x=>{x.addEventListener("click",()=>{P.galleryAlbum=x.dataset.galleryAlbum,Z()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(x=>{x.addEventListener("click",()=>{const q=g.gallery.filter(Q=>{const J=String(Q.album||"MEMORIES").toUpperCase();return P.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(J):J===P.galleryAlbum})[Number(x.dataset.zoomGallery)];q!=null&&q.image&&Hr(q.image,M(q.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(x=>{x.addEventListener("click",()=>Hr(x.dataset.zoomSrc,x.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(x=>{x.addEventListener("click",()=>bn(x.dataset.extUrl))}),Db()}function Ne(t){be({title:`Connect Sync · ${M(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await Rs(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await zi(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);Z(),D("Cloud sync connected")}})}function Ib(){var r,l,c,d,u,p,f,m,y,b,S,w,k;const t=P.portalPlayerId||Me();if(P.screen!=="playerPortal"||!t||!Xe(t))return;const e=g.players.find($=>$.id===t);if(!e)return;const n=$=>document.getElementById($),a=()=>Ts(e.id)?!0:(Ne(e),!1),i=$=>{Lu({player:e,mode:$,cloudSyncDefault:Yd(e.id),verifyPassword:uu,onSavePinCloud:bu,onChanged:()=>Z()})},s=$=>{if(!Gd(e.id))return $();Tu({player:e,biometricAvailable:P.biometricAvailable,onBiometricUnlock:async()=>(await Bd({title:"Unlock Profile Editing",subtitle:`${M(e.name)} · Verify Biometrics`}),Jd(e.id),Z(),!0),onUnlocked:()=>{Z(),$()},onOpenPasswordReset:()=>i("reset")})};(r=n("btnPlayerPortalVerify"))==null||r.addEventListener("click",()=>Ne(e)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>i("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>i("change")),(d=n("btnPortalRemovePin"))==null||d.addEventListener("click",()=>i("remove")),(u=n("btnPortalTogglePinLock"))==null||u.addEventListener("click",()=>{$s(e.id)?(jd(e.id),Z(),D("Profile editing locked with 4-digit PIN")):s(()=>{})}),(p=n("btnDownloadPortalCard"))==null||p.addEventListener("click",async()=>{var $;try{const A=g.stats.find(T=>T.playerId===e.id)||null,C=(($=g.availability.find(T=>T.playerId===e.id))==null?void 0:$.status)||"",H=String(e.name||"").trim().toUpperCase(),E=g.matches.filter(T=>{const O=String((T==null?void 0:T.potm)||"").trim().toUpperCase();return O&&(O===e.id.toUpperCase()||H&&O===H)}).length;await _u({player:e,stat:A,availability:C,potmCount:E,brandLogo:Ct()})}catch{D("Unable to export profile card")}}),(f=n("btnPortalPhoto"))==null||f.addEventListener("click",()=>{a()&&s(()=>{Eu({onSaveDataUrl:async $=>{try{await Pn(e.id,{image:$}),Z(),D("Profile photo updated live")}catch(A){if(Gt(A)){Ne(e);return}throw A}}})})}),(m=n("btnPortalResetPhoto"))==null||m.addEventListener("click",()=>{a()&&s(()=>{gn({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Pn(e.id,{image:""}),Z(),D("Photo reset to RDM logo")},onPermissionDenied:()=>Ne(e)})})}),(y=n("btnPortalEditProfile"))==null||y.addEventListener("click",()=>{a()&&s(()=>{let $=null;be({title:`Edit ${M(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async A=>{$={jersey:A.jersey,nick:A.nick,bio:A.bio},await Pn(e.id,$),Z(),D("Profile updated live")},onPermissionDenied:()=>Ne(e)})})}),(b=n("btnPortalEditKitSize"))==null||b.addEventListener("click",()=>{s(()=>{Vu(e,()=>Z())})});const o=$=>{a()&&s(async()=>{try{await Xi(e.id,$),Z(),D(`Availability: ${$}`)}catch(A){if(Gt(A)){Ne(e);return}D((A==null?void 0:A.message)||"Failed to save availability")}})};(S=n("btnPortalAvailYes"))==null||S.addEventListener("click",()=>o("AVAILABLE")),(w=n("btnPortalAvailNo"))==null||w.addEventListener("click",()=>o("UNAVAILABLE")),(k=n("btnPortalAddSocial"))==null||k.addEventListener("click",()=>{a()&&s(()=>{const $=Array.isArray(e.socials)?e.socials:[];if($.length>=3)return D("Maximum 3 social links allowed");be({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async A=>{const C=Qt(A.url);if(!C)throw new Error("Valid https:// link required");const H=[...$,{name:A.name,url:C}].slice(0,3);await Pn(e.id,{socials:H}),Z(),D("Social link added live")},onPermissionDenied:()=>Ne(e)})})}),document.querySelectorAll("[data-portal-ext]").forEach($=>{$.addEventListener("click",()=>bn($.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach($=>{$.addEventListener("click",()=>{a()&&s(()=>{const A=Number($.dataset.portalDelSocial),C=Array.isArray(e.socials)?[...e.socials]:[];C.splice(A,1),gn({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Pn(e.id,{socials:C}),Z(),D("Social link removed")},onPermissionDenied:()=>Ne(e)})})})})}function Db(){var t;Lt()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{wt({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>Ob(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=g.players.find(a=>a.id===e.dataset.adminEditPlayer);n&&Rt({title:`Edit ${M(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async a=>{const i={...a};a.photo&&(i.image=await Ge(a.photo,700,.74)),await gu(n.id,i),Z(),D("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,a=g.players.find(s=>s.id===n),i=async()=>{await ku(n),Z(),D("Player removed")};gn({title:"Remove Player",message:`Remove ${M((a==null?void 0:a.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:i,onPermissionDenied:()=>xe(i)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{xe()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,a=g.players.find(s=>s.id===n),i=g.stats.find(s=>s.playerId===n)||{};Rt({title:`Stats · ${M((a==null?void 0:a.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:i.matches||0},{name:"runs",label:"Runs",type:"number",value:i.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:i.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:i.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:i.wickets||0},{name:"fours",label:"Fours",type:"number",value:i.fours||0},{name:"sixes",label:"Sixes",type:"number",value:i.sixes||0},{name:"fifties",label:"50s",type:"number",value:i.fifties||0},{name:"hundreds",label:"100s",type:"number",value:i.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:i.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:i.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:i.economy||0},{name:"bestBowling",label:"Best Bowling",value:i.bestBowling||""},{name:"season",label:"Season",value:i.season||"2027"}],onSubmit:async s=>{const o=r=>Number(r||0)||0;await Tt("PlayerStats",n,{playerId:n,matches:o(s.matches),runs:o(s.runs),ballsFaced:o(s.ballsFaced),highScore:o(s.highScore),wickets:o(s.wickets),fours:o(s.fours),sixes:o(s.sixes),fifties:o(s.fifties),hundreds:o(s.hundreds),runOuts:o(s.runOuts),strikeRate:o(s.strikeRate),economy:o(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),Z(),D("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var i;const n=e.dataset.adminAvail,a=((i=g.availability.find(s=>s.playerId===n))==null?void 0:i.status)||"AVAILABLE";Rt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:a,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await Xi(n,s.status),Z(),D("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=g.matches.find(a=>a._docId===e.dataset.adminEditMatch);n&&qc(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=g.lineups.find(a=>a._docId===e.dataset.adminEditLineup);n&&Uc(n)})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),a=n.indexOf(":"),i=a>0?n.slice(0,a):"",s=a>0?n.slice(a+1):"";if(i==="Tournaments"){const o=g.tournaments.find(r=>r._docId===s);if(!o)return;Rt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:o.name||"",required:!0},{name:"season",label:"Season / Year",value:o.season||""},{name:"status",label:"Status",type:"select",value:o.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:o.position||""},{name:"venueName",label:"Venue",value:o.venueName||o.venue||""}],onSubmit:async r=>{await Tt("Tournaments",o._docId,{name:String(r.name||"").trim(),season:String(r.season||"").trim(),status:String(r.status||"UPCOMING").trim(),position:String(r.position||"").trim(),venueName:String(r.venueName||"").trim(),venue:String(r.venueName||"").trim(),createdMs:o.createdMs||Date.now()}),Z(),D("Tournament updated")}})}else if(i==="TeamRecords"){const o=g.records.find(r=>r._docId===s);if(!o)return;Rt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:o.title||"",required:!0},{name:"value",label:"Record Value",value:o.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:o.player||""},{name:"season",label:"Season / Year",value:o.season||""}],onSubmit:async r=>{await Tt("TeamRecords",o._docId,{title:String(r.title||"").trim(),value:String(r.value||"").trim(),player:String(r.player||"").trim(),season:String(r.season||"").trim(),createdMs:o.createdMs||Date.now()}),Z(),D("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),a=n.indexOf(":"),i=a>0?n.slice(0,a):"",s=a>0?n.slice(a+1):"";if(i==="News"){const o=g.news.find(r=>r._docId===s);if(!o)return;Rt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!o.pinned}],onSubmit:async r=>{await Tt("News",o._docId,{title:r.title,text:r.text,pinned:!!r.pinned,createdMs:o.createdMs||Date.now()}),Z(),D("News updated")}})}else if(i==="Updates"){const o=g.updates.find(r=>r._docId===s);if(!o)return;Rt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:o.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:o.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!o.pinned}],onSubmit:async r=>{await Tt("Updates",o._docId,{category:r.category,title:r.title,text:r.text,url:r.url,pinned:!!r.pinned,date:o.date||new Date().toISOString().slice(0,10),createdMs:o.createdMs||Date.now()}),Z(),D("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=g.honours.find(a=>a._docId===e.dataset.adminEditHonour);n&&Rt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await Ge(a.photo,900,.78):n.image||Y.logoPath;await Tt("Honours",n._docId,{year:String(a.year||"").trim(),title:String(a.title||"").trim(),sub:String(a.sub||"").trim(),image:i,order:n.order||99}),Z(),D("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=g.gallery.find(a=>a._docId===e.dataset.adminEditGallery);n&&Rt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await Ge(a.photo,960,.72):n.image;await Tt("Gallery",n._docId,{image:i,caption:a.caption,album:a.album,createdMs:n.createdMs||Date.now()}),Z(),D("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=g.socials.find(a=>a._docId===e.dataset.adminEditSocial);n&&Rt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async a=>{await Tt("Socials",n._docId,{name:a.name.toUpperCase(),displayName:a.displayName||a.name,url:a.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),Z(),D("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),a=n[0]||"",i=n[1]||"",s=n[2]||"0";if(!a||!i)return;const o=async()=>{await $u(a,i,s==="1"),Z(),D(s==="1"?"Pinned to Home":"Unpinned")};try{await o()}catch(r){if(Gt(r)){xe(o);return}D((r==null?void 0:r.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),a=n.indexOf(":"),i=a>0?n.slice(0,a):"",s=a>0?n.slice(a+1):"";if(!i||!s){D("Invalid record identifier");return}const o=async()=>{await wu(i,s),Z(),D("Deleted")};gn({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:o,onPermissionDenied:()=>xe(o)})})}))}function xe(t){be({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await fu(e.email,e.password),typeof t=="function"?await t():(Z(),D("Firebase Cloud Sync connected"))}})}function Rt(t){let e=null;be({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>xe(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function Uc(t=null){const e=new Map((g.availability||[]).map(d=>[d.playerId,String(d.status||"").toUpperCase()])),n=d=>{const u=e.get(d)||"";return u==="AVAILABLE"?0:u==="UNAVAILABLE"?2:1},a=[...g.players].sort((d,u)=>{const p=n(d.id)-n(u.id);return p!==0?p:Number(d.order||999)-Number(u.order||999)}),i=new Set(Array.isArray(t==null?void 0:t.players)?t.players:[]),s=new Set(Array.isArray(t==null?void 0:t.subs)?t.subs.filter(d=>!i.has(d)):[]);!t&&!i.size&&(a.filter(d=>e.get(d.id)!=="UNAVAILABLE").slice(0,11).forEach(d=>i.add(d.id)),a.filter(d=>!i.has(d.id)&&e.get(d.id)!=="UNAVAILABLE").slice(0,4).forEach(d=>s.add(d.id)));let o=(t==null?void 0:t.title)||"Playing XI",r=(t==null?void 0:t.match)||"",l=!1;const c=()=>`
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${h(o)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${h(r)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${i.size}/11 · Subs: ${s.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${a.map(d=>{const u=e.get(d.id)||"NOT SET",p=i.has(d.id),f=s.has(d.id),m=u==="AVAILABLE"?"Available":u==="UNAVAILABLE"?"Unavailable":"Not Set";return`
            <div class="rdmSmartXiRow${p?" is-xi":f?" is-sub":""}">
              <div class="rdmSmartXiInfo">
                <strong>${h(M(d.name))} <span style="font-weight:500;color:var(--ink-muted);">(${h(d.id)})</span></strong>
                <small>${h(M(d.role))} · ${h(m)}</small>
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
  `;Xt({title:t?"Smart Playing XI · Edit":"Smart Playing XI Selector",subtitle:"Players sorted by Match Availability — pick 11 XI + up to 4 Subs",wide:!0,bodyHtml:c(),onReady:(d,u)=>{const p=d.querySelector(".customSheetBody"),f=()=>{var y,b;o=((y=p.querySelector("#smartXiTitle"))==null?void 0:y.value)??o,r=((b=p.querySelector("#smartXiMatch"))==null?void 0:b.value)??r,p.innerHTML=c(),m()},m=()=>{var y,b,S;(y=p.querySelector("#btnSmartXiAutoFill"))==null||y.addEventListener("click",()=>{i.clear(),s.clear(),a.filter(w=>e.get(w.id)!=="UNAVAILABLE").slice(0,11).forEach(w=>i.add(w.id)),a.filter(w=>!i.has(w.id)&&e.get(w.id)!=="UNAVAILABLE").slice(0,4).forEach(w=>s.add(w.id)),f()}),p.querySelectorAll("[data-smart-xi]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartXi;if(i.has(k))i.delete(k);else{if(i.size>=11){D("Playing XI already has 11 players");return}s.delete(k),i.add(k)}f()})}),p.querySelectorAll("[data-smart-sub]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartSub;if(s.has(k))s.delete(k);else{if(s.size>=4){D("Maximum 4 substitutes allowed");return}i.delete(k),s.add(k)}f()})}),(b=p.querySelector("#btnSmartXiCancel"))==null||b.addEventListener("click",u),(S=p.querySelector("#btnSmartXiSave"))==null||S.addEventListener("click",async()=>{var C,H;if(l)return;const w=String(((C=p.querySelector("#smartXiTitle"))==null?void 0:C.value)||"Playing XI").trim()||"Playing XI",k=String(((H=p.querySelector("#smartXiMatch"))==null?void 0:H.value)||"").trim(),$=a.map(E=>E.id).filter(E=>i.has(E)).slice(0,11),A=a.map(E=>E.id).filter(E=>s.has(E)&&!$.includes(E)).slice(0,4);if($.length!==11){D(`Select 11 players for Playing XI (${$.length}/11 selected)`);return}l=!0;try{await Tt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:$,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),u(),Z(),D(t?"Playing XI updated":"Playing XI published")}catch(E){Gt(E)?xe(async()=>{await Tt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:$,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),u(),Z(),D(t?"Playing XI updated":"Playing XI published")}):D((E==null?void 0:E.message)||"Unable to save Playing XI")}finally{l=!1}})};m()}})}function qc(t=null){Rt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await Tt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),Z(),D("Match saved")}})}function Ob(t){if(t==="liveScorer")return ko("");if(t==="addMatch")return qc(null);if(t==="addNews")return Rt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await Tt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),Z(),D("News added")}});if(t==="addUpdate")return Rt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await Tt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),Z(),D("Update saved")}});if(t==="addGallery")return Rt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await Ge(e.photo,960,.72);await Tt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),Z(),D("Photo uploaded")}});if(t==="addPlayer"){const e=g.players.map(a=>Number(String(a.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return Rt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await Ge(a.photo,700,.74):"",s=Date.now();await Tt("TeamPlayers",n,{id:n,name:a.name.toUpperCase(),role:a.role.toUpperCase(),detail:a.detail.toUpperCase(),jersey:a.jersey,image:i,socials:[],order:g.players.length+1,active:!0,createdMs:s,updatedMs:s}),Z(),D("Player added")}})}if(t==="addLineup")return Uc(null);if(t==="addHonour")return Rt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await Ge(e.photo,900,.78):Y.logoPath;await Tt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:g.honours.length+1}),Z(),D("Honour saved")}});if(t==="addTournament")return Rt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await Tt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),Z(),D("Tournament added")}});if(t==="addRecord")return Rt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await Tt("TeamRecords",null,{...e,createdMs:Date.now()}),Z(),D("Record saved")}});if(t==="editAppConfig")return Rt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:fs(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(g.appVersionCode||Mt.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:g.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Ha(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:bb()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!g.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await Ge(e.logoPhoto,600,.8):"";await yu({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),Z(),D("APK update settings synced to all devices")}});if(t==="addSocial")return Rt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await Tt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:g.socials.length+1}),Z(),D("Social channel added")}})}function Fb(t=""){const n=rr(g.players,g.stats,g.matches,g.achievements).ranked;if(!n.length){D("No squad players available to compare");return}let a=t&&n.some(o=>o.p.id===t)?t:n[0].p.id,i=(n.find(o=>o.p.id!==a)||n[0]).p.id;const s=()=>{const o=n.find(f=>f.p.id===a)||n[0],r=n.find(f=>f.p.id===i)||n[Math.min(1,n.length-1)]||o,l=Zn(o.p.image,Ct()),c=Zn(r.p.image,Ct()),d=f=>n.map(m=>`
      <option value="${h(m.p.id)}" ${m.p.id===f?"selected":""}>${h(M(m.p.name))} (${h(oe[m.p.id]||m.p.id)})</option>
    `).join(""),p=[["MVP Points",o.mvpPoints,r.mvpPoints,"high"],["Matches",o.s.matches,r.s.matches,"high"],["Runs",o.s.runs,r.s.runs,"high"],["Balls Faced",o.s.ballsFaced||0,r.s.ballsFaced||0,"high"],["High Score",o.s.highScore,r.s.highScore,"high"],["Wickets",o.s.wickets,r.s.wickets,"high"],["4s / 6s",`${o.s.fours}/${o.s.sixes}`,`${r.s.fours}/${r.s.sixes}`,"none",o.s.fours+o.s.sixes*2,r.s.fours+r.s.sixes*2],["50s / 100s",`${o.s.fifties}/${o.s.hundreds}`,`${r.s.fifties}/${r.s.hundreds}`,"none",o.s.fifties+o.s.hundreds*2,r.s.fifties+r.s.hundreds*2],["Strike Rate",o.s.strikeRate||0,r.s.strikeRate||0,"high"],["Economy",o.s.economy||"—",r.s.economy||"—",o.s.economy>0&&r.s.economy>0?"low":"none",o.s.economy||0,r.s.economy||0],["Best Bowling",o.s.bestBowling||"—",r.s.bestBowling||"—","none"],["POTM Awards",o.potmCount,r.potmCount,"high"]].map(([f,m,y,b,S,w])=>{const k=Number(S!==void 0?S:m),$=Number(w!==void 0?w:y);let A=!1,C=!1;return b==="high"||b==="none"&&S!==void 0?k>$?A=!0:$>k&&(C=!0):b==="low"&&k>0&&$>0&&(k<$?A=!0:$<k&&(C=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${A?" is-leader":""}">${h(String(m))}</div>
          <div class="compareMetricLabel">${h(f)}</div>
          <div class="compareVal num${C?" is-leader":""}">${h(String(y))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${d(o.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${d(r.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${h(l.src)}" alt="${h(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            ${o.potmCount>0?Qn(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(M(o.p.name))}</strong>
            <span>${h(M(o.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${h(c.src)}" alt="${h(r.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${Y.logoPath}'">
            ${r.potmCount>0?Qn(r.potmCount,`${r.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(M(r.p.name))}</strong>
            <span>${h(M(r.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${p}</div>
    `};Xt({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:s(),onReady:o=>{const r=o.querySelector(".customSheetBody"),l=()=>{var c,d;(c=r.querySelector("#cmpSelectA"))==null||c.addEventListener("change",u=>{a=u.target.value,r.innerHTML=s(),l()}),(d=r.querySelector("#cmpSelectB"))==null||d.addEventListener("change",u=>{i=u.target.value,r.innerHTML=s(),l()})};l()}})}const hs="RDM_SCORER_UNDO_";function Mr(t){if(!t)return[];try{const e=localStorage.getItem(`${hs}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function ki(t,e){if(t)try{localStorage.setItem(`${hs}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${hs}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function $i(t){var n,a,i,s;const e=new Set;return g.players.forEach(o=>{o!=null&&o.name&&e.add(M(o.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(o=>{o!=null&&o.n&&e.add(o.n)}),(((a=t==null?void 0:t.bt)==null?void 0:a.O)||[]).forEach(o=>{o!=null&&o.n&&e.add(o.n)}),(((i=t==null?void 0:t.bw)==null?void 0:i.R)||[]).forEach(o=>{o!=null&&o.n&&e.add(o.n)}),(((s=t==null?void 0:t.bw)==null?void 0:s.O)||[]).forEach(o=>{o!=null&&o.n&&e.add(o.n)}),[...e].map(o=>`<option value="${h(o)}">`).join("")}function Ub(t,e=new Set){var s,o,r,l;const n=[],a=new Set([...e].map(c=>String(c).toLowerCase())),i=c=>{const d=String(c||"").trim();if(!d)return;const u=d.toLowerCase();a.has(u)||(a.add(u),n.push(d))};return g.players.forEach(c=>i(M((c==null?void 0:c.name)||""))),(((s=t==null?void 0:t.bt)==null?void 0:s.R)||[]).forEach(c=>i(c==null?void 0:c.n)),(((o=t==null?void 0:t.bt)==null?void 0:o.O)||[]).forEach(c=>i(c==null?void 0:c.n)),(((r=t==null?void 0:t.bw)==null?void 0:r.R)||[]).forEach(c=>i(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>i(c==null?void 0:c.n)),n.slice(0,14)}async function Hc(t,e){const n=pb(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${M(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),D("Scorecard summary copied to share!")}catch{D("Unable to copy scorecard")}}function Wc(t){const e=()=>g.matches.find(o=>o._docId===t),n=e();if(!n){D("Match not found");return}let a="strategy",i="ALL";const s=o=>{const l=Jt(o)==="LIVE",c=M(o.opponent||"Opponent"),d=kn(o),u=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),p=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),f=tb(o.partnerships||""),m=(S,w,k,$)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(w)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${S.map(A=>{var E;const C=A.b>0?(A.r/A.b*100).toFixed(1):"0.0",H=l&&((E=d.live)==null?void 0:E.str)&&A.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${h(A.n)}${H?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${h(A.out||"not out")}</div></td><td><strong>${A.r}</strong></td><td>${A.b}</td><td>${A.f4}</td><td>${A.f6}</td><td>${C}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${$} (Wd ${k.wd}, Nb ${k.nb}, B ${k.b}, Lb ${k.lb}${k.p?`, Pen ${k.p}`:""})</div>
        </div>
      `,y=(S,w)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(w)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${S.map(k=>{const $=k.b>0?(k.r/(k.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${h(k.n)}</strong></td><td>${se(k.b)}</td><td>${k.m}</td><td>${k.r}</td><td><strong>${k.w}</strong></td><td>${$}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let b="";if(a==="strategy"){const S=d.lastCompletedOver;b=`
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
              <small>${d.bowlerRow?`${se(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(Va).join("")}
            </div>
          `:""}
          ${S?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${S.o} · ${h(S.b)}): <strong>${S.r} run${S.r===1?"":"s"}</strong>, ${S.w} wkt · Score: <strong>${S.t}/${S.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${d.last6Runs} runs</strong> (${d.last6Wkts} wkt${d.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${d.last12Runs} runs</strong> · Wickets in hand: <strong>${d.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${o.date?`<div><strong>Schedule:</strong> ${h([o.date,o.time,o.venueName||o.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${o.tossWinner&&o.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${h(o.tossWinner)} opted to ${h(o.tossDecision||"bat")}</div>`:""}
          ${o.result?`<div><strong>Result:</strong> ${h(M(`${o.result}${o.margin?" · "+o.margin:""}`))}</div>`:""}
          ${o.potm?`<div><strong>Player of the Match:</strong> ${h(M(o.potm))}</div>`:""}
        </div>
      `}else if(a==="scorecard"){const S=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,w=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&w.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const k=w.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${w.map(C=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${C.w}${C.w===1?"st":C.w===2?"nd":C.w===3?"rd":"th"} wkt</strong> · ${h(C.b1)} &amp; ${h(C.b2)}${C.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${C.r} (${C.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",$=d.fow.R.length||d.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${d.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${h(d.fow.R.join(" · "))}</div>`:""}
          ${d.fow.O.length?`<div><strong>${h(c)}:</strong> ${h(d.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",A=S?"":`
        ${o.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(o.batting)}</pre></div>`:""}
        ${o.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(o.bowling)}</pre></div>`:""}
        ${f?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(f)}</pre></div>`:""}
        ${o.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(o.fow)}</pre></div>`:""}
      `;b=S?`${m(d.batters.R,"RDM",d.rSide.x,u)}${y(d.bowlers.O,c)}${m(d.batters.O,c,d.oSide.x,p)}${y(d.bowlers.R,"RDM")}${k}${$}`:A||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(a==="graphs")b=ub(d,c);else{const S=[...d.recentBalls].reverse().filter(k=>i==="BOUNDARY"?k.code==="4"||k.code==="6":i==="WICKET"?k.code.startsWith("W"):!0);b=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${i==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${i==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${i==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${S.length?`<div class="stackList">${S.map(k=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${Va(k.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${h(k.over)} · ${h(k.text||k.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${h(k.bowler||"")} to ${h(k.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${h(d.ourDisplay)}</span>
        <span>${h(c)}: ${h(d.oppDisplay)}</span>
      </div>
      <div class="filterRow filterRowAuto" style="margin-bottom:10px;">
        <button type="button" class="segTab ${a==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${a==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${a==="graphs"?"active":""}" data-live-sc-tab="graphs">Overs &amp; Stats</button>
        <button type="button" class="segTab ${a==="balls"?"active":""}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${b}
      <div class="liveActionBar" style="margin-top:12px;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${Jt(o)==="COMPLETED"||o.ourScore||o.oppScore?'<button type="button" class="btnSecondary btnSm" data-sheet-match-poster>Result Poster</button>':""}
        ${Lt()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};Xt({title:`RDM vs ${M(n.opponent||"Opponent")}`,subtitle:`${Jt(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:s(n),onReady:(o,r)=>{const l=o.querySelector(".customSheetBody"),c=()=>{var p,f,m;l.querySelectorAll("[data-live-sc-tab]").forEach(y=>{y.addEventListener("click",()=>{a=y.dataset.liveScTab||"strategy";const b=e();b&&(l.innerHTML=s(b),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(y=>{y.addEventListener("click",()=>{i=y.dataset.ballFilter||"ALL";const b=e();b&&(l.innerHTML=s(b),c())})}),(p=l.querySelector("[data-sheet-share-scorecard]"))==null||p.addEventListener("click",()=>{const y=e();y&&Hc(y,kn(y))}),(f=l.querySelector("[data-sheet-match-poster]"))==null||f.addEventListener("click",async()=>{const y=e();if(y)try{await Ns({match:y,liveState:la(y),brandLogo:Ct()})}catch{D("Unable to export match poster")}}),(m=l.querySelector("[data-sheet-open-scorer]"))==null||m.addEventListener("click",()=>{r(),ko(t)})};c();const d=()=>{if(!o.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const p=e();p&&(l.innerHTML=s(p),c())};window.addEventListener("rdm-matches-updated",d);const u=new MutationObserver(()=>{o.isConnected||(window.removeEventListener("rdm-matches-updated",d),u.disconnect())});u.observe(document.body,{childList:!0})}})}function ko(t=""){if(!Lt()){D("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",a=!1,i="",s="",o=!1;const r=()=>g.matches.find(p=>p._docId===e)||null,l=p=>la(p)||us(p),c=(p,f)=>{if(!p||!f)return;const m=Mr(p);m.push(JSON.stringify(f)),ki(p,m)},d=()=>{var y,b;const p=g.matches.filter(S=>Jt(S)!=="CANCELLED"),f=(y=g.players[0])!=null&&y.name?M(g.players[0].name):"Rehan Akhtar",m=(b=g.players[2])!=null&&b.name?M(g.players[2].name):"Saif Ali";return`
      <div class="scorerPanelBox">
        <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Start New Live Match (Quick Setup)</strong>
        <form id="liveQuickStartForm" class="formStack">
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
            <label class="fieldBlock"><span>Overs</span>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">
                ${[6,8,10,12,15,20].map(S=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;padding:2px 8px;" data-qs-overs="${S}">${S}</button>`).join("")}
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
          <datalist id="rdmScorerPlayers">${$i(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${p.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${p.slice(0,10).map(S=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${h(M(S.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${h(M(S.matchStatus||S.status||"Match"))} · ${h(S.ourScore||"0/0")} vs ${h(S.oppScore||"0/0")} · ${h(S.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${h(S._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},u=p=>{const f=l(p),m=kn(p),y=M(p.opponent||"Opponent"),b=Mr(e).length,S=$i(f),w=m.batKey,k=w==="R"?"O":"R",$=(f.bt[w]||[]).filter(_=>_.out==="retired hurt"||_.out==="not out"&&_.n!==f.str&&_.n!==f.nstr),A=(f.bw[k]||[]).map(_=>_.n).filter(_=>_&&_.toLowerCase()!==(f.bwl||"").toLowerCase()),C=new Set((f.bt[w]||[]).filter(_=>_.out&&_.out!=="not out"&&_.out!=="retired hurt").map(_=>_.n)),H=Ub(f,C),E=n!=="NONE"?`
      <div class="kdmModBanner">
        <div>
          <strong>${n==="WD"?"Wide Ball + Runs":n==="NB"?"No Ball + Runs":n==="B"?"Bye Runs":"Leg Bye Runs"}</strong>
          <span>Tap a run button below (${n==="WD"?"0 = 1wd":n==="NB"?"0 = 1nb, 4 = 5nb":"1–6 runs"})</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${n==="NB"?`<button type="button" class="btnSecondary btnSm" id="btnToggleNbBye" style="min-height:32px;font-size:0.72rem;${a?"border-color:var(--brand-blue);color:var(--brand-text);":""}">${a?"✓ Bye off NB":"Bat off NB"}</button>`:""}
          <button type="button" class="btnSecondary btnSm" id="btnClearExtraMod" style="min-height:32px;">✕ Normal</button>
        </div>
      </div>
    `:"",T=m.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${A.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${A.slice(0,6).map(_=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${h(_)}">${h(_)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",O=i==="STR"?`Edit / Change Striker (${f.str||"TBA"})`:i==="NSTR"?`Edit / Change Non-Striker (${f.nstr||"TBA"})`:i==="BWL"?`Edit / Change Bowler (${f.bwl||"TBA"})`:"",W=i?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${h(O)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${h(i==="STR"?f.str:i==="NSTR"?f.nstr:f.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${H.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${H.slice(0,8).map(_=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${h(_)}">${h(_)}</button>`).join("")}
          </div>
        `:""}
        <div class="liveActionBar" style="margin-top:0;">
          <button type="button" class="btnPrimary btnSm" id="btnEditSlotRename">Rename Current</button>
          <button type="button" class="btnSecondary btnSm" id="btnEditSlotReplace">Switch Player</button>
        </div>
      </div>
    `:"";return`
      <datalist id="rdmScorerPlayers">${S}</datalist>

      <div class="scorerPanelBox kdmScoreHero" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${f.inn} · ${f.bat==="RDM"?"RDM Batting":`${h(y)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${f.ov} Ov${f.tgt>0?` · Target ${f.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${h(m.ourDisplay)}</span>
          <span>${h(y)}: ${h(m.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${m.tone==="win"?"is-win":m.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${h(m.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${h(m.crrText)}${m.target>0?` · RRR ${h(m.rrrText)}`:""} · P'ship ${f.pt.r} (${f.pt.b}b)</div>
        </div>
        ${f.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${f.cor||0}r)</span>${f.co.map(Va).join("")}</div>`:""}
      </div>

      ${T}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${i==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${h(f.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${m.strikerRow?`${m.strikerRow.r} (${m.strikerRow.b}) · ${m.strikerRow.f4}×4 ${m.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${i==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${h(f.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${m.nonStrikerRow?`${m.nonStrikerRow.r} (${m.nonStrikerRow.b}) · ${m.nonStrikerRow.f4}×4 ${m.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${i==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${h(f.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${m.bowlerRow?`${se(m.bowlerRow.b)}-${m.bowlerRow.m}-${m.bowlerRow.r}-${m.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${W}
      ${E}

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
        <button type="button" class="scorerBtn is-extra" id="btnScrUndo" ${b?"":"disabled"}>↶ Undo (${b})</button>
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
            ${$.length?`<div class="kdmChipRow" style="margin-top:4px;">${$.map(_=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${h(_.n)}">${h(_.n)} (resume)</button>`).join("")}</div>`:""}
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
    `};Xt({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&r()?u(r()):d(),onReady:(p,f)=>{const m=p.querySelector(".customSheetBody"),y=()=>{const w=e?r():null;m.innerHTML=w?u(w):d(),S()},b=async(w,k={})=>{if(o||!e)return;const $=r();if($){o=!0;try{const A=xr($,w,k);await dr(e,A),Z(),y(),k.complete&&D("Match completed & synced live!")}catch(A){Gt(A)?xe(()=>y()):D((A==null?void 0:A.message)||"Unable to sync ball")}finally{o=!1}}},S=()=>{var A,C,H,E,T,O,W,_,F,tt,L,N,U,et,x,v,q,Q,J,X,st,B,j,nt,ot;const w=m.querySelector("#liveQuickStartForm");if(w){m.querySelectorAll("[data-qs-overs]").forEach(G=>{G.addEventListener("click",()=>{const K=m.querySelector("#qsOversInput");K&&(K.value=G.dataset.qsOvers)})});const I=()=>{var dt,yt;const G=(dt=m.querySelector("#qsTossWinner"))==null?void 0:dt.value,K=(yt=m.querySelector("#qsTossDecision"))==null?void 0:yt.value,at=m.querySelector("#qsBattingSide");at&&G&&K&&(at.value=G==="RDM"&&K==="BAT"||G==="OPP"&&K==="BOWL"?"RDM":"OPP")};(A=m.querySelector("#qsTossWinner"))==null||A.addEventListener("change",I),(C=m.querySelector("#qsTossDecision"))==null||C.addEventListener("change",I),w.addEventListener("submit",async G=>{if(G.preventDefault(),!o){o=!0;try{const K=new FormData(w),at=String(K.get("opponent")||"").trim(),dt=Math.max(1,Math.min(50,Number(K.get("overs"))||20)),yt=String(K.get("tossWinner")||"RDM"),z=String(K.get("tossDecision")||"BAT"),lt=String(K.get("battingSide")||"RDM"),ft=String(K.get("venueName")||"Mahuawan Ground").trim(),vt=String(K.get("striker")||"").trim(),ht=String(K.get("nonStriker")||"").trim(),R=String(K.get("bowler")||"").trim(),V={opponent:at,overs:dt,tossWinner:yt==="OPP"?"OPPONENT":"RDM",tossDecision:z==="BOWL"?"BOWLING":"BATTING",venueName:ft,venue:ft,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},rt=us(V,{battingSide:lt,oversLimit:dt,tossWinner:yt,tossDecision:z,striker:vt,nonStriker:ht,bowler:R}),mt={...V,...xr(V,rt)};e=await dr(null,mt),Z(),y(),D("Live match started!")}catch(K){Gt(K)?xe(()=>y()):D((K==null?void 0:K.message)||"Unable to start live match")}finally{o=!1}}})}m.querySelectorAll("[data-pick-live-match]").forEach(I=>{I.addEventListener("click",()=>{e=I.dataset.pickLiveMatch,y()})});const k=r();if(!k)return;m.querySelectorAll("[data-tap-edit-slot]").forEach(I=>{I.addEventListener("click",()=>{const G=I.dataset.tapEditSlot;i=i===G?"":G,y()})}),(H=m.querySelector("#btnCloseEditSlot"))==null||H.addEventListener("click",()=>{i="",y()}),m.querySelectorAll("[data-fill-edit-name]").forEach(I=>{I.addEventListener("click",()=>{const G=m.querySelector("#inpEditSlotName");G&&(G.value=I.dataset.fillEditName)})});const $=async I=>{var dt,yt;const G=(yt=(dt=m.querySelector("#inpEditSlotName"))==null?void 0:dt.value)==null?void 0:yt.trim();if(!G){D("Enter a player name");return}const K=l(k);c(e,K);const at=Pr(K,i,G,I);i="",await b(at),D(I==="RENAME"?"Player renamed":"Player switched")};(E=m.querySelector("#btnEditSlotRename"))==null||E.addEventListener("click",()=>$("RENAME")),(T=m.querySelector("#btnEditSlotReplace"))==null||T.addEventListener("click",()=>$("REPLACE")),m.querySelectorAll("[data-quick-next-bowler]").forEach(I=>{I.addEventListener("click",async()=>{const G=l(k);c(e,G),await b(Pr(G,"BWL",I.dataset.quickNextBowler,"REPLACE")),D(`Bowler: ${I.dataset.quickNextBowler}`)})}),(O=m.querySelector("#btnConfirmNextBowler"))==null||O.addEventListener("click",async()=>{var K,at;const I=(at=(K=m.querySelector("#inpNextBowlerPrompt"))==null?void 0:K.value)==null?void 0:at.trim();if(!I){D("Select next bowler");return}const G=l(k);c(e,G),await b(Pr(G,"BWL",I,"REPLACE"))}),m.querySelectorAll("[data-toggle-extra]").forEach(I=>{I.addEventListener("click",()=>{const G=I.dataset.toggleExtra;n=n===G?"NONE":G,n!=="NB"&&(a=!1),y()})}),(W=m.querySelector("#btnClearExtraMod"))==null||W.addEventListener("click",()=>{n="NONE",a=!1,y()}),(_=m.querySelector("#btnToggleNbBye"))==null||_.addEventListener("click",()=>{a=!a,y()}),m.querySelectorAll("[data-score-runs]").forEach(I=>{I.addEventListener("click",async()=>{const G=Number(I.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&G===0){D("Bye/Leg Bye needs at least 1 run");return}const K=l(k);c(e,K);const at=ba(K,{runs:G,extraType:n,nbBye:a});n="NONE",a=!1,await b(at)})}),(F=m.querySelector("[data-score-custom-5]"))==null||F.addEventListener("click",async()=>{const I=l(k);c(e,I);const G=ba(I,{runs:5,extraType:n,nbBye:a});n="NONE",a=!1,await b(G)}),(tt=m.querySelector("#btnScrSwapStrike"))==null||tt.addEventListener("click",async()=>{const I=l(k);c(e,I),await b(ab(I))}),(L=m.querySelector("#btnScrUndo"))==null||L.addEventListener("click",async()=>{const I=Mr(e),G=I.pop();G&&(ki(e,I),await b(JSON.parse(G)),D("Undid last action"))}),m.querySelectorAll("[data-close-subpanel]").forEach(I=>{I.addEventListener("click",()=>{s="",y()})}),(N=m.querySelector("#btnScrToggleWicket"))==null||N.addEventListener("click",()=>{s=s==="WICKET"?"":"WICKET",y()}),(U=m.querySelector("#scrDismissal"))==null||U.addEventListener("change",I=>{const G=m.querySelector("#scrOutBatterWrap");G&&(G.style.display=I.target.value==="run out"?"block":"none")}),m.querySelectorAll("[data-fill-next-batter]").forEach(I=>{I.addEventListener("click",()=>{const G=m.querySelector("#scrNextBatter");G&&(G.value=I.dataset.fillNextBatter)})}),(et=m.querySelector("#btnScrConfirmWicket"))==null||et.addEventListener("click",async()=>{var ft,vt,ht,R,V,rt,mt;const I=l(k),G=((ft=m.querySelector("#scrDismissal"))==null?void 0:ft.value)||"b",K=((vt=m.querySelector("#scrOutSide"))==null?void 0:vt.value)||"STR",at=((R=(ht=m.querySelector("#scrFielder"))==null?void 0:ht.value)==null?void 0:R.trim())||"",dt=Number((V=m.querySelector("#scrWicketRuns"))==null?void 0:V.value)||0,yt=((mt=(rt=m.querySelector("#scrNextBatter"))==null?void 0:rt.value)==null?void 0:mt.trim())||"";c(e,I),s="";const z=n;n="NONE",a=!1;const lt=ba(I,{runs:dt,extraType:z,isWicket:!0,dismissal:G,fielder:at,outSide:K,nextBatter:yt});await b(lt)}),(x=m.querySelector("#btnScrRetireToggle"))==null||x.addEventListener("click",()=>{s=s==="RETIRE"?"":"RETIRE",y()}),(v=m.querySelector("#btnScrConfirmRetire"))==null||v.addEventListener("click",async()=>{var at,dt,yt;const I=l(k),G=((at=m.querySelector("#scrRetireWho"))==null?void 0:at.value)||"STR",K=((yt=(dt=m.querySelector("#scrRetireNext"))==null?void 0:dt.value)==null?void 0:yt.trim())||"";c(e,I),s="",await b(rb(I,{who:G,nextBatter:K}))}),(q=m.querySelector("#btnScrPenaltyToggle"))==null||q.addEventListener("click",()=>{s=s==="PENALTY"?"":"PENALTY",y()}),(Q=m.querySelector("#btnScrConfirmPenalty"))==null||Q.addEventListener("click",async()=>{var at,dt,yt;const I=l(k),G=Math.max(1,Number((at=m.querySelector("#scrPenaltyRuns"))==null?void 0:at.value)||5),K=((yt=(dt=m.querySelector("#scrPenaltyNote"))==null?void 0:dt.value)==null?void 0:yt.trim())||"";c(e,I),s="",await b(ba(I,{runs:G,extraType:"PEN",commentary:K?`Penalty +${G} (${K})`:""}))}),(J=m.querySelector("#btnScrSwitchInnings"))==null||J.addEventListener("click",()=>{s=s==="INNINGS"?"":"INNINGS",y()}),(X=m.querySelector("#btnScrConfirmInnings"))==null||X.addEventListener("click",async()=>{var K,at,dt,yt,z,lt;const I=l(k);c(e,I),s="";const G=ob(I,{striker:((at=(K=m.querySelector("#scrInnStriker"))==null?void 0:K.value)==null?void 0:at.trim())||"",nonStriker:((yt=(dt=m.querySelector("#scrInnNonStriker"))==null?void 0:dt.value)==null?void 0:yt.trim())||"",bowler:((lt=(z=m.querySelector("#scrInnBowler"))==null?void 0:z.value)==null?void 0:lt.trim())||""});await b(G),D("2nd Innings started")}),(st=m.querySelector("#btnScrFinishToggle"))==null||st.addEventListener("click",()=>{s=s==="FINISH"?"":"FINISH",y()}),(B=m.querySelector("#btnScrFinishPoster"))==null||B.addEventListener("click",async()=>{try{await Ns({match:k,liveState:l(k),brandLogo:Ct()})}catch{D("Unable to export match poster")}}),(j=m.querySelector("#btnScrConfirmFinish"))==null||j.addEventListener("click",async()=>{var z,lt,ft,vt;const I=l(k),G=((z=m.querySelector("#scrFinishResult"))==null?void 0:z.value)||"",K=((ft=(lt=m.querySelector("#scrFinishPotm"))==null?void 0:lt.value)==null?void 0:ft.trim())||"",at=!!((vt=m.querySelector("#scrFinishAutoSync"))!=null&&vt.checked);let dt=!!k.statsSynced;try{!dt&&localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"&&(dt=!0)}catch{}s="";const yt=xr(k,I,{complete:!0,result:G,potm:K});at&&!dt&&(yt.statsSynced=!0,yt.note=k.note||"");try{if(await dr(e,yt),at&&!dt){const ht=Zm({match:k,liveState:I,players:g.players,stats:g.stats});for(const R of ht)await Tt("PlayerStats",R.playerId,R.payload);try{localStorage.setItem(`rdm_apk_stats_synced_${e}`,"1")}catch{}ht.length?D(`Match finished · ${ht.length} player stats synced!`):D("Match completed & synced live!")}else D("Match completed & synced live!");Z(),f()}catch(ht){Gt(ht)?xe(()=>y()):D((ht==null?void 0:ht.message)||"Unable to finish match")}}),(nt=m.querySelector("#btnScrShare"))==null||nt.addEventListener("click",()=>{Hc(k,kn(k))}),(ot=m.querySelector("#btnScrViewPublic"))==null||ot.addEventListener("click",()=>{f(),Wc(e)})};S()}})}async function Vc(t){const e=Et(),n=e?await xd():!0;Ru({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>Ss(),onSubscribeProgress:a=>Ed(a),onDownload:async()=>e?await Cd(t.apkUrl||Ha()):(Bi(t.apkUrl||Ha()),D(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function Ln(t=!1){const e=Vn();if(!e.hasUpdate)return t&&D(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await qd({checkResult:e,forcePrompt:t,onPrompt:a=>Vc(a)});return!!(n!=null&&n.prompted)}function qb(){if(Lc())return;const t=Date.now();if(t-P.lastBackPressAt<2e3){Pd();return}P.lastBackPressAt=t,D("Press back again to exit RDM Official")}function Hb(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:650)}async function Wb(){Tn(P.theme),Au(s=>{const o=(g.players||[]).find(r=>String((r==null?void 0:r.id)||"")===String(s||"").trim());return o!=null&&o.image?na(o.image):""}),Cu(),Hb(),requestAnimationFrame(()=>ca());try{const s=new URLSearchParams(window.location.search).get("key")||"";if(s.trim()){const o=await Yc(s);(o==null?void 0:o.role)==="admin"?(P.portalMode="admin",P.screen="portalAuth"):(o==null?void 0:o.role)==="player"&&o.playerId&&(P.portalMode="player",P.portalPlayerId=o.playerId,P.screen="playerPortal")}}catch{}const t=vo();pt.length=0,t.screen==="public"&&(t.publicTab||"home")!=="home"?pt.push({...t,screen:"public",publicTab:"home",detailPlayerId:null},t):pt.push(t);try{window.history.replaceState({rdmIdx:pt.length-1},"",ae(t))}catch{}window.addEventListener("popstate",()=>{if(ke()){Zi();try{window.history.pushState({rdmIdx:pt.length-1},"",ae(pt[pt.length-1]))}catch{}return}if(P.drawerOpen){me(!1);try{window.history.pushState({rdmIdx:pt.length-1},"",ae(pt[pt.length-1]))}catch{}return}pt.length>1&&(pt.pop(),qa(pt[pt.length-1]))}),await Ad(qb),Nd().then(s=>{P.biometricAvailable=!!s}).catch(()=>{}),window.addEventListener("rdm-pwa-ready",()=>{P.screen==="subpage"&&P.morePage==="download"&&Z()}),await Ut();const e=async()=>{try{if(await Oi(),!Ku())return;if((await On()).allRuntimeGranted){Cn();return}if(Et()){Cn(),await Rr();return}setTimeout(async()=>{if(ke())return;const o=await On();if(o.notifications){Cn();return}Cn(),nl({perms:o,alerts:ra(),isNative:Et(),onAllowAll:async()=>await Rr(),onOpenAppSettings:()=>Di(),onOpenInstallSettings:()=>Ss(),onMarkAllRead:()=>{hl(),n()},onClearAlerts:()=>{ml(),n()},onOpenAlertTarget:r=>wt(r)})},1800)}catch{}};function n(){const s=document.getElementById("btnOpenAlerts");if(!s)return;const o=fl();let r=s.querySelector(".topAlertDot");o>0&&!r?(r=document.createElement("span"),r.className="topAlertDot",r.setAttribute("aria-hidden","true"),s.appendChild(r)):o===0&&r&&r.remove()}window.addEventListener("rdm-alerts-updated",n);let a=Date.now(),i=!1;ua(g).catch(()=>{}),e(),Fr().then(s=>{var o;(o=s==null?void 0:s.otaResult)!=null&&o.updated&&D(`Updated silently to v${s.otaResult.otaVersion||""}`),Ln(!1)}).catch(()=>{}),_d(()=>{Ut().then(()=>{ua(g).catch(()=>{}),ke()?i=!0:Z()}).catch(()=>{});const s=Date.now();s-a<3e4||(a=s,Fr().then(()=>{Ln(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{Aa().catch(()=>{}),Ut().then(()=>{ua(g).catch(()=>{}),ke()?i=!0:Z()}).catch(()=>{})}),window.addEventListener("offline",()=>{ke()||Z()}),window.addEventListener("rdm-sync-queue-changed",()=>{ke()||Z()}),window.addEventListener("rdm-overlay-closed",()=>{i&&!ke()&&(i=!1,Z(),Ln(!1))}),lu(()=>{ua(g).catch(()=>{});const s=document.activeElement,o=s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT");!ke()&&!o?(i=!1,Z(),Ln(!1)):i=!0}),mu(({role:s,playerId:o,verified:r})=>{if(r&&s==="player"&&o&&(P.portalPlayerId=o,P.screen==="playerAuth")){P.portalMode="player",wt({screen:"playerPortal"},{replace:!0}),ca();return}P.portalMode==="admin"?r&&s==="admin"?wt({screen:"admin",adminTab:"overview"},{replace:!0}):wt({screen:"portalAuth"},{replace:!0}):P.screen==="portalAuth"&&r&&s==="admin"?wt({screen:"admin",adminTab:"overview"},{replace:!0}):P.screen==="admin"&&!(r&&s==="admin")?wt({screen:"portalAuth"},{replace:!0}):P.screen==="playerPortal"&&!Xe(P.portalPlayerId||Me())?wt({screen:"playerAuth",playerAuthSelectedId:P.portalPlayerId||Me()||"RDM001"},{replace:!0}):Z(),ca()}),setTimeout(()=>ca(),1200)}Wb();export{gs as W};
