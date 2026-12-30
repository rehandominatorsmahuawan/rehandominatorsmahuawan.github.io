(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const ed=[{top:"7%",left:"10%",size:13,color:"#F59E0B",delay:"0s"},{top:"14%",right:"9%",size:12,color:"#7C3AED",delay:"0.8s"},{top:"26%",left:"5%",size:10,color:"#E11D48",delay:"1.6s"},{top:"35%",right:"5%",size:11,color:"#0D9488",delay:"1.1s"},{top:"46%",left:"6%",size:12,color:"#2563EB",delay:"0.4s"},{top:"57%",right:"7%",size:13,color:"#E11D48",delay:"0.5s"},{top:"69%",left:"9%",size:11,color:"#F59E0B",delay:"1.9s"},{top:"81%",right:"11%",size:12,color:"#0D9488",delay:"1.3s"},{top:"90%",left:"16%",size:10,color:"#7C3AED",delay:"0.9s"}],nd=[{top:"5%",left:"34%",size:5,color:"#2563EB"},{top:"11%",left:"72%",size:5,color:"#F59E0B"},{top:"22%",right:"16%",size:4,color:"#0D9488"},{top:"31%",right:"8%",size:5,color:"#E11D48"},{top:"42%",left:"4%",size:5,color:"#0D9488"},{top:"52%",left:"18%",size:4,color:"#7C3AED"},{top:"63%",right:"5%",size:5,color:"#2563EB"},{top:"74%",left:"5%",size:5,color:"#D97706"},{top:"84%",right:"22%",size:4,color:"#E11D48"},{top:"93%",right:"34%",size:5,color:"#0284C7"}],rd=[{top:"20%",left:"2.5%",color:"#7C3AED",svg:'<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="1.6"/>',cls:"rdmFloatMid"},{top:"49%",right:"2.5%",color:"#0D9488",svg:'<polygon points="12,3 22,20 2,20" fill="none" stroke="currentColor" stroke-width="1.6"/>',cls:"rdmFloatSlow"},{top:"76%",left:"3%",color:"#F59E0B",svg:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/>',cls:"rdmFloatMid"}];function ha(t){return`top:${t.top};${t.left?`left:${t.left};`:""}${t.right?`right:${t.right};`:""}`}function ad(){let t=document.getElementById("rdmApkDeskDecor");if(t&&t.dataset.v==="5")return;t&&t.remove(),t=document.createElement("div"),t.id="rdmApkDeskDecor",t.dataset.v="5",t.className="rdmApkDeskDecor",t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;";const e=ed.map(o=>`<svg viewBox="0 0 24 24" class="rdmApkSparkle rdmTwinkle" style="position:absolute;${ha(o)}width:${o.size}px;height:${o.size}px;color:${o.color};animation-delay:${o.delay};pointer-events:none;"><path fill="currentColor" d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z"/></svg>`).join(""),n=nd.map(o=>`<span class="rdmApkDot" style="position:absolute;${ha(o)}width:${o.size}px;height:${o.size}px;border-radius:9999px;background:${o.color};pointer-events:none;"></span>`).join(""),r=rd.map(o=>`<svg viewBox="0 0 24 24" class="rdmApkShape ${o.cls}" style="position:absolute;${ha(o)}width:17px;height:17px;color:${o.color};pointer-events:none;">${o.svg}</svg>`).join("");t.innerHTML=`
    <div class="rdmApkDeskGrid" style="position:absolute;inset:0;pointer-events:none;"></div>
    <div class="rdmApkBlueprintGrid" style="position:absolute;inset:0;pointer-events:none;"></div>
    <div class="rdmApkFloodBeam is-left" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkFloodBeam is-right" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-blue rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-teal rdmFloatMid" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-violet rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-amber rdmFloatMid" style="position:absolute;pointer-events:none;"></div>
    <div class="rdmApkOrb is-rose rdmFloatSlow" style="position:absolute;pointer-events:none;"></div>

    <!-- Corner spinning constellation orbits -->
    <svg viewBox="0 0 180 180" class="rdmApkSvgOrbitTL rdmSpinSlow" style="position:absolute;top:-54px;left:-54px;width:190px;height:190px;pointer-events:none;">
      <circle cx="90" cy="90" r="78" fill="none" stroke="#2563EB" stroke-width="1.3" stroke-dasharray="7 9"/>
      <circle cx="90" cy="90" r="54" fill="none" stroke="#7C3AED" stroke-width="1.05" stroke-dasharray="4 7"/>
      <circle cx="90" cy="90" r="32" fill="none" stroke="#0D9488" stroke-width="0.95" stroke-dasharray="2 5"/>
      <circle cx="168" cy="90" r="4" fill="#2563EB"/>
      <circle cx="90" cy="36" r="3.4" fill="#F59E0B"/>
      <circle cx="36" cy="90" r="3" fill="#E11D48"/>
    </svg>
    <svg viewBox="0 0 180 180" class="rdmApkSvgOrbitBR rdmSpinSlow" style="position:absolute;bottom:-58px;right:-58px;width:205px;height:205px;pointer-events:none;">
      <circle cx="90" cy="90" r="78" fill="none" stroke="#4F46E5" stroke-width="1.3" stroke-dasharray="6 8"/>
      <circle cx="90" cy="90" r="54" fill="none" stroke="#0D9488" stroke-width="1.05" stroke-dasharray="3 6"/>
      <circle cx="168" cy="90" r="4" fill="#F59E0B"/>
      <circle cx="12" cy="90" r="3.4" fill="#E11D48"/>
      <circle cx="90" cy="12" r="3.4" fill="#2563EB"/>
    </svg>

    <!-- Subtle cricket seam & oval edge watermarks -->
    <svg viewBox="0 0 160 300" class="rdmApkCricketArc rdmApkCricketArcL rdmFloatSlow" style="position:absolute;top:24%;left:-68px;width:160px;height:300px;pointer-events:none;">
      <ellipse cx="52" cy="150" rx="84" ry="128" fill="none" stroke="#2563EB" stroke-width="1.3"/>
      <ellipse cx="52" cy="150" rx="60" ry="96" fill="none" stroke="#0D9488" stroke-width="1.1" stroke-dasharray="6 7"/>
      <path d="M22 48 C82 110, 82 190, 22 252" fill="none" stroke="#E11D48" stroke-width="1.2" stroke-dasharray="4 5"/>
      <circle cx="112" cy="150" r="3.5" fill="#F59E0B"/>
    </svg>
    <svg viewBox="0 0 160 300" class="rdmApkCricketArc rdmApkCricketArcR rdmFloatMid" style="position:absolute;top:40%;right:-68px;width:160px;height:300px;pointer-events:none;">
      <ellipse cx="108" cy="150" rx="84" ry="128" fill="none" stroke="#7C3AED" stroke-width="1.3"/>
      <ellipse cx="108" cy="150" rx="60" ry="96" fill="none" stroke="#2563EB" stroke-width="1.1" stroke-dasharray="5 7"/>
      <path d="M138 48 C78 110, 78 190, 138 252" fill="none" stroke="#D97706" stroke-width="1.2" stroke-dasharray="4 5"/>
      <circle cx="48" cy="150" r="3.5" fill="#0D9488"/>
    </svg>

    <!-- Flowing multi-hue silk wave across lower APK canvas -->
    <svg viewBox="0 0 600 220" preserveAspectRatio="none" class="rdmApkSilkWave" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:26vh;min-height:170px;pointer-events:none;">
      <defs>
        <linearGradient id="rdmApkWaveFill1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.18"/>
          <stop offset="40%" stop-color="#0D9488" stop-opacity="0.16"/>
          <stop offset="75%" stop-color="#7C3AED" stop-opacity="0.17"/>
          <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.14"/>
        </linearGradient>
        <linearGradient id="rdmApkWaveFill2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.12"/>
          <stop offset="55%" stop-color="#2563EB" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#E11D48" stop-opacity="0.12"/>
        </linearGradient>
        <linearGradient id="rdmApkWaveLine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2563EB" stop-opacity="0.44"/>
          <stop offset="38%" stop-color="#0D9488" stop-opacity="0.40"/>
          <stop offset="72%" stop-color="#7C3AED" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#F59E0B" stop-opacity="0.40"/>
        </linearGradient>
      </defs>
      <path d="M0,122 C110,72 220,162 340,108 C450,58 530,148 600,92 L600,220 L0,220 Z" fill="url(#rdmApkWaveFill1)"/>
      <path d="M0,152 C140,102 260,188 400,138 C495,104 555,165 600,128 L600,220 L0,220 Z" fill="url(#rdmApkWaveFill2)"/>
      <path d="M0,122 C110,72 220,162 340,108 C450,58 530,148 600,92" fill="none" stroke="url(#rdmApkWaveLine)" stroke-width="1.5"/>
      <path d="M0,98 C125,148 250,56 385,112 C480,152 545,76 600,108" fill="none" stroke="url(#rdmApkWaveLine)" stroke-width="1.1" stroke-dasharray="5 7" opacity="0.72"/>
    </svg>

    <!-- Mobile constellation connector web -->
    <svg viewBox="0 0 420 520" preserveAspectRatio="xMidYMin slice" class="rdmApkConstellationWeb" style="position:absolute;top:0;left:0;right:0;width:100%;height:72vh;pointer-events:none;">
      <g fill="none" stroke-width="1" stroke-dasharray="4 6">
        <polyline points="24,110 112,68 232,126 336,78 402,138" stroke="#2563EB" stroke-opacity="0.34"/>
        <polyline points="30,300 132,248 268,318 392,262" stroke="#7C3AED" stroke-opacity="0.30"/>
        <line x1="112" y1="68" x2="132" y2="248" stroke="#0D9488" stroke-opacity="0.24"/>
        <line x1="232" y1="126" x2="268" y2="318" stroke="#D97706" stroke-opacity="0.22"/>
      </g>
      <circle cx="24" cy="110" r="2.8" fill="#2563EB"/>
      <circle cx="112" cy="68" r="3.4" fill="#F59E0B"/>
      <circle cx="232" cy="126" r="2.8" fill="#0D9488"/>
      <circle cx="336" cy="78" r="3.4" fill="#E11D48"/>
      <circle cx="132" cy="248" r="3" fill="#7C3AED"/>
      <circle cx="268" cy="318" r="3.2" fill="#F59E0B"/>
      <circle cx="392" cy="262" r="2.8" fill="#0D9488"/>
    </svg>

    <!-- Soft floating stadium bokeh halos -->
    <span class="rdmApkBokehHalo is-a rdmFloatSlow" style="position:absolute;top:16%;left:7%;width:42px;height:42px;border-radius:9999px;pointer-events:none;"></span>
    <span class="rdmApkBokehHalo is-b rdmFloatMid" style="position:absolute;top:36%;right:6%;width:36px;height:36px;border-radius:9999px;pointer-events:none;"></span>
    <span class="rdmApkBokehHalo is-c rdmFloatSlow" style="position:absolute;bottom:24%;left:11%;width:46px;height:46px;border-radius:9999px;pointer-events:none;"></span>

    ${r}
    ${e}
    ${n}
  `,document.body.insertBefore(t,document.body.firstChild)}const Ro=["#2563EB","#0D9488","#D97706","#7C3AED"];function sd(){return`<svg aria-hidden="true" class="rdmApkBannerCollage" viewBox="0 0 480 160" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.24;">
    <g fill="none" stroke="white" stroke-width="1.15">
      <polygon points="36,20 56,32 56,56 36,68 16,56 16,32" stroke-opacity="0.34"/>
      <path d="M68,132 Q132,76 196,132 T324,132 T452,132" stroke="#99F6E4" stroke-opacity="0.46"/>
      <circle cx="408" cy="78" r="50" stroke-dasharray="5 6"/>
      <circle cx="408" cy="78" r="30" stroke-opacity="0.6"/>
      <ellipse cx="408" cy="78" rx="70" ry="20" transform="rotate(-18 408 78)" stroke-opacity="0.54"/>
      <ellipse cx="408" cy="78" rx="70" ry="20" transform="rotate(24 408 78)" stroke-opacity="0.38"/>
      <circle cx="448" cy="118" r="3.4" fill="#FDE68A" stroke="none"/>
      <circle cx="342" cy="36" r="2.8" fill="#99F6E4" stroke="none"/>
    </g>
    <path fill="#FDE68A" fill-opacity="0.88" d="M276 48l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <path fill="white" fill-opacity="0.84" d="M446 22l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z"/>
  </svg>`}function Lo(){document.querySelectorAll(".heroBannerCard, .apkPosterBanner").forEach(t=>{t.dataset.rdmBannerDecor!=="3"&&(t.querySelectorAll(".rdmApkBannerHairline,.rdmApkBannerCollage").forEach(e=>e.remove()),t.dataset.rdmBannerDecor="3",t.insertAdjacentHTML("afterbegin",`<span class="rdmApkBannerHairline" aria-hidden="true" style="position:absolute;top:0;left:20px;right:20px;height:1.5px;pointer-events:none;z-index:2;"></span>${sd()}`))}),document.querySelectorAll(".kpiStripGrid > .kpiCardBtn").forEach((t,e)=>{if(t.dataset.rdmKpiDecor==="3")return;t.querySelectorAll(".rdmApkKpiHairline,.rdmApkKpiRingBg,.rdmApkMiniRing").forEach(r=>r.remove()),t.dataset.rdmKpiDecor="3";const n=Ro[e%Ro.length];t.style.setProperty("--kpi-hex",n),t.insertAdjacentHTML("beforeend",`
      <span class="rdmApkKpiHairline" aria-hidden="true" style="position:absolute;top:0;left:12px;right:12px;height:2.5px;pointer-events:none;"></span>
      <svg viewBox="0 0 90 90" class="rdmApkKpiRingBg" aria-hidden="true" style="position:absolute;right:-16px;bottom:-16px;width:74px;height:74px;opacity:0.13;pointer-events:none;">
        <circle cx="58" cy="58" r="28" fill="none" stroke="${n}" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="58" cy="58" r="16" fill="none" stroke="${n}" stroke-width="1.4"/>
        <circle cx="58" cy="58" r="4.5" fill="${n}"/>
      </svg>
    `)}),document.querySelectorAll(".rdmApkSparkDivider").forEach(t=>t.remove())}function od(){ad(),Lo();const t=document.getElementById("appViewport")||document.getElementById("rdmAppRoot");if(t&&typeof MutationObserver=="function"){let e=0;new MutationObserver(()=>{clearTimeout(e),e=setTimeout(Lo,50)}).observe(t,{childList:!0,subtree:!0})}}const Ct={versionName:"1.3.1",versionCode:6},Ii="https://rehandominatorsmahuawan.github.io/metadata.json",id="https://rehandominatorsmahuawan.github.io/version.json",ld="https://rehandominatorsmahuawan.github.io/ota/manifest.json",cd=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],No={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Oi(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(No,n)?No[n]:e}function Da(t="0.0.0",e="0.0.0"){const n=i=>String(i||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),o=n(e),a=Math.max(r.length,o.length,3);for(let i=0;i<a;i++){const s=r[i]||0,l=o[i]||0;if(s<l)return-1;if(s>l)return 1}return 0}const J={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:Ct.versionName,metadataUrl:Ii,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png?v=38000",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},ie={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Ia={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},Pe=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=Ia[t[0]])==null?void 0:n.nick)||"",bio:((r=Ia[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),ar=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],sr=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function _(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,o=>n[o]||o);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(a,i,s,l)=>{var u;const c=((u=l.slice(s).match(/^[a-z]+/i))==null?void 0:u[0])||"";return s>0&&l[s-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):i.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,a=>a.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function m(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function te(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function hn(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function or(t,e=""){const n=String(t||"").trim();return hn(n)?e&&!hn(e)?e:J.logoPath:n}const $s=[{id:"royal",label:"Daylight Sapphire",desc:"Light · Crisp Porcelain & Sapphire",dark:!1,statusBg:"#F4F7FC",swatches:["#F4F7FC","#FFFFFF","#2563EB"]},{id:"emerald",label:"Heritage Emerald",desc:"Light · Ivory Canvas, Emerald & Gold",dark:!1,statusBg:"#F6FAF7",swatches:["#F6FAF7","#FFFFFF","#047857"]},{id:"midnight",label:"Midnight Slate",desc:"Dark · Deep Navy & Floodlight Blue",dark:!0,statusBg:"#080D19",swatches:["#080D19","#111A2E","#60A5FA"]},{id:"crimson",label:"Crimson Pitch",desc:"Dark · Team Obsidian, Crimson & Gold",dark:!0,statusBg:"#0F0A0E",swatches:["#0F0A0E","#1B1218","#F43F5E"]}],dd=new Set(["dark","floodlight","obsidian","midnight","turf-night","amethyst","arctic-dark","graphite","carbon","night"]),ud=new Map($s.map(t=>[t.id,t]));function As(t){const e=String(t||"").trim().toLowerCase();return e==="emerald"||e==="gold"||e==="jade"?"emerald":e==="crimson"||e==="crimson-night"||e==="rose"||e==="ember"?"crimson":dd.has(e)?"midnight":"royal"}function Ps(t){return ud.get(As(t))||$s[0]}async function pd(){return null}const Un=new Uint8Array(512),Oa=new Uint8Array(256);(()=>{let t=1;for(let e=0;e<255;e++)Un[e]=t,Oa[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)Un[e]=Un[e-255]})();function Fi(t,e){return t===0||e===0?0:Un[Oa[t]+Oa[e]]}function hd(t){let e=[1];for(let n=0;n<t;n++){const r=new Array(e.length+1).fill(0),o=Un[n];for(let a=0;a<e.length;a++)r[a]^=e[a],r[a+1]^=Fi(e[a],o);e=r}return e}function md(t,e){const n=hd(e),r=new Uint8Array(t.length+e);r.set(t,0);for(let o=0;o<t.length;o++){const a=r[o];if(a!==0)for(let i=0;i<n.length;i++)r[o+i]^=Fi(n[i],a)}return r.slice(t.length)}const Ui={1:{size:21,cap:17,total:26,ec:7,blocks:1,align:[]},2:{size:25,cap:32,total:44,ec:10,blocks:1,align:[6,18]},3:{size:29,cap:53,total:70,ec:15,blocks:1,align:[6,22]},4:{size:33,cap:78,total:100,ec:20,blocks:1,align:[6,26]},5:{size:37,cap:106,total:134,ec:26,blocks:1,align:[6,30]},6:{size:41,cap:134,total:172,ec:18,blocks:2,align:[6,34]}};function fd(t){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(t));const e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n)&255);return e}function gd(t){for(let e=1;e<=6;e++)if(t<=Ui[e].cap)return e;return 6}function bd(t,e){const n=e.total-e.ec*e.blocks,r=Math.min(t.length,e.cap),o=[],a=(h,f)=>{for(let b=f-1;b>=0;b--)o.push(h>>b&1)};a(4,4),a(r,8);for(let h=0;h<r;h++)a(t[h],8);const i=n*8-o.length;for(let h=0;h<Math.min(4,Math.max(0,i));h++)o.push(0);for(;o.length%8!==0;)o.push(0);const s=[];for(let h=0;h<o.length;h+=8){let f=0;for(let b=0;b<8;b++)f=f<<1|o[h+b];s.push(f)}let l=0;for(;s.length<n;)s.push(l%2===0?236:17),l++;const c=Math.floor(n/e.blocks),u=[],p=[];for(let h=0;h<e.blocks;h++){const f=new Uint8Array(s.slice(h*c,(h+1)*c));u.push(f),p.push(md(f,e.ec))}const d=[];for(let h=0;h<c;h++)for(let f=0;f<e.blocks;f++)d.push(u[f][h]);for(let h=0;h<e.ec;h++)for(let f=0;f<e.blocks;f++)d.push(p[f][h]);return d}function yd(t){const e=8|t&7;let n=e<<10;const r=1335;for(let o=14;o>=10;o--)n>>o&1&&(n^=r<<o-10);return(e<<10|n)^21522}function vd(t){const e=t.size,n=Array.from({length:e},()=>new Int8Array(e).fill(-1)),r=Array.from({length:e},()=>new Uint8Array(e)),o=(s,l,c)=>{s<0||s>=e||l<0||l>=e||(n[s][l]=c?1:0,r[s][l]=1)},a=(s,l)=>{for(let c=-1;c<=7;c++)for(let u=-1;u<=7;u++){const p=s+c,d=l+u;if(p<0||p>=e||d<0||d>=e)continue;const h=c===0||c===6||u===0||u===6,f=c>=2&&c<=4&&u>=2&&u<=4,b=c>=0&&c<=6&&u>=0&&u<=6;o(p,d,b&&(h||f)?1:0)}};a(0,0),a(0,e-7),a(e-7,0);for(let s=8;s<e-8;s++){const l=s%2===0?1:0;r[6][s]||o(6,s,l),r[s][6]||o(s,6,l)}const i=t.align;for(const s of i)for(const l of i)if(!(s===6&&l===6||s===6&&l===e-7||s===e-7&&l===6))for(let c=-2;c<=2;c++)for(let u=-2;u<=2;u++){const p=Math.max(Math.abs(c),Math.abs(u))===2||c===0&&u===0;o(s+c,l+u,p?1:0)}o(e-8,8,1);for(let s=0;s<9;s++)r[8][s]||(r[8][s]=1),r[s][8]||(r[s][8]=1);for(let s=0;s<8;s++)r[8][e-1-s]=1,s<7&&(r[e-1-s][8]=1);return{n:e,grid:n,reserved:r}}function Sd(t,e,n){const r=t.n,o=t.grid.map(d=>Int8Array.from(d)),a=t.reserved;let i=0;const s=e.length*8,l=(d,h)=>{switch(n){case 0:return(d+h)%2===0;case 1:return d%2===0;case 2:return h%3===0;case 3:return(d+h)%3===0;case 4:return(Math.floor(d/2)+Math.floor(h/3))%2===0;case 5:return d*h%2+d*h%3===0;case 6:return(d*h%2+d*h%3)%2===0;default:return((d+h)%2+d*h%3)%2===0}};let c=!0;for(let d=r-1;d>0;d-=2){d===6&&d--;for(let h=0;h<r;h++){const f=c?r-1-h:h;for(let b=0;b<2;b++){const g=d-b;if(a[f][g])continue;let S=0;i<s&&(S=e[i>>3]>>7-(i&7)&1,i++),o[f][g]=l(f,g)?S^1:S}}c=!c}const u=yd(n),p=d=>u>>d&1;for(let d=0;d<=5;d++)o[8][d]=p(14-d);o[8][7]=p(8),o[8][8]=p(7),o[7][8]=p(6);for(let d=0;d<=5;d++)o[5-d][8]=p(d);for(let d=0;d<=7;d++)o[8][r-1-d]=p(d);for(let d=0;d<=6;d++)o[r-1-d][8]=p(14-d);return o}function wd(t){const e=t.length;let n=0;for(let r=0;r<e;r++){let o=1;for(let a=1;a<e;a++)t[r][a]===t[r][a-1]?o++:(o>=5&&(n+=3+(o-5)),o=1);o>=5&&(n+=3+(o-5))}for(let r=0;r<e;r++){let o=1;for(let a=1;a<e;a++)t[a][r]===t[a-1][r]?o++:(o>=5&&(n+=3+(o-5)),o=1);o>=5&&(n+=3+(o-5))}for(let r=0;r<e-1;r++)for(let o=0;o<e-1;o++){const a=t[r][o];a===t[r][o+1]&&a===t[r+1][o]&&a===t[r+1][o+1]&&(n+=3)}return n}function qi(t){const e=fd(String(t||"https://rehandominatorsmahuawan.github.io/")),n=gd(e.length),r=Ui[n],o=bd(e,r),a=vd(r);let i=null,s=1/0;for(let l=0;l<8;l++){const c=Sd(a,o,l),u=wd(c);u<s&&(s=u,i=c)}return i}function Qr(t,e,n,r,o,a={}){const i=qi(e),s=i.length,l=a.quietModules??2,c=s+l*2,u=o/c,p=a.fg||"#0F172A",d=a.bg||"#FFFFFF";t.save(),t.fillStyle=d,t.fillRect(n,r,o,o),t.fillStyle=p;for(let h=0;h<s;h++)for(let f=0;f<s;f++)if(i[h][f]===1){const b=n+(f+l)*u,g=r+(h+l)*u;t.fillRect(b,g,Math.ceil(u*1.02),Math.ceil(u*1.02))}t.restore()}function Hi(t,e=112,n={}){const r=qi(t),o=r.length,a=n.quietModules??2,i=o+a*2,s=n.fg||"#0F172A",l=n.bg||"#FFFFFF";let c="";for(let u=0;u<o;u++)for(let p=0;p<o;p++)r[u][p]===1&&(c+=`M${p+a},${u+a}h1v1h-1z`);return`<svg viewBox="0 0 ${i} ${i}" width="${e}" height="${e}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${i}" height="${i}" fill="${l}"/><path d="${c}" fill="${s}"/></svg>`}const Lt={matchTab:"commentary",commFilter:"ALL",recordsTab:"leaderboards",calYear:new Date().getFullYear(),calMonth:new Date().getMonth(),calSelected:""};function Bo(t){const e=String(t||"").trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);return e?{runs:Number(e[1])||0,wkts:e[2]!==void 0?Number(e[2]):null}:null}function xr(t){const e=String((t==null?void 0:t.result)||(t==null?void 0:t.matchResult)||"").toLowerCase(),n=Bo(t==null?void 0:t.ourScore),r=Bo(t==null?void 0:t.oppScore);return/\b(won|win|beat|victory|champion)\b/.test(e)&&!/\b(lost|loss)\b/.test(e)?"W":/\b(lost|loss|defeat)\b/.test(e)?"L":/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(e)?"T":n&&r&&String((t==null?void 0:t.ourScore)||"").trim()&&String((t==null?void 0:t.oppScore)||"").trim()?n.runs>r.runs?"W":n.runs<r.runs?"L":"T":""}function kd(t){const e=String((t==null?void 0:t.date)||(t==null?void 0:t.matchDate)||"").trim();if(!e)return"";if(/^\d{4}-\d{2}-\d{2}/.test(e))return e.slice(0,10);const n=Date.parse(e);if(!Number.isFinite(n))return"";const r=new Date(n);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function Do(t){const e=String(t||"").trim().toUpperCase();return e==="4"?"is-four":e==="6"?"is-six":e.includes("W")&&!e.startsWith("WD")?"is-wicket":e.startsWith("WD")||e.startsWith("NB")||e.startsWith("LB")||e.startsWith("B")?"is-extra":""}function ma(t,e){const n=String(t||"").trim().toUpperCase(),r=e?` by ${e}`:"";return n==="6"?["SIX! Over the boundary!",`Massive hit${r}`]:n==="4"?["FOUR! Crisp boundary!",`Raced to the rope${r}`]:n.includes("W")&&!n.startsWith("WD")?["WICKET! Breakthrough!",`Batter departs${r}`]:n.startsWith("WD")?["Wide ball",`Extra run${r}`]:n.startsWith("NB")?["No ball",`Extra run & free hit${r}`]:n==="0"||n==="•"||n==="."?["Dot ball",`Tight delivery${r}`]:/^[123]$/.test(n)?[`${n} run${n==="1"?"":"s"}`,`Rotating strike${r}`]:[`Ball: ${t||"0"}`,`Match update${r}`]}function $d({state:t}){const e=t.matches||[],n=t.players||[],r=t.availability||[],o=e.find(d=>/live|progress|innings/i.test(String(d.status||d.matchStatus||"")))||e[0]||null,a={in:[],out:[],pending:[]};n.forEach(d=>{const h=r.find(b=>String(b.playerId||"").toUpperCase()===String(d.id||"").toUpperCase()),f=String((h==null?void 0:h.status)||"").toUpperCase();f==="AVAILABLE"||f==="IN"||f==="YES"?a.in.push(d):f==="UNAVAILABLE"||f==="OUT"||f==="NO"?a.out.push(d):a.pending.push(d)});const i=Math.max(1,n.length),s=e.find(d=>!xr(d))||o,l=(s==null?void 0:s.opponent)||"Next Match",c=(s==null?void 0:s.date)||"Date TBA",u=a.pending.map(d=>d.name).join(", "),p=encodeURIComponent(`Assalamu Alaikum Team RDM! Confirm availability for vs ${l} (${c}).
In: ${a.in.length} | Out: ${a.out.length} | Pending: ${a.pending.length}${u?`
Waiting: ${u}`:""}`);return`
    <article class="rdmSeparateCard" data-suite-tone="emerald" style="margin-top:12px;">
      <span class="sectionKicker">Matchday Roll Call</span>
      <h3 class="sectionTitle is-sub">Player Availability Poll</h3>
      <p class="rdmSuiteDesc">Real-time squad confirmation synced with Playing XI.</p>
      <div class="suitePollGrid">
        <div class="suitePollBox in"><strong class="num">${a.in.length}</strong><span>In</span></div>
        <div class="suitePollBox out"><strong class="num">${a.out.length}</strong><span>Out</span></div>
        <div class="suitePollBox pending"><strong class="num">${a.pending.length}</strong><span>Pending</span></div>
      </div>
      <div class="suiteProgress">
        <div style="width:${a.in.length/i*100}%;background:#059669;"></div>
        <div style="width:${a.out.length/i*100}%;background:#DC2626;"></div>
        <div style="width:${a.pending.length/i*100}%;background:#D97706;"></div>
      </div>
      <div class="suiteChipWrap">${a.pending.length?a.pending.map(d=>`<span class="suiteChip pending">${m(d.name)}</span>`).join(""):'<span class="suiteChip in">All players responded!</span>'}</div>
      <a class="btnPrimary btnSm" href="https://wa.me/?text=${p}" target="_blank" rel="noopener" style="width:100%;justify-content:center;display:inline-flex;margin-top:8px;">Send WhatsApp Poll Reminder</a>
    </article>
  `}function Ad({state:t,parseLiveMatchState:e}){var a,i;const n=t.matches||[],r=n.find(s=>/live|progress|innings/i.test(String(s.status||s.matchStatus||"")))||n.find(s=>e==null?void 0:e(s))||n[0]||null;let o="";if(!r)o='<p class="sectionSub">No matches added yet.</p>';else{const s=e==null?void 0:e(r),l=[];if(s){(s.oh||[]).forEach((d,h)=>{const f=d.o??d.over??h+1;(Array.isArray(d.bl||d.balls)?d.bl||d.balls:[]).forEach((g,S)=>{const[w,k]=ma(g,d.b||d.bowler||"");l.push({over:`${Math.max(0,Number(f)-1)}.${S+1}`,tok:String(g),t:w,s:k})})});const p=Math.floor((((i=(a=s.s)==null?void 0:a[s.bat])==null?void 0:i.b)||0)/6);(s.co||[]).forEach((d,h)=>{const[f,b]=ma(d,s.bwl||"");l.push({over:`${p}.${h+1}`,tok:String(d),t:f,s:b})}),!l.length&&Array.isArray(s.rb)&&s.rb.forEach((d,h)=>{const[f,b]=ma(d,s.bwl||"");l.push({over:`#${h+1}`,tok:String(d),t:f,s:b})})}const c=l.reverse().filter(p=>{const d=p.tok.toUpperCase();return Lt.commFilter==="BOUNDARY"?d==="4"||d==="6":Lt.commFilter==="WICKET"?d.includes("W")&&!d.startsWith("WD"):!0}),u=s?((s.rb&&s.rb.length?s.rb:s.co)||[]).slice(-10):[];o=`
      <div class="suiteSubHead">
        <div>
          <strong>RDM vs ${m(r.opponent||"Opponent")}</strong>
          <span>${m(r.ourScore||"0/0")} vs ${m(r.oppScore||"0/0")}</span>
        </div>
        <div class="filterRow filterRowAuto" style="margin:0;">
          ${[["ALL","All"],["BOUNDARY","4s/6s"],["WICKET","Wkts"]].map(([p,d])=>`<button type="button" class="segTab ${Lt.commFilter===p?"active":""}" data-suite-comm="${p}">${d}</button>`).join("")}
        </div>
      </div>
      ${u.length?`<div class="suiteBalls">${u.map(p=>`<span class="suiteBallPill ${Do(p)}">${m(p)}</span>`).join("")}</div>`:""}
      <div class="suiteCommList">
        ${c.length?c.slice(0,32).map(p=>`
          <div class="suiteCommRow">
            <span class="suiteCommOver num">${m(p.over)}</span>
            <span class="suiteBallPill ${Do(p.tok)}">${m(p.tok)}</span>
            <div class="suiteCommCopy"><strong>${m(p.t)}</strong><span>${m(p.s)}</span></div>
          </div>
        `).join(""):'<p class="sectionSub">Use Live Match Scorer to stream ball-by-ball commentary here.</p>'}
      </div>
    `}return`
    <article class="rdmSeparateCard" data-suite-tone="blue">
      <span class="sectionKicker">Live Feed</span>
      <h3 class="sectionTitle is-sub">Ball-by-Ball Commentary</h3>
      <p class="rdmSuiteDesc">Real-time over feed synced directly from live match scoring.</p>
      ${o}
    </article>
  `}function Pd({state:t}){const e=t.matches||[],n=Lt.calYear,r=Lt.calMonth,o=new Date(n,r,1).toLocaleDateString("en-IN",{month:"long",year:"numeric"}),a=new Date(n,r,1).getDay(),i=new Date(n,r+1,0).getDate(),s=new Map;e.forEach(u=>{const p=kd(u);p&&(s.has(p)||s.set(p,[]),s.get(p).push(u))});let l=["S","M","T","W","T","F","S"].map(u=>`<div class="suiteCalHead">${u}</div>`).join("");for(let u=0;u<a;u++)l+='<div class="suiteCalCell empty"></div>';for(let u=1;u<=i;u++){const p=`${n}-${String(r+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`,h=(s.get(p)||[]).length>0;l+=`<button type="button" class="suiteCalCell ${h?"has-match":""} ${Lt.calSelected===p?"selected":""}" data-suite-day="${p}"><span>${u}</span>${h?'<i class="suiteCalDot"></i>':""}</button>`}const c=Lt.calSelected?s.get(Lt.calSelected)||[]:e.filter(u=>!xr(u)).slice(0,3);return`
    <article class="rdmSeparateCard" data-suite-tone="teal">
      <span class="sectionKicker">Fixture Calendar</span>
      <h3 class="sectionTitle is-sub">Schedule Calendar</h3>
      <p class="rdmSuiteDesc">Tap highlighted dates to inspect scheduled and completed matches.</p>
      <div class="suiteCalNav">
        <button type="button" class="btnSecondary btnSm" data-suite-cal="-1">‹</button>
        <strong>${m(o)}</strong>
        <button type="button" class="btnSecondary btnSm" data-suite-cal="1">›</button>
      </div>
      <div class="suiteCalGrid">${l}</div>
      <div style="margin-top:10px;">
        ${c.length?c.map(u=>`
          <div class="listRowItem">
            <div><strong style="font-size:0.86rem;">RDM vs ${m(u.opponent||"Opponent")}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${m(u.date||"TBA")}${u.venue?" · "+m(u.venue):""}</span></div>
            <span class="tagChip">${xr(u)?"Done":"Match"}</span>
          </div>
        `).join(""):'<p class="sectionSub">No fixtures on this date.</p>'}
      </div>
    </article>
  `}function xd({state:t}){const e=t.matches||[],n=t.honours||[],r=e.filter(a=>String(a.potm||"").trim()).slice(0,4),o=n.slice(0,4);return`
    <article class="rdmSeparateCard" data-suite-tone="violet">
      <span class="sectionKicker">Share Graphics</span>
      <h3 class="sectionTitle is-sub">MOTM &amp; Champion Posters</h3>
      <p class="rdmSuiteDesc">One-tap portrait posters with team crest and QR code.</p>
      <div class="suiteBoardCard">
        <h4>MOTM Posters</h4>
        ${r.length?r.map((a,i)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${m(a.potm)}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">vs ${m(a.opponent||"Opponent")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-motm="${i}">Share</button></div>`).join(""):'<p class="sectionSub">Assign Player of the Match to unlock posters.</p>'}
      </div>
      <div class="suiteBoardCard" style="margin-top:10px;">
        <h4>Champion Posters</h4>
        ${o.length?o.map((a,i)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${m(a.title||a.tournament||"Champion")}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">${m(a.year||"")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-champ="${i}">Share</button></div>`).join(""):'<p class="sectionSub">Add team honours to unlock posters.</p>'}
      </div>
    </article>
  `}function Io(t){const n=String((t==null?void 0:t.season)||(t==null?void 0:t.year)||"").trim().match(/\b(20\d{2})\b/);if(n)return n[1];const o=String((t==null?void 0:t.date)||"").trim().match(/\b(20\d{2})\b/);return o?o[1]:""}function Cd({state:t,season:e="ALL"}){const n=t.players||[],r=t.stats||[],o=t.matches||[],a=String(e||"ALL").trim().toUpperCase(),i=a==="ALL"||!a,s=i?r:r.filter(f=>{const b=Io(f);return b===a||!b&&String(f.season||"").trim().toUpperCase()===a}),l=i?o:o.filter(f=>Io(f)===a),c=n.map(f=>{const b=String(f.id||"").toUpperCase(),g=String(f.name||"").trim().toUpperCase(),w=s.filter($=>String($.playerId||"").toUpperCase()===b).reduce(($,x)=>{const O=Number(x.runs||0),M=Number(x.balls||x.ballsFaced||0),T=Number(x.wickets||0),B=Number(x.sixes||0),G=Number(x.fours||0),E=Number(x.economy||0),I=Number(x.strikeRate||0);return $.runs+=O,$.balls+=M,$.wkts+=T,$.sixes+=B,$.fours+=G,I>$.sr&&($.sr=I),E>0&&($.econ=$.econ>0?Math.min($.econ,E):E),$},{runs:0,balls:0,wkts:0,sixes:0,fours:0,sr:0,econ:0}),k=w.balls>0?w.runs*100/w.balls:w.sr,A=l.filter($=>{const x=String($.potm||"").trim().toUpperCase();return x&&(x===g||x===b)}).length;return{name:f.name,runs:w.runs,balls:w.balls,wkts:w.wkts,sixes:w.sixes,fours:w.fours,sr:k,econ:w.econ,motm:A}}),u=(f,b,g)=>`
    <div class="suiteBoardCard" style="margin-bottom:8px;">
      <h4>${m(f)}</h4>
      ${b.length?b.map((S,w)=>`<div class="suiteLeaderRow"><span>${w+1}. ${m(S.name)}</span><strong class="num">${m(g(S))}</strong></div>`).join(""):'<p class="sectionSub">No stats recorded yet</p>'}
    </div>
  `,p=i?"All Seasons":`Season ${a}`,d=c.filter(f=>(f.balls>=10||f.balls===0&&f.sr>0)&&f.sr>0).sort((f,b)=>b.sr-f.sr).slice(0,5),h=c.filter(f=>f.econ>0).sort((f,b)=>f.econ-b.econ).slice(0,5);return`
    <article class="rdmSeparateCard" data-suite-tone="amber">
      <span class="sectionKicker">Caps &amp; Leaders · ${m(p)}</span>
      <h3 class="sectionTitle is-sub">Season Leaderboards</h3>
      <p class="rdmSuiteDesc">Auto-updated Orange Cap, Purple Cap, boundaries, POTM, strike rate &amp; economy rankings.</p>
      ${u("Orange Cap · Top Runs",c.filter(f=>f.runs>0).sort((f,b)=>b.runs-f.runs).slice(0,5),f=>`${f.runs} R`)}
      ${u("Purple Cap · Top Wickets",c.filter(f=>f.wkts>0).sort((f,b)=>b.wkts-f.wkts).slice(0,5),f=>`${f.wkts} W`)}
      ${u("Most Sixes",c.filter(f=>f.sixes>0).sort((f,b)=>b.sixes-f.sixes).slice(0,5),f=>`${f.sixes} × 6`)}
      ${u("Most Fours",c.filter(f=>f.fours>0).sort((f,b)=>b.fours-f.fours).slice(0,5),f=>`${f.fours} × 4`)}
      ${u("Most POTM",c.filter(f=>f.motm>0).sort((f,b)=>b.motm-f.motm).slice(0,5),f=>`${f.motm} ★`)}
      ${u("Best Strike Rate",d,f=>f.sr.toFixed(1))}
      ${u("Best Economy",h,f=>f.econ.toFixed(2))}
    </article>
  `}function Md({state:t}){const e=t.matches||[],n=new Map,r=i=>{const s=i.toUpperCase();return n.has(s)||n.set(s,{name:i,p:0,w:0,l:0,t:0,pts:0}),n.get(s)};e.forEach(i=>{const s=xr(i);if(!s)return;const l=r("Rehan Dominators"),c=r(String(i.opponent||"Opponent").trim());l.p++,c.p++,s==="W"?(l.w++,l.pts+=2,c.l++):s==="L"?(l.l++,c.w++,c.pts+=2):(l.t++,c.t++,l.pts++,c.pts++)});const o=Array.from(n.values()).sort((i,s)=>s.pts-i.pts||s.w-i.w);return`
    <article class="rdmSeparateCard" data-suite-tone="emerald">
      <span class="sectionKicker">Standings</span>
      <h3 class="sectionTitle is-sub">Points Table</h3>
      <p class="rdmSuiteDesc">Auto-calculated team standings from completed results.</p>
      ${o.length?o.map((i,s)=>`<div class="listRowItem"><div><strong style="font-size:0.88rem;">${s+1}. ${m(i.name)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${i.p}P · ${i.w}W · ${i.l}L · ${i.t}T</span></div><span class="tagChip num">${i.pts} pts</span></div>`).join(""):'<p class="sectionSub">Completed matches build the points table automatically.</p>'}
    </article>
  `}async function Oo({kicker:t,title:e,subtitle:n,highlight:r,logoPath:o,fileName:a,showToast:i}){const s=document.createElement("canvas");s.width=1080,s.height=1350;const l=s.getContext("2d"),c=l.createLinearGradient(0,0,1080,1350);c.addColorStop(0,"#090D16"),c.addColorStop(.55,"#1B0E17"),c.addColorStop(1,"#4A0D18"),l.fillStyle=c,l.fillRect(0,0,1080,1350),l.strokeStyle="rgba(251, 191, 36, 0.55)",l.lineWidth=6,l.strokeRect(44,44,992,1262),await new Promise(h=>{const f=new Image;f.crossOrigin="anonymous",f.onload=()=>{l.drawImage(f,390,104,300,300),h()},f.onerror=h,f.src=o||"assets/rdm-logo.png"}),l.textAlign="center",l.fillStyle="#FBBF24",l.font='700 30px "Outfit", sans-serif',l.fillText(String(t).toUpperCase(),540,470),l.fillStyle="#FFFFFF",l.font='800 66px "Outfit", sans-serif',l.fillText(String(e).slice(0,26),540,580),l.fillStyle="#FCA5A5",l.font='700 34px "Plus Jakarta Sans", sans-serif',l.fillText(String(n).slice(0,40),540,650),l.fillStyle="rgba(255,255,255,0.1)",l.fillRect(140,720,800,150),l.fillStyle="#FFFFFF",l.font='700 36px "Plus Jakarta Sans", sans-serif',l.fillText(String(r).slice(0,38),540,806);try{l.fillStyle="#FFFFFF",l.fillRect(468,1020,144,144),Qr(l,"https://rehandominatorsmahuawan.github.io/",478,1030,124,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}l.fillStyle="#E2E8F0",l.font='700 24px "Plus Jakarta Sans", sans-serif',l.fillText("REHAN DOMINATORS MAHUAWAN",540,1218);const u=await new Promise(h=>{try{s.toBlob(h,"image/png")}catch{h(null)}});if(u&&typeof File=="function"&&navigator.share&&navigator.canShare)try{const h=new File([u],a,{type:"image/png"});if(navigator.canShare({files:[h]})){await navigator.share({files:[h],title:e}),i==null||i("Poster shared!");return}}catch(h){if((h==null?void 0:h.name)==="AbortError")return}const p=u?URL.createObjectURL(u):s.toDataURL("image/png"),d=document.createElement("a");d.href=p,d.download=a,document.body.appendChild(d),d.click(),d.remove(),u&&setTimeout(()=>URL.revokeObjectURL(p),5e3),i==null||i("Poster saved!")}function Ed({state:t,logoPath:e,showToast:n,rerender:r}){document.querySelectorAll("[data-suite-mtab]").forEach(o=>o.addEventListener("click",()=>{Lt.matchTab=o.dataset.suiteMtab,r()})),document.querySelectorAll("[data-suite-comm]").forEach(o=>o.addEventListener("click",()=>{Lt.commFilter=o.dataset.suiteComm,r()})),document.querySelectorAll("[data-suite-rtab]").forEach(o=>o.addEventListener("click",()=>{Lt.recordsTab=o.dataset.suiteRtab,r()})),document.querySelectorAll("[data-suite-cal]").forEach(o=>o.addEventListener("click",()=>{Lt.calMonth+=Number(o.dataset.suiteCal||0),Lt.calMonth<0&&(Lt.calMonth=11,Lt.calYear--),Lt.calMonth>11&&(Lt.calMonth=0,Lt.calYear++),r()})),document.querySelectorAll("[data-suite-day]").forEach(o=>o.addEventListener("click",()=>{const a=o.dataset.suiteDay;Lt.calSelected=Lt.calSelected===a?"":a,r()})),document.querySelectorAll("[data-suite-motm]").forEach(o=>o.addEventListener("click",()=>{const a=(t.matches||[]).filter(i=>String(i.potm||"").trim())[Number(o.dataset.suiteMotm)];a&&Oo({kicker:"Player of the Match",title:a.potm,subtitle:`RDM vs ${a.opponent||"Opponent"}`,highlight:a.result||`${a.ourScore||"—"} vs ${a.oppScore||"—"}`,logoPath:e,fileName:`RDM-MOTM-${String(a.potm).replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})})),document.querySelectorAll("[data-suite-champ]").forEach(o=>o.addEventListener("click",()=>{const a=(t.honours||[])[Number(o.dataset.suiteChamp)];a&&Oo({kicker:"Champions · Official Honour",title:a.title||a.tournament||"Champions",subtitle:`Season ${a.year||""}`,highlight:a.detail||"Trophy Winners",logoPath:e,fileName:`RDM-Champion-${String(a.year||"Poster").replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})}))}/*! Capacitor: https://capacitorjs.com/ - MIT License */var yn;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(yn||(yn={}));class fa extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const _d=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Td=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},o=()=>e!==null?e.name:_d(t),a=()=>o()!=="web",i=p=>{const d=c.get(p);return!!(d!=null&&d.platforms.has(o())||s(p))},s=p=>{var d;return(d=n.PluginHeaders)===null||d===void 0?void 0:d.find(h=>h.name===p)},l=p=>t.console.error(p),c=new Map,u=(p,d={})=>{const h=c.get(p);if(h)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),h.proxy;const f=o(),b=s(p);let g;const S=async()=>(!g&&f in d?g=typeof d[f]=="function"?g=await d[f]():g=d[f]:e!==null&&!g&&"web"in d&&(g=typeof d.web=="function"?g=await d.web():g=d.web),g),w=(M,T)=>{var B,G;if(b){const E=b==null?void 0:b.methods.find(I=>T===I.name);if(E)return E.rtype==="promise"?I=>n.nativePromise(p,T.toString(),I):(I,Q)=>n.nativeCallback(p,T.toString(),I,Q);if(M)return(B=M[T])===null||B===void 0?void 0:B.bind(M)}else{if(M)return(G=M[T])===null||G===void 0?void 0:G.bind(M);throw new fa(`"${p}" plugin is not implemented on ${f}`,yn.Unimplemented)}},k=M=>{let T;const B=(...G)=>{const E=S().then(I=>{const Q=w(I,M);if(Q){const L=Q(...G);return T=L==null?void 0:L.remove,L}else throw new fa(`"${p}.${M}()" is not implemented on ${f}`,yn.Unimplemented)});return M==="addListener"&&(E.remove=async()=>T()),E};return B.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(B,"name",{value:M,writable:!1,configurable:!1}),B},A=k("addListener"),$=k("removeListener"),x=(M,T)=>{const B=A({eventName:M},T).then(I=>I),G=async()=>{const I=await B;await $({eventName:M,callbackId:I})},E=new Promise(I=>B.then(()=>I({remove:G})));return E.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await G()},E},O=new Proxy({},{get(M,T){switch(T){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return b?x:A;case"removeListener":return $;default:return k(T)}}});return r[p]=O,c.set(p,{name:p,proxy:O,platforms:new Set([...Object.keys(d),...b?[f]:[]])}),O};return n.convertFileSrc||(n.convertFileSrc=p=>p),n.getPlatform=o,n.handleError=l,n.isNativePlatform=a,n.isPluginAvailable=i,n.registerPlugin=u,n.Exception=fa,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Rd=t=>t.Capacitor=Td(t),Gt=Rd(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Te=Gt.registerPlugin;class xs{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const a=this.windowListeners[e];a&&!a.registered&&this.addWindowListener(a),r&&this.sendRetainedArgumentsForEvent(e);const i=async()=>this.removeListener(e,n);return Promise.resolve({remove:i})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const o=this.listeners[e];if(!o){if(r){let a=this.retainedEventArguments[e];a||(a=[]),a.push(n),this.retainedEventArguments[e]=a}return}o.forEach(a=>a(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new Gt.Exception(e,yn.Unimplemented)}unavailable(e="not available"){return new Gt.Exception(e,yn.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const o=r.indexOf(n);o!==-1&&this.listeners[e].splice(o,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const Fo=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Uo=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Ld extends xs{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[o,a]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");o=Uo(o).trim(),a=Uo(a).trim(),n[o]=a}),n}async setCookie(e){try{const n=Fo(e.key),r=Fo(e.value),o=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",a=(e.path||"/").replace("path=",""),i=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${o}; path=${a}; ${i};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Te("CapacitorCookies",{web:()=>new Ld});const Nd=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const o=r.result;e(o.indexOf(",")>=0?o.split(",")[1]:o)},r.onerror=o=>n(o),r.readAsDataURL(t)}),Bd=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(o=>o.toLocaleLowerCase()).reduce((o,a,i)=>(o[a]=t[e[i]],o),{})},Dd=(t,e=!0)=>t?Object.entries(t).reduce((r,o)=>{const[a,i]=o;let s,l;return Array.isArray(i)?(l="",i.forEach(c=>{s=e?encodeURIComponent(c):c,l+=`${a}=${s}&`}),l.slice(0,-1)):(s=e?encodeURIComponent(i):i,l=`${a}=${s}`),`${r}&${l}`},"").substr(1):null,Id=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),o=Bd(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(o.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[i,s]of Object.entries(t.data||{}))a.set(i,s);n.body=a.toString()}else if(o.includes("multipart/form-data")||t.data instanceof FormData){const a=new FormData;if(t.data instanceof FormData)t.data.forEach((s,l)=>{a.append(l,s)});else for(const s of Object.keys(t.data))a.append(s,t.data[s]);n.body=a;const i=new Headers(n.headers);i.delete("content-type"),n.headers=i}else(o.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Od extends xs{async request(e){const n=Id(e,e.webFetchExtra),r=Dd(e.params,e.shouldEncodeUrlParams),o=r?`${e.url}?${r}`:e.url,a=await fetch(o,n),i=a.headers.get("content-type")||"";let{responseType:s="text"}=a.ok?e:{};i.includes("application/json")&&(s="json");let l,c;switch(s){case"arraybuffer":case"blob":c=await a.blob(),l=await Nd(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const u={};return a.headers.forEach((p,d)=>{u[d]=p}),{data:l,headers:u,status:a.status,url:a.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Te("CapacitorHttp",{web:()=>new Od});var qo;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(qo||(qo={}));var Ho;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(Ho||(Ho={}));class Fd extends xs{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Te("SystemBars",{web:()=>new Fd});const Ud="modulepreload",qd=function(t,e){return new URL(t,e).href},Wo={},Cs=function(e,n,r){let o=Promise.resolve();if(n&&n.length>0){let i=function(u){return Promise.all(u.map(p=>Promise.resolve(p).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const s=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));o=i(n.map(u=>{if(u=qd(u,r),u in Wo)return;Wo[u]=!0;const p=u.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(!!r)for(let b=s.length-1;b>=0;b--){const g=s[b];if(g.href===u&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const f=document.createElement("link");if(f.rel=p?"stylesheet":Ud,p||(f.as="script"),f.crossOrigin="",f.href=u,c&&f.setAttribute("nonce",c),document.head.appendChild(f),p)return new Promise((b,g)=>{f.addEventListener("load",b),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(i){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=i,window.dispatchEvent(s),!s.defaultPrevented)throw i}return o.then(i=>{for(const s of i||[])s.status==="rejected"&&a(s.reason);return e().catch(a)})},Ms=Te("App",{web:()=>Cs(()=>import("./web-Dak47bqp.js"),[],import.meta.url).then(t=>new t.AppWeb)});var Cr;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Cr||(Cr={}));var jo;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(jo||(jo={}));const ga=Te("StatusBar"),Hd=Te("SplashScreen",{web:()=>Cs(()=>import("./web-keAoCx--.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var Vo;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Vo||(Vo={}));var Go;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(Go||(Go={}));const zo=Te("Keyboard"),Wi=Te("Browser",{web:()=>Cs(()=>import("./web-Dx2Ogk_8.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),$t=Gt.isNativePlatform()?Te("RdmUpdater"):null;let Ko=!1,dn=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),dn=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function Tt(){return Gt.isNativePlatform()&&Gt.getPlatform()==="android"}function Je(){return Gt.isNativePlatform()}function Wd(){return!Gt.isNativePlatform()&&!!dn}async function jd(){if(!dn)return!1;try{await dn.prompt();const t=await dn.userChoice;if((t==null?void 0:t.outcome)==="accepted")return dn=null,!0}catch{}return!1}async function ji(t="crimson"){const e=Ps(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Gt.isNativePlatform())try{await ga.setOverlaysWebView({overlay:!1}),await ga.setBackgroundColor({color:n}),await ga.setStyle({style:e.dark?Cr.Dark:Cr.Light})}catch{}}async function Vd(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await ji(e),Gt.isNativePlatform()){try{zo.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),zo.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!Ko&&typeof t=="function"){Ko=!0;try{Ms.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function hr(){if(Gt.isNativePlatform())try{await Hd.hide({fadeOutDuration:220})}catch{}}async function Gd(){if(Gt.isNativePlatform())try{await Ms.exitApp()}catch{}}async function vn(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Gt.isNativePlatform())try{return await Wi.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Vi(){if(!Tt()||!$t)return null;try{return await $t.getVersionInfo()}catch{return null}}async function zd(){if(!Tt()||!$t)return!1;try{const t=await $t.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function Gi(){if(!Tt()||!$t)return!1;try{const t=await $t.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Kd(t){if(!Tt()||!$t)return{updated:!1};try{return await $t.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Yd(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!Tt()||!$t)throw new Error("Native APK updater is only available inside the Android app.");return await $t.downloadAndInstallApk({url:e})}function Xd(t){if(!Tt()||!$t||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=$t.addListener("apkDownloadProgress",o=>{n||t(o||{})});Promise.resolve(r).then(o=>{var a;if(n)try{(a=o==null?void 0:o.remove)==null||a.call(o)}catch{}else e=o}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function Jd(t){if(!Gt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=Ms.addListener("appStateChange",({isActive:o})=>{o&&!n&&t()});Promise.resolve(r).then(o=>{var a;if(n)try{(a=o==null?void 0:o.remove)==null||a.call(o)}catch{}else e=o}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function zi(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Tt()&&$t)return await $t.downloadAndInstallApk({url:e});if(Gt.isNativePlatform())try{return await Wi.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Qd(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function Zd(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),o=r?r[1]:e,a=atob(n[1]),i=new Uint8Array(a.length);for(let s=0;s<a.length;s++)i[s]=a.charCodeAt(s);return new Blob([i],{type:o})}catch{return null}}async function Ki({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var u;const o=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),a=t||(e?await Qd(e):""),i=e||(a?Zd(a):null);if(Tt()&&$t&&a)try{const p=await $t.saveImageToGallery({dataUrl:a,fileName:o});if(p!=null&&p.saved)return{ok:!0,method:p.shared?"share":"gallery",fileName:p.fileName||o}}catch{}if(typeof window<"u"&&((u=window.RdmAndroidBridge)!=null&&u.saveImageToGallery)&&a)try{if(window.RdmAndroidBridge.saveImageToGallery(a,o))return{ok:!0,method:"gallery",fileName:o}}catch{}if(i&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const p=new File([i],o,{type:i.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[p]}))return await navigator.share({files:[p],title:o,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:o}}catch(p){if(p&&p.name==="AbortError")return{ok:!1,method:"cancelled",fileName:o}}if(Gt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:a,blob:i,fileName:o,playerId:String(r||"").trim()};let s=a||"",l=!1;if(i&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(s=URL.createObjectURL(i),l=!0),!s)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=s,c.download=o,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(s)}catch{}},1e4),{ok:!0,method:"downloads",fileName:o}}async function Mr(){if(Tt()&&$t)try{const e=await $t.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function Yi(){if(Tt()&&$t)try{return await $t.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await Mr()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await Mr()}async function tu(){if(Tt()&&$t)try{const t=await $t.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function eu({title:t,body:e,tag:n="updates",id:r}){var i;const o=String(t||"Rehan Dominators Mahuawan"),a=String(e||"New update available in RDM Official.");if(Tt()&&$t)try{const s=await $t.showNotification({title:o,body:a,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(s!=null&&s.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((i=navigator.serviceWorker)!=null&&i.ready){const s=await navigator.serviceWorker.ready;if(s!=null&&s.showNotification)return await s.showNotification(o,{body:a,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(o,{body:a,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function Xi(){if(!Tt()||!$t)return!1;try{const t=await $t.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}async function nu(){if(!Tt()||!$t)return!1;try{const t=await $t.getBiometricStatus();return!!(t!=null&&t.available)}catch{return!1}}async function ru({title:t="Unlock RDM Profile Editing",subtitle:e="Verify with fingerprint, face, or device lock"}={}){if(!Tt()||!$t)throw new Error("Biometric unlock requires the native Android APK.");const n=await $t.authenticateBiometric({title:t,subtitle:e});return!!(n!=null&&n.verified)}const Wn=Ii;function Fa(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function jn(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function au(t,e){const n=String(t||"").trim()||"0.0.0",r=jn(e);return`rdm-dismiss-update-${n}-${r}`}function su(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=jn(n),o=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),a=String(o||"").trim();if(!r&&!a)return null;const i=String(e.versionName||Ct.versionName).trim(),s=jn(e.versionCode)||Ct.versionCode;return{versionCode:r||s,versionName:a||i,apkDownloadUrl:Fa(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||J.apkDownloadUrl),apkReleasesUrl:Fa(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||J.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function ou({metadataUrl:t=Wn,isNative:e=Je(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:o=Date.now()}={}){const a=Fa(t,Wn),i=c=>`${c}${c.includes("?")?"&":"?"}t=${o}`,s=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&s.push(i("./metadata.json")),s.push(i(a)),[...new Set(s)]}async function Ji({metadataUrl:t=Wn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=Je(),fallback:o=Ct}={}){if(typeof e!="function")return null;const a=ou({metadataUrl:t,isNative:r}),i=typeof AbortController<"u"?new AbortController:null,s=i?setTimeout(()=>i.abort(),n):null;try{for(const l of a)try{const c=await e(l,{cache:"no-store",signal:i==null?void 0:i.signal});if(!c||!c.ok)continue;const u=await c.json(),p=su(u,o);if(p)return{...p,fetchedFrom:l.split("?")[0]}}catch{}}finally{s&&clearTimeout(s)}return null}function Qi({installedVersionCode:t=Ct.versionCode,installedVersionName:e=Ct.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const o=Number(t)||0,a=Number(n)||0;if(a>0&&o>0){if(a>o)return!0;if(a<o)return!1}return r&&e?Da(e,r)<0:!1}async function iu({metadataUrl:t=Wn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=Vi,installedFallback:o=Ct,isNative:a=Je()}={}){const i=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),s=jn(i==null?void 0:i.versionCode)||jn(o==null?void 0:o.versionCode)||Ct.versionCode,l=String((i==null?void 0:i.versionName)||(o==null?void 0:o.versionName)||Ct.versionName).trim(),c=await Ji({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:a,fallback:{versionCode:s,versionName:l,apkDownloadUrl:J.apkDownloadUrl,apkReleasesUrl:J.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Qi({installedVersionCode:s,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:s,installedVersionName:l,currentCode:s,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Wn}:{ok:!1,hasUpdate:!1,installedVersionCode:s,installedVersionName:l,currentCode:s,currentVersion:l,latestVersionCode:s,latestVersionName:l,latestCode:s,latestVersion:l,apkUrl:J.apkDownloadUrl,releasesUrl:J.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function lu(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=au(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function cu({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...o}={}){const a=t||await iu(o);return!a||!a.hasUpdate?{prompted:!1,result:a}:!e&&!a.forceUpdate&&lu(a,r)?{prompted:!1,dismissed:!0,result:a}:typeof n=="function"?(await n(a),{prompted:!0,result:a}):{prompted:!1,result:a}}const Zr="rdm_apk_player_edit_pin_v1_",Er="rdm_apk_player_pin_attempts_v1_",Es=900*1e3,Yo=5,Xo=60*1e3,Fe=new Map;function ce(t){return String(t||"").trim().toUpperCase()}function _r(t){return String(t??"").replace(/\D+/g,"").slice(0,4)}function ta(t){return/^\d{4}$/.test(String(t??""))}function du(t){function e(p,d){return p>>>d|p<<32-d}const n=Math.pow,r=n(2,32);let o="";const a=[],i=t.length*8,s=[],l=[];let c=0;const u={};for(let p=2;c<64;p++)if(!u[p]){for(let d=0;d<313;d+=p)u[d]=p;s[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const d=t.charCodeAt(p);a[p>>2]|=d<<(3-p)%4*8}a[a.length]=i/r|0,a[a.length]=i;for(let p=0;p<a.length;){const d=a.slice(p,p+=16),h=s.slice(0);for(let f=0;f<64;f++){const b=d[f-15],g=d[f-2],S=s[0],w=s[4],k=s[7]+(e(w,6)^e(w,11)^e(w,25))+(w&s[5]^~w&s[6])+l[f]+(d[f]=f<16?d[f]:d[f-16]+(e(b,7)^e(b,18)^b>>>3)+d[f-7]+(e(g,17)^e(g,19)^g>>>10)|0),A=(e(S,2)^e(S,13)^e(S,22))+(S&s[1]^S&s[2]^s[1]&s[2]);s[7]=s[6],s[6]=s[5],s[5]=s[4],s[4]=s[3]+k|0,s[3]=s[2],s[2]=s[1],s[1]=s[0],s[0]=k+A|0}for(let f=0;f<8;f++)s[f]=s[f]+h[f]|0}for(let p=0;p<8;p++)for(let d=3;d+1;d--){const h=s[p]>>d*8&255;o+=(h<16?0:"")+h.toString(16)}return o}async function uu(t){var r,o;const e=String(t??"");try{if((o=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&o.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return du(n)}function pu(t=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const r=new Uint8Array(t);return globalThis.crypto.getRandomValues(r),Array.from(r,o=>o.toString(16).padStart(2,"0")).join("")}}catch{}let e="";for(let r=0;r<t;r++)e+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return e}function Vn(t){const e=ce(t);if(!e)return null;try{const n=localStorage.getItem(Zr+e);if(!n)return null;const r=JSON.parse(n);if(r&&typeof r.salt=="string"&&typeof r.hash=="string"&&r.hash.length===64)return r}catch{}return null}function Zi(t){const e=ce(t);if(!e)return{count:0,lockUntil:0};try{const n=localStorage.getItem(Er+e);if(n){const r=JSON.parse(n);return{count:Number(r==null?void 0:r.count)||0,lockUntil:Number(r==null?void 0:r.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function mn(t,e,n){const r=ce(t);if(r)try{e<=0&&n<=0?localStorage.removeItem(Er+r):localStorage.setItem(Er+r,JSON.stringify({count:e,lockUntil:n}))}catch{}}async function tl(t,e,n){const r=ce(t);return uu(`rdm-edit-pin-v1:${r}:${e}:${n}`)}function _s(t){return!!Vn(t)}function Ts(t){const e=ce(t);if(!e)return!1;if(!_s(e))return!0;const n=Fe.get(e);return n?Date.now()>n.expiresAt?(Fe.delete(e),!1):!0:!1}function hu(t){const e=ce(t);return e?_s(e)&&!Ts(e):!1}function mu(t){const e=ce(t);e&&Fe.delete(e)}function el(){Fe.clear()}function Ua(t){const n=Zi(t).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}function fu(t,e){const n=String(t||"").trim(),r=String(e||"").trim();return!n||r.length!==64?"":`epin1:${n}:${r}`}function gu(t){const e=String(t||"").trim();if(!e.startsWith("epin1:"))return null;const n=e.split(":");if(n.length!==3)return null;const r=n[1],o=n[2];return!r||!/^[a-f0-9]{64}$/i.test(o)?null:{v:1,salt:r,hash:o.toLowerCase(),cloudSync:!0}}function bu(t){const e=Vn(t);return e?e.cloudSync!==!1:!0}function yu(t,e){const n=ce(t);if(!n||e===void 0||e===null)return;const r=String(e).trim();if(r.startsWith("epin1:")){const o=gu(r);if(!o)return;const a=Vn(n);if(!a||a.hash!==o.hash||a.salt!==o.salt)try{localStorage.setItem(Zr+n,JSON.stringify({v:1,salt:o.salt,hash:o.hash,cloudSync:!0,updatedMs:Date.now()})),mn(n,0,0)}catch{}}else if(r===""){const o=Vn(n);o&&o.cloudSync===!0&&nl(n)}}function vu(t){const e=ce(t);return e?(mn(e,0,0),Fe.set(e,{expiresAt:Date.now()+Es}),!0):!1}async function Su(t,e,{cloudSync:n=!0}={}){const r=ce(t),o=String(e??"").trim();if(!r)throw new Error("PLAYER_ID_REQUIRED");if(!ta(o))throw new Error("INVALID_PIN_FORMAT");const a=pu(16),i=await tl(r,a,o);return localStorage.setItem(Zr+r,JSON.stringify({v:1,salt:a,hash:i,cloudSync:!!n,updatedMs:Date.now()})),mn(r,0,0),Fe.set(r,{expiresAt:Date.now()+Es}),n?fu(a,i):""}function nl(t){const e=ce(t);if(e){try{localStorage.removeItem(Zr+e),localStorage.removeItem(Er+e)}catch{}Fe.delete(e)}}async function wu(t,e){const n=ce(t),r=Vn(n);if(!r)return{ok:!0,skipped:!0};const o=Ua(n);if(o>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:o};const a=String(e??"").trim();if(!ta(a))return{ok:!1,code:"INVALID_FORMAT"};if(await tl(n,r.salt,a)===r.hash)return mn(n,0,0),Fe.set(n,{expiresAt:Date.now()+Es}),{ok:!0};const s=Zi(n),l=s.lockUntil>0&&Date.now()>=s.lockUntil?1:s.count+1;if(l>=Yo){const c=Date.now()+Xo;return mn(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(Xo/1e3)}}return mn(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,Yo-l)}}const ku="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",qa="rdm_apk_admin_unlocked_v1",Ha="rdm_apk_player_unlocked_v1",Rs={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function $u(t){function e(p,d){return p>>>d|p<<32-d}const n=Math.pow,r=n(2,32);let o="";const a=[],i=t.length*8,s=[],l=[];let c=0;const u={};for(let p=2;c<64;p++)if(!u[p]){for(let d=0;d<313;d+=p)u[d]=p;s[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const d=t.charCodeAt(p);a[p>>2]|=d<<(3-p)%4*8}a[a.length]=i/r|0,a[a.length]=i;for(let p=0;p<a.length;){const d=a.slice(p,p+=16),h=s.slice(0);for(let f=0;f<64;f++){const b=d[f-15],g=d[f-2],S=s[0],w=s[4],k=s[7]+(e(w,6)^e(w,11)^e(w,25))+(w&s[5]^~w&s[6])+l[f]+(d[f]=f<16?d[f]:d[f-16]+(e(b,7)^e(b,18)^b>>>3)+d[f-7]+(e(g,17)^e(g,19)^g>>>10)|0),A=(e(S,2)^e(S,13)^e(S,22))+(S&s[1]^S&s[2]^s[1]&s[2]);s[7]=s[6],s[6]=s[5],s[5]=s[4],s[4]=s[3]+k|0,s[3]=s[2],s[2]=s[1],s[1]=s[0],s[0]=k+A|0}for(let f=0;f<8;f++)s[f]=s[f]+h[f]|0}for(let p=0;p<8;p++)for(let d=3;d+1;d--){const h=s[p]>>d*8&255;o+=(h<16?0:"")+h.toString(16)}return o}async function Gn(t){var r,o;const e=String(t??"");try{if((o=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&o.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return $u(n)}function Au(){try{return localStorage.getItem(qa)==="1"}catch{return!1}}function Ls(t){try{t?localStorage.setItem(qa,"1"):localStorage.removeItem(qa)}catch{}}function Pu(){try{const t=String(localStorage.getItem(Ha)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Rs,t)?t:null}catch{return null}}function ir(t){try{t?localStorage.setItem(Ha,String(t).trim().toUpperCase()):localStorage.removeItem(Ha)}catch{}}function Re(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function Xt(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function Ns(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const xu=/\s*\[\[RDM_BEST\]\]\s*/g,Cu=/\s*\[\[RDM_STATS_SYNCED\]\]\s*/g,Mu={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function Bs(t){return String(t??"").replace(xu," ").replace(Cu," ").replace(/[ \t]+\n/g,`
`).trim()}function rl(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function Pt(t,e,{includeTimestamp:n=!0}={}){const r=rl(e);if(t==="Matches"){const i=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES",s=r.statsSynced===!0||typeof r.note=="string"&&/\[\[RDM_STATS_SYNCED\]\]/.test(r.note);if("isBestMatch"in r||"bestMatch"in r||"statsSynced"in r||typeof r.note=="string"&&(/\[\[RDM_BEST\]\]/.test(r.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(r.note))){let c=Bs(r.note||"");i&&(c=`${c}${c?" ":""}[[RDM_BEST]]`),s&&(c=`${c}${c?" ":""}[[RDM_STATS_SYNCED]]`),r.note=c.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,delete r.statsSynced,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const i=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(i)?i:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const o=Mu[t],a={};if(Array.isArray(o))for(const i of o)i in r&&r[i]!==void 0&&r[i]!==null&&(a[i]=r[i]);else Object.assign(a,r);return n&&!("updatedAt"in a)&&(a.updatedAt=Ns()),a}function zt(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function Le(t){if(zt(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Vt=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&(/\[\[RDM_BEST\]\]/.test(n.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(n.note))&&(/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(n.note)&&(n.statsSynced=!0),n.note=Bs(n.note)),n},y={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Au(),apkPlayerId:Pu(),user:null,account:null,role:"guest",playerId:null,brandLogo:J.logoPath,apkDownloadUrl:J.apkDownloadUrl,apkReleasesUrl:J.apkReleasesUrl,appVersion:Ct.versionName,appVersionCode:Ct.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:Pe.map(t=>({...t})),matches:[],news:[],updates:[],honours:ar.map(t=>({...t})),gallery:[],socials:sr.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function zn(){return!!(y.user&&y.account&&y.account.active===!0&&y.account.role==="admin"&&y.role==="admin")}function Dt(){return!!(zn()||y.apkAdminUnlocked)}function ea(t=""){return!(y.user&&y.account&&y.account.active===!0&&y.role==="player"&&y.playerId)?!1:t?y.playerId===t:!0}function Me(){return ea()?y.playerId:y.apkPlayerId?y.apkPlayerId:null}function Qe(t=""){const e=Me();return e?t?e===t:!0:!1}function al(){const t=Me();return t&&y.players.find(e=>e.id===t)||null}function Eu(t,e,n){const r=new Map(Pe.map((l,c)=>[l.id,c+1])),o=new Map(Pe.map(l=>[l.id,l])),a=l=>{var c,u;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((u=l==null?void 0:l.updatedAt)==null?void 0:u.seconds)=="number"?l.updatedAt.seconds*1e3:0};let i;return t.length>0?(i=t.map(l=>{if("pass"in l)try{yu(l.id,l.pass)}catch{}const c=o.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:hn(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:a(l),_docId:l._docId||l.id}}),Pe.forEach(l=>{i.some(c=>c.id===l.id)||i.push({...l,_teamUpdatedMs:0})})):i=Pe.map(l=>({...l,_teamUpdatedMs:0})),i.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const u=a(l)-a(c);if(u!==0)return u;const p=n&&l._docId===n?1:0,d=n&&c._docId===n?1:0;return p-d}).forEach(l=>{const c=i.find(h=>h.id===l.playerId);if(!c)return;const u=a(l),p=Number(c._teamUpdatedMs||0);u===0||p===0||u>=p?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=hn(l.image)?"":String(l.image))):!c.image&&l.image&&!hn(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),i.forEach(l=>{const c=Ia[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),i.filter(l=>l.active!==!1)}let Ds=[],Is=[],ln=[];function Wa(){var e,n;const t=((n=(e=Re())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";y.players=Eu(Ds,Is,t)}function _u(t){const e=Xt();if(!e)return()=>{};ln.forEach(a=>{try{a()}catch{}}),ln=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{y.ready=!0,t()},50))},o=(a,i)=>{try{const s=e.collection(a).onSnapshot(l=>{i(l.docs.map(Vt)),r()},()=>{});ln.push(s)}catch{}};o("TeamPlayers",a=>{Ds=a,Wa()}),o("PlayerProfiles",a=>{Is=a,Wa()}),o("Matches",a=>{if(y.matches=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),o("News",a=>{y.news=a.sort((i,s)=>(s.pinned?1:0)-(i.pinned?1:0)||(s.createdMs||0)-(i.createdMs||0))}),o("Honours",a=>{y.honours=a.length?a.sort((i,s)=>(i.order||999)-(s.order||999)):ar.map(i=>({...i}))}),o("Gallery",a=>{y.gallery=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0))}),o("Socials",a=>{y.socials=a.length?a.sort((i,s)=>(i.order||999)-(s.order||999)):sr.map(i=>({...i}))}),o("PlayerStats",a=>{y.stats=a}),o("Achievements",a=>{y.achievements=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0))}),o("Availability",a=>{y.availability=a}),o("PlayingXI",a=>{y.lineups=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0))}),o("TeamRecords",a=>{y.records=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0))}),o("Tournaments",a=>{y.tournaments=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0))}),o("Opponents",a=>{y.opponents=a.sort((i,s)=>(s.createdMs||0)-(i.createdMs||0))}),o("Updates",a=>{y.updates=a.filter(i=>i._docId!=="_news_updates_swap_v1").sort((i,s)=>(s.pinned?1:0)-(i.pinned?1:0)||(s.createdMs||0)-(i.createdMs||0))});try{const a=e.collection("BrandSettings").doc("main").onSnapshot(i=>{i.exists&&(cl(i.data()||{}),r())},()=>{});ln.push(a)}catch{}return()=>{clearTimeout(n),ln.forEach(a=>{try{a()}catch{}}),ln=[]}}async function Wt(){const t=Xt();if(!t)return y.loadError="Firebase is unavailable. Check your internet connection and retry.",y.ready=!0,!1;y.loadingData=!0,y.loadError="";try{const[e,n,r,o,a,i,s,l,c,u,p,d,h,f,b]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);Ds=e.docs.map(Vt),Is=s.docs.map(Vt),Wa(),y.matches=n.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.news=r.docs.map(Vt).sort((g,S)=>(S.pinned?1:0)-(g.pinned?1:0)||(S.createdMs||0)-(g.createdMs||0)),y.honours=o.empty?ar.map(g=>({...g})):o.docs.map(Vt).sort((g,S)=>(g.order||999)-(S.order||999)),y.gallery=a.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.socials=i.empty?sr.map(g=>({...g})):i.docs.map(Vt).sort((g,S)=>(g.order||999)-(S.order||999)),y.stats=l.docs.map(Vt),y.achievements=c.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.availability=u.docs.map(Vt),y.lineups=p.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.records=d.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.tournaments=h.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.opponents=f.docs.map(Vt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.updates=b.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(Vt).sort((g,S)=>(S.pinned?1:0)-(g.pinned?1:0)||(S.createdMs||0)-(g.createdMs||0));try{const g=await t.collection("BrandSettings").doc("main").get();g.exists&&cl(g.data()||{})}catch{y.brandLogo=J.logoPath}return y.ready=!0,!0}catch(e){return console.error("Team data load failed",e),y.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",y.ready=!0,!1}finally{y.loadingData=!1}}async function Os(t){var r,o,a,i;const e=Re(),n=Xt();if(!t||!n)return y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const s=await n.collection("Accounts").doc(t.uid).get();if(!s.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=s.data()||{};if(l.active!==!0)return await((o=e==null?void 0:e.signOut)==null?void 0:o.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return y.user=t,y.account=l,y.role="admin",y.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(y.players.some(p=>p.id===c)||Pe.some(p=>p.id===c))?(y.user=t,y.account=l,y.role="player",y.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(s){return console.error("Account verification failed",s),await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:(s==null?void 0:s.code)||"VERIFICATION_ERROR"}}}async function Fs(t,e){const n=Re();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=Oi(t),o=String(e||"");if(!r||!o)throw new Error("EMAIL_PASSWORD_REQUIRED");const a=await n.signInWithEmailAndPassword(r,o),i=await Os(a.user);if(!i.ok){const s=new Error(i.reason||"ACCOUNT_NOT_AUTHORIZED");throw s.code=i.reason,s}return await Wt(),i}async function Tu(t){const e=String(t||"");if(!e){const i=new Error("PASSWORD_REQUIRED");throw i.code="PASSWORD_REQUIRED",i}const n=await Gn(e);if(!(n?n===ku:!1)){const i=new Error("INVALID_ADMIN_PASSWORD");throw i.code="INVALID_ADMIN_PASSWORD",i}y.apkAdminUnlocked=!0,y.role="admin",Ls(!0);let o=zn();const a=Re();if(a&&!o)for(const i of cd)try{const s=await a.signInWithEmailAndPassword(i,e),l=await Os(s.user);if(l.ok&&l.role==="admin"){o=!0;break}}catch{}try{await Wt()}catch{}return{ok:!0,role:"admin",cloudSynced:o}}async function Ru(t,e){const n=String(t).trim().toUpperCase(),r=Rs[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const o=String(e||""),a=o.trim();if(!a){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const i=await Gn(o),s=a!==o?await Gn(a):i;if(!(i===r||s===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}y.apkPlayerId=n,ir(n),Dt()||(y.role="player",y.playerId=n);try{await Wt()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:ea(n)}}async function Lu(t,e){var s,l,c;const n=String(t||"").trim().toUpperCase(),r=String(e||""),o=r.trim();if(!n||!o)return!1;const a=Rs[n];if(a){const u=await Gn(r),p=o!==r?await Gn(o):u;if(u===a||p===a)return!0}const i=Re();if((s=i==null?void 0:i.currentUser)!=null&&s.email&&ea(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const u=window.firebase.auth.EmailAuthProvider.credential(i.currentUser.email,r);return await i.currentUser.reauthenticateWithCredential(u),!0}catch{return!1}return!1}async function Nu(t,e){const n=await Fs(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const o=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw o.code="NOT_PLAYER_ACCOUNT",o}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return y.apkPlayerId=n.playerId,ir(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function Bu(t,e){const n=await Fs(t,e);if(n.role!=="admin"){await ol();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return y.apkAdminUnlocked=!0,y.role="admin",Ls(!0),n}async function Du(t){const e=Re();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=Oi(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function sl(){if(el(),y.apkPlayerId=null,ir(null),y.role==="player"||y.account&&y.account.role==="player"){const t=Re();if(t)try{await t.signOut()}catch{}y.user=null,y.account=null}y.apkAdminUnlocked?(y.role="admin",y.playerId=null):(y.role="guest",y.playerId=null)}async function ol(){el(),y.apkAdminUnlocked=!1,y.apkPlayerId=null,Ls(!1),ir(null);const t=Re();if(t)try{await t.signOut()}catch{}y.user=null,y.account=null,y.role="guest",y.playerId=null}function Iu(t){const e=Re();return e?e.onAuthStateChanged(async n=>{if(!n){if(y.user=null,y.account=null,y.apkAdminUnlocked){y.role="admin",y.playerId=null,y.authChecked=!0,t({role:"admin",verified:!0});return}if(y.apkPlayerId){y.role="player",y.playerId=y.apkPlayerId,y.authChecked=!0,t({role:"player",playerId:y.apkPlayerId,verified:!0});return}y.role="guest",y.playerId=null,y.authChecked=!0,t({role:"guest",verified:!1});return}const r=await Os(n);if(y.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(y.apkPlayerId=r.playerId,ir(r.playerId)),!r.ok&&y.apkAdminUnlocked){y.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&y.apkPlayerId){y.role="player",y.playerId=y.apkPlayerId,t({role:"player",playerId:y.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(y.authChecked=!0,y.apkAdminUnlocked?(y.role="admin",t({role:"admin",verified:!0})):y.apkPlayerId?(y.role="player",y.playerId=y.apkPlayerId,t({role:"player",playerId:y.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function Us(t){return t?Dt()||Me()===t?!0:!!(y.user&&y.account&&y.account.active===!0&&y.role==="player"&&y.playerId===t):!1}const ja="rdm_apk_pending_sync_v1";let ba=!1;function qs(){try{const t=JSON.parse(localStorage.getItem(ja)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function il(t){try{!Array.isArray(t)||!t.length?localStorage.removeItem(ja):localStorage.setItem(ja,JSON.stringify(t.slice(-40)))}catch{}if(typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-sync-queue-changed"))}catch{}}function Va(){return qs().length}function le(t){const e=qs(),n=`${t.type}:${t.collection||""}:${t.docId||t.playerId||""}`,r=n&&!n.endsWith(":")?e.filter(o=>`${o.type}:${o.collection||""}:${o.docId||o.playerId||""}`!==n):e;r.push({...t,queuedAt:Date.now()}),il(r)}async function Tr(){var o,a;if(ba)return{synced:0,remaining:Va()};const t=Xt();if(!t||typeof navigator<"u"&&navigator.onLine===!1)return{synced:0,remaining:Va()};const e=qs();if(!e.length)return{synced:0,remaining:0};ba=!0;const n=[];let r=0;try{for(const i of e)try{if(i.type==="profile"&&i.playerId){const s=y.players.find(c=>c.id===i.playerId)||Pe.find(c=>c.id===i.playerId),l=i.docId||(s==null?void 0:s._profileUid)||`profile_${i.playerId}`;await t.collection("PlayerProfiles").doc(l).set(Pt("PlayerProfiles",i.payload),{merge:!0}),i.teamPatch&&await t.collection("TeamPlayers").doc(i.playerId).set(Pt("TeamPlayers",i.teamPatch),{merge:!0}).catch(()=>{}),r++}else if(i.type==="availability"&&i.playerId)await t.collection("Availability").doc(i.playerId).set(Pt("Availability",i.payload),{merge:!0}),r++;else if(i.type==="cloudPin"&&i.playerId)await t.collection("TeamPlayers").doc(i.playerId).set(Pt("TeamPlayers",{id:i.playerId,pass:String(i.token||""),updatedMs:Date.now()}),{merge:!0}),r++;else if(i.type==="upsert"&&i.collection){const s=Pt(i.collection,i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection(i.collection).doc(l).set(s,{merge:!0}):await t.collection(i.collection).add(Pt(i.collection,{...i.payload,createdMs:((o=i.payload)==null?void 0:o.createdMs)||Date.now()})),r++}else if(i.type==="match"){const s=Pt("Matches",i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection("Matches").doc(l).set(s,{merge:!0}):await t.collection("Matches").add(Pt("Matches",{...i.payload,createdMs:((a=i.payload)==null?void 0:a.createdMs)||Date.now()})),r++}else i.type==="player"&&i.playerId&&(await t.collection("TeamPlayers").doc(i.playerId).set(Pt("TeamPlayers",i.playerPayload),{merge:!0}),await t.collection("PlayerProfiles").doc(i.profileDocId||`profile_${i.playerId}`).set(Pt("PlayerProfiles",i.profPayload),{merge:!0}),r++)}catch(s){zt(s)||n.push(i)}il(n),r>0&&await Wt().catch(()=>{})}finally{ba=!1}return{synced:r,remaining:n.length}}typeof window<"u"&&!window.__rdmApkQueueOnlineBound&&(window.__rdmApkQueueOnlineBound=!0,window.addEventListener("online",()=>{Tr().catch(()=>{})}));async function Ou(t,e){const n=String(t||"").trim().toUpperCase();if(!n)return!1;const r=Xt();if(!r||typeof navigator<"u"&&navigator.onLine===!1)return le({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0};try{return await r.collection("TeamPlayers").doc(n).set(Pt("TeamPlayers",{id:n,pass:String(e||""),updatedMs:Date.now()}),{merge:!0}),!0}catch(o){return zt(o)?!1:(le({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0})}}async function Rn(t,e){const n=Xt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Us(t))throw new Error("NOT_ALLOWED");const r=y.players.find(l=>l.id===t)||Pe.find(l=>l.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const o=r._profileUid||`profile_${t}`,a=Array.isArray(e.socials)?e.socials.slice(0,3).map(l=>({name:String((l==null?void 0:l.name)||"").trim()||"Social",url:String((l==null?void 0:l.url)||"").trim()})):(r.socials||[]).slice(0,3),i={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:a,updatedMs:Date.now(),updatedAt:Ns()};"image"in e&&(i.image=String(e.image||""));const s="jersey"in e||"image"in e?{id:t,jersey:i.jersey,updatedMs:i.updatedMs,..."image"in e?{image:i.image}:{}}:null;if(Object.assign(r,{jersey:i.jersey,nick:i.nick,bio:i.bio,socials:a,..."image"in e?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"profile",playerId:t,docId:o,payload:i,teamPatch:s}),{queued:!0};try{if(await n.collection("PlayerProfiles").doc(o).set(Pt("PlayerProfiles",i),{merge:!0}),s)try{await n.collection("TeamPlayers").doc(t).set(Pt("TeamPlayers",s),{merge:!0})}catch{}return await Wt(),!0}catch(l){if(!zt(l))return le({type:"profile",playerId:t,docId:o,payload:i,teamPatch:s}),{queued:!0};throw Le(l)}}async function ll(t,e){const n=Xt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!Us(t))throw new Error("NOT_ALLOWED");const o=y.availability.findIndex(a=>a.playerId===t);if(o>=0?y.availability[o]={...y.availability[o],status:r}:y.availability.push({playerId:t,status:r,_docId:t}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};try{return await n.collection("Availability").doc(t).set(Pt("Availability",{playerId:t,status:r}),{merge:!0}),await Wt(),!0}catch(a){if(!zt(a))return le({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};throw Le(a)}}async function Bt(t,e,n){const r=Xt();if(!r||!Dt())throw new Error("ADMIN_REQUIRED");const o=Pt(t,n),a=e&&!String(e).startsWith("loc_")?String(e):"";if(typeof navigator<"u"&&navigator.onLine===!1)return le({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const s=t==="Honours"?ar:sr,l=r.batch();s.forEach(c=>{if(c._docId&&c._docId!==a){const{_docId:u,...p}=c;l.set(r.collection(t).doc(u),Pt(t,p),{merge:!0})}}),await l.commit()}return a?await r.collection(t).doc(a).set(o,{merge:!0}):await r.collection(t).add(Pt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Wt(),!0}catch(i){if(!zt(i))return le({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};throw Le(i)}}async function ya(t,e){const n=Xt();if(!n||!Dt())throw new Error("ADMIN_REQUIRED");const r=Pt("Matches",e),o=t&&!String(t).startsWith("loc_")?String(t):"",a=i=>{const s={...e};typeof s.note=="string"&&(/\[\[RDM_BEST\]\]/.test(s.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(s.note))&&(/\[\[RDM_BEST\]\]/.test(s.note)&&(s.isBestMatch=!0,s.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(s.note)&&(s.statsSynced=!0),s.note=Bs(s.note));const l=y.matches.findIndex(c=>c._docId===i||t&&c._docId===t);if(l>=0?y.matches[l]={...y.matches[l],...s,_docId:i}:y.matches.unshift({...s,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}};if(typeof navigator<"u"&&navigator.onLine===!1){const i=t||`loc_${Date.now()}`;return a(i),le({type:"match",docId:o,payload:e}),i}try{let i=o;return o?await n.collection("Matches").doc(o).set(r,{merge:!0}):i=(await n.collection("Matches").add(Pt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id,a(i),i}catch(i){if(!zt(i)){const s=t||`loc_${Date.now()}`;return a(s),le({type:"match",docId:o,payload:e}),s}throw Le(i)}}async function Fu(t,e){const n=Xt();if(!n||!Dt())throw new Error("ADMIN_REQUIRED");const r=Date.now(),o=y.players.find(p=>p.id===t),a=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(o==null?void 0:o.socials)?o.socials.slice(0,3):[],i={id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},s=Pt("TeamPlayers",i),l=(o==null?void 0:o._profileUid)||`profile_${t}`,c={playerId:t,name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:String(e.nick??(o==null?void 0:o.nick)??"").trim(),bio:String(e.bio??(o==null?void 0:o.bio)??"").trim(),socials:a,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},u=Pt("PlayerProfiles",c);if(o&&Object.assign(o,{name:i.name,role:i.role,detail:i.detail,jersey:i.jersey,nick:c.nick,bio:c.bio,socials:a,..."image"in i?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};try{return await n.collection("TeamPlayers").doc(t).set(s,{merge:!0}),await n.collection("PlayerProfiles").doc(l).set(u,{merge:!0}),await Wt(),!0}catch(p){if(!zt(p))return le({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};throw Le(p)}}async function Uu(t){const e=Xt();if(!e||!Dt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=Pt("BrandSettings",{appVersion:String(t.appVersion||J.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:y.appVersionCode||Ct.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||J.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||J.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Wt()}catch(o){throw Le(o)}}function cl(t){t&&(t.logo&&!hn(t.logo)&&(y.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(y.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(y.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(y.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(y.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(y.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(y.forceUpdate=!!t.forceUpdate))}async function qu(){const t=await Vi();return t&&(t.versionName||t.versionCode)&&(y.nativeVersionName=String(t.versionName||Ct.versionName).trim(),y.nativeVersionCode=Number(t.versionCode)||Ct.versionCode,y.otaBuild=Number(t.otaBuild)||0,y.otaVersion=String(t.otaVersion||""),y.canInstallPackages=!!t.canInstallPackages),t}function Kn(){var a;const t=y.nativeVersionName||Ct.versionName,e=Number(y.nativeVersionCode)||Ct.versionCode,n=[];(y.appVersion||y.appVersionCode)&&n.push({versionName:y.appVersion||t,versionCode:Number(y.appVersionCode)||e,apkDownloadUrl:y.apkDownloadUrl||J.apkDownloadUrl,apkReleasesUrl:y.apkReleasesUrl||J.apkReleasesUrl,notes:y.updateNotes||"",forceUpdate:!!y.forceUpdate}),y.remoteVersionInfo&&n.push(y.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:y.apkDownloadUrl||J.apkDownloadUrl,apkReleasesUrl:y.apkReleasesUrl||J.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(i=>{const s=String(i.versionName||"0.0.0").trim(),l=Number(i.versionCode)||0,c=Da(r.versionName,s)<0,u=Da(r.versionName,s)===0&&l>r.versionCode;(c||u||l>r.versionCode)&&(r={versionName:s||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(i.apkDownloadUrl||""))?String(i.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(i.apkReleasesUrl||""))?String(i.apkReleasesUrl).trim():r.apkReleasesUrl,notes:i.notes||r.notes,forceUpdate:!!(i.forceUpdate||r.forceUpdate)})}),{hasUpdate:Qi({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(y.otaBuild)||0,otaVersion:y.otaVersion||"",canInstallPackages:!!y.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((a=y.remoteVersionInfo)==null?void 0:a.source)||"metadata.json"}}async function Hu(){await qu().catch(()=>null);const t=await Ji({isNative:Je()}).catch(()=>null);if(t)return y.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},Kn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!Je()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${id}?t=${Date.now()}`);for(const o of r)try{const a=await fetch(o,{cache:"no-store",signal:e==null?void 0:e.signal});if(!a.ok)continue;const i=await a.json();if(i&&(i.versionName||i.versionCode)){y.remoteVersionInfo={versionName:String(i.versionName||Ct.versionName).trim(),versionCode:Number(i.versionCode)||Ct.versionCode,apkDownloadUrl:String(i.apkDownloadUrl||J.apkDownloadUrl).trim(),apkReleasesUrl:String(i.apkReleasesUrl||J.apkReleasesUrl).trim(),notes:String(i.notes||""),forceUpdate:!!i.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),Kn()}async function Ga(){const t=await Kd(ld).catch(()=>({updated:!1})),e=await Hu();return{otaResult:t,apkUpdate:e}}async function Wu(t,e){const n=Xt();if(!n||!Dt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const o=t==="Honours"?ar:sr,a=n.batch();o.forEach(i=>{if(i._docId&&i._docId!==String(e)){const{_docId:s,...l}=i;a.set(n.collection(t).doc(s),rl({...l,updatedAt:Ns()}),{merge:!0})}}),await a.commit(),await Wt();return}await n.collection(t).doc(String(e)).delete(),await Wt()}catch(r){throw Le(r)}}async function ju(t){const e=Xt();if(!e||!Dt()||!t)throw new Error("ADMIN_REQUIRED");const n=Pe.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(Pt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Wt()}catch(r){throw Le(r)}}async function Vu(t,e,n){const r=Xt();if(!r||!Dt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const o=await r.collection(t).where("pinned","==",!0).get();if(!o.empty){const a=r.batch();o.docs.forEach(i=>{i.id!==e&&a.set(i.ref,Pt(t,{pinned:!1}),{merge:!0})}),await a.commit()}}await r.collection(t).doc(e).set(Pt(t,{pinned:!!n}),{merge:!0}),await Wt()}catch(o){throw Le(o)}}function Ge(t,e=960,n=.74){return new Promise((r,o)=>{if(!t)return r("");const a=new FileReader;a.onerror=()=>o(new Error("READ_FAILED")),a.onload=()=>{const i=new Image;i.onerror=()=>o(new Error("IMAGE_INVALID")),i.onload=()=>{const s=Math.min(1,e/Math.max(i.width,i.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(i.width*s)),l.height=Math.max(1,Math.round(i.height*s)),l.getContext("2d").drawImage(i,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return o(new Error("IMAGE_TOO_LARGE"));r(c)},i.src=a.result},a.readAsDataURL(t)})}const za="__rdmPremiumSelectAttached";let wr=null,va=null,Ka=null,Sa=!1;function Gu(t){Ka=typeof t=="function"?t:null}function Ne(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wa(t){const e=String(t||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!e)return"RD";const n=e.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}function dl(t,e){var s;const n=String(t||"").trim(),r=String((e==null?void 0:e.value)??""),o=((s=e==null?void 0:e.getAttribute)==null?void 0:s.call(e,"data-sub"))||"",a=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(a)return{title:a[1].trim(),sub:o||a[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(r)||/\bRDM\d+\b/i.test(n),initials:wa(a[1])};const i=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return i?{title:i[1].trim(),sub:o||i[2].trim(),isEntity:/\bRDM\d+\b/i.test(r),initials:wa(i[1])}:{title:n||"Select Option",sub:o,isEntity:/^RDM\d+$/i.test(r),initials:wa(n)}}function zu(t){const e=t.getAttribute("data-select-title");if(e)return e.trim();const n=t.getAttribute("aria-label");if(n)return n.trim();const r=t.closest("label");if(r){const o=r.querySelector(":scope > span, :scope > .proLabel");if(o!=null&&o.textContent)return o.textContent.replace(/\*/g,"").trim();const a=r.cloneNode(!0);a.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(s=>s.remove());const i=a.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(i)return i}if(t.id){const o=document.querySelector(`label[for="${CSS.escape(t.id)}"]`);if(o!=null&&o.textContent)return o.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function Ku(t){var e;return(e=t==null?void 0:t.options)!=null&&e.length?t.selectedIndex>=0&&t.options[t.selectedIndex]?t.options[t.selectedIndex]:t.options[0]||null:null}function Ve(t){if(!t||!t._rdmTrigger)return;const e=t._rdmTrigger,n=t._rdmWrap,r=Ku(t),o=r?r.textContent.trim():"Select…",a=dl(o,r),i=e.querySelector(".rdmSelectTriggerValue"),s=e.querySelector(".rdmSelectTriggerMeta");i&&(i.textContent=a.title),s&&(a.sub?(s.textContent=a.sub,s.hidden=!1):(s.textContent="",s.hidden=!0));const l=!!t.disabled;e.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!t.hidden)}function Ln(t=!0){if(!wr)return;const{overlay:e,trigger:n,cleanup:r}=wr;if(wr=null,r==null||r(),e.classList.remove("is-open"),setTimeout(()=>e.remove(),180),t&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function ka(t){var b;if(!t||t.disabled||!((b=t.options)!=null&&b.length))return;Ln(!1);const e=zu(t),n=Array.from(t.options),r=t.value,o=t.selectedIndex,a=n.length>=7||t.getAttribute("data-searchable")==="true",i=document.createElement("div");i.className="rdmSelectOverlay",i.setAttribute("role","presentation");const s=n.map((g,S)=>{const w=dl(g.textContent,g),k=g.getAttribute("data-avatar")||(Ka?Ka(g.value,g):""),A=S===o||o<0&&g.value===r;return{idx:S,value:g.value,disabled:!!g.disabled,rawText:g.textContent.trim(),title:w.title,sub:w.sub,isEntity:w.isEntity||!!k,initials:w.initials,avatarUrl:k||"",selected:A}}),l=g=>g.length?g.map(S=>`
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
            ${S.avatarUrl?`<img src="${Ne(S.avatarUrl)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}
            <span>${Ne(S.initials)}</span>
          </span>
        `:""}
        <span class="rdmSelectOptionText">
          <span class="rdmSelectOptionTitle">${Ne(S.title)}</span>
          ${S.sub?`<span class="rdmSelectOptionSub">${Ne(S.sub)}</span>`:""}
        </span>
        <span class="rdmSelectCheck" aria-hidden="true">
          ${S.selected?'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':""}
        </span>
      </button>
    `).join(""):'<div class="rdmSelectEmpty">No matching option found</div>';i.innerHTML=`
    <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${Ne(e)}">
      <div class="rdmSelectHandle" aria-hidden="true"></div>
      <div class="rdmSelectHead">
        <div class="rdmSelectHeadText">
          <span class="rdmSelectKicker">Choose Option</span>
          <h3 class="rdmSelectTitle">${Ne(e)}</h3>
          <span class="rdmSelectCount">${s.length} ${s.length===1?"option":"options"}</span>
        </div>
        <button type="button" class="rdmSelectClose" aria-label="Close selector">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      ${a?`
        <div class="rdmSelectSearchWrap">
          <svg class="rdmSelectSearchIcon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input type="search" class="rdmSelectSearchInput" placeholder="Search ${Ne(e.toLowerCase())}..." autocomplete="off">
        </div>
      `:""}
      <div class="rdmSelectList" role="listbox" aria-label="${Ne(e)}">
        ${l(s)}
      </div>
    </div>
  `,document.body.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-open"));const c=i.querySelector(".rdmSelectList"),u=i.querySelector(".rdmSelectSearchInput"),p=i.querySelector(".rdmSelectClose"),d=t._rdmTrigger;d&&d.setAttribute("aria-expanded","true");const h=g=>{const S=Number(g),w=t.options[S];if(!w||w.disabled)return;const k=t.selectedIndex!==S||t.value!==w.value;t.selectedIndex=S,t.value!==w.value&&(t.value=w.value),Ve(t),Ln(!0),k&&(t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",g=>{const S=g.target.closest(".rdmSelectOption");S&&!S.disabled&&h(S.dataset.optIdx)}),u&&u.addEventListener("input",()=>{const g=u.value.trim().toLowerCase(),S=g?s.filter(w=>`${w.rawText} ${w.title} ${w.sub} ${w.value}`.toLowerCase().includes(g)):s;c.innerHTML=l(S)}),p==null||p.addEventListener("click",()=>Ln(!0)),i.addEventListener("click",g=>{g.target===i&&Ln(!0)});const f=g=>{var S;if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),Ln(!0);return}if(g.key==="ArrowDown"||g.key==="ArrowUp"){const w=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!w.length)return;g.preventDefault();const k=w.findIndex($=>$===document.activeElement),A=g.key==="ArrowDown"?k<w.length-1?k+1:0:k>0?k-1:w.length-1;(S=w[A])==null||S.focus()}};document.addEventListener("keydown",f,!0),wr={overlay:i,trigger:d,cleanup:()=>{document.removeEventListener("keydown",f,!0),d&&d.setAttribute("aria-expanded","false")}},setTimeout(()=>{var S,w;const g=c.querySelector(".rdmSelectOption.is-selected");g&&g.scrollIntoView({block:"center",behavior:"instant"}),u&&((S=window.matchMedia)!=null&&S.call(window,"(pointer: fine)").matches)?u.focus({preventScroll:!0}):(w=g||c.querySelector(".rdmSelectOption"))==null||w.focus({preventScroll:!0})},45)}function Yu(t){var a;if(!t||t[za]||t.hasAttribute("data-native-select")||t.multiple)return;t[za]=!0;const e=document.createElement("div");e.className="rdmSelectWrap",t.className&&(e.dataset.sourceClass=t.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(a=t.parentNode)==null||a.insertBefore(e,t),e.appendChild(n),e.appendChild(t),t.classList.add("rdmNativeSelectHidden"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-hidden","true"),t._rdmTrigger=n,t._rdmWrap=e,n.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),ka(t)}),n.addEventListener("keydown",i=>{(i.key==="ArrowDown"||i.key==="ArrowUp"||i.key===" "||i.key==="Enter")&&(i.preventDefault(),ka(t))}),t.addEventListener("change",()=>Ve(t)),t.addEventListener("invalid",i=>{i.preventDefault(),n.focus({preventScroll:!1}),ka(t)});const r=t.form;r&&!r.__rdmSelectResetBound&&(r.__rdmSelectResetBound=!0,r.addEventListener("reset",()=>{requestAnimationFrame(()=>Yn(r))}));try{const i=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),s=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");i!=null&&i.get&&(i!=null&&i.set)&&Object.defineProperty(t,"value",{configurable:!0,get(){return i.get.call(this)},set(l){i.set.call(this,l),Ve(this)}}),s!=null&&s.get&&(s!=null&&s.set)&&Object.defineProperty(t,"selectedIndex",{configurable:!0,get(){return s.get.call(this)},set(l){s.set.call(this,l),Ve(this)}})}catch{}new MutationObserver(()=>Ve(t)).observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),Ve(t)}function Yn(t=document){if(!t)return;(t instanceof Element||t instanceof Document?t:document).querySelectorAll("select").forEach(r=>{r[za]?Ve(r):Yu(r)})}function Xu(){Yn(document),!(va||!document.body)&&(va=new MutationObserver(t=>{var e;for(const n of t)if(n.type==="childList"&&((e=n.addedNodes)!=null&&e.length)){Sa||(Sa=!0,requestAnimationFrame(()=>{Sa=!1,Yn(document)}));break}}),va.observe(document.body,{childList:!0,subtree:!0}))}let qn=[];function q(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function De(){return!!document.querySelector(".rdmSelectOverlay")||qn.length>0}function ul(){const t=document.querySelector(".rdmSelectOverlay");if(t){const n=t.querySelector(".rdmSelectClose");return n?n.click():t.remove(),!0}const e=qn.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function me(t){return qn.push(t),()=>{qn=qn.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function pl(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function Sn({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:o,onPermissionDenied:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${m(t)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${m(e)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${m(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(i);const s=me(i);i.querySelector("[data-cancel]").onclick=s,i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",l=>{l.target===i&&s()}),i.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await o(),s()}catch(u){if(pl(u)&&typeof a=="function"){s(),a(u);return}c.disabled=!1,q((u==null?void 0:u.message)||"Action failed")}}}function ye({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:o,onPermissionDenied:a}){const i=document.createElement("div");i.className="sheetOverlay show";const s=n.map(c=>{const u=c.required?"required":"",p=m(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${m(c.label)}</span>
          <textarea name="${m(c.name)}" rows="${c.rows||4}" placeholder="${m(c.placeholder||"")}" ${u}>${p}</textarea>
        </label>
      `;if(c.type==="select"){const d=(c.options||[]).map(h=>{const f=typeof h=="object"?h.value:h,b=typeof h=="object"?h.label:h,g=String(f)===String(c.value??"")?"selected":"";return`<option value="${m(f)}" ${g}>${m(b)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${m(c.label)}</span>
          <select name="${m(c.name)}">${d}</select>
        </label>
      `}return c.type==="checkbox"?`
        <label class="checkboxRow">
          <input type="checkbox" name="${m(c.name)}" ${c.checked?"checked":""}>
          <span>${m(c.label)}</span>
        </label>
      `:c.type==="file"?`
        <label class="fieldBlock">
          <span>${m(c.label)}</span>
          <input type="file" name="${m(c.name)}" accept="image/*" ${u}>
        </label>
      `:`
      <label class="fieldBlock">
        <span>${m(c.label)}</span>
        <input type="${m(c.type||"text")}" name="${m(c.name)}" value="${p}" placeholder="${m(c.placeholder||"")}" ${u}>
      </label>
    `}).join("");i.innerHTML=`
    <form class="sheetCard formSheet" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${m(t)}</h3>
          ${e?`<p class="sheetSub">${m(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${s}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${m(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(i),Yn(i);const l=me(i);i.querySelector("[data-cancel]").onclick=l,i.querySelector("[data-close-sheet]").onclick=l,i.addEventListener("click",c=>{c.target===i&&l()}),i.querySelector("form").onsubmit=async c=>{c.preventDefault();const u=c.currentTarget,p=u.querySelector('[type="submit"]');p.disabled=!0;try{const d={};n.forEach(h=>{var b;const f=u.elements[h.name];f&&(h.type==="checkbox"?d[h.name]=f.checked:h.type==="file"?d[h.name]=((b=f.files)==null?void 0:b[0])||null:h.type==="textarea"?d[h.name]=String(f.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):d[h.name]=String(f.value??"").trim())}),await o(d),l()}catch(d){if(pl(d)&&typeof a=="function"){l(),a(d);return}p.disabled=!1,q((d==null?void 0:d.message)||"Save failed")}}}function $a({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
    <div class="sheetCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>App Appearance</h3>
          <p class="sheetSub">4 clean decorated team palettes — 2 Light &amp; 2 Dark</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="themeChoiceList">
        ${$s.map(o=>`
          <button type="button" class="themeChoiceRow ${t===o.id?"active":""}" data-pick-theme="${o.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${o.swatches.map(a=>`<span style="background:${a}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${m(o.label)}</strong>
              <span>${m(o.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===o.id?"Active":o.dark?"Dark":"Light"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=me(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",o=>{o.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(o=>{o.addEventListener("click",()=>{e(o.dataset.pickTheme),r()})})}function Ya(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${m(e||"Team Gallery")}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${m(t)}" alt="${m(e||"Gallery image")}" referrerPolicy="no-referrer">
    </div>
  `,document.body.appendChild(n);const r=me(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",o=>{(o.target===n||o.target.classList.contains("lightboxCanvas"))&&r()})}function Ju({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var o;const n=(o=e.files)==null?void 0:o[0];if(!n)return;const r=new FileReader;r.onload=()=>{const a=new Image;a.onload=()=>{const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
        `,document.body.appendChild(i);const s=me(i);i.querySelector("[data-close-sheet]").onclick=s;const l=i.querySelector("#rdmCropCanvas"),c=i.querySelector("#rdmCropZoom"),u=l.getContext("2d"),p={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},d=()=>{u.clearRect(0,0,300,300);const f=Math.max(300/a.width,300/a.height)*p.scale,b=a.width*f,g=a.height*f,S=(300-b)/2+p.x,w=(300-g)/2+p.y;u.save(),u.beginPath(),u.arc(150,150,146,0,Math.PI*2),u.clip(),u.drawImage(a,S,w,b,g),u.restore()};d(),c.oninput=h=>{p.scale=Number(h.target.value)||1,d()},l.onpointerdown=h=>{p.drag=!0,p.lx=h.clientX,p.ly=h.clientY,l.setPointerCapture(h.pointerId)},l.onpointermove=h=>{p.drag&&(p.x+=h.clientX-p.lx,p.y+=h.clientY-p.ly,p.lx=h.clientX,p.ly=h.clientY,d())},l.onpointerup=()=>{p.drag=!1},i.querySelector("[data-cancel]").onclick=s,i.addEventListener("click",h=>{h.target===i&&s()}),i.querySelector("[data-save]").onclick=async h=>{const f=h.currentTarget;f.disabled=!0;try{const b=document.createElement("canvas");b.width=320,b.height=320,b.getContext("2d").drawImage(l,0,0,320,320);const g=b.toDataURL("image/jpeg",.72);await t(g),s()}catch(b){f.disabled=!1,q((b==null?void 0:b.message)||"Photo save failed")}}},a.src=r.result},r.readAsDataURL(n)},e.click()}async function Qu({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:o}){var N;try{(N=document.fonts)!=null&&N.ready&&await Promise.race([document.fonts.ready,new Promise(X=>setTimeout(X,400))])}catch{}const a=1080,s=document.createElement("canvas").getContext("2d"),l=(X,rt,Z,et)=>{X.font=et;const dt=String(rt||"").replace(/\r/g,"").split(`
`),V=[];for(const D of dt){const F=D.trim();if(!F){V.length&&V[V.length-1]!==""&&V.push("");continue}const Y=F.split(/\s+/);let nt="";for(const ct of Y){const pt=nt?`${nt} ${ct}`:ct;if(X.measureText(pt).width<=Z)nt=pt;else if(nt&&V.push(nt),X.measureText(ct).width<=Z)nt=ct;else{let K="";for(const ot of ct)X.measureText(K+ot).width<=Z?K+=ot:(K&&V.push(K),K=ot);nt=K}}nt&&V.push(nt)}for(;V.length&&V[V.length-1]==="";)V.pop();return V},c=ie[t.id]||t.id,u=_(t.name||"RDM Player"),p=_(t.role||"Squad Member"),d=_(t.detail||""),h=_(t.nick||""),f=_(n||"Squad Member"),b=_(t.bio||""),g=(Array.isArray(t.socials)?t.socials:[]).filter(X=>X&&(typeof X=="string"||X.url||X.name)),S=l(s,u,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),w=d?l(s,d,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],k=b?l(s,b,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],A=Math.max(1,S.length)*56,$=w.length?w.length*32+12:0,x=h?34:0,O=r>0?44:0,M=440+A+$+x+O,T=114,B=386,G=k.length?96+k.length*32:120,E=g.length?Math.ceil(g.length/2):0,I=E?88+E*80:0,Q=148,L=68,U=24;let j=24+M+U+T+U+B+U+G;I&&(j+=U+I),j+=U+Q;const st=Math.max(1520,j+88),C=document.createElement("canvas");C.width=a,C.height=st;const v=C.getContext("2d"),W=async X=>{const rt=String(X||"").trim();if(!rt)throw new Error("empty image");const Z=et=>new Promise((dt,V)=>{const D=new Image;!et.startsWith("data:")&&!et.startsWith("blob:")&&(D.crossOrigin="anonymous");const F=setTimeout(()=>V(new Error("image timeout")),6500);D.onload=()=>{clearTimeout(F),dt(D)},D.onerror=()=>{clearTimeout(F),V(new Error("image load failed"))},D.src=et});if(/^https?:\/\//i.test(rt)&&typeof fetch=="function"){const et=typeof AbortController<"u"?new AbortController:null,dt=et?setTimeout(()=>{try{et.abort()}catch{}},6e3):null;try{const V=await fetch(rt,{mode:"cors",credentials:"omit",cache:"no-store",signal:et==null?void 0:et.signal});if(V.ok){const D=await V.blob(),F=URL.createObjectURL(D);return R.push(F),await Z(F)}}catch{}finally{dt&&clearTimeout(dt)}}return await Z(rt)},R=[];try{const X=(lt,ft,xt,Ft,He)=>{const jt=Math.min(He,xt/2,Ft/2);v.beginPath(),v.moveTo(lt+jt,ft),v.arcTo(lt+xt,ft,lt+xt,ft+Ft,jt),v.arcTo(lt+xt,ft+Ft,lt,ft+Ft,jt),v.arcTo(lt,ft+Ft,lt,ft,jt),v.arcTo(lt,ft,lt+xt,ft,jt),v.closePath()},rt=(lt,ft,xt,Ft,He,jt,ge,pa=1.5)=>{X(lt,ft,xt,Ft,He),jt&&(v.fillStyle=jt,v.fill()),ge&&(v.strokeStyle=ge,v.lineWidth=pa,v.stroke())},Z=v.createLinearGradient(0,0,0,st);Z.addColorStop(0,"#E9EAF0"),Z.addColorStop(.45,"#F5F5F7"),Z.addColorStop(1,"#E6E7ED"),v.fillStyle=Z,v.fillRect(0,0,a,st);const et=v.createRadialGradient(a/2,160,40,a/2,160,560);et.addColorStop(0,"rgba(200, 30, 37, 0.10)"),et.addColorStop(1,"rgba(200, 30, 37, 0)"),v.fillStyle=et,v.fillRect(0,0,a,720),v.save(),v.shadowColor="rgba(15, 23, 42, 0.16)",v.shadowBlur=44,v.shadowOffsetY=16,rt(44,44,a-88,st-88,44,"#FFFFFF",null),v.restore();const dt=v.createLinearGradient(44,44,a-44,st-44);dt.addColorStop(0,"#D4AF37"),dt.addColorStop(.5,"#C81E25"),dt.addColorStop(1,"#D4AF37"),rt(44,44,a-88,st-88,44,null,dt,3);const V=68,D=L,F=a-136;v.save(),X(V,D,F,M,34),v.clip();const Y=v.createLinearGradient(V,D,V+F,D+M);Y.addColorStop(0,"#090B12"),Y.addColorStop(.52,"#1D0A12"),Y.addColorStop(1,"#10162B"),v.fillStyle=Y,v.fillRect(V,D,F,M),v.strokeStyle="rgba(245, 200, 105, 0.045)",v.lineWidth=26;for(let lt=V-240;lt<V+F+240;lt+=108)v.beginPath(),v.moveTo(lt,D+M),v.lineTo(lt+280,D),v.stroke();v.fillStyle="rgba(255, 255, 255, 0.032)";for(let lt=V+24;lt<V+F-12;lt+=28)for(let ft=D+24;ft<D+M-12;ft+=28)v.beginPath(),v.arc(lt,ft,1.1,0,Math.PI*2),v.fill();const nt=v.createRadialGradient(a/2,D+240,20,a/2,D+240,360);nt.addColorStop(0,"rgba(245, 200, 105, 0.24)"),nt.addColorStop(.5,"rgba(225, 29, 72, 0.26)"),nt.addColorStop(1,"rgba(225, 29, 72, 0)"),v.fillStyle=nt,v.fillRect(V,D,F,M);const ct=v.createLinearGradient(V+80,0,V+F-80,0);ct.addColorStop(0,"rgba(245,200,105,0)"),ct.addColorStop(.5,"rgba(253,230,138,0.92)"),ct.addColorStop(1,"rgba(245,200,105,0)"),v.fillStyle=ct,v.fillRect(V+80,D+1,F-160,3.5),v.save(),v.strokeStyle="rgba(253, 230, 138, 0.58)",v.lineWidth=2.2,v.lineCap="round";const pt=22,K=V+18,ot=D+18,gt=F-36,yt=M-36;v.beginPath(),v.moveTo(K,ot+pt),v.lineTo(K,ot),v.lineTo(K+pt,ot),v.moveTo(K+gt-pt,ot),v.lineTo(K+gt,ot),v.lineTo(K+gt,ot+pt),v.moveTo(K,ot+yt-pt),v.lineTo(K,ot+yt),v.lineTo(K+pt,ot+yt),v.moveTo(K+gt-pt,ot+yt),v.lineTo(K+gt,ot+yt),v.lineTo(K+gt,ot+yt-pt),v.stroke(),v.restore();let St=null;try{St=await W(o||J.logoPath)}catch{try{St=await W(J.logoPath)}catch{}}St?(v.save(),v.beginPath(),v.arc(V+60,D+56,26,0,Math.PI*2),v.closePath(),v.clip(),v.drawImage(St,V+34,D+30,52,52),v.restore()):(v.save(),v.beginPath(),v.arc(V+60,D+56,28,0,Math.PI*2),v.fillStyle="#C81E25",v.fill(),v.fillStyle="#FFFFFF",v.font='700 18px "Outfit", sans-serif',v.textAlign="center",v.fillText("RDM",V+60,D+62),v.restore()),v.strokeStyle="#F5C869",v.lineWidth=2.2,v.beginPath(),v.arc(V+60,D+56,28,0,Math.PI*2),v.stroke(),v.textAlign="left",v.fillStyle="#FFFFFF",v.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Rehan Dominators Mahuawan",V+102,D+52),v.fillStyle="rgba(255, 255, 255, 0.68)",v.font='600 15px "Plus Jakarta Sans", sans-serif',v.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",V+102,D+75);const H=`${c} · ${t.id}`;v.font='700 16px "JetBrains Mono", monospace';const z=Math.max(150,v.measureText(H).width+36);rt(V+F-z-30,D+34,z,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),v.textAlign="center",v.fillStyle="#F8FAFC",v.fillText(H,V+F-z/2-30,D+60);let at=null;try{at=await W(or(t.image,o))}catch{at=St}const ut=D+236,At=118;if(v.save(),v.beginPath(),v.arc(a/2,ut,At,0,Math.PI*2),v.fillStyle="#18181B",v.fill(),v.clip(),at){const lt=Math.max(At*2/at.width,At*2/at.height);v.drawImage(at,a/2-at.width*lt/2,ut-at.height*lt/2,at.width*lt,at.height*lt)}else{const lt=u.split(/\s+/).filter(Boolean).slice(0,2).map(ft=>ft[0].toUpperCase()).join("")||"RD";v.fillStyle="#E11D48",v.fillRect(a/2-At,ut-At,At*2,At*2),v.fillStyle="#FFFFFF",v.font='700 72px "Outfit", sans-serif',v.textAlign="center",v.fillText(lt,a/2,ut+24)}v.restore();const Rt=v.createLinearGradient(a/2-At,ut-At,a/2+At,ut+At);Rt.addColorStop(0,"#FDE68A"),Rt.addColorStop(.5,"#E11D48"),Rt.addColorStop(1,"#F5C869"),v.strokeStyle=Rt,v.lineWidth=6,v.beginPath(),v.arc(a/2,ut,At+5,0,Math.PI*2),v.stroke(),v.save(),v.setLineDash([10,7]),v.strokeStyle="rgba(253, 230, 138, 0.52)",v.lineWidth=2.2,v.beginPath(),v.arc(a/2,ut,At+16,0,Math.PI*2),v.stroke(),v.restore(),v.font='700 18px "Plus Jakarta Sans", sans-serif';const Jt=Math.min(F-80,Math.max(200,v.measureText(p).width+48));rt(a/2-Jt/2,D+372,Jt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),v.fillStyle="#FECDD3",v.textAlign="center",v.fillText(p,a/2,D+397);let It=D+462;v.fillStyle="#FFFFFF",v.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const lt of S)v.fillText(lt,a/2,It),It+=56;if(r>0){const lt=`★ ${r}× Player of the Match`;v.font='700 17px "Plus Jakarta Sans", sans-serif';const ft=Math.max(210,v.measureText(lt).width+40);rt(a/2-ft/2,It-22,ft,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),v.fillStyle="#FDE68A",v.fillText(lt,a/2,It+2),It+=44}if(h&&(v.fillStyle="rgba(255, 255, 255, 0.78)",v.font='600 19px "Plus Jakarta Sans", sans-serif',v.fillText(`Nickname: "${h}"`,a/2,It),It+=34),w.length){v.fillStyle="rgba(255, 255, 255, 0.86)",v.font='500 22px "Plus Jakarta Sans", sans-serif';for(const lt of w)v.fillText(lt,a/2,It+6),It+=32}v.restore(),rt(V,D,F,M,34,null,"rgba(255,255,255,0.12)",1.5);let mt=D+M+U;const Ht=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",f]],Kt=(F-36)/4;Ht.forEach(([lt,ft],xt)=>{const Ft=V+xt*(Kt+12);rt(Ft,mt,Kt,T,22,"#F5F5F7","#E4E4EA",1.5),v.textAlign="center",v.fillStyle="#C81E25",v.font='700 13px "Plus Jakarta Sans", sans-serif',v.fillText(lt,Ft+Kt/2,mt+38),v.fillStyle="#0F172A",v.font=ft.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',v.fillText(ft,Ft+Kt/2,mt+78,Kt-20)}),mt+=T+U,rt(V,mt,F,B,28,"#F5F5F7","#E4E4EA",1.5),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("PERFORMANCE RECORD",V+28,mt+38),v.fillStyle="#0F172A",v.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Verified Career Statistics",V+28,mt+70),v.textAlign="right",v.fillStyle="#64748B",v.font='600 15px "JetBrains Mono", monospace',v.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",V+F-28,mt+56);const de=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],Et=(F-56-36)/4,ke=mt+94;de.forEach(([lt,ft],xt)=>{const Ft=V+28+xt*(Et+12);rt(Ft,ke,Et,118,20,"#FFFFFF","#E4E4EA",1.5),v.textAlign="center",v.fillStyle="#0F172A",v.font='700 42px "Outfit", sans-serif',v.fillText(ft,Ft+Et/2,ke+62),v.fillStyle="#64748B",v.font='700 13px "Plus Jakarta Sans", sans-serif',v.fillText(lt,Ft+Et/2,ke+94)});const En=[["BALLS FACED",String(Number((e==null?void 0:e.ballsFaced)||0))],["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["RUN OUTS",String(Number((e==null?void 0:e.runOuts)||0))],["POTM AWARDS",String(r)]],_n=(F-56-36)/4,$e=ke+134;if(En.forEach(([lt,ft],xt)=>{const Ft=xt%4,He=Math.floor(xt/4),jt=V+28+Ft*(_n+12),ge=$e+He*68;rt(jt,ge,_n,58,16,"#FFFFFF","#E4E4EA",1.2),v.textAlign="left",v.fillStyle="#64748B",v.font='700 12px "Plus Jakarta Sans", sans-serif',v.fillText(lt,jt+12,ge+34),v.textAlign="right",v.fillStyle="#0F172A",v.font='700 17px "JetBrains Mono", monospace',v.fillText(ft,jt+_n-12,ge+35)}),mt+=B+U,rt(V,mt,F,G,28,"#F5F5F7","#E4E4EA",1.5),rt(V+24,mt+26,6,G-52,3,"#C81E25",null),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("ABOUT PLAYER",V+44,mt+42),v.fillStyle="#0F172A",v.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Player Biography & Squad Profile",V+44,mt+70),k.length){v.fillStyle="#334155",v.font='500 22px "Plus Jakarta Sans", sans-serif';let lt=mt+104;for(const ft of k)ft&&v.fillText(ft,V+44,lt),lt+=32}else v.fillStyle="#475569",v.font='500 21px "Plus Jakarta Sans", sans-serif',v.fillText(`Official squad member of Rehan Dominators Mahuawan (${p}).`,V+44,mt+102);if(mt+=G+U,I){rt(V,mt,F,I,28,"#F5F5F7","#E4E4EA",1.5),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("OFFICIAL CONNECTIONS",V+28,mt+38),v.fillStyle="#0F172A",v.font='700 22px "Outfit", sans-serif',v.fillText("Verified Social Profiles",V+28,mt+66);const lt=(F-56-14)/2;g.forEach((ft,xt)=>{const Ft=xt%2,He=Math.floor(xt/2),jt=V+28+Ft*(lt+14),ge=mt+84+He*74,pa=_(typeof ft=="string"?`Social ${xt+1}`:ft.name||`Social ${xt+1}`),td=String(typeof ft=="string"?ft:ft.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");rt(jt,ge,lt,64,18,"#FFFFFF","#E4E4EA",1.2),v.textAlign="left",v.fillStyle="#0F172A",v.font='700 17px "Plus Jakarta Sans", sans-serif',v.fillText(pa,jt+18,ge+27,lt-36),v.fillStyle="#64748B",v.font='500 14px "JetBrains Mono", monospace',v.fillText(td||"Verified RDM Link",jt+18,ge+49,lt-36)}),mt+=I+U}v.strokeStyle="#E4E4EA",v.lineWidth=1.5,v.beginPath(),v.moveTo(V,mt+4),v.lineTo(V+F,mt+4),v.stroke();const on=`${J.websiteUrl}#player=${encodeURIComponent(t.id||"")}`,ne=104,Eo=V+F-ne-10,_o=mt+18;try{rt(Eo-6,_o-6,ne+12,ne+12,14,"#FFFFFF","#D4D4DD",1.5),Qr(v,on,Eo,_o,ne,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}v.textAlign="left",v.fillStyle="#B45309",v.font='700 19px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",V+8,mt+44),v.fillStyle="#0F172A",v.font='700 15px "JetBrains Mono", monospace',v.fillText("REHAN DOMINATORS MAHUWAN · EST. 2024",V+8,mt+74),v.fillStyle="#64748B",v.font='600 14px "Plus Jakarta Sans", sans-serif',v.fillText("Scan QR on right for Live Stats & Official Squad Profile",V+8,mt+102);const To=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let Tn=null;try{Tn=await new Promise(lt=>{try{C.toBlob(lt,"image/png")}catch{lt(null)}})}catch{}let pr="";try{pr=C.toDataURL("image/png")}catch{Tn&&typeof FileReader<"u"&&(pr=await new Promise(ft=>{const xt=new FileReader;xt.onload=()=>ft(String(xt.result||"")),xt.onerror=()=>ft(""),xt.readAsDataURL(Tn)}))}const Ot=await Ki({dataUrl:pr,blob:Tn,fileName:To,playerId:t.id});(Ot==null?void 0:Ot.method)==="gallery"?q("Player card saved to Gallery"):(Ot==null?void 0:Ot.method)==="share"?q("Choose Photos / Gallery to save card"):(Ot==null?void 0:Ot.method)==="downloads"?q("Player card saved to Downloads"):(Ot==null?void 0:Ot.method)==="cancelled"?q("Card save cancelled"):(Ot==null?void 0:Ot.method)==="preview"?hl({dataUrl:Ot.dataUrl||pr,blob:Ot.blob||Tn,fileName:Ot.fileName||To,playerName:u,playerId:Ot.playerId||t.id}):q("Unable to save card to Gallery")}finally{setTimeout(()=>{R.forEach(X=>{try{URL.revokeObjectURL(X)}catch{}})},4e3)}}async function Hs({match:t,liveState:e=null,brandLogo:n=""}){var rt,Z,et,dt,V,D,F,Y,nt,ct,pt;if(!t){q("Match record unavailable");return}try{(rt=document.fonts)!=null&&rt.ready&&await Promise.race([document.fonts.ready,new Promise(K=>setTimeout(K,450))])}catch{}const r=1080,o=1350,a=document.createElement("canvas");a.width=r,a.height=o;const i=a.getContext("2d"),s=(K,ot,gt,yt,St)=>{const H=Math.min(St,gt/2,yt/2);i.beginPath(),i.moveTo(K+H,ot),i.arcTo(K+gt,ot,K+gt,ot+yt,H),i.arcTo(K+gt,ot+yt,K,ot+yt,H),i.arcTo(K,ot+yt,K,ot,H),i.arcTo(K,ot,K+gt,ot,H),i.closePath()},l=(K,ot,gt,yt,St,H,z,at=1.5)=>{s(K,ot,gt,yt,St),H&&(i.fillStyle=H,i.fill()),z&&(i.strokeStyle=z,i.lineWidth=at,i.stroke())},c=K=>new Promise((ot,gt)=>{if(!K)return gt(new Error("empty"));const yt=new Image;!K.startsWith("data:")&&!K.startsWith("blob:")&&(yt.crossOrigin="anonymous");const St=setTimeout(()=>gt(new Error("timeout")),5e3);yt.onload=()=>{clearTimeout(St),ot(yt)},yt.onerror=()=>{clearTimeout(St),gt(new Error("failed"))},yt.src=K}),u=i.createLinearGradient(0,0,0,o);u.addColorStop(0,"#0F1117"),u.addColorStop(.5,"#190B11"),u.addColorStop(1,"#0F1117"),i.fillStyle=u,i.fillRect(0,0,r,o),l(38,38,r-76,o-76,36,"#FFFFFF","#E2E4EB",2);const p=64,d=64,h=r-128,f=420;i.save(),s(p,d,h,f,28),i.clip();const b=i.createLinearGradient(p,d,p+h,d+f);b.addColorStop(0,"#101218"),b.addColorStop(.6,"#230A13"),b.addColorStop(1,"#3D0F1C"),i.fillStyle=b,i.fillRect(p,d,h,f);let g=null;try{g=await c(n||J.logoPath)}catch{try{g=await c(J.logoPath)}catch{}}g&&(i.save(),i.drawImage(g,p+30,d+26,56,56),i.restore()),i.textAlign="left",i.fillStyle="#FFFFFF",i.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS MAHUAWAN",p+98,d+50),i.fillStyle="rgba(255,255,255,0.72)",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR",p+98,d+72);const S=_(t.tournament||t.matchType||"OFFICIAL MATCH").slice(0,30);i.font='700 14px "JetBrains Mono", monospace';const w=Math.min(340,Math.max(150,i.measureText(S).width+32));l(p+h-w-26,d+34,w,36,18,"rgba(255,255,255,0.12)","rgba(255,255,255,0.25)",1.2),i.textAlign="center",i.fillStyle="#F8FAFC",i.fillText(S,p+h-w/2-26,d+57);const k=[_(t.date||t.matchDate||""),_(t.venueName||t.venue||"Mahuawan Ground")].filter(Boolean).join(" · ");i.fillStyle="#FCA5A5",i.font='700 16px "Plus Jakarta Sans", sans-serif',i.fillText(k.slice(0,68),r/2,d+128);const A=_(t.opponent||"Opponent XI").slice(0,24);i.fillStyle="#FFFFFF",i.font='800 34px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(`RDM  vs  ${A}`,r/2,d+178);const $=(h-76)/2,x=d+206;l(p+26,x,$,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),l(p+50+$,x,$,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),i.textAlign="center",i.fillStyle="rgba(255,255,255,0.75)",i.font='700 15px "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS",p+26+$/2,x+34),i.fillText(A.toUpperCase(),p+50+$+$/2,x+34);const O=String(t.ourScore||(e?`${((et=(Z=e.s)==null?void 0:Z.R)==null?void 0:et.r)??0}/${((V=(dt=e.s)==null?void 0:dt.R)==null?void 0:V.w)??0}`:"—")),M=String(t.oppScore||(e?`${((F=(D=e.s)==null?void 0:D.O)==null?void 0:F.r)??0}/${((nt=(Y=e.s)==null?void 0:Y.O)==null?void 0:nt.w)??0}`:"—"));i.fillStyle="#FFFFFF",i.font='800 44px "JetBrains Mono", monospace',i.fillText(O,p+26+$/2,x+86),i.fillText(M,p+50+$+$/2,x+86);const T=t.ourOvers?`${t.ourOvers} Ov`:t.overs?`${t.overs} Ov`:"",B=t.oppOvers?`${t.oppOvers} Ov`:t.overs?`${t.overs} Ov`:"";i.fillStyle="rgba(255,255,255,0.68)",i.font='600 15px "JetBrains Mono", monospace',T&&i.fillText(T,p+26+$/2,x+112),B&&i.fillText(B,p+50+$+$/2,x+112);const G=_([t.result,t.margin].filter(Boolean).join(" · ")||t.matchStatus||"Match Result"),E=/won|win|victory|champion/i.test(String(t.result||""));l(p+26,d+352,h-52,48,14,E?"rgba(16, 185, 129, 0.24)":"rgba(225, 29, 72, 0.28)",E?"rgba(52, 211, 153, 0.55)":"rgba(251, 113, 133, 0.5)",1.5),i.fillStyle=E?"#A7F3D0":"#FECDD3",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(G.slice(0,56),r/2,d+383),i.restore();let I=d+f+28;const Q=(h-22)/2,L=440;l(p,I,Q,L,24,"#F6F7FA","#E4E6EE",1.5),l(p+Q+22,I,Q,L,24,"#F6F7FA","#E4E6EE",1.5),i.textAlign="left",i.fillStyle="#C81E25",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("RDM TOP BATTERS",p+24,I+38),i.fillText("RDM TOP BOWLERS",p+Q+46,I+38),i.fillStyle="#0F172A",i.font='700 22px "Outfit", sans-serif',i.fillText("Batting Leaders",p+24,I+68),i.fillText("Bowling Leaders",p+Q+46,I+68);const U=[...((ct=e==null?void 0:e.bt)==null?void 0:ct.R)||[]].filter(K=>K&&K.n).sort((K,ot)=>Number(ot.r||0)-Number(K.r||0)||Number(K.b||0)-Number(ot.b||0)).slice(0,3),j=[...((pt=e==null?void 0:e.bw)==null?void 0:pt.R)||[]].filter(K=>K&&K.n).sort((K,ot)=>Number(ot.w||0)-Number(K.w||0)||Number(K.r||0)-Number(ot.r||0)).slice(0,3);for(let K=0;K<3;K++){const ot=I+94+K*106,gt=U[K];l(p+20,ot,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),gt?(i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(_(gt.n).slice(0,20),p+36,ot+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${Number(gt.f4||0)}×4 · ${Number(gt.f6||0)}×6`,p+36,ot+66),i.textAlign="right",i.fillStyle="#C81E25",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(gt.r||0)}(${Number(gt.b||0)})`,p+Q-36,ot+54)):K===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.batting?String(t.batting).slice(0,28):"Scorecard summary recorded",p+Q/2,ot+52));const yt=j[K],St=p+Q+42;if(l(St,ot,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),yt){const H=`${Math.floor(Number(yt.b||0)/6)}.${Number(yt.b||0)%6}`;i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(_(yt.n).slice(0,20),St+16,ot+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${H} Overs · ${Number(yt.m||0)}M`,St+16,ot+66),i.textAlign="right",i.fillStyle="#0F172A",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(yt.w||0)}/${Number(yt.r||0)}`,St+Q-56,ot+54)}else K===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.bowling?String(t.bowling).slice(0,28):"Bowling summary recorded",St+(Q-40)/2,ot+52))}I+=L+26,l(p,I,h,110,22,"#FFFBEB","#FCD34D",1.5),i.textAlign="left",i.fillStyle="#B45309",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("PLAYER OF THE MATCH",p+26,I+38),i.fillStyle="#0F172A",i.font='800 30px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(t.potm?`★ ${_(t.potm)}`:"Team Effort · Rehan Dominators Mahuawan",p+26,I+80),I+=132,i.strokeStyle="#E4E6EE",i.lineWidth=1.5,i.beginPath(),i.moveTo(p,I),i.lineTo(p+h,I),i.stroke();const st=114,C=p+h-st-6,v=I+18;try{l(C-6,v-6,st+12,st+12,12,"#FFFFFF","#D4D4DD",1.5),Qr(i,`${J.websiteUrl}#matches`,C,v,st,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}i.textAlign="left",i.fillStyle="#C81E25",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",p+8,I+48),i.fillStyle="#0F172A",i.font='700 15px "JetBrains Mono", monospace',i.fillText("REHAN DOMINATORS MAHUWAN · MATCH POSTER",p+8,I+80),i.fillStyle="#64748B",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("Scan QR for complete ball-by-ball scorecard & league tables",p+8,I+108);const W=`RDM-vs-${String(t.opponent||"Match").replace(/[^a-zA-Z0-9]+/g,"-")}-Poster.png`;let R=null;try{R=await new Promise(K=>{try{a.toBlob(K,"image/png")}catch{K(null)}})}catch{}let N="";try{N=a.toDataURL("image/png")}catch{}const X=await Ki({dataUrl:N,blob:R,fileName:W,playerId:""});(X==null?void 0:X.method)==="gallery"?q("Match poster saved to Gallery"):(X==null?void 0:X.method)==="share"?q("Choose Photos / Gallery to save poster"):(X==null?void 0:X.method)==="downloads"?q("Match poster downloaded"):(X==null?void 0:X.method)==="preview"&&hl({dataUrl:X.dataUrl||N,blob:X.blob||R,fileName:X.fileName||W,playerName:`vs ${A}`,playerId:""})}function hl({dataUrl:t,blob:e,fileName:n,playerName:r="Player",playerId:o=""}){var c,u;const a=document.createElement("div");a.className="sheetOverlay show";const i=t||(e&&typeof URL<"u"?URL.createObjectURL(e):""),s=o?`${J.websiteUrl}?downloadCard=${encodeURIComponent(o)}`:J.websiteUrl;a.innerHTML=`
    <div class="sheetCard is-wide" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${m(r)} · Player Card</h3>
          <p class="sheetSub">Tap Open in Chrome to save PNG immediately, or update the APK once for direct 1-tap Gallery saving.</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="cardPreviewImgWrap">
        <img src="${m(i)}" alt="${m(r)} Card">
      </div>
      <div class="equalBtnGrid">
        <button type="button" class="btnPrimary btnSm" id="btnCardOpenChrome">Open in Chrome &amp; Save</button>
        <button type="button" class="btnSecondary btnSm" id="btnCardPreviewShare">Share / Save via App</button>
      </div>
    </div>
  `,document.body.appendChild(a);const l=me(a);a.querySelector("[data-close-sheet]").onclick=l,a.addEventListener("click",p=>{p.target===a&&l()}),(c=a.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await vn(s)||q("Unable to open browser — check internet connection")}),(u=a.querySelector("#btnCardPreviewShare"))==null||u.addEventListener("click",async()=>{var p;try{if(typeof window<"u"&&((p=window.RdmAndroidBridge)!=null&&p.saveImageToGallery)&&t&&window.RdmAndroidBridge.saveImageToGallery(t,n||"RDM-Player-Card.png")){q("Player card saved to Gallery"),l();return}if(e&&typeof File<"u"&&navigator.share){const d=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[d]})){await navigator.share({files:[d],title:n||"RDM Player Card"}),q("Choose Photos / Gallery to save card"),l();return}}}catch(d){if(d&&d.name==="AbortError")return}q('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function Zu({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:o,onOpenInstallSettings:a,onMarkAllRead:i,onClearAlerts:s,onOpenAlertTarget:l}){var h,f,b,g,S;const c=document.createElement("div");c.className="sheetOverlay show";const u=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],p=w=>w.length?`
      <div class="alertList">
        ${w.map((k,A)=>`
          <button type="button" class="alertRow ${k.read?"":"is-unread"}" data-alert-idx="${A}">
            <div class="alertRowTop">
              <strong>${m(_(k.title||"RDM Update"))}</strong>
              <span>${k.timeMs?new Date(k.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${m(_(k.body||""))}</p>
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
        ${u.map(w=>`
          <div class="permRow">
            <div class="permCopy">
              <strong>${m(w.label)}</strong>
              <span>${m(w.desc)}</span>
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
      <div id="rdmAlertsInboxWrap">${p(e)}</div>
    </div>
  `,document.body.appendChild(c);const d=me(c);c.querySelector("[data-close-sheet]").onclick=d,c.addEventListener("click",w=>{w.target===c&&d()}),(h=c.querySelector("[data-allow-all]"))==null||h.addEventListener("click",async w=>{const k=w.currentTarget;k.disabled=!0;try{const A=await(r==null?void 0:r());q(A!=null&&A.notifications?"All permissions updated":"Please allow permissions when prompted"),d()}catch{k.disabled=!1}}),(f=c.querySelector("[data-open-settings]"))==null||f.addEventListener("click",()=>{o==null||o()}),(b=c.querySelector("[data-install-perm]"))==null||b.addEventListener("click",()=>{a==null||a()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{i==null||i(),c.querySelectorAll(".alertRow.is-unread").forEach(w=>w.classList.remove("is-unread")),q("All alerts marked read")}),(S=c.querySelector("[data-clear-alerts]"))==null||S.addEventListener("click",()=>{s==null||s();const w=c.querySelector("#rdmAlertsInboxWrap");w&&(w.innerHTML=p([])),q("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(w=>{w.addEventListener("click",()=>{const k=e[Number(w.dataset.alertIdx)];i==null||i(),d(),k!=null&&k.target&&typeof l=="function"&&l(k.target)})})}function tp({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:o,forceUpdate:a=!1,isNative:i=!1,needsInstallPermission:s=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:u}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const p=document.createElement("div");p.id="rdmUpdateSheetOverlay",p.className="sheetOverlay show";let d=!!(i&&s);const h=i?d?"Allow App Updates Setting":`Update App In-Place (v${m(n)})`:`Download APK v${m(n)}`,f=Number(e)>0?` (Code ${Number(e)})`:"",b=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};p.innerHTML=`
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
        <span class="metaCode">Installed: v${m(t)}${m(f)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${m(n)}${m(b)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${m(o||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${d?"":"display:none;"}">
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
        <button type="button" class="btnPrimary" data-download>${h}</button>
      </div>
    </div>
  `,document.body.appendChild(p);const S=me(p),w=p.querySelector("#rdmUpdatePermBox"),k=p.querySelector("#rdmUpdateProgressWrap"),A=p.querySelector("#rdmUpdateStatusText"),$=p.querySelector("#rdmUpdatePercentText"),x=p.querySelector("#rdmUpdateProgressFill"),O=p.querySelector("#rdmUpdateErrorBox"),M=p.querySelector("[data-download]"),T=p.querySelector("[data-later]");let B=()=>{};const G=()=>{B(),S()};typeof u=="function"&&(B=u(({percent:I=0,downloadedBytes:Q=0,totalBytes:L=0})=>{k.style.display="block",O.style.display="none";const U=Math.max(0,Math.min(100,Number(I)||0));x.style.width=`${U}%`,$.textContent=`${U}%`;const j=(Q/(1024*1024)).toFixed(1);if(L>0){const st=(L/1048576).toFixed(1);A.textContent=U>=100?"Verifying & opening Android updater...":`Downloading ${j} / ${st} MB...`}else A.textContent=`Downloading ${j} MB...`}));const E=p.querySelector("[data-close-sheet]");E&&!a&&(E.onclick=()=>{g(),G()}),T&&(T.onclick=()=>{g(),G()}),a||p.addEventListener("click",I=>{I.target===p&&(g(),G())}),M.onclick=async()=>{if(O.style.display="none",i&&d){d=!1,w.style.display="none",M.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!i){typeof l=="function"&&l(),a||G();return}M.disabled=!0,M.textContent="Downloading Update...",k.style.display="block",A.textContent="Starting secure download...";try{const I=await(l==null?void 0:l());if(I&&I.needsPermission){d=!0,w.style.display="flex",k.style.display="none",M.disabled=!1,M.textContent="Allow App Updates Setting";return}A.textContent="Installer ready. Confirm Update on Android prompt.",$.textContent="100%",x.style.width="100%",M.disabled=!1,M.textContent=`Install Update v${n}`,a||setTimeout(()=>G(),900)}catch(I){M.disabled=!1,M.textContent=`Retry Update (v${n})`,O.textContent=(I==null?void 0:I.message)||"Unable to download update. Please check your connection and try again.",O.style.display="block"}}}function Qt({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:o}){const a=document.createElement("div");a.className="sheetOverlay show",a.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${m(t)}</h3>
          ${e?`<p class="sheetSub">${m(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(a);const i=me(a);return a.querySelector("[data-close-sheet]").onclick=i,a.addEventListener("click",s=>{s.target===a&&i()}),typeof o=="function"&&o(a,i),i}function Xa(t,{label:e="4-Digit Edit PIN",allowReveal:n=!0}={}){return`
    <label class="fieldBlock">
      <span>${m(e)}</span>
      <div class="pinInputRow">
        <div class="pinSlotsWrap" data-pin-wrap="${m(t)}">
          <div class="pinDotsTrack" aria-hidden="true">
            <div class="pinDigitBox is-active" data-pin-slot="0"></div>
            <div class="pinDigitBox" data-pin-slot="1"></div>
            <div class="pinDigitBox" data-pin-slot="2"></div>
            <div class="pinDigitBox" data-pin-slot="3"></div>
          </div>
          <input id="${m(t)}" class="pinSlotsOverlayInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" aria-label="${m(e)}" required>
        </div>
        ${n?`<button type="button" class="btnSecondary btnSm" data-pin-reveal="${m(t)}" style="min-width:68px;flex-shrink:0;">Show</button>`:""}
      </div>
    </label>
  `}function Ja(t,e,n){const r=t.querySelector(`#${e}`),o=t.querySelector(`[data-pin-wrap="${e}"]`),a=t.querySelector(`[data-pin-reveal="${e}"]`),i=Array.from((o==null?void 0:o.querySelectorAll("[data-pin-slot]"))||[]);let s=!1;const l=()=>{const c=_r((r==null?void 0:r.value)||"");r&&r.value!==c&&(r.value=c),i.forEach((u,p)=>{const d=c[p]||"";u.textContent=d?s?d:"•":"",u.classList.toggle("is-filled",!!d),u.classList.toggle("is-active",p===Math.min(c.length,3))})};return r==null||r.addEventListener("input",()=>{l(),typeof n=="function"&&n(r.value)}),r==null||r.addEventListener("focus",()=>{o==null||o.classList.add("is-focused"),l()}),r==null||r.addEventListener("blur",()=>{o==null||o.classList.remove("is-focused")}),a==null||a.addEventListener("click",()=>{s=!s,r&&(r.type=s?"text":"password"),a.textContent=s?"Hide":"Show",l(),r==null||r.focus()}),l(),{input:r,syncVisual:l}}function ep({player:t,biometricAvailable:e=!1,onBiometricUnlock:n,onUnlocked:r,onOpenPasswordReset:o}){var S;const a=document.createElement("div");a.className="sheetOverlay show";const i=_((t==null?void 0:t.name)||"Player");a.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Edit Security Lock</span>
          <h3>Enter 4-Digit Edit PIN</h3>
          <p class="sheetSub">${m(i)} · Verify PIN before editing profile</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <form id="rdmApkPinVerifyForm" class="formStack">
        <div class="pinSecurityShieldRow">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>Editing unlocks for 15 minutes during this session and locks automatically on sign-out.</span>
        </div>
        ${Xa("rdmApkPinInput",{label:"4-Digit Profile Edit PIN",allowReveal:!0})}
        <div class="pinErrorBanner" id="rdmApkPinErr" hidden></div>
        <div class="equalBtnGrid" style="padding-top:6px;">
          <button type="submit" class="btnPrimary" id="rdmApkPinSubmit">Unlock Editing</button>
          ${e?'<button type="button" class="btnSecondary" id="rdmApkPinBiometric">Use Fingerprint / Face</button>':""}
          <button type="button" class="btnSecondary" data-cancel-pin>Cancel</button>
        </div>
        <button type="button" class="linkInlineBtn" id="rdmApkPinForgot">Forgot PIN? Reset with Player Password</button>
      </form>
    </div>
  `,document.body.appendChild(a);const s=me(a);let l=null;const c=()=>{clearInterval(l),s()},u=a.querySelector("#rdmApkPinVerifyForm"),p=a.querySelector("#rdmApkPinErr"),d=a.querySelector("#rdmApkPinSubmit"),h=a.querySelector("#rdmApkPinBiometric"),{input:f,syncVisual:b}=Ja(a,"rdmApkPinInput",()=>{Ua(t==null?void 0:t.id)<=0&&(p.hidden=!0)}),g=()=>{const w=Ua(t==null?void 0:t.id);return w>0?(p.textContent=`Too many wrong attempts. Try again in ${w}s or reset PIN with your Password.`,p.hidden=!1,d.disabled=!0):d.disabled&&!l&&(d.disabled=!1),w};return g()>0&&(l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);g()<=0&&(clearInterval(l),l=null,p.hidden=!0,d.disabled=!1)},1e3)),a.querySelector("[data-close-sheet]").onclick=c,a.querySelector("[data-cancel-pin]").onclick=c,a.addEventListener("click",w=>{w.target===a&&c()}),(S=a.querySelector("#rdmApkPinForgot"))==null||S.addEventListener("click",()=>{c(),typeof o=="function"&&o()}),h==null||h.addEventListener("click",async()=>{if(typeof n=="function"){h.disabled=!0;try{if(await n()){c(),q("Unlocked via biometrics"),typeof r=="function"&&r();return}}catch(w){p.textContent=(w==null?void 0:w.message)||"Biometric verification cancelled.",p.hidden=!1}h.disabled=!1}}),u==null||u.addEventListener("submit",async w=>{w.preventDefault();const k=_r((f==null?void 0:f.value)||"");if(f&&(f.value=k),b(),!ta(k)){p.textContent="Enter your exact 4-digit numeric PIN.",p.hidden=!1,f==null||f.focus();return}d.disabled=!0;try{const A=await wu(t==null?void 0:t.id,k);if(A.ok){c(),q("Editing unlocked"),typeof r=="function"&&r();return}A.code==="LOCKED_OUT"?(clearInterval(l),g(),l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);g()<=0&&(clearInterval(l),l=null,p.hidden=!0,d.disabled=!1)},1e3)):(p.textContent=`Incorrect PIN. ${A.attemptsLeft} attempt${A.attemptsLeft===1?"":"s"} remaining.`,p.hidden=!1,d.disabled=!1,f&&(f.value=""),b(),f==null||f.focus())}catch(A){p.textContent=(A==null?void 0:A.message)||"Unable to verify PIN right now.",p.hidden=!1,d.disabled=!1}}),setTimeout(()=>f==null?void 0:f.focus(),60),c}function np({player:t,mode:e="setup",cloudSyncDefault:n=!0,verifyPassword:r,onSavePinCloud:o,onChanged:a}){const i=document.createElement("div");i.className="sheetOverlay show";const s=_((t==null?void 0:t.name)||"Player"),l=e==="remove",c={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},u={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};i.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${m(c[e]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${m(c[e]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${m(s)} · ${m(u[e]||"")}</p>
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
          ${Xa("rdmApkPinNew",{label:e==="setup"?"New 4-Digit Edit PIN":"New 4-Digit PIN",allowReveal:!0})}
          ${Xa("rdmApkPinConfirm",{label:"Confirm 4-Digit PIN",allowReveal:!1})}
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
  `,document.body.appendChild(i);const p=me(i);i.querySelector("[data-close-sheet]").onclick=p,i.querySelector("[data-cancel-pin]").onclick=p,i.addEventListener("click",x=>{x.target===i&&p()});const d=i.querySelector("#rdmApkPinManageForm"),h=i.querySelector("#rdmApkPinPw"),f=i.querySelector("#rdmApkPinPwToggle"),b=i.querySelector("#rdmApkPinManageErr"),g=i.querySelector("#rdmApkPinManageSubmit"),S=i.querySelector("#rdmApkPinCloudSync");f==null||f.addEventListener("click",()=>{if(!h)return;const x=h.type==="password";h.type=x?"text":"password",f.textContent=x?"Hide":"Show"});const w=l?null:Ja(i,"rdmApkPinNew",()=>{b.hidden=!0}),k=l?null:Ja(i,"rdmApkPinConfirm",()=>{b.hidden=!0}),A=w==null?void 0:w.input,$=k==null?void 0:k.input;return d==null||d.addEventListener("submit",async x=>{x.preventDefault(),b.hidden=!0;const O=String((h==null?void 0:h.value)||"");if(!O.trim()){b.textContent="Enter your Player Password to continue.",b.hidden=!1,h==null||h.focus();return}let M="";if(!l){M=_r((A==null?void 0:A.value)||"");const T=_r(($==null?void 0:$.value)||"");if(!ta(M)){b.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",b.hidden=!1,A==null||A.focus();return}if(M!==T){b.textContent="PIN confirmation does not match.",b.hidden=!1,$==null||$.focus();return}}g.disabled=!0;try{if(!await(r==null?void 0:r(t==null?void 0:t.id,O))){b.textContent="Incorrect Player Password.",b.hidden=!1,g.disabled=!1,h==null||h.focus();return}if(l)nl(t==null?void 0:t.id),typeof o=="function"&&await o(t==null?void 0:t.id,"").catch(()=>{}),p(),q("Edit PIN lock removed");else{const B=await Su(t==null?void 0:t.id,M,{cloudSync:!!(S!=null&&S.checked)});S!=null&&S.checked&&typeof o=="function"&&B&&await o(t==null?void 0:t.id,B).catch(()=>{}),p(),q(e==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")}typeof a=="function"&&a()}catch(T){b.textContent=(T==null?void 0:T.message)||"Unable to save PIN settings.",b.hidden=!1,g.disabled=!1}}),setTimeout(()=>h==null?void 0:h.focus(),60),p}const ml="RDM_APPLE_SUITE_V1",rp=new Set(["ledger","attendance","kits","scouting","reminder"]),ue={calc:{target:128,overs:12,runs:64,wickets:2,bowled:36},remLang:"HI"};function ap(){try{return JSON.parse(localStorage.getItem(ml)||"{}")||{}}catch{return{}}}function We(t){try{localStorage.setItem(ml,JSON.stringify(t))}catch{}}function Ws(){const t=ap();return{ledger:[{date:"2026-12-01",item:"MPL Entry Fund Collected",type:"IN",amt:2500},{date:"2026-12-05",item:"Match Balls & Tape",type:"OUT",amt:650}],attendance:{},kits:{},scouting:[{team:"Mahuawan Lions XI",danger:"Aggressive powerplay openers",plan:"Hard length early, yorkers at death"}],...t}}function _t(t,e,n,r,o,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+r,n,e+r,n+o,a),t.arcTo(e+r,n+o,e,n+o,a),t.arcTo(e,n+o,e,n,a),t.arcTo(e,n,e+r,n,a),t.closePath()}function fl(t){const n=(Array.isArray(y.stats)?y.stats:[]).find(r=>String(r.playerId||r.id||r._docId||"")===String(t))||{};return{matches:+n.matches||0,runs:+n.runs||0,balls:+n.ballsFaced||0,hs:+n.highScore||0,sr:+n.strikeRate||0,wkts:+n.wickets||0,econ:+n.economy||0,last5:String(n.last5||"")}}function mr(t){return String(t||"").replace(/[A-Za-z]/g,e=>{const n=e.charCodeAt(0);return String.fromCodePoint(n>=97?120406+(n-97):120380+(n-65))})}function gl(t,e){const n=document.createElement("a");n.download=e,n.href=t,n.click()}function bl(t){const e=(y.players||[]).find(d=>d.id===t)||(y.players||[])[0];if(!e)return;const n=fl(e.id),r=ie[e.id]||e.id,o=document.createElement("canvas");o.width=1080,o.height=680;const a=o.getContext("2d"),i=d=>new Promise(h=>{if(!d)return h(null);const f=new Image;/^data:|^blob:/i.test(d)||(f.crossOrigin="anonymous");const b=setTimeout(()=>h(null),5e3);f.onload=()=>{clearTimeout(b),h(f)},f.onerror=()=>{clearTimeout(b),h(null)},f.src=d}),s=(d,h,f,b,g,S)=>{let w=f;for(;w>=b;){if(a.font=`${g} ${w}px ${S}`,a.measureText(d).width<=h)return w;w-=2}return a.font=`${g} ${b}px ${S}`,b},l=(d,h,f,b,g,S,w)=>{a.save(),a.strokeStyle=S,a.lineWidth=w,a.lineCap="round",a.beginPath(),a.moveTo(d,h+g),a.lineTo(d,h),a.lineTo(d+g,h),a.moveTo(d+f-g,h),a.lineTo(d+f,h),a.lineTo(d+f,h+g),a.moveTo(d,h+b-g),a.lineTo(d,h+b),a.lineTo(d+g,h+b),a.moveTo(d+f-g,h+b),a.lineTo(d+f,h+b),a.lineTo(d+f,h+b-g),a.stroke(),a.restore()},c=(d,h,f,b)=>{a.save(),a.beginPath(),a.arc(h,f,b,0,Math.PI*2),a.closePath(),a.clip();const g=Math.max(b*2/d.width,b*2/d.height),S=d.width*g,w=d.height*g;a.drawImage(d,h-S/2,f-w/2,S,w),a.restore()},u=or(e.image)||J.logoPath,p=J.logoPath;Promise.all([i(u),i(p)]).then(([d,h])=>{const f='-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", system-ui, sans-serif',b='"Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',g='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',S=a.createLinearGradient(0,0,1080,680);S.addColorStop(0,"#07090F"),S.addColorStop(.42,"#160B15"),S.addColorStop(.75,"#0F1528"),S.addColorStop(1,"#07090E"),a.fillStyle=S,a.fillRect(0,0,1080,680);const w=a.createRadialGradient(176,250,18,176,250,380);w.addColorStop(0,"rgba(225, 29, 72, 0.34)"),w.addColorStop(1,"rgba(225, 29, 72, 0)"),a.fillStyle=w,a.fillRect(0,0,1080,680);const k=a.createRadialGradient(910,110,16,910,110,460);k.addColorStop(0,"rgba(245, 200, 105, 0.24)"),k.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=k,a.fillRect(0,0,1080,680),a.save(),_t(a,26,26,1028,628,40),a.clip(),a.strokeStyle="rgba(245, 200, 105, 0.045)",a.lineWidth=24;for(let et=-300;et<1200;et+=110)a.beginPath(),a.moveTo(et,680),a.lineTo(et+340,0),a.stroke();a.fillStyle="rgba(255, 255, 255, 0.032)";for(let et=48;et<1040;et+=26)for(let dt=48;dt<640;dt+=26)a.beginPath(),a.arc(et,dt,1.1,0,Math.PI*2),a.fill();a.strokeStyle="rgba(245, 200, 105, 0.07)",a.lineWidth=1.5,a.beginPath(),a.arc(1060,680,420,Math.PI,Math.PI*1.5),a.stroke(),a.beginPath(),a.arc(1060,680,470,Math.PI,Math.PI*1.5),a.stroke();const A=a.createLinearGradient(0,0,560,420);A.addColorStop(0,"rgba(255, 255, 255, 0.065)"),A.addColorStop(.5,"rgba(255, 255, 255, 0.015)"),A.addColorStop(1,"rgba(255, 255, 255, 0)"),a.fillStyle=A,a.fillRect(0,0,1080,680),a.restore();const $=a.createLinearGradient(26,26,1054,654);$.addColorStop(0,"#FDE68A"),$.addColorStop(.32,"rgba(212, 175, 55, 0.45)"),$.addColorStop(.68,"rgba(225, 29, 72, 0.48)"),$.addColorStop(1,"#F5C869"),_t(a,26,26,1028,628,40),a.strokeStyle=$,a.lineWidth=3,a.stroke(),_t(a,38,38,1004,604,30),a.strokeStyle="rgba(255, 255, 255, 0.11)",a.lineWidth=1.2,a.stroke();const x=a.createLinearGradient(120,0,960,0);x.addColorStop(0,"rgba(245, 200, 105, 0)"),x.addColorStop(.5,"rgba(253, 230, 138, 0.92)"),x.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=x,a.fillRect(140,26,800,3.5),a.fillRect(220,650.5,640,2.5),l(52,52,976,576,22,"rgba(253, 230, 138, 0.62)",2.2),h?(a.save(),a.beginPath(),a.arc(96,88,26,0,Math.PI*2),a.fillStyle="#0F1526",a.fill(),a.restore(),c(h,96,88,23)):(a.beginPath(),a.arc(96,88,24,0,Math.PI*2),a.fillStyle="#E11D48",a.fill(),a.fillStyle="#FFFFFF",a.textAlign="center",a.font=`800 15px ${b}`,a.fillText("RDM",96,94),a.textAlign="left"),a.strokeStyle="#F5C869",a.lineWidth=2,a.beginPath(),a.arc(96,88,26,0,Math.PI*2),a.stroke(),a.fillStyle="#F8FAFC",a.font=`800 19px ${f}`,a.fillText("OFFICIAL PLAYER PASS",136,84),a.fillStyle="rgba(253, 230, 138, 0.85)",a.font=`600 12.5px ${g}`,a.fillText("SEASON 2024–26  ·  2× MPL CHAMPIONS",136,105),a.textAlign="right",a.fillStyle="#FDE68A",a.font=`800 20px ${b}`,a.fillText("REHAN DOMINATORS MAHUAWAN",1004,84),a.fillStyle="rgba(248, 250, 252, 0.62)",a.font=`600 12.5px ${g}`,a.fillText("VERIFIED SQUAD MEMBER  ·  BIHAR",1004,105),a.textAlign="left";const O=a.createLinearGradient(70,0,1010,0);O.addColorStop(0,"rgba(245, 200, 105, 0.55)"),O.addColorStop(.5,"rgba(255, 255, 255, 0.16)"),O.addColorStop(1,"rgba(245, 200, 105, 0.55)"),a.fillStyle=O,a.fillRect(70,128,940,1.5);const M=168,T=262,B=84,G=a.createRadialGradient(M,T,B-8,M,T,B+44);G.addColorStop(0,"rgba(245, 200, 105, 0.42)"),G.addColorStop(.55,"rgba(225, 29, 72, 0.22)"),G.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=G,a.beginPath(),a.arc(M,T,B+44,0,Math.PI*2),a.fill(),a.save(),a.setLineDash([8,6]),a.strokeStyle="rgba(253, 230, 138, 0.48)",a.lineWidth=2,a.beginPath(),a.arc(M,T,B+15,0,Math.PI*2),a.stroke(),a.restore();const E=a.createLinearGradient(M-B,T-B,M+B,T+B);if(E.addColorStop(0,"#FDE68A"),E.addColorStop(.5,"#E11D48"),E.addColorStop(1,"#F5C869"),a.strokeStyle=E,a.lineWidth=4.5,a.beginPath(),a.arc(M,T,B+4,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(M,T,B,0,Math.PI*2),a.fillStyle="#121520",a.fill(),d)c(d,M,T,B-1);else if(h)c(h,M,T,B-12);else{const et=String(e.name||"RD").split(/\s+/).filter(Boolean).slice(0,2).map(dt=>dt[0].toUpperCase()).join("")||"RD";a.fillStyle="#FFFFFF",a.textAlign="center",a.font=`800 54px ${b}`,a.fillText(et,M,T+19),a.textAlign="left"}const I=String(e.id||"").toUpperCase(),Q=I==="RDM001"||/\bCAPTAIN\b/i.test(String(e.detail||"")),L=I==="RDM003"||/\bVICE/i.test(String(e.detail||""));if(Q||L){const et=Q?"★ CAPTAIN":"★ VICE-CAPTAIN";a.font=`800 12px ${g}`;const dt=a.measureText(et).width+26;_t(a,M-dt/2,T+B-12,dt,26,13);const V=a.createLinearGradient(M-dt/2,0,M+dt/2,0);V.addColorStop(0,"#B45309"),V.addColorStop(.5,"#FDE68A"),V.addColorStop(1,"#B45309"),a.fillStyle=V,a.fill(),a.fillStyle="#0B0F19",a.textAlign="center",a.fillText(et,M,T+B+5),a.textAlign="left"}const U=String(e.name||"Player");s(U,466,52,32,"800",b),a.fillStyle="#FFFFFF",a.shadowColor="rgba(0, 0, 0, 0.45)",a.shadowBlur=14,a.fillText(U,286,224),a.shadowBlur=0;const j=String(e.role||"Squad Player")+(e.nick?`  ·  "${e.nick}"`:"");s(j,466,22,16,"600",f),a.fillStyle="rgba(253, 230, 138, 0.90)",a.fillText(j,286,260);const st=(et,dt,V,D,F,Y)=>{a.font=`700 16px ${g}`;const nt=a.measureText(V).width+28;return _t(a,et,dt,nt,36,18),a.fillStyle=D,a.fill(),a.strokeStyle=F,a.lineWidth=1.4,a.stroke(),a.fillStyle=Y,a.fillText(V,et+14,dt+23.5),et+nt+10};let C=286;C=st(C,286,`${e.id} · ${r}`,"rgba(255,255,255,0.09)","rgba(255,255,255,0.22)","#F8FAFC"),e.jersey&&(C=st(C,286,`#${e.jersey}`,"rgba(245,200,105,0.16)","rgba(253,230,138,0.52)","#FDE68A")),C+104<766&&st(C,286,"EST. 2024","rgba(225,29,72,0.16)","rgba(251,113,133,0.44)","#FECDD3"),a.fillStyle="rgba(248, 250, 252, 0.56)",a.font=`500 15.5px ${f}`,a.fillText("One Team  ·  One Dream  ·  One Domination",286,354),[["MATCHES",n.matches,"CAREER"],["RUNS",n.runs,n.hs?`HS ${n.hs}`:"BATTING"],["STRIKE RATE",n.sr||"—","SCORING"],["WICKETS",n.wkts,n.econ?`EC ${n.econ}`:"BOWLING"]].forEach(([et,dt,V],D)=>{const F=70+D*170,Y=400,nt=156,ct=140;_t(a,F,Y,nt,ct,22);const pt=a.createLinearGradient(F,Y,F,Y+ct);pt.addColorStop(0,"rgba(255, 255, 255, 0.095)"),pt.addColorStop(1,"rgba(255, 255, 255, 0.035)"),a.fillStyle=pt,a.fill(),a.strokeStyle="rgba(245, 200, 105, 0.24)",a.lineWidth=1.4,a.stroke();const K=a.createLinearGradient(F+24,0,F+nt-24,0);K.addColorStop(0,"rgba(245, 200, 105, 0)"),K.addColorStop(.5,D===1||D===3?"rgba(253, 230, 138, 0.85)":"rgba(244, 63, 94, 0.8)"),K.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=K,a.fillRect(F+24,Y+1,nt-48,2.5),a.fillStyle="rgba(248, 250, 252, 0.62)",a.font=`700 13px ${g}`,a.fillText(et,F+18,Y+34),a.fillStyle="#FFFFFF";const ot=String(dt);s(ot,nt-34,42,26,"800",b),a.fillText(ot,F+18,Y+90),a.fillStyle="rgba(253, 230, 138, 0.72)",a.font=`600 11.5px ${g}`,a.fillText(V,F+18,Y+120)});const W=774,R=266,N=236,X=274;a.save(),a.shadowColor="rgba(0, 0, 0, 0.5)",a.shadowBlur=24,a.shadowOffsetY=10,_t(a,W,R,N,X,28),a.fillStyle="#FFFFFF",a.fill(),a.restore(),_t(a,W-4,R-4,N+8,X+8,31),a.strokeStyle="rgba(245, 200, 105, 0.68)",a.lineWidth=2,a.stroke();try{Qr(a,`${J.websiteUrl}#player=${encodeURIComponent(e.id)}`,W+24,R+20,188,{fg:"#09090d",bg:"#ffffff",quietModules:1})}catch{}_t(a,W+22,R+222,N-44,32,16),a.fillStyle="#0F1526",a.fill(),a.fillStyle="#FDE68A",a.textAlign="center",a.font=`700 12.5px ${g}`,a.fillText("SCAN FOR LIVE STATS",W+N/2,R+242.5),a.textAlign="left",a.fillStyle=O,a.fillRect(70,566,940,1.2),a.fillStyle="rgba(248, 250, 252, 0.72)",a.font=`600 15.5px ${f}`,a.fillText("Mahuawan · Gopalganj, Bihar",70,606),a.fillStyle="rgba(253, 230, 138, 0.72)",a.font=`600 14px ${g}`,a.fillText("rehandominatorsmahuawan.github.io",70,628);const rt=`${e.id}${r}RDM2026`;let Z=816;for(let et=0;et<34;et++){const dt=rt.charCodeAt(et%rt.length),V=(dt+et*7)%3===0?3.2:1.7;a.fillStyle=et%5===0?"rgba(253, 230, 138, 0.72)":"rgba(255, 255, 255, 0.42)",a.fillRect(Z,584,V,28),Z+=V+((dt+et)%2?2.4:3.6)}a.fillStyle="rgba(248, 250, 252, 0.56)",a.textAlign="right",a.font=`700 11.5px ${g}`,a.fillText(`AUTH · ${e.id} · ${r}`,1010,628),a.textAlign="left",gl(o.toDataURL("image/png"),`RDM-Pass-${e.id}.png`),q(`${e.name} Championship ID Card downloaded!`)})}const Qa={royal:{label:"Royal",bg0:"#030611",bg1:"#0C1736",bg2:"#040710",glowA:"rgba(99, 102, 241, 0.38)",glowB:"rgba(56, 189, 248, 0.24)",beam:"rgba(186, 220, 255, 0.14)",turf:"rgba(16, 185, 129, 0.16)",turfDeep:"rgba(6, 78, 59, 0.34)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#C68E28",cardA:"#818CF8",cardB:"#38BDF8",swatch:"#4F46E5"},gold:{label:"Gold",bg0:"#090602",bg1:"#231807",bg2:"#080502",glowA:"rgba(245, 158, 11, 0.36)",glowB:"rgba(253, 224, 71, 0.22)",beam:"rgba(254, 240, 178, 0.15)",turf:"rgba(132, 204, 22, 0.10)",turfDeep:"rgba(54, 83, 20, 0.26)",gold:"#FDE047",goldLight:"#FEF9C3",goldDeep:"#CA8A04",cardA:"#FBBF24",cardB:"#FB923C",swatch:"#D97706"},crimson:{label:"Crimson",bg0:"#0E0207",bg1:"#2D0A18",bg2:"#0B0206",glowA:"rgba(244, 63, 94, 0.40)",glowB:"rgba(245, 200, 105, 0.24)",beam:"rgba(254, 205, 211, 0.14)",turf:"rgba(16, 185, 129, 0.12)",turfDeep:"rgba(6, 78, 59, 0.28)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#B45309",cardA:"#FB7185",cardB:"#FBBF24",swatch:"#E11D48"},emerald:{label:"Turf",bg0:"#020E09",bg1:"#092B1D",bg2:"#020B07",glowA:"rgba(16, 185, 129, 0.38)",glowB:"rgba(56, 189, 248, 0.22)",beam:"rgba(167, 243, 208, 0.14)",turf:"rgba(16, 185, 129, 0.22)",turfDeep:"rgba(6, 78, 59, 0.40)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#CA8A04",cardA:"#34D399",cardB:"#38BDF8",swatch:"#059669"}};let cn=null;const Jo=new Map;function yl(t){if(cn&&cn.complete&&cn.naturalWidth>0){t(cn);return}const e=Array.from(document.querySelectorAll("img")).find(a=>/rdm-logo/i.test(a.getAttribute("src")||"")&&a.complete&&a.naturalWidth>0);if(e){cn=e,t(e);return}const n=[J.logoPath,"assets/rdm-logo.png?v=38000","assets/rdm-logo.png","./assets/rdm-logo.png",y.brandLogo].filter(Boolean);let r=0;const o=()=>{if(r>=n.length){t(null);return}const a=n[r++],i=new Image;/^https?:/i.test(a)&&(i.crossOrigin="anonymous"),i.onload=()=>{cn=i,t(i)},i.onerror=o,i.src=a};o()}function vl(t,e){const n=String(t||"").trim();if(!n){e(null);return}const r=Jo.get(n);if(r&&r.complete&&r.naturalWidth>0){e(r);return}const o=new Image;/^https?:/i.test(n)&&(o.crossOrigin="anonymous"),o.onload=()=>{Jo.set(n,o),e(o)},o.onerror=()=>e(null),o.src=n}function Qo(t,e,n,r,o){const a=e.naturalWidth||e.width,i=e.naturalHeight||e.height;if(!a||!i)return!1;const s=o*2,l=Math.max(s/a,s/i),c=a*l,u=i*l;return t.drawImage(e,n-c/2,r-u/2,c,u),!0}function re(t,e,n,r,o,a,i){let s=r;for(;s>o&&(t.font=`${a} ${s}px ${i}`,!(t.measureText(e).width<=n));)s-=2;return t.font=`${a} ${s}px ${i}`,e}function sp(t,e,n,r=2){const o=String(e||"").trim().split(/\s+/).filter(Boolean);if(!o.length)return[""];const a=[];let i=o[0];for(let s=1;s<o.length;s++){const l=`${i} ${o[s]}`;if(t.measureText(l).width<=n)i=l;else if(a.push(i),i=o[s],a.length===r-1){i=[i,...o.slice(s+1)].join(" ");break}}return a.push(i),a.slice(0,r)}let Aa=null;function Sl(t){if(typeof document>"u"||!document.fonts||!document.fonts.load){t();return}if(!Aa){const e=['800 68px "Barlow Condensed"','700 42px "Barlow Condensed"','700 32px "Oswald"','800 18px "Outfit"','700 18px "Outfit"','600 18px "Plus Jakarta Sans"'],n=Promise.allSettled(e.map(o=>document.fonts.load(o))),r=new Promise(o=>setTimeout(o,1200));Aa=Promise.race([n,r])}Aa.then(()=>t(),()=>t())}function wt(t,e){try{"letterSpacing"in t&&(t.letterSpacing=`${e}px`)}catch{}}function wl(t,e,n="royal",r=null,o=null){const a=e||(y.matches||[])[0]||{opponent:"Opponent XI",ourScore:"",oppScore:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),result:"One Team · One Dream · One Domination"},i=Qa[n]||Qa.royal;t.width=1080,t.height=1350;const s=t.getContext("2d"),l='"Barlow Condensed", "Oswald", "Outfit", sans-serif',c='"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',u='"Plus Jakarta Sans", "Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';wt(s,0);const p=H=>{const z=String(H||"").trim();return!z||/^(tbd|tba|-|—)$/i.test(z)?"":z},d=H=>{const z=String(H||"").trim();if(!z)return"MATCHDAY";const at=z.match(/^(\d{4})-(\d{2})-(\d{2})/);if(at){const ut=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];return`${Number(at[3])} ${ut[Number(at[2])-1]||""} ${at[1]}`}return z.toUpperCase().slice(0,18)},h=H=>{const z=String(H||"").match(/^(\d+)/);return z?Number(z[1]):-1},f=p(a.ourScore),b=p(a.oppScore),g=!!(f||b),S=String(a.result||"").trim(),w=h(f),k=h(b),A=g&&(/\b(rdm|rehan|dominators)\s+won\b/i.test(S)||w>=0&&k>=0&&w>k&&!/lost|opp.*won/i.test(S)),$=g&&!A&&(/\b(won|beat)\b/i.test(S)&&!/rdm|rehan|dominators/i.test(S)||w>=0&&k>=0&&k>w),x=s.createLinearGradient(0,0,0,1350);x.addColorStop(0,i.bg0),x.addColorStop(.28,i.bg1),x.addColorStop(.56,i.bg0),x.addColorStop(.84,i.bg1),x.addColorStop(1,i.bg2),s.fillStyle=x,s.fillRect(0,0,1080,1350),s.save();const O=s.createRadialGradient(540,995,40,540,995,620);O.addColorStop(0,"rgba(255, 255, 255, 0.08)"),O.addColorStop(.45,i.beam),O.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=O,s.fillRect(0,620,1080,460),s.strokeStyle="rgba(255,255,255,0.035)",s.lineWidth=2;for(let H=0;H<4;H++)s.beginPath(),s.ellipse(540,1020+H*28,760-H*55,190-H*20,0,Math.PI,Math.PI*2),s.stroke();s.restore(),s.save(),s.strokeStyle="rgba(255,255,255,0.018)",s.lineWidth=1;for(let H=-500;H<1600;H+=36)s.beginPath(),s.moveTo(H,0),s.lineTo(H+420,1350),s.stroke();s.restore();const M=s.createRadialGradient(268,735,30,268,735,520);M.addColorStop(0,i.glowA),M.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=M,s.fillRect(0,340,680,820);const T=s.createRadialGradient(812,735,30,812,735,520);T.addColorStop(0,i.glowB),T.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=T,s.fillRect(400,340,680,820);const B=(H,z,at)=>{s.save(),s.beginPath(),s.moveTo(H,0),s.lineTo(at,1060),s.lineTo(z,1060),s.closePath();const ut=s.createLinearGradient(H,0,(z+at)/2,1060);ut.addColorStop(0,i.beam),ut.addColorStop(.5,"rgba(255,255,255,0.032)"),ut.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=ut,s.fill();const At=s.createRadialGradient(H,18,4,H,18,195);At.addColorStop(0,"rgba(255,252,240,0.72)"),At.addColorStop(.24,i.beam),At.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=At,s.fillRect(H-195,0,390,240);const Rt=s.createLinearGradient(H-170,18,H+170,18);Rt.addColorStop(0,"rgba(255,255,255,0)"),Rt.addColorStop(.5,"rgba(255,250,235,0.38)"),Rt.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=Rt,s.fillRect(H-170,15,340,6),s.restore()};B(92,-180,630),B(988,450,1260),s.save();const G=968,E=s.createLinearGradient(0,G,0,1350);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(.24,i.turf),E.addColorStop(1,i.turfDeep),s.fillStyle=E,s.fillRect(0,G,1080,382);for(let H=-6;H<6;H++)Math.abs(H)%2!==0&&(s.fillStyle="rgba(255,255,255,0.025)",s.beginPath(),s.moveTo(540+H*56,G+18),s.lineTo(540+(H+1)*56,G+18),s.lineTo(540+(H+1)*168,1350),s.lineTo(540+H*168,1350),s.closePath(),s.fill());s.strokeStyle="rgba(245, 200, 105, 0.28)",s.lineWidth=2,s.beginPath(),s.ellipse(540,1020,560,68,0,Math.PI,Math.PI*2),s.stroke(),s.setLineDash([12,12]),s.strokeStyle="rgba(255,255,255,0.14)",s.lineWidth=1.5,s.beginPath(),s.ellipse(540,1090,340,44,0,Math.PI,Math.PI*2),s.stroke(),s.setLineDash([]);const I=s.createLinearGradient(0,994,0,1350);I.addColorStop(0,"rgba(245, 200, 105, 0.06)"),I.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),I.addColorStop(1,"rgba(245, 200, 105, 0.05)"),s.fillStyle=I,s.beginPath(),s.moveTo(494,994),s.lineTo(586,994),s.lineTo(682,1350),s.lineTo(398,1350),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(456,1058),s.lineTo(624,1058),s.stroke(),s.restore(),s.save(),s.strokeStyle="rgba(255,255,255,0.042)",s.lineWidth=2.5;for(let H=0;H<5;H++){const z=42+H*24;s.beginPath(),s.moveTo(z,560),s.lineTo(z+56,738),s.lineTo(z,916),s.stroke(),s.beginPath(),s.moveTo(1080-z,560),s.lineTo(1080-z-56,738),s.lineTo(1080-z,916),s.stroke()}s.restore(),s.save(),[[158,196,3.2,.58],[236,332,2.2,.42],[318,154,2.8,.52],[788,168,3.2,.58],[886,288,2.4,.46],[938,402,3,.48],[132,438,2.6,.4],[408,302,1.8,.5],[682,286,2,.48],[540,492,3.4,.54],[198,956,2.4,.36],[872,946,2.8,.4],[342,1034,2,.32],[748,1026,2.2,.36]].forEach(([H,z,at,ut])=>{s.fillStyle=`rgba(253, 224, 130, ${ut})`,s.beginPath(),s.arc(H,z,at,0,Math.PI*2),s.fill()}),s.restore(),_t(s,28,28,1024,1294,42),s.strokeStyle="rgba(255, 255, 255, 0.14)",s.lineWidth=2,s.stroke(),_t(s,44,44,992,1262,32);const L=s.createLinearGradient(44,44,1036,1306);L.addColorStop(0,"rgba(245, 200, 105, 0.42)"),L.addColorStop(.5,"rgba(255, 255, 255, 0.14)"),L.addColorStop(1,"rgba(245, 200, 105, 0.42)"),s.strokeStyle=L,s.lineWidth=1.8,s.stroke();const U=(H,z,at,ut)=>{s.save(),s.strokeStyle=i.gold,s.lineWidth=6,s.lineCap="round",s.beginPath(),s.moveTo(H+at*56,z),s.lineTo(H,z),s.lineTo(H,z+ut*56),s.stroke(),s.restore()};U(64,64,1,1),U(1016,64,-1,1),U(64,1286,1,-1),U(1016,1286,-1,-1);const j=g?"OFFICIAL MATCH RESULT":String(a.status||"").toUpperCase().includes("LIVE")?"LIVE MATCHDAY":"UPCOMING FIXTURE";s.save(),s.strokeStyle="rgba(245, 200, 105, 0.52)",s.lineWidth=2,s.beginPath(),s.moveTo(146,104),s.lineTo(304,104),s.stroke(),s.beginPath(),s.moveTo(776,104),s.lineTo(934,104),s.stroke(),[[304,104],[776,104]].forEach(([H,z])=>{s.fillStyle=i.gold,s.beginPath(),s.moveTo(H,z-6),s.lineTo(H+6,z),s.lineTo(H,z+6),s.lineTo(H-6,z),s.closePath(),s.fill()}),_t(s,322,78,436,52,26);const st=s.createLinearGradient(322,78,758,130);st.addColorStop(0,i.gold),st.addColorStop(.5,i.goldLight),st.addColorStop(1,i.goldDeep),s.fillStyle=st,s.fill(),s.textAlign="center",s.fillStyle="#110C04",wt(s,2.5),re(s,j,392,17,13,800,c),s.fillText(j,540,110),wt(s,0),s.restore(),s.save();const C=250,v=s.createRadialGradient(540,C,24,540,C,178);v.addColorStop(0,"rgba(245, 200, 105, 0.36)"),v.addColorStop(.52,i.glowA),v.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=v,s.beginPath(),s.arc(540,C,178,0,Math.PI*2),s.fill();for(let H=0;H<40;H++){const z=H/40*Math.PI*2,at=98,ut=H%5===0?112:105;s.strokeStyle=H%5===0?i.gold:"rgba(245, 200, 105, 0.32)",s.lineWidth=H%5===0?3:1.4,s.beginPath(),s.moveTo(540+Math.cos(z)*at,C+Math.sin(z)*at),s.lineTo(540+Math.cos(z)*ut,C+Math.sin(z)*ut),s.stroke()}const W=s.createLinearGradient(454,C-86,626,C+86);if(W.addColorStop(0,i.goldLight),W.addColorStop(.5,i.gold),W.addColorStop(1,i.goldDeep),s.beginPath(),s.arc(540,C,88,0,Math.PI*2),s.strokeStyle=W,s.lineWidth=6,s.stroke(),s.beginPath(),s.arc(540,C,82,0,Math.PI*2),s.fillStyle="#090F1E",s.fill(),s.clip(),r)try{Qo(s,r,540,C,82)}catch{}else s.fillStyle=i.gold,wt(s,2),s.font=`800 56px ${l}`,s.textAlign="center",s.fillText("RDM",540,C+19),wt(s,0);s.restore(),s.save(),s.textAlign="center",s.shadowColor="rgba(0,0,0,0.72)",s.shadowBlur=24,s.shadowOffsetY=8;const R=s.createLinearGradient(0,372,0,442);R.addColorStop(0,"#FFFFFF"),R.addColorStop(.58,"#F8FAFC"),R.addColorStop(1,"#CBD5E1"),s.fillStyle=R,wt(s,1.8),re(s,"REHAN DOMINATORS MAHUAWAN",944,68,40,800,l),s.fillText("REHAN DOMINATORS MAHUAWAN",540,428),wt(s,0),s.restore(),s.save(),s.textAlign="center",s.fillStyle=i.gold,wt(s,3.6),re(s,"◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",880,18,13,700,c),s.fillText("◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",540,466),wt(s,0),s.restore();const N=s.createLinearGradient(220,488,860,488);N.addColorStop(0,"rgba(245,200,105,0)"),N.addColorStop(.5,"rgba(245,200,105,0.48)"),N.addColorStop(1,"rgba(245,200,105,0)"),s.strokeStyle=N,s.lineWidth=1.5,s.beginPath(),s.moveTo(220,488),s.lineTo(860,488),s.stroke();const X=String(a.opponent||"Opponent XI").trim(),rt=X.split(/\s+/).slice(0,2).map(H=>H[0]||"").join("").toUpperCase()||"OP",Z=f?a.ourOvers||a.overs?`${a.ourOvers||a.overs} OVERS`:"OFFICIAL INNINGS":a.overs?`${a.overs} OVERS · HOME`:"HOME TEAM",et=b?a.oppOvers||a.overs?`${a.oppOvers||a.overs} OVERS`:"OFFICIAL INNINGS":a.overs?`${a.overs} OVERS · AWAY`:"VISITING TEAM",dt=(H,z)=>{const at=String(H||"").trim();if(at.startsWith("rgba("))return at;if(at.startsWith("rgb("))return at.replace(/^rgb\((.+)\)$/i,(At,Rt)=>`rgba(${Rt}, ${z})`);const ut=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(at);if(ut){const At=ut[1].length===3?ut[1].split("").map(mt=>mt+mt).join(""):ut[1],Rt=parseInt(At.slice(0,2),16),Jt=parseInt(At.slice(2,4),16),It=parseInt(At.slice(4,6),16);return`rgba(${Rt}, ${Jt}, ${It}, ${z})`}return`rgba(255, 255, 255, ${z})`},V=(H,z,at,ut,At,Rt,Jt)=>{s.save();const It=s.createRadialGradient(H,z,at*.45,H,z,at*1.58);It.addColorStop(0,Jt?"rgba(245, 200, 105, 0.42)":dt(Rt,.34)),It.addColorStop(.45,Jt?"rgba(245, 200, 105, 0.22)":dt(Rt,.14)),It.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=It,s.beginPath(),s.arc(H,z,at*1.58,0,Math.PI*2),s.fill(),s.save(),s.strokeStyle=Jt?"rgba(245, 200, 105, 0.55)":"rgba(255, 255, 255, 0.22)",s.lineWidth=1.6,s.setLineDash([5,6]),s.beginPath(),s.arc(H,z,at+11,0,Math.PI*2),s.stroke(),s.restore();const mt=at-4;s.save(),s.beginPath(),s.arc(H,z,mt,0,Math.PI*2);const Ht=s.createRadialGradient(H-mt*.28,z-mt*.28,6,H,z,mt);ut?(Ht.addColorStop(0,"#141E35"),Ht.addColorStop(1,"#070C18")):(Ht.addColorStop(0,Rt),Ht.addColorStop(1,"#0B1222")),s.fillStyle=Ht,s.fill(),s.clip();let Kt=!1;if(ut)try{Kt=Qo(s,ut,H,z,mt)}catch{Kt=!1}Kt||(s.textAlign="center",s.fillStyle="#FFFFFF",s.shadowColor="rgba(0,0,0,0.45)",s.shadowBlur=10,wt(s,1.5),s.font=`800 46px ${l}`,s.fillText(At,H,z+16),wt(s,0)),s.restore();const de=s.createLinearGradient(H-at,z-at,H+at,z+at);Jt||Kt?(de.addColorStop(0,i.goldLight),de.addColorStop(.5,i.gold),de.addColorStop(1,i.goldDeep)):(de.addColorStop(0,"rgba(255,255,255,0.88)"),de.addColorStop(.5,Rt),de.addColorStop(1,"rgba(255,255,255,0.34)")),s.beginPath(),s.arc(H,z,at-2,0,Math.PI*2),s.strokeStyle=de,s.lineWidth=Jt?5.5:4.5,s.stroke(),s.beginPath(),s.arc(H,z,mt-1,0,Math.PI*2),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1.2,s.stroke(),s.restore()},D=(H,z,at,ut,At,Rt,Jt,It,mt,Ht,Kt,de=null)=>{const Et=H+at/2;s.save(),s.shadowColor="rgba(0, 0, 0, 0.45)",s.shadowBlur=28,s.shadowOffsetY=14,_t(s,H,z,at,ut,36);const ke=s.createLinearGradient(H,z,H,z+ut);ke.addColorStop(0,"rgba(18, 26, 48, 0.80)"),ke.addColorStop(.5,"rgba(10, 16, 32, 0.84)"),ke.addColorStop(1,"rgba(6, 10, 22, 0.90)"),s.fillStyle=ke,s.fill(),s.shadowColor="transparent",s.save(),_t(s,H,z,at,ut,36),s.clip();const En=s.createRadialGradient(Et,z+ut-20,10,Et,z+ut-20,220);if(En.addColorStop(0,Ht?"rgba(245, 200, 105, 0.24)":"rgba(255, 255, 255, 0.08)"),En.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=En,s.fillRect(H,z+ut-240,at,240),s.restore(),_t(s,H,z,at,ut,36),s.strokeStyle=Ht?i.gold:Kt?"rgba(245, 200, 105, 0.44)":"rgba(255, 255, 255, 0.20)",s.lineWidth=Ht?3.5:2,s.stroke(),_t(s,H+94,z+0,at-188,7,3.5),s.fillStyle=Ht?i.gold:mt,s.fill(),Ht){_t(s,Et-76,z+20,152,30,15);const ne=s.createLinearGradient(Et-76,z+20,Et+76,z+50);ne.addColorStop(0,i.gold),ne.addColorStop(.5,i.goldLight),ne.addColorStop(1,i.goldDeep),s.fillStyle=ne,s.fill(),s.textAlign="center",s.fillStyle="#110C04",wt(s,2),s.font=`800 12.5px ${c}`,s.fillText("★  WINNER",Et,z+40),wt(s,0)}else s.textAlign="center",s.fillStyle=Kt?"rgba(245, 200, 105, 0.86)":"rgba(255, 255, 255, 0.56)",wt(s,2.2),s.font=`700 12.5px ${c}`,s.fillText(Kt?"HOME TEAM":"OPPONENT",Et,z+39),wt(s,0);V(Et,z+124,58,de,Rt,mt,Ht);const _n=String(At).toUpperCase();s.textAlign="center",s.fillStyle="#FFFFFF",wt(s,1),s.font=`800 34px ${l}`;const $e=sp(s,_n,at-44,2);$e.length===1?(re(s,$e[0],at-40,38,22,800,l),s.fillText($e[0],Et,z+232)):(re(s,$e[0],at-40,31,19,800,l),s.fillText($e[0],Et,z+219),re(s,$e[1],at-40,29,18,800,l),s.fillText($e[1],Et,z+249)),wt(s,0);const on=s.createLinearGradient(H+48,z+266,H+at-48,z+266);if(on.addColorStop(0,"rgba(255,255,255,0)"),on.addColorStop(.5,Ht?"rgba(245,200,105,0.45)":"rgba(255,255,255,0.20)"),on.addColorStop(1,"rgba(255,255,255,0)"),s.strokeStyle=on,s.lineWidth=1.5,s.beginPath(),s.moveTo(H+48,z+266),s.lineTo(H+at-48,z+266),s.stroke(),Jt){s.save(),s.shadowColor=Ht?"rgba(245, 200, 105, 0.36)":"rgba(0,0,0,0.45)",s.shadowBlur=18,s.fillStyle=Ht?i.gold:"#FFFFFF";const ne=Jt.toUpperCase();wt(s,1.5),re(s,ne,at-38,96,52,800,l),s.fillText(ne,Et,z+352),wt(s,0),s.restore()}else s.fillStyle="rgba(255,255,255,0.34)",s.font=`700 58px ${l}`,s.fillText("—",Et,z+344);_t(s,Et-108,z+378,216,38,19),s.fillStyle="rgba(255,255,255,0.09)",s.fill(),s.strokeStyle="rgba(255,255,255,0.12)",s.lineWidth=1,s.stroke(),s.fillStyle="rgba(255,255,255,0.88)",wt(s,1.4),re(s,It,192,14,11,700,c),s.fillText(It,Et,z+402),wt(s,0),s.restore()};D(66,514,434,448,"Rehan Dominators Mahuawan","RDM",f,Z,i.cardA,A,!0,r),D(580,514,434,448,X,rt,b,et,i.cardB,$,!1,o),s.save();const F=s.createLinearGradient(540,498,540,976);F.addColorStop(0,"rgba(245,200,105,0)"),F.addColorStop(.5,i.gold),F.addColorStop(1,"rgba(245,200,105,0)"),s.strokeStyle=F,s.lineWidth=3.5,s.beginPath(),s.moveTo(540,498),s.lineTo(540,976),s.stroke();const Y=s.createRadialGradient(540,738,12,540,738,86);Y.addColorStop(0,"rgba(245, 200, 105, 0.56)"),Y.addColorStop(1,"rgba(245, 200, 105, 0)"),s.fillStyle=Y,s.beginPath(),s.arc(540,738,86,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(540,738,52,0,Math.PI*2),s.strokeStyle="rgba(245, 200, 105, 0.34)",s.lineWidth=2,s.stroke(),s.beginPath(),s.arc(540,738,43,0,Math.PI*2);const nt=s.createRadialGradient(540,728,6,540,738,44);nt.addColorStop(0,"#1B2542"),nt.addColorStop(1,i.bg0),s.fillStyle=nt,s.fill(),s.strokeStyle=i.gold,s.lineWidth=4.5,s.stroke(),s.textAlign="center",s.fillStyle=i.goldLight,wt(s,1.5),s.font=`800 38px ${l}`,s.fillText("VS",540,751),wt(s,0),s.restore();const ct=String(a.potm||a.mom||a.playerOfMatch||"").trim(),pt=String(S||"One Team · One Dream · One Domination").trim(),K=ct?992:1018;s.save(),_t(s,84,K,912,76,38);const ot=s.createLinearGradient(84,K,996,K+76);ot.addColorStop(0,"rgba(245, 200, 105, 0.28)"),ot.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),ot.addColorStop(1,"rgba(245, 200, 105, 0.28)"),s.fillStyle=ot,s.fill(),s.strokeStyle=i.gold,s.lineWidth=2.5,s.stroke(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1.2,s.beginPath(),s.moveTo(148,K+3),s.lineTo(932,K+3),s.stroke(),s.textAlign="center",s.fillStyle="#FFF5CC",wt(s,1.4),re(s,pt.toUpperCase(),856,36,20,800,l),s.fillText(pt.toUpperCase(),540,K+50),wt(s,0),s.restore(),ct&&(s.save(),_t(s,202,1084,676,56,28),s.fillStyle="rgba(10, 15, 30, 0.62)",s.fill(),s.strokeStyle="rgba(245, 200, 105, 0.50)",s.lineWidth=1.6,s.stroke(),s.textAlign="center",s.fillStyle=i.goldLight,wt(s,1.2),re(s,`★  PLAYER OF THE MATCH:  ${ct.toUpperCase()}`,628,19,13,700,c),s.fillText(`★  PLAYER OF THE MATCH:  ${ct.toUpperCase()}`,540,1118),wt(s,0),s.restore());const gt=1158;_t(s,68,gt,944,92,24),s.fillStyle="rgba(8, 12, 24, 0.78)",s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.16)",s.lineWidth=1.5,s.stroke(),[["DATE",d(a.date)],["VENUE",String(a.venue||"Mahuawan Ground").toUpperCase().slice(0,24)],["FORMAT",a.overs?`${a.overs} OVERS`:String(a.format||"MATCHDAY").toUpperCase()]].forEach(([H,z],at)=>{const ut=68+314.6666666666667*(at+.5);at>0&&(s.strokeStyle="rgba(255,255,255,0.16)",s.beginPath(),s.moveTo(68+944/3*at,gt+20),s.lineTo(68+944/3*at,gt+72),s.stroke()),s.textAlign="center",s.fillStyle=i.gold,wt(s,2.4),s.font=`700 13px ${c}`,s.fillText(H,ut,gt+33),s.fillStyle="#FFFFFF",wt(s,.8),re(s,z,278,28,17,700,l),s.fillText(z,ut,gt+70),wt(s,0)}),s.save(),s.textAlign="center",s.fillStyle="rgba(255, 255, 255, 0.72)";const St="rehandominatorsmahuawan.github.io  ·  @itsrehandominatorsmahuawan";wt(s,.6),re(s,St,920,17,13,600,u),s.fillText(St,540,1283),wt(s,0),s.restore()}function Za(t,e="royal",n=""){const r=document.createElement("canvas"),o=n||(t==null?void 0:t.oppLogo)||(t==null?void 0:t.opponentLogo)||"";Sl(()=>{yl(a=>{vl(o,i=>{wl(r,t,e,a,i),gl(r.toDataURL("image/png"),`RDM-Match-Poster-${e}.png`),q("Match Poster PNG downloaded!")})})})}function op({navigateTo:t,openPlayerDetail:e}){Dt();const n=r=>{const o=String(r||"").trim().toLowerCase(),a=[];return[["home","Home","Team overview & captaincy",()=>t({screen:"public",publicTab:"home"})],["squad","Squad","17 registered players",()=>t({screen:"public",publicTab:"squad"})],["matches","Matches","Fixtures, live scores & results",()=>t({screen:"public",publicTab:"matches"})],["gallery","Gallery","Photos & album highlights",()=>t({screen:"public",publicTab:"gallery"})],["xi","Playing XI","Starting eleven & substitutes",()=>t({screen:"public",publicTab:"xi"})],["availability","Player Availability","Matchday squad availability poll",()=>t({screen:"subpage",morePage:"availability"})],["commentary","Live Commentary","Ball-by-ball live match feed",()=>t({screen:"subpage",morePage:"commentary"})],["calendar","Match Calendar","Monthly schedule & fixtures",()=>t({screen:"subpage",morePage:"calendar"})],["posters","Poster Studio","MOTM & champion posters",()=>t({screen:"subpage",morePage:"posters"})],["leaderboards","Leaderboards","Orange & Purple Cap leaders",()=>t({screen:"subpage",morePage:"leaderboards"})],["points","Points Table","Auto-calculated standings",()=>t({screen:"subpage",morePage:"points"})],["bestmatch","Best Match","Standout completed fixture",()=>t({screen:"subpage",morePage:"bestmatch"})],["mvp","All-Time MVP","Player impact leader rankings",()=>t({screen:"subpage",morePage:"mvp"})],["compare","Player Compare","Side-by-side stat comparison",()=>t({screen:"subpage",morePage:"compare"})],["records","Team Records","Team milestones & records",()=>t({screen:"subpage",morePage:"records"})],["breakdowns","Ground & Opponent","Venue & opponent win percentages",()=>t({screen:"subpage",morePage:"breakdowns"})],["tournaments","Tournaments","Official season campaigns",()=>t({screen:"subpage",morePage:"tournaments"})],["h2h","Head-to-Head","Opponent rivalries & win/loss",()=>t({screen:"subpage",morePage:"h2h"})],["honours","Honours","2× MPL trophy cabinet",()=>t({screen:"subpage",morePage:"honours"})],["news","News","Team desk & announcements",()=>t({screen:"subpage",morePage:"news"})],["updates","Updates","Releases & changelog",()=>t({screen:"subpage",morePage:"updates"})],["socials","Socials","Channels & Captain desk",()=>t({screen:"subpage",morePage:"socials"})],["download","Get App","Android APK & updates",()=>t({screen:"subpage",morePage:"download"})]].forEach(([l,c,u,p])=>{(!o||c.toLowerCase().includes(o)||u.toLowerCase().includes(o)||l.includes(o))&&a.push({kind:"Page",title:c,sub:u,run:p})}),[["calc","RRR & Chase Calculator","Match Centre tool · required run rate"],["poster","Match Result Poster PNG","Apple Sports 1080×1350 card"],["challenge","Challenge RDM","Book a friendly match with Captain"]].forEach(([l,c,u])=>{(!o||c.toLowerCase().includes(o)||u.toLowerCase().includes(o))&&a.push({kind:"Tool",title:c,sub:u,run:()=>Ie(l)})}),(y.players||[]).forEach(l=>{const c=`${l.id} ${l.name} ${l.role||""} ${l.nick||""} ${l.jersey||""}`.toLowerCase();(!o&&a.length<18||o&&c.includes(o))&&a.push({kind:"Player",title:l.name,sub:`${l.id}${l.jersey?" · #"+l.jersey:""} · ${l.role||""}`,run:()=>e(l.id)})}),(y.matches||[]).forEach(l=>{const c=`${l.opponent||""} ${l.venue||""} ${l.date||""} ${l.result||""}`.toLowerCase();o&&c.includes(o)&&a.push({kind:"Match",title:`RDM vs ${l.opponent||"Opponent"}`,sub:`${l.date||""} · ${l.result||l.venue||""}`,run:()=>t({screen:"public",publicTab:"matches"})})}),(y.honours||[]).forEach(l=>{o&&`${l.year} ${l.title} ${l.sub}`.toLowerCase().includes(o)&&a.push({kind:"Trophy",title:`${l.year} · ${l.title}`,sub:l.sub||"",run:()=>t({screen:"subpage",morePage:"honours"})})}),(y.news||[]).forEach(l=>{o&&`${l.title||""} ${l.text||""}`.toLowerCase().includes(o)&&a.push({kind:"News",title:l.title||"Announcement",sub:(l.text||"").slice(0,48),run:()=>t({screen:"subpage",morePage:"news"})})}),a.slice(0,22)};Qt({title:"Spotlight Search",subtitle:"Search players, matches, records, trophies & tools",bodyHtml:`
      <div class="rdmApkSpotWrap">
        <input type="search" id="rdmApkSpotInput" class="rdmApkInput" placeholder="Search RDM app..." autocomplete="off">
        <div id="rdmApkSpotList" class="rdmApkSpotList"></div>
      </div>
    `,onReady:(r,o)=>{const a=r.querySelector("#rdmApkSpotInput"),i=r.querySelector("#rdmApkSpotList"),s=l=>{const c=n(l);i.innerHTML=c.map((u,p)=>`
          <button type="button" class="rdmApkSpotRow" data-spot-i="${p}">
            <span class="rdmApkSpotTag">${m(u.kind)}</span>
            <div class="rdmApkSpotCopy"><strong>${m(u.title)}</strong><small>${m(u.sub)}</small></div>
            <span class="rdmApkSpotChev">›</span>
          </button>
        `).join("")||'<div class="emptyState" style="margin:8px 0;">Nothing matched your search.</div>',i.querySelectorAll("[data-spot-i]").forEach(u=>{u.onclick=()=>{var d;const p=c[Number(u.dataset.spotI)];o(),(d=p==null?void 0:p.run)==null||d.call(p)}})};s(""),a.addEventListener("input",l=>s(l.target.value)),setTimeout(()=>a.focus(),60)}})}function Ie(t){if(rp.has(t)&&!Dt()){q("Admin login required for this tool");return}const e=Ws(),n={calc:"D/L & Run Rate Calculator",poster:"Match Result Poster",challenge:"Challenge RDM",ledger:"Match Fee & Expense Tracker",attendance:"Practice & Match Attendance",kits:"Jersey & Kit Size Sheet",scouting:"Opponent Scouting Notes",reminder:"WhatsApp Match Reminder"};if(t==="calc"){const r=()=>{const o=ue.calc,a=Math.max(6,Math.round(o.overs*6)),i=Math.max(0,Math.min(a,o.bowled)),s=Math.max(0,a-i),l=Math.max(0,o.target-o.runs),c=i?(o.runs/i*6).toFixed(2):"0.00",u=s?(l/s*6).toFixed(2):"—",p=i?Math.round(o.runs/i*a):o.target;return`
        <div class="rdmApkGrid2">
          <label class="rdmApkField">Target Runs<input type="number" class="rdmApkInput" data-tc="target" value="${o.target}"></label>
          <label class="rdmApkField">Total Overs<input type="number" class="rdmApkInput" data-tc="overs" value="${o.overs}"></label>
          <label class="rdmApkField">Current Runs<input type="number" class="rdmApkInput" data-tc="runs" value="${o.runs}"></label>
          <label class="rdmApkField">Balls Bowled<input type="number" class="rdmApkInput" data-tc="bowled" value="${i}"></label>
        </div>
        <div class="rdmApkStat4">
          <div><span>Runs Needed</span><strong>${l}</strong></div>
          <div><span>Balls Left</span><strong>${s}</strong></div>
          <div><span>Current RR</span><strong>${c}</strong></div>
          <div><span>Required RR</span><strong>${u}</strong></div>
        </div>
        <div class="rdmApkFootNote">Projected Score at Current Pace: <b>${p}</b></div>
      `};Qt({title:n[t],bodyHtml:`<div id="rdmApkCalcWrap" class="rdmApkStack">${r()}</div>`,onReady:o=>{const a=o.querySelector("#rdmApkCalcWrap"),i=()=>a.querySelectorAll("[data-tc]").forEach(s=>{s.oninput=()=>{ue.calc[s.dataset.tc]=Number(s.value)||0,a.innerHTML=r(),i()}});i()}});return}if(t==="poster"){const r=y.matches||[],o=d=>!d||/^(tbd|tba)$/i.test(String(d).trim())?"":String(d),a={opponent:"Opponent XI",ourScore:"",oppScore:"",ourOvers:"",oppOvers:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),overs:"10",result:"One Team · One Dream · One Domination",potm:"",oppLogo:""},i=r.length?r:[a];let s=0,l="royal",c={...a,...i[0],ourScore:o(i[0].ourScore),oppScore:o(i[0].oppScore),oppLogo:i[0].oppLogo||i[0].opponentLogo||""};const u=d=>String(d||"Opponent XI").trim().split(/\s+/).slice(0,2).map(h=>h[0]||"").join("").toUpperCase()||"OP",p=()=>{const d=!!(c.ourScore||c.oppScore),h=u(c.opponent);return`
      <div class="rdmApkStack rdmApkCenter rdmPosterStudio">
        ${i.length>1?`<label class="rdmApkField rdmPosterMatchPick">Select Match
          <select id="rdmApkPosterMatchSel" class="rdmApkInput rdmPosterSelect">
            ${i.map((f,b)=>`<option value="${b}" ${b===s?"selected":""}>vs ${m(f.opponent||"Opponent XI")} · ${m(f.date||"TBA")}</option>`).join("")}
          </select>
        </label>`:""}
        <div class="rdmPosterThemes" role="tablist" aria-label="Poster Theme">
          ${Object.entries(Qa).map(([f,b])=>`<button type="button" class="rdmPosterThemeBtn ${l===f?"is-on":""}" data-apk-ptheme="${f}"><i style="background:${b.swatch}"></i>${b.label}</button>`).join("")}
        </div>
        <div class="rdmPosterCanvasWrap">
          <canvas id="rdmApkPosterPreviewCanvas" width="1080" height="1350"></canvas>
        </div>
        <details class="rdmPosterEditBox" ${d?"":"open"}>
          <summary>Edit Details (Opponent, Logo, Score, Result)</summary>
          <div class="rdmPosterLogoRow">
            <div class="rdmPosterLogoThumb" id="rdmApkPosterOppThumb">
              ${c.oppLogo?`<img src="${m(c.oppLogo)}" alt="Opponent logo">`:`<span>${m(h)}</span>`}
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
            <label class="rdmApkField">Opponent<input type="text" class="rdmApkInput" data-apk-pf="opponent" value="${m(c.opponent||"")}" placeholder="Opponent XI"></label>
            <label class="rdmApkField">Overs / Format<input type="text" class="rdmApkInput" data-apk-pf="overs" value="${m(c.overs||"")}" placeholder="10"></label>
            <label class="rdmApkField">RDM Score<input type="text" class="rdmApkInput" data-apk-pf="ourScore" value="${m(c.ourScore||"")}" placeholder="e.g. 142/4"></label>
            <label class="rdmApkField">Opponent Score<input type="text" class="rdmApkInput" data-apk-pf="oppScore" value="${m(c.oppScore||"")}" placeholder="e.g. 128/8"></label>
            <label class="rdmApkField">Venue<input type="text" class="rdmApkInput" data-apk-pf="venue" value="${m(c.venue||"")}" placeholder="Mahuawan Ground"></label>
            <div class="rdmApkField">
              <span>Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkPosterDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkPosterDateText">${m(c.date||"Select Date")}</span>
                </span>
                <svg class="rdmDateChev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="rdmIosCalPop" id="rdmApkPosterCalPop" hidden></div>
            <label class="rdmApkField">Result / Headline<input type="text" class="rdmApkInput" data-apk-pf="result" value="${m(c.result||"")}" placeholder="RDM Won by 14 Runs"></label>
            <label class="rdmApkField">Player of the Match<input type="text" class="rdmApkInput" data-apk-pf="potm" value="${m(c.potm||c.mom||"")}" placeholder="Optional"></label>
          </div>
        </details>
        <div class="rdmPosterBtnRow">
          <button type="button" class="btnPrimary btnSm" id="rdmApkDlPosterBtn">Download PNG</button>
          <button type="button" class="btnSecondary btnSm" id="rdmApkSharePosterBtn">Share Poster</button>
        </div>
        <small class="rdmApkMuted">1080×1350 HD Broadcast Poster · Ready for WhatsApp Status &amp; Stories.</small>
      </div>
    `};Qt({title:n[t],bodyHtml:`<div id="rdmApkPosterHost">${p()}</div>`,onReady:d=>{const h=d.querySelector("#rdmApkPosterHost"),f=()=>{const b=h.querySelector("#rdmApkPosterPreviewCanvas"),g=()=>Sl(()=>{yl(v=>{vl(c.oppLogo||"",W=>wl(b,c,l,v,W))})});g();const S=h.querySelector("#rdmApkPosterOppLogoInput");S&&(S.onchange=()=>{const v=S.files&&S.files[0];if(!v)return;const W=new FileReader;W.onload=()=>{typeof W.result=="string"&&(c.oppLogo=W.result,h.innerHTML=p(),f())},W.readAsDataURL(v)});const w=h.querySelector("#rdmApkPosterOppLogoClear");w&&(w.onclick=()=>{c.oppLogo="",h.innerHTML=p(),f()});const k=["January","February","March","April","May","June","July","August","September","October","November","December"],A=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$=new Date;$.setHours(0,0,0,0);const x=v=>{const W=String(v||"").match(/^(\d{4})-(\d{2})-(\d{2})/);if(W)return new Date(Number(W[1]),Number(W[2])-1,Number(W[3]));const R=new Date(v);return Number.isNaN(R.getTime())?new Date($):R},O=v=>`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`,M=v=>`${v.getDate()} ${A[v.getMonth()]} ${v.getFullYear()}`,T=(v,W)=>v.getFullYear()===W.getFullYear()&&v.getMonth()===W.getMonth()&&v.getDate()===W.getDate();let B=x(c.date),G=B.getFullYear(),E=B.getMonth(),I=!1;const Q=h.querySelector("#rdmApkPosterDateBtn"),L=h.querySelector("#rdmApkPosterDateText"),U=h.querySelector("#rdmApkPosterCalPop");L&&(L.textContent=M(B));const j=v=>{B=v,G=v.getFullYear(),E=v.getMonth(),c.date=O(v),L&&(L.textContent=M(v)),I=!1,U&&(U.hidden=!0),Q&&(Q.setAttribute("aria-expanded","false"),Q.classList.remove("is-open")),g()},st=()=>{if(!U)return;const v=new Date(G,E,1).getDay(),W=new Date(G,E+1,0).getDate(),R=[];for(let N=0;N<v;N++)R.push('<span class="rdmCalEmpty"></span>');for(let N=1;N<=W;N++){const X=new Date(G,E,N);R.push(`<button type="button" class="rdmCalDay${T(X,B)?" is-sel":""}${T(X,$)?" is-today":""}" data-apkpday="${N}">${N}</button>`)}U.innerHTML=`
              <div class="rdmCalHead">
                <button type="button" class="rdmCalNav" data-apkpmov="-1" aria-label="Previous month">‹</button>
                <strong>${k[E]} ${G}</strong>
                <button type="button" class="rdmCalNav" data-apkpmov="1" aria-label="Next month">›</button>
              </div>
              <div class="rdmCalQuick">
                <button type="button" data-apkpq="yesterday">Yesterday</button>
                <button type="button" data-apkpq="today">Today</button>
                <button type="button" data-apkpq="tomorrow">Tomorrow</button>
              </div>
              <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
              <div class="rdmCalGrid">${R.join("")}</div>
            `,U.querySelectorAll("[data-apkpmov]").forEach(N=>N.onclick=()=>{E+=Number(N.dataset.apkpmov),E<0&&(E=11,G--),E>11&&(E=0,G++),st()}),U.querySelectorAll("[data-apkpq]").forEach(N=>N.onclick=()=>{const X=new Date($);N.dataset.apkpq==="yesterday"?X.setDate($.getDate()-1):N.dataset.apkpq==="tomorrow"&&X.setDate($.getDate()+1),j(X)}),U.querySelectorAll("[data-apkpday]").forEach(N=>N.onclick=()=>{j(new Date(G,E,Number(N.dataset.apkpday)))})};Q&&U&&(Q.onclick=()=>{I=!I,U.hidden=!I,Q.setAttribute("aria-expanded",I?"true":"false"),Q.classList.toggle("is-open",I),I&&st()});const C=h.querySelector("#rdmApkPosterMatchSel");C&&(C.onchange=()=>{s=Number(C.value)||0;const v=i[s]||a;c={...a,...v,ourScore:o(v.ourScore),oppScore:o(v.oppScore),oppLogo:v.oppLogo||v.opponentLogo||""},h.innerHTML=p(),f()}),h.querySelectorAll("[data-apk-pf]").forEach(v=>{v.oninput=()=>{if(c[v.dataset.apkPf]=v.value,v.dataset.apkPf==="opponent"&&!c.oppLogo){const W=h.querySelector("#rdmApkPosterOppThumb span");W&&(W.textContent=u(c.opponent))}g()}}),h.querySelectorAll("[data-apk-ptheme]").forEach(v=>{v.onclick=()=>{l=v.dataset.apkPtheme,h.innerHTML=p(),f()}}),h.querySelector("#rdmApkDlPosterBtn").onclick=()=>Za(c,l,c.oppLogo),h.querySelector("#rdmApkSharePosterBtn").onclick=async()=>{try{const v=await new Promise(R=>b.toBlob(R,"image/png")),W=new File([v],`RDM-Match-Poster-${l}.png`,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[W]})){await navigator.share({files:[W],title:"RDM Match Poster",text:`RDM vs ${c.opponent||"Opponent XI"}`});return}}catch(v){if(v&&v.name==="AbortError")return}Za(c,l,c.oppLogo)}};f()}});return}if(t==="challenge"){const r=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],o=["January","February","March","April","May","June","July","August","September","October","November","December"],a=h=>`${r[h.getDay()]}, ${h.getDate()} ${o[h.getMonth()]} ${h.getFullYear()}`,i=(h,f)=>h.getFullYear()===f.getFullYear()&&h.getMonth()===f.getMonth()&&h.getDate()===f.getDate(),s=new Date;s.setHours(0,0,0,0);const l=new Date(s);l.setDate(s.getDate()+((7-s.getDay())%7||7));let c=new Date(l),u=c.getFullYear(),p=c.getMonth(),d=!1;Qt({title:n[t],subtitle:"Send a friendly match challenge to Captain Rehan Akhtar",bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Team Name<input id="rdmApkChTeam" class="rdmApkInput" placeholder="e.g. Royal Strikers XI"></label>
            <div class="rdmApkField">
              <span>Preferred Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkChDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkChDateText">${m(a(c))}</span>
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
      `,onReady:h=>{const f=h.querySelector("#rdmApkChDateBtn"),b=h.querySelector("#rdmApkChDateText"),g=h.querySelector("#rdmApkChCalPop"),S=()=>{d=!1,g.hidden=!0,f.setAttribute("aria-expanded","false"),f.classList.remove("is-open")},w=()=>{const k=new Date(u,p,1).getDay(),A=new Date(u,p+1,0).getDate(),$=[];for(let x=0;x<k;x++)$.push('<span class="rdmCalEmpty"></span>');for(let x=1;x<=A;x++){const O=new Date(u,p,x),M=O<s,T=i(O,c),B=i(O,s);$.push(`<button type="button" class="rdmCalDay${T?" is-sel":""}${B?" is-today":""}${M?" is-past":""}" data-cday="${x}" ${M?"disabled":""}>${x}</button>`)}g.innerHTML=`
            <div class="rdmCalHead">
              <button type="button" class="rdmCalNav" data-cmov="-1" aria-label="Previous month">‹</button>
              <strong>${o[p]} ${u}</strong>
              <button type="button" class="rdmCalNav" data-cmov="1" aria-label="Next month">›</button>
            </div>
            <div class="rdmCalQuick">
              <button type="button" data-cq="tomorrow">Tomorrow</button>
              <button type="button" data-cq="sun">This Sunday</button>
              <button type="button" data-cq="nextsun">Next Sunday</button>
            </div>
            <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
            <div class="rdmCalGrid">${$.join("")}</div>
          `,g.querySelectorAll("[data-cmov]").forEach(x=>{x.onclick=()=>{p+=Number(x.dataset.cmov),p<0&&(p=11,u--),p>11&&(p=0,u++),w()}}),g.querySelectorAll("[data-cq]").forEach(x=>{x.onclick=()=>{const O=new Date(s);x.dataset.cq==="tomorrow"?O.setDate(s.getDate()+1):x.dataset.cq==="sun"?O.setDate(s.getDate()+((7-s.getDay())%7||7)):x.dataset.cq==="nextsun"&&O.setDate(s.getDate()+((7-s.getDay())%7||7)+7),c=O,u=O.getFullYear(),p=O.getMonth(),b.textContent=a(c),S()}}),g.querySelectorAll("[data-cday]").forEach(x=>{x.onclick=()=>{c=new Date(u,p,Number(x.dataset.cday)),b.textContent=a(c),S()}})};f.onclick=()=>{d=!d,g.hidden=!d,f.setAttribute("aria-expanded",String(d)),f.classList.toggle("is-open",d),d&&w()},h.querySelector("#rdmApkChSendBtn").onclick=()=>{const k=(h.querySelector("#rdmApkChTeam").value||"").trim()||"Royal Strikers XI",A=a(c),$=(h.querySelector("#rdmApkChOv").value||"").trim()||"T-10 Match",x=(h.querySelector("#rdmApkChVen").value||"").trim()||"Mahuawan Cricket Ground",O=["━━━━━━━━━━━━━━━━━━━━","🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏","━━━━━━━━━━━━━━━━━━━━","","🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑","🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!","","┌─── 🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔 ───",`│ 🔹 𝑻𝒆𝒂𝒎   : ${mr(k)}`,`│ 📅 𝑫𝒂𝒕𝒆   : ${mr(A)}`,`│ 🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${mr($)}`,`│ 📍 𝑽𝒆𝒏𝒖𝒆  : ${mr(x)}`,"└────────────────────","","📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!","✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:","🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥","","━━━━━━━━━━━━━━━━━━━━","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.","","🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!","🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑","━━━━━━━━━━━━━━━━━━━━"].join(`
`);vn(`https://wa.me/918521254605?text=${encodeURIComponent(O)}`)}}});return}if(t==="ledger"){const r=e.ledger.filter(a=>a.type==="IN").reduce((a,i)=>a+(+i.amt||0),0),o=e.ledger.filter(a=>a.type==="OUT").reduce((a,i)=>a+(+i.amt||0),0);Qt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Collected</span><strong>₹${r}</strong></div>
            <div><span>Spent</span><strong>₹${o}</strong></div>
            <div><span>Balance</span><strong>₹${r-o}</strong></div>
          </div>
          <div class="rdmApkList">
            ${e.ledger.map((a,i)=>`<div class="rdmApkRow"><div><strong>${m(a.item)}</strong><small>${m(a.date)}</small></div><span class="${a.type==="IN"?"is-pos":"is-neg"}">${a.type==="IN"?"+":"-"}₹${a.amt}</span><button type="button" class="btnGhost btnSm" data-ldel="${i}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddLedgerBtn">+ Add Entry</button>
        </div>
      `,onReady:(a,i)=>{a.querySelectorAll("[data-ldel]").forEach(s=>s.onclick=()=>{e.ledger.splice(+s.dataset.ldel,1),We(e),i(),Ie("ledger")}),a.querySelector("#rdmApkAddLedgerBtn").onclick=()=>{i(),ye({title:"Add Fund / Expense",fields:[{name:"item",label:"Description",type:"text",required:!0},{name:"amt",label:"Amount (₹)",type:"number",value:"500",required:!0},{name:"type",label:"Type (IN or OUT)",type:"text",value:"IN",required:!0}],onSubmit:async s=>{e.ledger.unshift({date:new Date().toISOString().slice(0,10),item:s.item||"Team Fund",type:String(s.type).toUpperCase()==="OUT"?"OUT":"IN",amt:+s.amt||0}),We(e),Ie("ledger")}})}}});return}if(t==="attendance"){Qt({title:n[t],subtitle:"Tap any player to record +1 session",bodyHtml:`
        <div class="rdmApkGrid2">
          ${(y.players||[]).map(r=>`<button type="button" class="rdmApkTile" data-att="${m(r.id)}"><strong>${m(r.name)}</strong><span>${+e.attendance[r.id]||0} sessions · +1</span></button>`).join("")}
        </div>
      `,onReady:(r,o)=>{r.querySelectorAll("[data-att]").forEach(a=>a.onclick=()=>{e.attendance[a.dataset.att]=(+e.attendance[a.dataset.att]||0)+1,We(e),o(),Ie("attendance")})}});return}if(t==="kits"){Qt({title:n[t],bodyHtml:`
        <div class="rdmApkList">
          ${(y.players||[]).map(r=>{const o=e.kits[r.id]||{size:"M / L",status:"Issued"};return`<div class="rdmApkRow"><div><strong>${m(r.name)} ${r.jersey?"#"+m(r.jersey):""}</strong><small>Size: ${m(o.size)} · ${m(o.status)}</small></div><button type="button" class="btnSecondary btnSm" data-kedit="${m(r.id)}">Edit</button></div>`}).join("")}
        </div>
      `,onReady:(r,o)=>{r.querySelectorAll("[data-kedit]").forEach(a=>a.onclick=()=>{const i=a.dataset.kedit,s=e.kits[i]||{size:"M",status:"Issued"};o(),ye({title:`Kit · ${i}`,fields:[{name:"size",label:"Jersey Size (S/M/L/XL)",type:"text",value:s.size},{name:"status",label:"Status (Issued / Pending)",type:"text",value:s.status}],onSubmit:async l=>{e.kits[i]={size:l.size||"M",status:l.status||"Issued"},We(e),Ie("kits")}})})}});return}if(t==="scouting"){Qt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${e.scouting.map((r,o)=>`<div class="rdmApkRow"><div><strong>${m(r.team)}</strong><small>Danger: ${m(r.danger)} · Plan: ${m(r.plan)}</small></div><button type="button" class="btnGhost btnSm" data-sdel="${o}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddScoutBtn">+ Add Scouting Note</button>
        </div>
      `,onReady:(r,o)=>{r.querySelectorAll("[data-sdel]").forEach(a=>a.onclick=()=>{e.scouting.splice(+a.dataset.sdel,1),We(e),o(),Ie("scouting")}),r.querySelector("#rdmApkAddScoutBtn").onclick=()=>{o(),ye({title:"Opponent Scouting Note",fields:[{name:"team",label:"Opponent Team",type:"text",required:!0},{name:"danger",label:"Key Danger Player",type:"text"},{name:"plan",label:"Winning Plan",type:"text"}],onSubmit:async a=>{e.scouting.unshift({team:a.team||"Opponent",danger:a.danger||"—",plan:a.plan||"—"}),We(e),Ie("scouting")}})}}});return}if(t==="reminder"){const r=c=>String(c||"").replace(/[A-Za-z]/g,u=>{const p=u.charCodeAt(0);return String.fromCodePoint(p>=97?119938+(p-97):119912+(p-65))}),o=(y.matches||[])[0]||{opponent:"Opponent XI",date:"Sunday Morning",venue:"Mahuawan Ground"},a=o.opponent||"Opponent XI",i=o.date||"Sunday Morning",s=o.venue||"Mahuawan Ground",l=()=>ue.remLang==="HN"?["🏏✨ 𝑹𝑫𝑴 *मैच दिवस सूचना* ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 *मैच की जानकारी*",`🆚 *विपक्षी टीम :* ${a}`,`📅 *तारीख :* ${i}`,`📍 *मैदान :* ${s}`,"","⏰ *ज़रूरी सूचना*","📢 *_सभी खिलाड़ी टॉस से 30 मिनट पहले मैदान पर पहुँचें।_*","","🤲 _इंशाअल्लाह, मुलाकात मैदान पर होगी!_","","🔥 *एक टीम · एक सपना · एक दबदबा* 👑🏏"].join(`
`):ue.remLang==="EN"?["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉𝒅𝒂𝒚 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${r(a)}`,`📅 𝑫𝒂𝒕𝒆 : ${r(i)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${r(s)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","📢 𝑷𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒐𝒓𝒕 30 𝒎𝒊𝒏𝒖𝒕𝒆𝒔 𝒃𝒆𝒇𝒐𝒓𝒆 𝒕𝒐𝒔𝒔.","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒔𝒆𝒆 𝒚𝒐𝒖 𝒂𝒍𝒍 𝒐𝒏 𝒎𝒂𝒕𝒄𝒉𝒅𝒂𝒚!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`):["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${r(a)}`,`📅 𝑫𝒂𝒕𝒆 : ${r(i)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${r(s)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","⚡ 𝑻𝒐𝒔𝒔 𝒔𝒆 30 𝒎𝒊𝒏𝒖𝒕𝒆 𝒑𝒆𝒉𝒍𝒆 𝒈𝒓𝒐𝒖𝒏𝒅 𝒑𝒂𝒓 𝒛𝒂𝒓𝒐𝒐𝒓 𝒑𝒂𝒉𝒖𝒏𝒄𝒉𝒆𝒏!","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒍𝒆𝒕'𝒔 𝒎𝒂𝒌𝒆 𝒊𝒕 𝒂 𝒈𝒓𝒆𝒂𝒕 𝒎𝒂𝒕𝒄𝒉!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`);Qt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkSeg">
            <button type="button" class="${ue.remLang==="HI"?"is-on":""}" data-rl="HI">Hinglish</button>
            <button type="button" class="${ue.remLang==="EN"?"is-on":""}" data-rl="EN">English</button>
            <button type="button" class="${ue.remLang==="HN"?"is-on":""}" data-rl="HN">Hindi</button>
          </div>
          <pre class="rdmApkPre${ue.remLang==="HN"?" is-hindi":""}" id="rdmApkRemPre">${m(l())}</pre>
          <div class="rdmApkBtnRow">
            <button type="button" class="btnPrimary btnSm" id="rdmApkRemWaBtn">Share on WhatsApp</button>
            <button type="button" class="btnSecondary btnSm" id="rdmApkRemCopyBtn">Copy Text</button>
          </div>
        </div>
      `,onReady:c=>{c.querySelectorAll("[data-rl]").forEach(u=>u.onclick=()=>{ue.remLang=u.dataset.rl,c.querySelectorAll("[data-rl]").forEach(d=>d.classList.toggle("is-on",d.dataset.rl===ue.remLang));const p=c.querySelector("#rdmApkRemPre");p.textContent=l(),p.classList.toggle("is-hindi",ue.remLang==="HN")}),c.querySelector("#rdmApkRemWaBtn").onclick=()=>vn(`https://wa.me/?text=${encodeURIComponent(l())}`),c.querySelector("#rdmApkRemCopyBtn").onclick=()=>{var u;(u=navigator.clipboard)==null||u.writeText(l()),q("Copied for WhatsApp!")}}})}}function ip(){const t={calc:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="16" y2="16"/></svg>',poster:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',challenge:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'},e=(n,r)=>`<button type="button" class="drawerNavBtn" data-apk-tool="${n}"><span class="drawerNavLeft"><span class="drawerNavIcon" aria-hidden="true">${t[n]||""}</span><span>${m(r)}</span></span><span aria-hidden="true">›</span></button>`;return`
    <div class="drawerGroupLabel" style="margin-top:12px;">Quick Tools</div>
    ${e("calc","RRR Calculator")}
    ${e("poster","Match Poster PNG")}
    ${e("challenge","Challenge RDM")}
  `}function lp(){return`
    <div class="rdmApkToolsBar">
      <span class="rdmApkToolsLbl">Match Utilities</span>
      <div class="rdmApkToolsBtns">
        <button type="button" class="btnSecondary btnSm" data-apk-tool="calc">RRR Calculator</button>
        <button type="button" class="btnSecondary btnSm" data-apk-tool="poster">Match Poster PNG</button>
      </div>
    </div>
  `}function cp(){return Dt()?`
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
  `:""}function dp(){return`
    <div class="surfaceCard" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="sectionKicker">Friendly Fixtures</span>
        <strong style="display:block;font-size:0.96rem;">Challenge Rehan Dominators</strong>
        <span style="font-size:0.78rem;color:var(--ink-muted);">Send a styled WhatsApp match challenge straight to Captain Rehan.</span>
      </div>
      <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge RDM</button>
    </div>
  `}function up({player:t,stat:e}){if(!t)return"";const n=fl(t.id),r=n.last5?n.last5.split(/[\s,|/]+/).map(l=>parseInt(l,10)||0).slice(-5):[],o=r.length?Math.max(...r,10):10,a=[];/captain/i.test(t.role||"")&&!/vice/i.test(t.role||"")&&a.push("Skipper"),((e==null?void 0:e.runs)||n.runs)>=50&&a.push("50+ Runs Club"),((e==null?void 0:e.wickets)||n.wkts)>=5&&a.push("5+ Wkts Haul"),((e==null?void 0:e.economy)||n.econ)>0&&((e==null?void 0:e.economy)||n.econ)<6&&a.push("Economy < 6");const i=String(t.name||"").toLowerCase(),s=(y.gallery||[]).filter(l=>String(l.caption||"").toLowerCase().includes(i));return`
    ${a.length?`<div class="rdmMilestonesStrip" style="margin-top:8px;">${a.map(l=>`<span class="rdmMilestoneTag is-gold">${m(l)}</span>`).join("")}</div>`:""}
    ${r.length?`
      <section class="surfaceCard rdmApkMiniChartCard">
        <span class="sectionKicker">Form Trend</span>
        <div class="rdmApkMiniBars">${r.map(l=>`<div class="rdmApkMiniCol"><div class="rdmApkMiniFill" style="height:${Math.max(12,Math.round(l/o*100))}%"></div><small>${l}</small></div>`).join("")}</div>
      </section>
    `:""}
    ${s.length?`
      <section class="surfaceCard">
        <span class="sectionKicker">Gallery</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:8px;">Match Photos (${s.length})</h2>
        <div class="rdmApkPhotoStrip">${s.slice(0,6).map(l=>`<img src="${m(l.image)}" alt="${m(l.caption||t.name)}" data-apk-zoom="${m(l.image)}">`).join("")}</div>
      </section>
    `:""}
  `}function pp(t){if(!t)return"";const e=t.toss?`Toss: ${t.toss}`:t.venue||"Official Match",n=t.fow?` · FoW: ${t.fow}`:"",r=["━━━━━━━━━━━━━━━━━━━━","🏏✨ *𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑼𝒑𝒅𝒂𝒕𝒆* ✨🏏","━━━━━━━━━━━━━━━━━━━━","",`👑 *RDM* : ${t.ourScore||"—"}`,`🆚 *${t.opponent||"Opponent"}* : ${t.oppScore||"—"}`,"",`🏆 *${t.result||t.date||"Official Match"}*`,t.venue?`📍 ${t.venue}`:"","","🌐 rehandominatorsmahuawan.github.io","━━━━━━━━━━━━━━━━━━━━"].filter(Boolean).join(`
`),o=m(t._docId||t.id||"");return`
    <div class="rdmApkSubtleMatch">
      <span>${m(e+n)}</span>
      <div class="rdmApkSubtleBtns">
        <button type="button" class="btnGhost btnSm" data-apk-share-match="${encodeURIComponent(r)}">Share</button>
        <button type="button" class="btnGhost btnSm" data-apk-poster-match="${o}">Poster</button>
      </div>
    </div>
  `}function hp(t,e){var o;if(!(t!=null&&t.id))return;const n=Ws(),r=((o=n.kits)==null?void 0:o[t.id])||{size:"M / L",status:"Issued"};ye({title:"My Jersey Size",subtitle:"Attendance and Kit Status are managed by Admin only.",fields:[{name:"size",label:"Jersey Size (S / M / L / XL / XXL)",type:"text",value:r.size||"M / L",required:!0}],onSubmit:async a=>{n.kits=n.kits||{},n.kits[t.id]={size:(a.size||r.size||"M / L").trim(),status:r.status||"Issued"},We(n),q("Jersey size updated"),e==null||e()}})}function mp(t){var o,a;if(!t)return"";const e=Ws(),n=Number(((o=e.attendance)==null?void 0:o[t.id])||0),r=((a=e.kits)==null?void 0:a[t.id])||{size:"M / L",status:"Issued"};return`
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
        <div class="rdmApkSelfItem"><span>Jersey Size</span><strong>${m(r.size||"M / L")}</strong></div>
        <div class="rdmApkSelfItem"><span>Kit Status</span><strong>${m(r.status||"Issued")}</strong></div>
      </div>
      <p class="rdmApkSelfNote">Attendance and Kit Status are view-only and updated by Admin in the Admin Portal.</p>
      <button type="button" class="btnSecondary btnSm btnFull" style="margin-top:10px;" data-apk-wallet-pass="${m(t.id)}">Download Wallet ID Pass PNG</button>
    </section>
  `}function fp({root:t,navigateTo:e,openPlayerDetail:n,closeDrawer:r}){var o;t&&((o=t.querySelector("#btnOpenSpotlight"))==null||o.addEventListener("click",()=>op({navigateTo:e,openPlayerDetail:n})),t.querySelectorAll("[data-apk-tool]").forEach(a=>{a.addEventListener("click",()=>{r==null||r(),Ie(a.dataset.apkTool)})}),t.querySelectorAll("[data-apk-wallet-pass]").forEach(a=>{a.addEventListener("click",()=>bl(a.dataset.apkWalletPass))}),t.querySelectorAll("[data-apk-share-match]").forEach(a=>{a.addEventListener("click",i=>{i.stopPropagation(),vn(`https://wa.me/?text=${a.dataset.apkShareMatch}`)})}),t.querySelectorAll("[data-apk-poster-match]").forEach(a=>{a.addEventListener("click",i=>{i.stopPropagation();const s=a.dataset.apkPosterMatch,l=(y.matches||[]).find(c=>String(c._docId||c.id||"")===s)||(y.matches||[])[0];Za(l)})}),t.querySelectorAll("[data-apk-zoom]").forEach(a=>{a.addEventListener("click",()=>Ya(a.dataset.apkZoom,a.alt||"Photo"))}))}const Pa="rdm-notify-baseline-v1",na="rdm-alerts-history-v1",kl="rdm-perm-prompted-v1",gp=40;function $l(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function Xn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function bp(){try{return localStorage.getItem(kl)!=="1"}catch{return!1}}function ts(){try{localStorage.setItem(kl,"1")}catch{}}function ra(){const t=$l(na,[]);return Array.isArray(t)?t:[]}function Al(){return ra().filter(t=>!t.read).length}function yp(){const t=ra().map(e=>({...e,read:!0}));Xn(na,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function vp(){Xn(na,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Sp(t){if(!t.length)return;const e=ra(),n=[...t,...e].slice(0,gp);Xn(na,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function wp(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const o=String(n.matchStatus||n.status||n.result||"").trim(),a=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${o}|${a}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||a||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official team notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"public",publicTab:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function fr(t){var s,l,c;if(!t||!((s=t.players)!=null&&s.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=wp(t),n=$l(Pa,null);if(!n||!n.initialized){const u={};Object.keys(e).forEach(p=>{u[p]=e[p].sig}),Xn(Pa,{initialized:!0,signatures:u,updatedAt:Date.now()});return}const r=n.signatures||{},o=[],a=Date.now();Object.entries(e).forEach(([u,p])=>{const d=r[u];d!==p.sig&&(d===void 0||!u.startsWith("player:"))&&o.push({id:`${u}:${a}`,title:p.title,body:p.body,tag:p.tag,target:p.target,timeMs:a,read:!1})});const i={};if(Object.keys(e).forEach(u=>{i[u]=e[u].sig}),Xn(Pa,{initialized:!0,signatures:i,updatedAt:a}),o.length){Sp(o);const u=o.slice(0,3);for(let p=0;p<u.length;p++){const d=u[p];await eu({title:d.title,body:d.body,tag:d.tag,id:Math.floor(a%1e5+p)})}}}function Hn(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Pl(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function js(t){let e,n,r;t.length!==2?(e=Hn,n=(s,l)=>Hn(t(s),l),r=(s,l)=>t(s)-l):(e=t===Hn||t===Pl?t:kp,n=t,r=t);function o(s,l,c=0,u=s.length){if(c<u){if(e(l,l)!==0)return u;do{const p=c+u>>>1;n(s[p],l)<0?c=p+1:u=p}while(c<u)}return c}function a(s,l,c=0,u=s.length){if(c<u){if(e(l,l)!==0)return u;do{const p=c+u>>>1;n(s[p],l)<=0?c=p+1:u=p}while(c<u)}return c}function i(s,l,c=0,u=s.length){const p=o(s,l,c,u-1);return p>c&&r(s[p-1],l)>-r(s[p],l)?p-1:p}return{left:o,center:i,right:a}}function kp(){return 0}function $p(t){return t===null?NaN:+t}const Ap=js(Hn),es=Ap.right;js($p).center;class ns extends Map{constructor(e,n=Cp){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,o]of e)this.set(r,o)}get(e){return super.get(Zo(this,e))}has(e){return super.has(Zo(this,e))}set(e,n){return super.set(Pp(this,e),n)}delete(e){return super.delete(xp(this,e))}}function Zo({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function Pp({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function xp({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function Cp(t){return t!==null&&typeof t=="object"?t.valueOf():t}const Mp=Math.sqrt(50),Ep=Math.sqrt(10),_p=Math.sqrt(2);function Rr(t,e,n){const r=(e-t)/Math.max(0,n),o=Math.floor(Math.log10(r)),a=r/Math.pow(10,o),i=a>=Mp?10:a>=Ep?5:a>=_p?2:1;let s,l,c;return o<0?(c=Math.pow(10,-o)/i,s=Math.round(t*c),l=Math.round(e*c),s/c<t&&++s,l/c>e&&--l,c=-c):(c=Math.pow(10,o)*i,s=Math.round(t/c),l=Math.round(e/c),s*c<t&&++s,l*c>e&&--l),l<s&&.5<=n&&n<2?Rr(t,e,n*2):[s,l,c]}function xl(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[o,a,i]=r?Rr(e,t,n):Rr(t,e,n);if(!(a>=o))return[];const s=a-o+1,l=new Array(s);if(r)if(i<0)for(let c=0;c<s;++c)l[c]=(a-c)/-i;else for(let c=0;c<s;++c)l[c]=(a-c)*i;else if(i<0)for(let c=0;c<s;++c)l[c]=(o+c)/-i;else for(let c=0;c<s;++c)l[c]=(o+c)*i;return l}function Lr(t,e,n){return e=+e,t=+t,n=+n,Rr(t,e,n)[2]}function Cl(t,e,n){e=+e,t=+t,n=+n;const r=e<t,o=r?Lr(e,t,n):Lr(t,e,n);return(r?-1:1)*(o<0?1/-o:o)}function Ml(t,e,n){t=+t,e=+e,n=(o=arguments.length)<2?(e=t,t=0,1):o<3?1:+n;for(var r=-1,o=Math.max(0,Math.ceil((e-t)/n))|0,a=new Array(o);++r<o;)a[r]=t+r*n;return a}function Tp(t){return t}var Rp=4,ti=1e-6;function Lp(t){return"translate(0,"+t+")"}function Np(t){return e=>+t(e)}function Bp(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function Dp(){return!this.__axis}function Ip(t,e){var n=[],r=null,o=null,a=6,i=6,s=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,u="x",p=Lp;function d(h){var f=r??(e.ticks?e.ticks.apply(e,n):e.domain()),b=o??(e.tickFormat?e.tickFormat.apply(e,n):Tp),g=Math.max(a,0)+s,S=e.range(),w=+S[0]+l,k=+S[S.length-1]+l,A=(e.bandwidth?Bp:Np)(e.copy(),l),$=h.selection?h.selection():h,x=$.selectAll(".domain").data([null]),O=$.selectAll(".tick").data(f,e).order(),M=O.exit(),T=O.enter().append("g").attr("class","tick"),B=O.select("line"),G=O.select("text");x=x.merge(x.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),O=O.merge(T),B=B.merge(T.append("line").attr("stroke","currentColor").attr(u+"2",c*a)),G=G.merge(T.append("text").attr("fill","currentColor").attr(u,c*g).attr("dy","0.32em")),h!==$&&(x=x.transition(h),O=O.transition(h),B=B.transition(h),G=G.transition(h),M=M.transition(h).attr("opacity",ti).attr("transform",function(E){return isFinite(E=A(E))?p(E+l):this.getAttribute("transform")}),T.attr("opacity",ti).attr("transform",function(E){var I=this.parentNode.__axis;return p((I&&isFinite(I=I(E))?I:A(E))+l)})),M.remove(),x.attr("d",i?"M"+c*i+","+w+"H"+l+"V"+k+"H"+c*i:"M"+l+","+w+"V"+k),O.attr("opacity",1).attr("transform",function(E){return p(A(E)+l)}),B.attr(u+"2",c*a),G.attr(u,c*g).text(b),$.filter(Dp).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),$.each(function(){this.__axis=A})}return d.scale=function(h){return arguments.length?(e=h,d):e},d.ticks=function(){return n=Array.from(arguments),d},d.tickArguments=function(h){return arguments.length?(n=h==null?[]:Array.from(h),d):n.slice()},d.tickValues=function(h){return arguments.length?(r=h==null?null:Array.from(h),d):r&&r.slice()},d.tickFormat=function(h){return arguments.length?(o=h,d):o},d.tickSize=function(h){return arguments.length?(a=i=+h,d):a},d.tickSizeInner=function(h){return arguments.length?(a=+h,d):a},d.tickSizeOuter=function(h){return arguments.length?(i=+h,d):i},d.tickPadding=function(h){return arguments.length?(s=+h,d):s},d.offset=function(h){return arguments.length?(l=+h,d):l},d}function El(t){return Ip(Rp,t)}var Op={value:()=>{}};function Vs(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new kr(n)}function kr(t){this._=t}function Fp(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",o=n.indexOf(".");if(o>=0&&(r=n.slice(o+1),n=n.slice(0,o)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}kr.prototype=Vs.prototype={constructor:kr,on:function(t,e){var n=this._,r=Fp(t+"",n),o,a=-1,i=r.length;if(arguments.length<2){for(;++a<i;)if((o=(t=r[a]).type)&&(o=Up(n[o],t.name)))return o;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++a<i;)if(o=(t=r[a]).type)n[o]=ei(n[o],t.name,e);else if(e==null)for(o in n)n[o]=ei(n[o],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new kr(t)},call:function(t,e){if((o=arguments.length-2)>0)for(var n=new Array(o),r=0,o,a;r<o;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(a=this._[t],r=0,o=a.length;r<o;++r)a[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],o=0,a=r.length;o<a;++o)r[o].value.apply(e,n)}};function Up(t,e){for(var n=0,r=t.length,o;n<r;++n)if((o=t[n]).name===e)return o.value}function ei(t,e,n){for(var r=0,o=t.length;r<o;++r)if(t[r].name===e){t[r]=Op,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var rs="http://www.w3.org/1999/xhtml",as={svg:"http://www.w3.org/2000/svg",xhtml:rs,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function lr(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),as.hasOwnProperty(e)?{space:as[e],local:t}:t}function qp(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===rs&&e.documentElement.namespaceURI===rs?e.createElement(t):e.createElementNS(n,t)}}function Hp(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function Gs(t){var e=lr(t);return(e.local?Hp:qp)(e)}function Wp(){}function aa(t){return t==null?Wp:function(){return this.querySelector(t)}}function jp(t){typeof t!="function"&&(t=aa(t));for(var e=this._groups,n=e.length,r=new Array(n),o=0;o<n;++o)for(var a=e[o],i=a.length,s=r[o]=new Array(i),l,c,u=0;u<i;++u)(l=a[u])&&(c=t.call(l,l.__data__,u,a))&&("__data__"in l&&(c.__data__=l.__data__),s[u]=c);return new ee(r,this._parents)}function Vp(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Gp(){return[]}function zs(t){return t==null?Gp:function(){return this.querySelectorAll(t)}}function zp(t){return function(){return Vp(t.apply(this,arguments))}}function Kp(t){typeof t=="function"?t=zp(t):t=zs(t);for(var e=this._groups,n=e.length,r=[],o=[],a=0;a<n;++a)for(var i=e[a],s=i.length,l,c=0;c<s;++c)(l=i[c])&&(r.push(t.call(l,l.__data__,c,i)),o.push(l));return new ee(r,o)}function Ks(t){return function(){return this.matches(t)}}function _l(t){return function(e){return e.matches(t)}}var Yp=Array.prototype.find;function Xp(t){return function(){return Yp.call(this.children,t)}}function Jp(){return this.firstElementChild}function Qp(t){return this.select(t==null?Jp:Xp(typeof t=="function"?t:_l(t)))}var Zp=Array.prototype.filter;function th(){return Array.from(this.children)}function eh(t){return function(){return Zp.call(this.children,t)}}function nh(t){return this.selectAll(t==null?th:eh(typeof t=="function"?t:_l(t)))}function rh(t){typeof t!="function"&&(t=Ks(t));for(var e=this._groups,n=e.length,r=new Array(n),o=0;o<n;++o)for(var a=e[o],i=a.length,s=r[o]=[],l,c=0;c<i;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&s.push(l);return new ee(r,this._parents)}function Tl(t){return new Array(t.length)}function ah(){return new ee(this._enter||this._groups.map(Tl),this._parents)}function Nr(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Nr.prototype={constructor:Nr,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function sh(t){return function(){return t}}function oh(t,e,n,r,o,a){for(var i=0,s,l=e.length,c=a.length;i<c;++i)(s=e[i])?(s.__data__=a[i],r[i]=s):n[i]=new Nr(t,a[i]);for(;i<l;++i)(s=e[i])&&(o[i]=s)}function ih(t,e,n,r,o,a,i){var s,l,c=new Map,u=e.length,p=a.length,d=new Array(u),h;for(s=0;s<u;++s)(l=e[s])&&(d[s]=h=i.call(l,l.__data__,s,e)+"",c.has(h)?o[s]=l:c.set(h,l));for(s=0;s<p;++s)h=i.call(t,a[s],s,a)+"",(l=c.get(h))?(r[s]=l,l.__data__=a[s],c.delete(h)):n[s]=new Nr(t,a[s]);for(s=0;s<u;++s)(l=e[s])&&c.get(d[s])===l&&(o[s]=l)}function lh(t){return t.__data__}function ch(t,e){if(!arguments.length)return Array.from(this,lh);var n=e?ih:oh,r=this._parents,o=this._groups;typeof t!="function"&&(t=sh(t));for(var a=o.length,i=new Array(a),s=new Array(a),l=new Array(a),c=0;c<a;++c){var u=r[c],p=o[c],d=p.length,h=dh(t.call(u,u&&u.__data__,c,r)),f=h.length,b=s[c]=new Array(f),g=i[c]=new Array(f),S=l[c]=new Array(d);n(u,p,b,g,S,h,e);for(var w=0,k=0,A,$;w<f;++w)if(A=b[w]){for(w>=k&&(k=w+1);!($=g[k])&&++k<f;);A._next=$||null}}return i=new ee(i,r),i._enter=s,i._exit=l,i}function dh(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function uh(){return new ee(this._exit||this._groups.map(Tl),this._parents)}function ph(t,e,n){var r=this.enter(),o=this,a=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(o=e(o),o&&(o=o.selection())),n==null?a.remove():n(a),r&&o?r.merge(o).order():o}function hh(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,o=n.length,a=r.length,i=Math.min(o,a),s=new Array(o),l=0;l<i;++l)for(var c=n[l],u=r[l],p=c.length,d=s[l]=new Array(p),h,f=0;f<p;++f)(h=c[f]||u[f])&&(d[f]=h);for(;l<o;++l)s[l]=n[l];return new ee(s,this._parents)}function mh(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],o=r.length-1,a=r[o],i;--o>=0;)(i=r[o])&&(a&&i.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(i,a),a=i);return this}function fh(t){t||(t=gh);function e(p,d){return p&&d?t(p.__data__,d.__data__):!p-!d}for(var n=this._groups,r=n.length,o=new Array(r),a=0;a<r;++a){for(var i=n[a],s=i.length,l=o[a]=new Array(s),c,u=0;u<s;++u)(c=i[u])&&(l[u]=c);l.sort(e)}return new ee(o,this._parents).order()}function gh(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function bh(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function yh(){return Array.from(this)}function vh(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],o=0,a=r.length;o<a;++o){var i=r[o];if(i)return i}return null}function Sh(){let t=0;for(const e of this)++t;return t}function wh(){return!this.node()}function kh(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var o=e[n],a=0,i=o.length,s;a<i;++a)(s=o[a])&&t.call(s,s.__data__,a,o);return this}function $h(t){return function(){this.removeAttribute(t)}}function Ah(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Ph(t,e){return function(){this.setAttribute(t,e)}}function xh(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Ch(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function Mh(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function Eh(t,e){var n=lr(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?Ah:$h:typeof e=="function"?n.local?Mh:Ch:n.local?xh:Ph)(n,e))}function Ys(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function _h(t){return function(){this.style.removeProperty(t)}}function Th(t,e,n){return function(){this.style.setProperty(t,e,n)}}function Rh(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function Lh(t,e,n){return arguments.length>1?this.each((e==null?_h:typeof e=="function"?Rh:Th)(t,e,n??"")):Ze(this.node(),t)}function Ze(t,e){return t.style.getPropertyValue(e)||Ys(t).getComputedStyle(t,null).getPropertyValue(e)}function Nh(t){return function(){delete this[t]}}function Bh(t,e){return function(){this[t]=e}}function Dh(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function Ih(t,e){return arguments.length>1?this.each((e==null?Nh:typeof e=="function"?Dh:Bh)(t,e)):this.node()[t]}function Rl(t){return t.trim().split(/^|\s+/)}function Xs(t){return t.classList||new Ll(t)}function Ll(t){this._node=t,this._names=Rl(t.getAttribute("class")||"")}Ll.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function Nl(t,e){for(var n=Xs(t),r=-1,o=e.length;++r<o;)n.add(e[r])}function Bl(t,e){for(var n=Xs(t),r=-1,o=e.length;++r<o;)n.remove(e[r])}function Oh(t){return function(){Nl(this,t)}}function Fh(t){return function(){Bl(this,t)}}function Uh(t,e){return function(){(e.apply(this,arguments)?Nl:Bl)(this,t)}}function qh(t,e){var n=Rl(t+"");if(arguments.length<2){for(var r=Xs(this.node()),o=-1,a=n.length;++o<a;)if(!r.contains(n[o]))return!1;return!0}return this.each((typeof e=="function"?Uh:e?Oh:Fh)(n,e))}function Hh(){this.textContent=""}function Wh(t){return function(){this.textContent=t}}function jh(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function Vh(t){return arguments.length?this.each(t==null?Hh:(typeof t=="function"?jh:Wh)(t)):this.node().textContent}function Gh(){this.innerHTML=""}function zh(t){return function(){this.innerHTML=t}}function Kh(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function Yh(t){return arguments.length?this.each(t==null?Gh:(typeof t=="function"?Kh:zh)(t)):this.node().innerHTML}function Xh(){this.nextSibling&&this.parentNode.appendChild(this)}function Jh(){return this.each(Xh)}function Qh(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Zh(){return this.each(Qh)}function tm(t){var e=typeof t=="function"?t:Gs(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function em(){return null}function nm(t,e){var n=typeof t=="function"?t:Gs(t),r=e==null?em:typeof e=="function"?e:aa(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function rm(){var t=this.parentNode;t&&t.removeChild(this)}function am(){return this.each(rm)}function sm(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function om(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function im(t){return this.select(t?om:sm)}function lm(t){return arguments.length?this.property("__data__",t):this.node().__data__}function cm(t){return function(e){t.call(this,e,this.__data__)}}function dm(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function um(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,o=e.length,a;n<o;++n)a=e[n],(!t.type||a.type===t.type)&&a.name===t.name?this.removeEventListener(a.type,a.listener,a.options):e[++r]=a;++r?e.length=r:delete this.__on}}}function pm(t,e,n){return function(){var r=this.__on,o,a=cm(e);if(r){for(var i=0,s=r.length;i<s;++i)if((o=r[i]).type===t.type&&o.name===t.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=a,o.options=n),o.value=e;return}}this.addEventListener(t.type,a,n),o={type:t.type,name:t.name,value:e,listener:a,options:n},r?r.push(o):this.__on=[o]}}function hm(t,e,n){var r=dm(t+""),o,a=r.length,i;if(arguments.length<2){var s=this.node().__on;if(s){for(var l=0,c=s.length,u;l<c;++l)for(o=0,u=s[l];o<a;++o)if((i=r[o]).type===u.type&&i.name===u.name)return u.value}return}for(s=e?pm:um,o=0;o<a;++o)this.each(s(r[o],e,n));return this}function Dl(t,e,n){var r=Ys(t),o=r.CustomEvent;typeof o=="function"?o=new o(e,n):(o=r.document.createEvent("Event"),n?(o.initEvent(e,n.bubbles,n.cancelable),o.detail=n.detail):o.initEvent(e,!1,!1)),t.dispatchEvent(o)}function mm(t,e){return function(){return Dl(this,t,e)}}function fm(t,e){return function(){return Dl(this,t,e.apply(this,arguments))}}function gm(t,e){return this.each((typeof e=="function"?fm:mm)(t,e))}function*bm(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],o=0,a=r.length,i;o<a;++o)(i=r[o])&&(yield i)}var Il=[null];function ee(t,e){this._groups=t,this._parents=e}function Cn(){return new ee([[document.documentElement]],Il)}function ym(){return this}ee.prototype=Cn.prototype={constructor:ee,select:jp,selectAll:Kp,selectChild:Qp,selectChildren:nh,filter:rh,data:ch,enter:ah,exit:uh,join:ph,merge:hh,selection:ym,order:mh,sort:fh,call:bh,nodes:yh,node:vh,size:Sh,empty:wh,each:kh,attr:Eh,style:Lh,property:Ih,classed:qh,text:Vh,html:Yh,raise:Jh,lower:Zh,append:tm,insert:nm,remove:am,clone:im,datum:lm,on:hm,dispatch:gm,[Symbol.iterator]:bm};function Ol(t){return typeof t=="string"?new ee([[document.querySelector(t)]],[document.documentElement]):new ee([[t]],Il)}var vm=0;function ni(){this._="@"+(++vm).toString(36)}ni.prototype={constructor:ni,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function Mn(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function cr(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function qe(){}var tn=.7,wn=1/tn,fn="\\s*([+-]?\\d+)\\s*",Jn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",ve="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Sm=/^#([0-9a-f]{3,8})$/,wm=new RegExp(`^rgb\\(${fn},${fn},${fn}\\)$`),km=new RegExp(`^rgb\\(${ve},${ve},${ve}\\)$`),$m=new RegExp(`^rgba\\(${fn},${fn},${fn},${Jn}\\)$`),Am=new RegExp(`^rgba\\(${ve},${ve},${ve},${Jn}\\)$`),Pm=new RegExp(`^hsl\\(${Jn},${ve},${ve}\\)$`),xm=new RegExp(`^hsla\\(${Jn},${ve},${ve},${Jn}\\)$`),ri={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Mn(qe,Ue,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:ai,formatHex:ai,formatHex8:Cm,formatHsl:Mm,formatRgb:si,toString:si});function ai(){return this.rgb().formatHex()}function Cm(){return this.rgb().formatHex8()}function Mm(){return Fl(this).formatHsl()}function si(){return this.rgb().formatRgb()}function Ue(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=Sm.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?oi(e):n===3?new qt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?gr(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?gr(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=wm.exec(t))?new qt(e[1],e[2],e[3],1):(e=km.exec(t))?new qt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=$m.exec(t))?gr(e[1],e[2],e[3],e[4]):(e=Am.exec(t))?gr(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Pm.exec(t))?ci(e[1],e[2]/100,e[3]/100,1):(e=xm.exec(t))?ci(e[1],e[2]/100,e[3]/100,e[4]):ri.hasOwnProperty(t)?oi(ri[t]):t==="transparent"?new qt(NaN,NaN,NaN,0):null}function oi(t){return new qt(t>>16&255,t>>8&255,t&255,1)}function gr(t,e,n,r){return r<=0&&(t=e=n=NaN),new qt(t,e,n,r)}function Js(t){return t instanceof qe||(t=Ue(t)),t?(t=t.rgb(),new qt(t.r,t.g,t.b,t.opacity)):new qt}function Br(t,e,n,r){return arguments.length===1?Js(t):new qt(t,e,n,r??1)}function qt(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}Mn(qt,Br,cr(qe,{brighter(t){return t=t==null?wn:Math.pow(wn,t),new qt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?tn:Math.pow(tn,t),new qt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new qt(Ke(this.r),Ke(this.g),Ke(this.b),Dr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:ii,formatHex:ii,formatHex8:Em,formatRgb:li,toString:li}));function ii(){return`#${ze(this.r)}${ze(this.g)}${ze(this.b)}`}function Em(){return`#${ze(this.r)}${ze(this.g)}${ze(this.b)}${ze((isNaN(this.opacity)?1:this.opacity)*255)}`}function li(){const t=Dr(this.opacity);return`${t===1?"rgb(":"rgba("}${Ke(this.r)}, ${Ke(this.g)}, ${Ke(this.b)}${t===1?")":`, ${t})`}`}function Dr(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Ke(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function ze(t){return t=Ke(t),(t<16?"0":"")+t.toString(16)}function ci(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new pe(t,e,n,r)}function Fl(t){if(t instanceof pe)return new pe(t.h,t.s,t.l,t.opacity);if(t instanceof qe||(t=Ue(t)),!t)return new pe;if(t instanceof pe)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,o=Math.min(e,n,r),a=Math.max(e,n,r),i=NaN,s=a-o,l=(a+o)/2;return s?(e===a?i=(n-r)/s+(n<r)*6:n===a?i=(r-e)/s+2:i=(e-n)/s+4,s/=l<.5?a+o:2-a-o,i*=60):s=l>0&&l<1?0:i,new pe(i,s,l,t.opacity)}function Ul(t,e,n,r){return arguments.length===1?Fl(t):new pe(t,e,n,r??1)}function pe(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Mn(pe,Ul,cr(qe,{brighter(t){return t=t==null?wn:Math.pow(wn,t),new pe(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?tn:Math.pow(tn,t),new pe(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,o=2*n-r;return new qt(xa(t>=240?t-240:t+120,o,r),xa(t,o,r),xa(t<120?t+240:t-120,o,r),this.opacity)},clamp(){return new pe(di(this.h),br(this.s),br(this.l),Dr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=Dr(this.opacity);return`${t===1?"hsl(":"hsla("}${di(this.h)}, ${br(this.s)*100}%, ${br(this.l)*100}%${t===1?")":`, ${t})`}`}}));function di(t){return t=(t||0)%360,t<0?t+360:t}function br(t){return Math.max(0,Math.min(1,t||0))}function xa(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const ql=Math.PI/180,Hl=180/Math.PI,Ir=18,Wl=.96422,jl=1,Vl=.82521,Gl=4/29,gn=6/29,zl=3*gn*gn,_m=gn*gn*gn;function Kl(t){if(t instanceof Se)return new Se(t.l,t.a,t.b,t.opacity);if(t instanceof xe)return Jl(t);t instanceof qt||(t=Js(t));var e=_a(t.r),n=_a(t.g),r=_a(t.b),o=Ca((.2225045*e+.7168786*n+.0606169*r)/jl),a,i;return e===n&&n===r?a=i=o:(a=Ca((.4360747*e+.3850649*n+.1430804*r)/Wl),i=Ca((.0139322*e+.0971045*n+.7141733*r)/Vl)),new Se(116*o-16,500*(a-o),200*(o-i),t.opacity)}function Yl(t,e,n,r){return arguments.length===1?Kl(t):new Se(t,e,n,r??1)}function Se(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}Mn(Se,Yl,cr(qe,{brighter(t){return new Se(this.l+Ir*(t??1),this.a,this.b,this.opacity)},darker(t){return new Se(this.l-Ir*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=Wl*Ma(e),t=jl*Ma(t),n=Vl*Ma(n),new qt(Ea(3.1338561*e-1.6168667*t-.4906146*n),Ea(-.9787684*e+1.9161415*t+.033454*n),Ea(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function Ca(t){return t>_m?Math.pow(t,1/3):t/zl+Gl}function Ma(t){return t>gn?t*t*t:zl*(t-Gl)}function Ea(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function _a(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Tm(t){if(t instanceof xe)return new xe(t.h,t.c,t.l,t.opacity);if(t instanceof Se||(t=Kl(t)),t.a===0&&t.b===0)return new xe(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Hl;return new xe(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Xl(t,e,n,r){return arguments.length===1?Tm(t):new xe(t,e,n,r??1)}function xe(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function Jl(t){if(isNaN(t.h))return new Se(t.l,0,0,t.opacity);var e=t.h*ql;return new Se(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}Mn(xe,Xl,cr(qe,{brighter(t){return new xe(this.h,this.c,this.l+Ir*(t??1),this.opacity)},darker(t){return new xe(this.h,this.c,this.l-Ir*(t??1),this.opacity)},rgb(){return Jl(this).rgb()}}));var Ql=-.14861,Qs=1.78277,Zs=-.29227,sa=-.90649,Qn=1.97294,ui=Qn*sa,pi=Qn*Qs,hi=Qs*Zs-sa*Ql;function Rm(t){if(t instanceof Ye)return new Ye(t.h,t.s,t.l,t.opacity);t instanceof qt||(t=Js(t));var e=t.r/255,n=t.g/255,r=t.b/255,o=(hi*r+ui*e-pi*n)/(hi+ui-pi),a=r-o,i=(Qn*(n-o)-Zs*a)/sa,s=Math.sqrt(i*i+a*a)/(Qn*o*(1-o)),l=s?Math.atan2(i,a)*Hl-120:NaN;return new Ye(l<0?l+360:l,s,o,t.opacity)}function Or(t,e,n,r){return arguments.length===1?Rm(t):new Ye(t,e,n,r??1)}function Ye(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Mn(Ye,Or,cr(qe,{brighter(t){return t=t==null?wn:Math.pow(wn,t),new Ye(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?tn:Math.pow(tn,t),new Ye(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*ql,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),o=Math.sin(t);return new qt(255*(e+n*(Ql*r+Qs*o)),255*(e+n*(Zs*r+sa*o)),255*(e+n*(Qn*r)),this.opacity)}}));var oa=t=>()=>t;function Zl(t,e){return function(n){return t+n*e}}function Lm(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Nm(t,e){var n=e-t;return n?Zl(t,n>180||n<-180?n-360*Math.round(n/360):n):oa(isNaN(t)?e:t)}function Bm(t){return(t=+t)==1?bn:function(e,n){return n-e?Lm(e,n,t):oa(isNaN(e)?n:e)}}function bn(t,e){var n=e-t;return n?Zl(t,n):oa(isNaN(t)?e:t)}var Zn=(function t(e){var n=Bm(e);function r(o,a){var i=n((o=Br(o)).r,(a=Br(a)).r),s=n(o.g,a.g),l=n(o.b,a.b),c=bn(o.opacity,a.opacity);return function(u){return o.r=i(u),o.g=s(u),o.b=l(u),o.opacity=c(u),o+""}}return r.gamma=t,r})(1);function tc(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),o;return function(a){for(o=0;o<n;++o)r[o]=t[o]*(1-a)+e[o]*a;return r}}function Dm(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Im(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,o=new Array(r),a=new Array(n),i;for(i=0;i<r;++i)o[i]=ia(t[i],e[i]);for(;i<n;++i)a[i]=e[i];return function(s){for(i=0;i<r;++i)a[i]=o[i](s);return a}}function ec(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function se(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function nc(t,e){var n={},r={},o;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(o in e)o in t?n[o]=ia(t[o],e[o]):r[o]=e[o];return function(a){for(o in n)r[o]=n[o](a);return r}}var ss=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ta=new RegExp(ss.source,"g");function Om(t){return function(){return t}}function Fm(t){return function(e){return t(e)+""}}function to(t,e){var n=ss.lastIndex=Ta.lastIndex=0,r,o,a,i=-1,s=[],l=[];for(t=t+"",e=e+"";(r=ss.exec(t))&&(o=Ta.exec(e));)(a=o.index)>n&&(a=e.slice(n,a),s[i]?s[i]+=a:s[++i]=a),(r=r[0])===(o=o[0])?s[i]?s[i]+=o:s[++i]=o:(s[++i]=null,l.push({i,x:se(r,o)})),n=Ta.lastIndex;return n<e.length&&(a=e.slice(n),s[i]?s[i]+=a:s[++i]=a),s.length<2?l[0]?Fm(l[0].x):Om(e):(e=l.length,function(c){for(var u=0,p;u<e;++u)s[(p=l[u]).i]=p.x(c);return s.join("")})}function ia(t,e){var n=typeof e,r;return e==null||n==="boolean"?oa(e):(n==="number"?se:n==="string"?(r=Ue(e))?(e=r,Zn):to:e instanceof Ue?Zn:e instanceof Date?ec:Dm(e)?tc:Array.isArray(e)?Im:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?nc:se)(t,e)}function rc(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var mi=180/Math.PI,os={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ac(t,e,n,r,o,a){var i,s,l;return(i=Math.sqrt(t*t+e*e))&&(t/=i,e/=i),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,l/=s),t*r<e*n&&(t=-t,e=-e,l=-l,i=-i),{translateX:o,translateY:a,rotate:Math.atan2(e,t)*mi,skewX:Math.atan(l)*mi,scaleX:i,scaleY:s}}var yr;function Um(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?os:ac(e.a,e.b,e.c,e.d,e.e,e.f)}function qm(t){return t==null||(yr||(yr=document.createElementNS("http://www.w3.org/2000/svg","g")),yr.setAttribute("transform",t),!(t=yr.transform.baseVal.consolidate()))?os:(t=t.matrix,ac(t.a,t.b,t.c,t.d,t.e,t.f))}function sc(t,e,n,r){function o(c){return c.length?c.pop()+" ":""}function a(c,u,p,d,h,f){if(c!==p||u!==d){var b=h.push("translate(",null,e,null,n);f.push({i:b-4,x:se(c,p)},{i:b-2,x:se(u,d)})}else(p||d)&&h.push("translate("+p+e+d+n)}function i(c,u,p,d){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),d.push({i:p.push(o(p)+"rotate(",null,r)-2,x:se(c,u)})):u&&p.push(o(p)+"rotate("+u+r)}function s(c,u,p,d){c!==u?d.push({i:p.push(o(p)+"skewX(",null,r)-2,x:se(c,u)}):u&&p.push(o(p)+"skewX("+u+r)}function l(c,u,p,d,h,f){if(c!==p||u!==d){var b=h.push(o(h)+"scale(",null,",",null,")");f.push({i:b-4,x:se(c,p)},{i:b-2,x:se(u,d)})}else(p!==1||d!==1)&&h.push(o(h)+"scale("+p+","+d+")")}return function(c,u){var p=[],d=[];return c=t(c),u=t(u),a(c.translateX,c.translateY,u.translateX,u.translateY,p,d),i(c.rotate,u.rotate,p,d),s(c.skewX,u.skewX,p,d),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,p,d),c=u=null,function(h){for(var f=-1,b=d.length,g;++f<b;)p[(g=d[f]).i]=g.x(h);return p.join("")}}}var oc=sc(Um,"px, ","px)","deg)"),ic=sc(qm,", ",")",")"),Hm=1e-12;function fi(t){return((t=Math.exp(t))+1/t)/2}function Wm(t){return((t=Math.exp(t))-1/t)/2}function jm(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function o(a,i){var s=a[0],l=a[1],c=a[2],u=i[0],p=i[1],d=i[2],h=u-s,f=p-l,b=h*h+f*f,g,S;if(b<Hm)S=Math.log(d/c)/e,g=function(O){return[s+O*h,l+O*f,c*Math.exp(e*O*S)]};else{var w=Math.sqrt(b),k=(d*d-c*c+r*b)/(2*c*n*w),A=(d*d-c*c-r*b)/(2*d*n*w),$=Math.log(Math.sqrt(k*k+1)-k),x=Math.log(Math.sqrt(A*A+1)-A);S=(x-$)/e,g=function(O){var M=O*S,T=fi($),B=c/(n*w)*(T*jm(e*M+$)-Wm($));return[s+B*h,l+B*f,c*T/fi(e*M+$)]}}return g.duration=Math.abs(S)*1e3*e/Math.SQRT2,g}return o.rho=function(a){var i=Math.max(.001,+a),s=i*i,l=s*s;return t(i,s,l)},o})(Math.SQRT2,2,4);function lc(t){return(function e(n){n=+n;function r(o,a){var i=t((o=Or(o)).h,(a=Or(a)).h),s=bn(o.s,a.s),l=bn(o.l,a.l),c=bn(o.opacity,a.opacity);return function(u){return o.h=i(u),o.s=s(u),o.l=l(Math.pow(u,n)),o.opacity=c(u),o+""}}return r.gamma=e,r})(1)}lc(Nm);lc(bn);var kn=0,Bn=0,Nn=0,cc=1e3,Fr,Dn,Ur=0,en=0,la=0,tr=typeof performance=="object"&&performance.now?performance:Date,dc=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function ca(){return en||(dc(Vm),en=tr.now()+la)}function Vm(){en=0}function qr(){this._call=this._time=this._next=null}qr.prototype=eo.prototype={constructor:qr,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?ca():+n)+(e==null?0:+e),!this._next&&Dn!==this&&(Dn?Dn._next=this:Fr=this,Dn=this),this._call=t,this._time=n,is()},stop:function(){this._call&&(this._call=null,this._time=1/0,is())}};function eo(t,e,n){var r=new qr;return r.restart(t,e,n),r}function uc(){ca(),++kn;for(var t=Fr,e;t;)(e=en-t._time)>=0&&t._call.call(void 0,e),t=t._next;--kn}function gi(){en=(Ur=tr.now())+la,kn=Bn=0;try{uc()}finally{kn=0,zm(),en=0}}function Gm(){var t=tr.now(),e=t-Ur;e>cc&&(la-=e,Ur=t)}function zm(){for(var t,e=Fr,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:Fr=n);Dn=t,is(r)}function is(t){if(!kn){Bn&&(Bn=clearTimeout(Bn));var e=t-en;e>24?(t<1/0&&(Bn=setTimeout(gi,Math.ceil(t-tr.now()-la)+1)),Nn&&(Nn=clearInterval(Nn))):(Nn||(Ur=tr.now(),Nn=setInterval(Gm,cc)),kn=1,dc(gi))}}function ls(t,e,n){var r=new qr;return e=e==null?0:+e,r.restart(o=>{r.stop(),t(o+e)},e,n),r}function cs(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var no=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(no);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(no);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(no);function Hr(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var ro=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(ro);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(ro);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(ro);var $n=2*Math.PI,ao=1,so=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=$n);function o(a){return e*Hr(- --a)*Math.sin((r-a)/n)}return o.amplitude=function(a){return t(a,n*$n)},o.period=function(a){return t(e,a)},o})(ao,so);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=$n);function o(a){return 1-e*Hr(a=+a)*Math.sin((a+r)/n)}return o.amplitude=function(a){return t(a,n*$n)},o.period=function(a){return t(e,a)},o})(ao,so);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=$n);function o(a){return((a=a*2-1)<0?e*Hr(-a)*Math.sin((r-a)/n):2-e*Hr(a)*Math.sin((r+a)/n))/2}return o.amplitude=function(a){return t(a,n*$n)},o.period=function(a){return t(e,a)},o})(ao,so);var Km=Vs("start","end","cancel","interrupt"),Ym=[],pc=0,bi=1,ds=2,$r=3,yi=4,us=5,Ar=6;function da(t,e,n,r,o,a){var i=t.__transition;if(!i)t.__transition={};else if(n in i)return;Xm(t,n,{name:e,index:r,group:o,on:Km,tween:Ym,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:pc})}function oo(t,e){var n=fe(t,e);if(n.state>pc)throw new Error("too late; already scheduled");return n}function we(t,e){var n=fe(t,e);if(n.state>$r)throw new Error("too late; already running");return n}function fe(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function Xm(t,e,n){var r=t.__transition,o;r[e]=n,n.timer=eo(a,0,n.time);function a(c){n.state=bi,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var u,p,d,h;if(n.state!==bi)return l();for(u in r)if(h=r[u],h.name===n.name){if(h.state===$r)return ls(i);h.state===yi?(h.state=Ar,h.timer.stop(),h.on.call("interrupt",t,t.__data__,h.index,h.group),delete r[u]):+u<e&&(h.state=Ar,h.timer.stop(),h.on.call("cancel",t,t.__data__,h.index,h.group),delete r[u])}if(ls(function(){n.state===$r&&(n.state=yi,n.timer.restart(s,n.delay,n.time),s(c))}),n.state=ds,n.on.call("start",t,t.__data__,n.index,n.group),n.state===ds){for(n.state=$r,o=new Array(d=n.tween.length),u=0,p=-1;u<d;++u)(h=n.tween[u].value.call(t,t.__data__,n.index,n.group))&&(o[++p]=h);o.length=p+1}}function s(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=us,1),p=-1,d=o.length;++p<d;)o[p].call(t,u);n.state===us&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Ar,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function hc(t,e){var n=t.__transition,r,o,a=!0,i;if(n){e=e==null?null:e+"";for(i in n){if((r=n[i]).name!==e){a=!1;continue}o=r.state>ds&&r.state<us,r.state=Ar,r.timer.stop(),r.on.call(o?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[i]}a&&delete t.__transition}}function Jm(t){return this.each(function(){hc(this,t)})}function Qm(t,e){var n,r;return function(){var o=we(this,t),a=o.tween;if(a!==n){r=n=a;for(var i=0,s=r.length;i<s;++i)if(r[i].name===e){r=r.slice(),r.splice(i,1);break}}o.tween=r}}function Zm(t,e,n){var r,o;if(typeof n!="function")throw new Error;return function(){var a=we(this,t),i=a.tween;if(i!==r){o=(r=i).slice();for(var s={name:e,value:n},l=0,c=o.length;l<c;++l)if(o[l].name===e){o[l]=s;break}l===c&&o.push(s)}a.tween=o}}function tf(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=fe(this.node(),n).tween,o=0,a=r.length,i;o<a;++o)if((i=r[o]).name===t)return i.value;return null}return this.each((e==null?Qm:Zm)(n,t,e))}function io(t,e,n){var r=t._id;return t.each(function(){var o=we(this,r);(o.value||(o.value={}))[e]=n.apply(this,arguments)}),function(o){return fe(o,r).value[e]}}function mc(t,e){var n;return(typeof e=="number"?se:e instanceof Ue?Zn:(n=Ue(e))?(e=n,Zn):to)(t,e)}function ef(t){return function(){this.removeAttribute(t)}}function nf(t){return function(){this.removeAttributeNS(t.space,t.local)}}function rf(t,e,n){var r,o=n+"",a;return function(){var i=this.getAttribute(t);return i===o?null:i===r?a:a=e(r=i,n)}}function af(t,e,n){var r,o=n+"",a;return function(){var i=this.getAttributeNS(t.space,t.local);return i===o?null:i===r?a:a=e(r=i,n)}}function sf(t,e,n){var r,o,a;return function(){var i,s=n(this),l;return s==null?void this.removeAttribute(t):(i=this.getAttribute(t),l=s+"",i===l?null:i===r&&l===o?a:(o=l,a=e(r=i,s)))}}function of(t,e,n){var r,o,a;return function(){var i,s=n(this),l;return s==null?void this.removeAttributeNS(t.space,t.local):(i=this.getAttributeNS(t.space,t.local),l=s+"",i===l?null:i===r&&l===o?a:(o=l,a=e(r=i,s)))}}function lf(t,e){var n=lr(t),r=n==="transform"?ic:mc;return this.attrTween(t,typeof e=="function"?(n.local?of:sf)(n,r,io(this,"attr."+t,e)):e==null?(n.local?nf:ef)(n):(n.local?af:rf)(n,r,e))}function cf(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function df(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function uf(t,e){var n,r;function o(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&df(t,a)),n}return o._value=e,o}function pf(t,e){var n,r;function o(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&cf(t,a)),n}return o._value=e,o}function hf(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=lr(t);return this.tween(n,(r.local?uf:pf)(r,e))}function mf(t,e){return function(){oo(this,t).delay=+e.apply(this,arguments)}}function ff(t,e){return e=+e,function(){oo(this,t).delay=e}}function gf(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?mf:ff)(e,t)):fe(this.node(),e).delay}function bf(t,e){return function(){we(this,t).duration=+e.apply(this,arguments)}}function yf(t,e){return e=+e,function(){we(this,t).duration=e}}function vf(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?bf:yf)(e,t)):fe(this.node(),e).duration}function Sf(t,e){if(typeof e!="function")throw new Error;return function(){we(this,t).ease=e}}function wf(t){var e=this._id;return arguments.length?this.each(Sf(e,t)):fe(this.node(),e).ease}function kf(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;we(this,t).ease=n}}function $f(t){if(typeof t!="function")throw new Error;return this.each(kf(this._id,t))}function Af(t){typeof t!="function"&&(t=Ks(t));for(var e=this._groups,n=e.length,r=new Array(n),o=0;o<n;++o)for(var a=e[o],i=a.length,s=r[o]=[],l,c=0;c<i;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&s.push(l);return new Ee(r,this._parents,this._name,this._id)}function Pf(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,o=n.length,a=Math.min(r,o),i=new Array(r),s=0;s<a;++s)for(var l=e[s],c=n[s],u=l.length,p=i[s]=new Array(u),d,h=0;h<u;++h)(d=l[h]||c[h])&&(p[h]=d);for(;s<r;++s)i[s]=e[s];return new Ee(i,this._parents,this._name,this._id)}function xf(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function Cf(t,e,n){var r,o,a=xf(e)?oo:we;return function(){var i=a(this,t),s=i.on;s!==r&&(o=(r=s).copy()).on(e,n),i.on=o}}function Mf(t,e){var n=this._id;return arguments.length<2?fe(this.node(),n).on.on(t):this.each(Cf(n,t,e))}function Ef(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function _f(){return this.on("end.remove",Ef(this._id))}function Tf(t){var e=this._name,n=this._id;typeof t!="function"&&(t=aa(t));for(var r=this._groups,o=r.length,a=new Array(o),i=0;i<o;++i)for(var s=r[i],l=s.length,c=a[i]=new Array(l),u,p,d=0;d<l;++d)(u=s[d])&&(p=t.call(u,u.__data__,d,s))&&("__data__"in u&&(p.__data__=u.__data__),c[d]=p,da(c[d],e,n,d,c,fe(u,n)));return new Ee(a,this._parents,e,n)}function Rf(t){var e=this._name,n=this._id;typeof t!="function"&&(t=zs(t));for(var r=this._groups,o=r.length,a=[],i=[],s=0;s<o;++s)for(var l=r[s],c=l.length,u,p=0;p<c;++p)if(u=l[p]){for(var d=t.call(u,u.__data__,p,l),h,f=fe(u,n),b=0,g=d.length;b<g;++b)(h=d[b])&&da(h,e,n,b,d,f);a.push(d),i.push(u)}return new Ee(a,i,e,n)}var Lf=Cn.prototype.constructor;function Nf(){return new Lf(this._groups,this._parents)}function Bf(t,e){var n,r,o;return function(){var a=Ze(this,t),i=(this.style.removeProperty(t),Ze(this,t));return a===i?null:a===n&&i===r?o:o=e(n=a,r=i)}}function fc(t){return function(){this.style.removeProperty(t)}}function Df(t,e,n){var r,o=n+"",a;return function(){var i=Ze(this,t);return i===o?null:i===r?a:a=e(r=i,n)}}function If(t,e,n){var r,o,a;return function(){var i=Ze(this,t),s=n(this),l=s+"";return s==null&&(l=s=(this.style.removeProperty(t),Ze(this,t))),i===l?null:i===r&&l===o?a:(o=l,a=e(r=i,s))}}function Of(t,e){var n,r,o,a="style."+e,i="end."+a,s;return function(){var l=we(this,t),c=l.on,u=l.value[a]==null?s||(s=fc(e)):void 0;(c!==n||o!==u)&&(r=(n=c).copy()).on(i,o=u),l.on=r}}function Ff(t,e,n){var r=(t+="")=="transform"?oc:mc;return e==null?this.styleTween(t,Bf(t,r)).on("end.style."+t,fc(t)):typeof e=="function"?this.styleTween(t,If(t,r,io(this,"style."+t,e))).each(Of(this._id,t)):this.styleTween(t,Df(t,r,e),n).on("end.style."+t,null)}function Uf(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function qf(t,e,n){var r,o;function a(){var i=e.apply(this,arguments);return i!==o&&(r=(o=i)&&Uf(t,i,n)),r}return a._value=e,a}function Hf(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,qf(t,e,n??""))}function Wf(t){return function(){this.textContent=t}}function jf(t){return function(){var e=t(this);this.textContent=e??""}}function Vf(t){return this.tween("text",typeof t=="function"?jf(io(this,"text",t)):Wf(t==null?"":t+""))}function Gf(t){return function(e){this.textContent=t.call(this,e)}}function zf(t){var e,n;function r(){var o=t.apply(this,arguments);return o!==n&&(e=(n=o)&&Gf(o)),e}return r._value=t,r}function Kf(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,zf(t))}function Yf(){for(var t=this._name,e=this._id,n=gc(),r=this._groups,o=r.length,a=0;a<o;++a)for(var i=r[a],s=i.length,l,c=0;c<s;++c)if(l=i[c]){var u=fe(l,e);da(l,t,n,c,i,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new Ee(r,this._parents,t,n)}function Xf(){var t,e,n=this,r=n._id,o=n.size();return new Promise(function(a,i){var s={value:i},l={value:function(){--o===0&&a()}};n.each(function(){var c=we(this,r),u=c.on;u!==t&&(e=(t=u).copy(),e._.cancel.push(s),e._.interrupt.push(s),e._.end.push(l)),c.on=e}),o===0&&a()})}var Jf=0;function Ee(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function gc(){return++Jf}var Ae=Cn.prototype;Ee.prototype={constructor:Ee,select:Tf,selectAll:Rf,selectChild:Ae.selectChild,selectChildren:Ae.selectChildren,filter:Af,merge:Pf,selection:Nf,transition:Yf,call:Ae.call,nodes:Ae.nodes,node:Ae.node,size:Ae.size,empty:Ae.empty,each:Ae.each,on:Mf,attr:lf,attrTween:hf,style:Ff,styleTween:Hf,text:Vf,textTween:Kf,remove:_f,tween:tf,delay:gf,duration:vf,ease:wf,easeVarying:$f,end:Xf,[Symbol.iterator]:Ae[Symbol.iterator]};var Qf={time:null,delay:0,duration:250,ease:cs};function Zf(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function t0(t){var e,n;t instanceof Ee?(e=t._id,t=t._name):(e=gc(),(n=Qf).time=ca(),t=t==null?null:t+"");for(var r=this._groups,o=r.length,a=0;a<o;++a)for(var i=r[a],s=i.length,l,c=0;c<s;++c)(l=i[c])&&da(l,t,e,c,i,n||Zf(l,e));return new Ee(r,this._parents,t,e)}Cn.prototype.interrupt=Jm;Cn.prototype.transition=t0;const In=Math.PI,ps=2*In,je=1e-6,e0=ps-je;function bc(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function n0(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return bc;const n=10**e;return function(r){this._+=r[0];for(let o=1,a=r.length;o<a;++o)this._+=Math.round(arguments[o]*n)/n+r[o]}}function yc(t,e,n,r){return t===n&&e===r}function r0(t){const e=Math.floor(t);if(!(e<=15))return yc;const n=10**e,r=function(o){return Math.round(o*n)};return function(o,a,i,s){return r(o)===r(i)&&r(a)===r(s)}}class vc{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?bc:n0(e),this._equal=e==null?yc:r0(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,o){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+o}`}bezierCurveTo(e,n,r,o,a,i){this._append`C${+e},${+n},${+r},${+o},${this._x1=+a},${this._y1=+i}`}arcTo(e,n,r,o,a){if(e=+e,n=+n,r=+r,o=+o,a=+a,a<0)throw new Error(`negative radius: ${a}`);let i=this._x1,s=this._y1,l=r-e,c=o-n,u=i-e,p=s-n,d=u*u+p*p;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(d>je)if(!(Math.abs(p*l-c*u)>je)||!a)this._append`L${this._x1=e},${this._y1=n}`;else{let h=r-i,f=o-s,b=l*l+c*c,g=h*h+f*f,S=Math.sqrt(b),w=Math.sqrt(d),k=a*Math.tan((In-Math.acos((b+d-g)/(2*S*w)))/2),A=k/w,$=k/S;Math.abs(A-1)>je&&this._append`L${e+A*u},${n+A*p}`,this._append`A${a},${a},0,0,${+(p*h>u*f)},${this._x1=e+$*l},${this._y1=n+$*c}`}}arc(e,n,r,o,a,i){if(e=+e,n=+n,r=+r,i=!!i,r<0)throw new Error(`negative radius: ${r}`);let s=r*Math.cos(o),l=r*Math.sin(o),c=e+s,u=n+l,p=1^i,d=i?o-a:a-o;if(this._x1===null?this._append`M${c},${u}`:(Math.abs(this._x1-c)>je||Math.abs(this._y1-u)>je)&&this._append`L${c},${u}`,!!r){if(d<0&&(d=d%ps+ps),d>e0)this._append`A${r},${r},0,1,${p},${e-s},${n-l}A${r},${r},0,1,${p},${this._x1=c},${this._y1=u}`;else if(d>je){const h=e+r*Math.cos(a),f=n+r*Math.sin(a);if(d>=In&&this._equal(c,u,h,f)){d/=2;let b=o+d;this._append`A${r},${r},0,${+(d>=In)},${p},${e+r*Math.cos(b)},${n+r*Math.sin(b)}`}this._append`A${r},${r},0,${+(d>=In)},${p},${this._x1=h},${this._y1=f}`}}}rect(e,n,r,o){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+o}h${-r}Z`}toString(){return this._}}function a0(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Wr(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function An(t){return t=Wr(Math.abs(t)),t?t[1]:NaN}function s0(t,e){return function(n,r){for(var o=n.length,a=[],i=0,s=t[0],l=0;o>0&&s>0&&(l+s+1>r&&(s=Math.max(1,r-l)),a.push(n.substring(o-=s,o+s)),!((l+=s+1)>r));)s=t[i=(i+1)%t.length];return a.reverse().join(e)}}function o0(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var i0=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function er(t){if(!(e=i0.exec(t)))throw new Error("invalid format: "+t);var e;return new ua({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}er.prototype=ua.prototype;function ua(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}ua.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function l0(t){t:for(var e=t.length,n=1,r=-1,o;n<e;++n)switch(t[n]){case".":r=o=n;break;case"0":r===0&&(r=n),o=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(o+1):t}var jr;function c0(t,e){var n=Wr(t,e);if(!n)return jr=void 0,t.toPrecision(e);var r=n[0],o=n[1],a=o-(jr=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,i=r.length;return a===i?r:a>i?r+new Array(a-i+1).join("0"):a>0?r.slice(0,a)+"."+r.slice(a):"0."+new Array(1-a).join("0")+Wr(t,Math.max(0,e+a-1))[0]}function vi(t,e){var n=Wr(t,e);if(!n)return t+"";var r=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+r:r.length>o+1?r.slice(0,o+1)+"."+r.slice(o+1):r+new Array(o-r.length+2).join("0")}var Si={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:a0,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>vi(t*100,e),r:vi,s:c0,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function wi(t){return t}var ki=Array.prototype.map,$i=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Sc(t){var e=t.grouping===void 0||t.thousands===void 0?wi:s0(ki.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",o=t.decimal===void 0?".":t.decimal+"",a=t.numerals===void 0?wi:o0(ki.call(t.numerals,String)),i=t.percent===void 0?"%":t.percent+"",s=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(p,d){p=er(p);var h=p.fill,f=p.align,b=p.sign,g=p.symbol,S=p.zero,w=p.width,k=p.comma,A=p.precision,$=p.trim,x=p.type;x==="n"?(k=!0,x="g"):Si[x]||(A===void 0&&(A=12),$=!0,x="g"),(S||h==="0"&&f==="=")&&(S=!0,h="0",f="=");var O=(d&&d.prefix!==void 0?d.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(x)?"0"+x.toLowerCase():""),M=(g==="$"?r:/[%p]/.test(x)?i:"")+(d&&d.suffix!==void 0?d.suffix:""),T=Si[x],B=/[defgprs%]/.test(x);A=A===void 0?6:/[gprs]/.test(x)?Math.max(1,Math.min(21,A)):Math.max(0,Math.min(20,A));function G(E){var I=O,Q=M,L,U,j;if(x==="c")Q=T(E)+Q,E="";else{E=+E;var st=E<0||1/E<0;if(E=isNaN(E)?l:T(Math.abs(E),A),$&&(E=l0(E)),st&&+E==0&&b!=="+"&&(st=!1),I=(st?b==="("?b:s:b==="-"||b==="("?"":b)+I,Q=(x==="s"&&!isNaN(E)&&jr!==void 0?$i[8+jr/3]:"")+Q+(st&&b==="("?")":""),B){for(L=-1,U=E.length;++L<U;)if(j=E.charCodeAt(L),48>j||j>57){Q=(j===46?o+E.slice(L+1):E.slice(L))+Q,E=E.slice(0,L);break}}}k&&!S&&(E=e(E,1/0));var C=I.length+E.length+Q.length,v=C<w?new Array(w-C+1).join(h):"";switch(k&&S&&(E=e(v+E,v.length?w-Q.length:1/0),v=""),f){case"<":E=I+E+Q+v;break;case"=":E=I+v+E+Q;break;case"^":E=v.slice(0,C=v.length>>1)+I+E+Q+v.slice(C);break;default:E=v+I+E+Q;break}return a(E)}return G.toString=function(){return p+""},G}function u(p,d){var h=Math.max(-8,Math.min(8,Math.floor(An(d)/3)))*3,f=Math.pow(10,-h),b=c((p=er(p),p.type="f",p),{suffix:$i[8+h/3]});return function(g){return b(f*g)}}return{format:c,formatPrefix:u}}var vr,lo,co;wc({thousands:",",grouping:[3],currency:["$",""]});function wc(t){return vr=Sc(t),lo=vr.format,co=vr.formatPrefix,vr}function kc(t){return Math.max(0,-An(Math.abs(t)))}function $c(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(An(e)/3)))*3-An(Math.abs(t)))}function Ac(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,An(e)-An(t))+1}function uo(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const hs=Symbol("implicit");function po(){var t=new ns,e=[],n=[],r=hs;function o(a){let i=t.get(a);if(i===void 0){if(r!==hs)return r;t.set(a,i=e.push(a)-1)}return n[i%n.length]}return o.domain=function(a){if(!arguments.length)return e.slice();e=[],t=new ns;for(const i of a)t.has(i)||t.set(i,e.push(i)-1);return o},o.range=function(a){return arguments.length?(n=Array.from(a),o):n.slice()},o.unknown=function(a){return arguments.length?(r=a,o):r},o.copy=function(){return po(e,n).unknown(r)},uo.apply(o,arguments),o}function ho(){var t=po().unknown(void 0),e=t.domain,n=t.range,r=0,o=1,a,i,s=!1,l=0,c=0,u=.5;delete t.unknown;function p(){var d=e().length,h=o<r,f=h?o:r,b=h?r:o;a=(b-f)/Math.max(1,d-l+c*2),s&&(a=Math.floor(a)),f+=(b-f-a*(d-l))*u,i=a*(1-l),s&&(f=Math.round(f),i=Math.round(i));var g=Ml(d).map(function(S){return f+a*S});return n(h?g.reverse():g)}return t.domain=function(d){return arguments.length?(e(d),p()):e()},t.range=function(d){return arguments.length?([r,o]=d,r=+r,o=+o,p()):[r,o]},t.rangeRound=function(d){return[r,o]=d,r=+r,o=+o,s=!0,p()},t.bandwidth=function(){return i},t.step=function(){return a},t.round=function(d){return arguments.length?(s=!!d,p()):s},t.padding=function(d){return arguments.length?(l=Math.min(1,c=+d),p()):l},t.paddingInner=function(d){return arguments.length?(l=Math.min(1,d),p()):l},t.paddingOuter=function(d){return arguments.length?(c=+d,p()):c},t.align=function(d){return arguments.length?(u=Math.max(0,Math.min(1,d)),p()):u},t.copy=function(){return ho(e(),[r,o]).round(s).paddingInner(l).paddingOuter(c).align(u)},uo.apply(p(),arguments)}function Pc(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return Pc(e())},t}function ms(){return Pc(ho.apply(null,arguments).paddingInner(1))}function d0(t){return function(){return t}}function u0(t){return+t}var Ai=[0,1];function un(t){return t}function fs(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:d0(isNaN(e)?NaN:.5)}function p0(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function h0(t,e,n){var r=t[0],o=t[1],a=e[0],i=e[1];return o<r?(r=fs(o,r),a=n(i,a)):(r=fs(r,o),a=n(a,i)),function(s){return a(r(s))}}function m0(t,e,n){var r=Math.min(t.length,e.length)-1,o=new Array(r),a=new Array(r),i=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++i<r;)o[i]=fs(t[i],t[i+1]),a[i]=n(e[i],e[i+1]);return function(s){var l=es(t,s,1,r)-1;return a[l](o[l](s))}}function f0(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function g0(){var t=Ai,e=Ai,n=ia,r,o,a,i=un,s,l,c;function u(){var d=Math.min(t.length,e.length);return i!==un&&(i=p0(t[0],t[d-1])),s=d>2?m0:h0,l=c=null,p}function p(d){return d==null||isNaN(d=+d)?a:(l||(l=s(t.map(r),e,n)))(r(i(d)))}return p.invert=function(d){return i(o((c||(c=s(e,t.map(r),se)))(d)))},p.domain=function(d){return arguments.length?(t=Array.from(d,u0),u()):t.slice()},p.range=function(d){return arguments.length?(e=Array.from(d),u()):e.slice()},p.rangeRound=function(d){return e=Array.from(d),n=rc,u()},p.clamp=function(d){return arguments.length?(i=d?!0:un,u()):i!==un},p.interpolate=function(d){return arguments.length?(n=d,u()):n},p.unknown=function(d){return arguments.length?(a=d,p):a},function(d,h){return r=d,o=h,u()}}function b0(){return g0()(un,un)}function xc(t,e,n,r){var o=Cl(t,e,n),a;switch(r=er(r??",f"),r.type){case"s":{var i=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(a=$c(o,i))&&(r.precision=a),co(r,i)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(a=Ac(o,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=a-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(a=kc(o))&&(r.precision=a-(r.type==="%")*2);break}}return lo(r)}function y0(t){var e=t.domain;return t.ticks=function(n){var r=e();return xl(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var o=e();return xc(o[0],o[o.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),o=0,a=r.length-1,i=r[o],s=r[a],l,c,u=10;for(s<i&&(c=i,i=s,s=c,c=o,o=a,a=c);u-- >0;){if(c=Lr(i,s,n),c===l)return r[o]=i,r[a]=s,e(r);if(c>0)i=Math.floor(i/c)*c,s=Math.ceil(s/c)*c;else if(c<0)i=Math.ceil(i*c)/c,s=Math.floor(s*c)/c;else break;l=c}return t},t}function mo(){var t=b0();return t.copy=function(){return f0(t,mo())},uo.apply(t,arguments),y0(t)}function Ut(t){return function(){return t}}const Pi=1e-12;function Cc(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new vc(e)}function Mc(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Ec(t){this._context=t}Ec.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function fo(t){return new Ec(t)}function _c(t){return t[0]}function Tc(t){return t[1]}function go(t,e){var n=Ut(!0),r=null,o=fo,a=null,i=Cc(s);t=typeof t=="function"?t:t===void 0?_c:Ut(t),e=typeof e=="function"?e:e===void 0?Tc:Ut(e);function s(l){var c,u=(l=Mc(l)).length,p,d=!1,h;for(r==null&&(a=o(h=i())),c=0;c<=u;++c)!(c<u&&n(p=l[c],c,l))===d&&((d=!d)?a.lineStart():a.lineEnd()),d&&a.point(+t(p,c,l),+e(p,c,l));if(h)return a=null,h+""||null}return s.x=function(l){return arguments.length?(t=typeof l=="function"?l:Ut(+l),s):t},s.y=function(l){return arguments.length?(e=typeof l=="function"?l:Ut(+l),s):e},s.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Ut(!!l),s):n},s.curve=function(l){return arguments.length?(o=l,r!=null&&(a=o(r)),s):o},s.context=function(l){return arguments.length?(l==null?r=a=null:a=o(r=l),s):r},s}function Rc(t,e,n){var r=null,o=Ut(!0),a=null,i=fo,s=null,l=Cc(c);t=typeof t=="function"?t:t===void 0?_c:Ut(+t),e=typeof e=="function"?e:Ut(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?Tc:Ut(+n);function c(p){var d,h,f,b=(p=Mc(p)).length,g,S=!1,w,k=new Array(b),A=new Array(b);for(a==null&&(s=i(w=l())),d=0;d<=b;++d){if(!(d<b&&o(g=p[d],d,p))===S)if(S=!S)h=d,s.areaStart(),s.lineStart();else{for(s.lineEnd(),s.lineStart(),f=d-1;f>=h;--f)s.point(k[f],A[f]);s.lineEnd(),s.areaEnd()}S&&(k[d]=+t(g,d,p),A[d]=+e(g,d,p),s.point(r?+r(g,d,p):k[d],n?+n(g,d,p):A[d]))}if(w)return s=null,w+""||null}function u(){return go().defined(o).curve(i).context(a)}return c.x=function(p){return arguments.length?(t=typeof p=="function"?p:Ut(+p),r=null,c):t},c.x0=function(p){return arguments.length?(t=typeof p=="function"?p:Ut(+p),c):t},c.x1=function(p){return arguments.length?(r=p==null?null:typeof p=="function"?p:Ut(+p),c):r},c.y=function(p){return arguments.length?(e=typeof p=="function"?p:Ut(+p),n=null,c):e},c.y0=function(p){return arguments.length?(e=typeof p=="function"?p:Ut(+p),c):e},c.y1=function(p){return arguments.length?(n=p==null?null:typeof p=="function"?p:Ut(+p),c):n},c.lineX0=c.lineY0=function(){return u().x(t).y(e)},c.lineY1=function(){return u().x(t).y(n)},c.lineX1=function(){return u().x(r).y(e)},c.defined=function(p){return arguments.length?(o=typeof p=="function"?p:Ut(!!p),c):o},c.curve=function(p){return arguments.length?(i=p,a!=null&&(s=i(a)),c):i},c.context=function(p){return arguments.length?(p==null?a=s=null:s=i(a=p),c):a},c}function Vr(){}function xi(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function bo(t){this._context=t}bo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:xi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:xi(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Lc(t,e){this._basis=new bo(t),this._beta=e}Lc.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],o=e[0],a=t[n]-r,i=e[n]-o,s=-1,l;++s<=n;)l=s/n,this._basis.point(this._beta*t[s]+(1-this._beta)*(r+l*a),this._beta*e[s]+(1-this._beta)*(o+l*i));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new bo(r):new Lc(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function Gr(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function yo(t,e){this._context=t,this._k=(1-e)/6}yo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Gr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:Gr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new yo(r,e)}return n.tension=function(r){return t(+r)},n})(0);function vo(t,e){this._context=t,this._k=(1-e)/6}vo.prototype={areaStart:Vr,areaEnd:Vr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Gr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new vo(r,e)}return n.tension=function(r){return t(+r)},n})(0);function So(t,e){this._context=t,this._k=(1-e)/6}So.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Gr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new So(r,e)}return n.tension=function(r){return t(+r)},n})(0);function wo(t,e,n){var r=t._x1,o=t._y1,a=t._x2,i=t._y2;if(t._l01_a>Pi){var s=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*s-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,o=(o*s-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Pi){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,u=3*t._l23_a*(t._l23_a+t._l12_a);a=(a*c+t._x1*t._l23_2a-e*t._l12_2a)/u,i=(i*c+t._y1*t._l23_2a-n*t._l12_2a)/u}t._context.bezierCurveTo(r,o,a,i,t._x2,t._y2)}function Nc(t,e){this._context=t,this._alpha=e}Nc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:wo(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Nc(r,e):new yo(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Bc(t,e){this._context=t,this._alpha=e}Bc.prototype={areaStart:Vr,areaEnd:Vr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:wo(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Bc(r,e):new vo(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Dc(t,e){this._context=t,this._alpha=e}Dc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:wo(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Dc(r,e):new So(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Ci(t){return t<0?-1:1}function Mi(t,e,n){var r=t._x1-t._x0,o=e-t._x1,a=(t._y1-t._y0)/(r||o<0&&-0),i=(n-t._y1)/(o||r<0&&-0),s=(a*o+i*r)/(r+o);return(Ci(a)+Ci(i))*Math.min(Math.abs(a),Math.abs(i),.5*Math.abs(s))||0}function Ei(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function Ra(t,e,n){var r=t._x0,o=t._y0,a=t._x1,i=t._y1,s=(a-r)/3;t._context.bezierCurveTo(r+s,o+s*e,a-s,i-s*n,a,i)}function zr(t){this._context=t}zr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Ra(this,this._t0,Ei(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,Ra(this,Ei(this,n=Mi(this,t,e)),n);break;default:Ra(this,this._t0,n=Mi(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(zr.prototype).point=function(t,e){zr.prototype.point.call(this,e,t)};function gs(t){return new zr(t)}function pn(t,e,n){this.k=t,this.x=e,this.y=n}pn.prototype={constructor:pn,scale:function(t){return t===1?this:new pn(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new pn(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};pn.prototype;const v0=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:ua,InternMap:ns,Path:vc,ZoomTransform:pn,area:Rc,ascending:Hn,axisLeft:El,bisect:es,bisectRight:es,bisector:js,color:Ue,creator:Gs,cubehelix:Or,curveLinear:fo,curveMonotoneX:gs,descending:Pl,dispatch:Vs,easeCubic:cs,easeCubicInOut:cs,get format(){return lo},formatDefaultLocale:wc,formatLocale:Sc,get formatPrefix(){return co},formatSpecifier:er,hcl:Xl,hsl:Ul,interpolate:ia,interpolateDate:ec,interpolateNumber:se,interpolateNumberArray:tc,interpolateObject:nc,interpolateRgb:Zn,interpolateRound:rc,interpolateString:to,interpolateTransformCss:oc,interpolateTransformSvg:ic,interrupt:hc,lab:Yl,line:go,matcher:Ks,namespace:lr,namespaces:as,now:ca,precisionFixed:kc,precisionPrefix:$c,precisionRound:Ac,range:Ml,rgb:Br,scaleBand:ho,scaleImplicit:hs,scaleLinear:mo,scaleOrdinal:po,scalePoint:ms,select:Ol,selection:Cn,selector:aa,selectorAll:zs,style:Ze,tickFormat:xc,tickIncrement:Lr,tickStep:Cl,ticks:xl,timeout:ls,timer:eo,timerFlush:uc,window:Ys},Symbol.toStringTag,{value:"Module"}));function bt(t){const e=Number(t);return Number.isFinite(e)?e:0}function _i(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),o=Number(e[3]||0),a=(e[4]||"").toUpperCase();return a==="PM"&&n<12&&(n+=12),a==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:o}}function S0(t){var p;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const d=e.toDate();return isNaN((p=d==null?void 0:d.getTime)==null?void 0:p.call(d))?null:d}if(typeof e.seconds=="number"){const d=new Date(e.seconds*1e3);return isNaN(d.getTime())?null:d}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),o=_i(r),a=_i(n),i=o||a||{hh:9,mm:0,ss:0},s=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(s){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!o){const d=new Date(n);if(!isNaN(d.getTime()))return d}return new Date(Number(s[1]),Number(s[2])-1,Number(s[3]),i.hh,i.mm,i.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),i.hh,i.mm,i.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,u=new Date(c);return isNaN(u.getTime())?null:(o&&!/\d{1,2}:\d{2}/.test(n)?u.setHours(o.hh,o.mm,o.ss,0):!o&&!a&&u.setHours(9,0,0,0),u)}function Zt(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function nn(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function ko(t){if(!t)return null;const e=Zt(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=u=>{const p=String(u||"").trim().toUpperCase();if(!p)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(p))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(p))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(p)||n&&p.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(p)&&!/\bRDM\b/.test(p))return"LOSS";const d=p.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(d){const h=d[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!h||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(h)?"WIN":"LOSS"}return null},o=r(t.result);if(o)return o;const a=r(t.status||t.matchStatus);if(a)return a;const i=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),s=r(i);if(s)return s;const l=nn(t.ourScore),c=nn(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function $o(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,o=0,a=0,i=0,s=null;const l=[];e.forEach((k,A)=>{var O;const $=Zt(k);$==="LIVE"?n.LIVE++:$==="COMPLETED"?n.COMPLETED++:$==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const x=ko(k);if(x==="WIN"?r++:x==="LOSS"?o++:x==="TIE"?a++:x==="NO_RESULT"&&i++,x==="WIN"||x==="LOSS"||x==="TIE"||x==="NO_RESULT"){const M=S0(k),T=(M==null?void 0:M.getTime())||Number(k.createdMs||0)||e.length-A,B=String(k.date||k.matchDate||"").trim();let G="";if(M&&!isNaN(M.getTime()))G=M.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(B)G=B;else if(k.updatedAt&&typeof k.updatedAt.toDate=="function"){const I=k.updatedAt.toDate();isNaN((O=I==null?void 0:I.getTime)==null?void 0:O.call(I))||(G=I.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(k.createdMs||0)>0&&(G=new Date(Number(k.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const E=x==="WIN"?"W":x==="LOSS"?"L":x==="TIE"?"T":"NR";l.push({code:E,outcome:x,ts:T,date:B,dateLabel:G||"Result logged",opponent:String(k.opponent||"Opponent").trim()||"Opponent",venue:String(k.venueName||k.venue||"").trim(),potm:String(k.potm||"").trim(),ourScore:String(k.ourScore||"").trim(),oppScore:String(k.oppScore||"").trim(),result:String(k.result||k.margin||k.note||"").trim()})}if($==="COMPLETED"||$==="LIVE"){const M=nn(k.ourScore);M&&M.runs>=0&&String(k.ourScore||"").trim()&&(!s||M.runs>s.runs||M.runs===s.runs&&(M.wickets??99)<(s.wickets??99))&&(s={runs:M.runs,wickets:M.wickets,display:String(k.ourScore).trim(),opponent:k.opponent||"Opponent"})}});const c=n.COMPLETED,u=r+o+a,p=u>0?u:c>i?c-i:0,d=p>0?Math.round(r/p*1e3)/10:null,h=d===null?"—":Number.isInteger(d)?`${d}%`:`${d.toFixed(1)}%`;l.sort((k,A)=>A.ts-k.ts);let f=0;for(const k of l)if(k.outcome!=="NO_RESULT")if(k.outcome==="WIN")f++;else break;const b=l.slice(0,5);let g=0,S=0;const w=[...l.slice(0,8)].reverse().map((k,A)=>{k.outcome==="WIN"?(g++,S++):(k.outcome==="LOSS"||k.outcome==="TIE")&&S++;const $=S>0?Math.round(g/S*1e3)/10:g>0?100:50;return{...k,index:A+1,runningWinPct:$}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:o,ties:a,noResult:i,decided:u,winStreak:f,winPctNum:d,winPctText:h,highestScore:s,recentForm:b,recentTrend:w}}function Ic(t){const e=(t||[]).filter(a=>{const i=Zt(a);return i==="CANCELLED"?!1:i==="COMPLETED"||!!(a.result||a.ourScore||a.oppScore||a.potm)});if(!e.length)return null;const n=e.find(a=>a.isBestMatch===!0||a.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(a.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const o=e.map((a,i)=>{const s=nn(a.ourScore),l=nn(a.oppScore),u=ko(a)==="WIN",p=(s==null?void 0:s.runs)||0,d=(l==null?void 0:l.runs)||0,h=p+d,f=s&&l?Math.abs(p-d):null,b=f!==null&&f<=15,g=u&&f!==null&&f>=40;let S=0;u&&(S+=1e3),S+=h,b&&(S+=120),g&&(S+=80),a.potm&&(S+=60),a.batting&&(S+=40),a.bowling&&(S+=40);let w="Top Logged Match Result";return u&&b?w="Thriller Victory · Narrow Margin Contest":u&&g?w="Commanding RDM Victory":u&&p>0?w=`RDM Victory · ${p} Runs Scored`:a.potm?w=`Standout Performance · POTM ${_(a.potm)}`:h>0&&(w=`High-Scoring Match · ${h} Combined Runs`),{match:a,pts:S,reason:w,idx:i}}).sort((a,i)=>i.pts-a.pts||a.idx-i.idx)[0];return{match:o.match,reason:o.reason,completedCount:e.length}}function Xe(t,e,n,r){var s;const o=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=[...(t||[]).map(l=>{const c=(e||[]).filter(S=>S.playerId===l.id).reduce((S,w)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(A=>{S[A]=bt(S[A])+bt(w[A])}),S.highScore=Math.max(bt(S.highScore),bt(w.highScore)),S.strikeRate=Math.max(bt(S.strikeRate),bt(w.strikeRate));const k=bt(w.economy);return k>0&&(S.economy=S.economy>0?Math.min(S.economy,k):k),w.bestBowling&&(S.bestBowling=w.bestBowling),S},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),u=o(l.name),p=o(l.id),d=(n||[]).filter(S=>{const w=o(S.potm);return w&&(u&&w.includes(u)||p&&w.includes(p))}).length,h=(r||[]).filter(S=>{if(!/player of the match|potm/i.test(`${S.title||""} ${S.detail||""}`))return!1;const w=o(S.playerName);return w&&(u&&w.includes(u)||p&&w.includes(p))}).length,f=Math.max(d,h),b=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+f*30,g=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||f>0;return{p:l,s:c,potmCount:f,mvpPoints:b,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:i,bestPlayer:(s=i[0])!=null&&s.hasPerformance?i[0]:null}}function Oc(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,""),o=r(n);if(!o)return null;const a=e.find(s=>r(s.id)===o||r(s.name)===o);if(a)return a;const i=e.filter(s=>{const l=r(s.name),c=r(s.id);return l&&(o.includes(l)||l.includes(o))||c&&o.includes(c)});return i.sort((s,l)=>r(l.name).length-r(s.name).length),i[0]||null}function nr(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${m(e)}" aria-label="${m(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${m(String(t))}×</span>`:""}</span>`}function Ao(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${m(t)}</span>`}function rr(t,e=""){const n=or(t,e),r=n===e||n===J.logoPath;return{src:n,isCrest:r}}function w0(t,e){if(!t||!v0)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=Ol(t);r.selectAll("svg.matchTrendSvg").remove();const o=680,a=168,i={top:20,right:24,bottom:32,left:42},s=o-i.left-i.right,l=a-i.top-i.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${o} ${a}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),u=c.append("defs"),p="rdmTrendAreaGrad",d=u.append("linearGradient").attr("id",p).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");d.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),d.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),d.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const h=c.append("g").attr("transform",`translate(${i.left},${i.top})`),f=mo().domain([0,100]).range([l,0]);h.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",L=>L===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",s).attr("y1",L=>f(L)).attr("y2",L=>f(L));const b=El(f).tickValues([0,50,100]).tickFormat(L=>`${L}%`).tickSize(0).tickPadding(8);if(h.append("g").attr("class","rdmD3Axis").call(b).select(".domain").remove(),!n.length){const L=["M1","M2","M3","M4","M5"],U=ms().domain(L).range([28,s-28]);h.selectAll("text.rdmD3XLabel").data(L).join("text").attr("class","rdmD3XLabel").attr("x",j=>U(j)).attr("y",l+20).attr("text-anchor","middle").text(j=>j),h.append("text").attr("class","rdmD3Empty").attr("x",s/2).attr("y",f(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const S=n.map((L,U)=>U),w=ms().domain(S).range(n.length===1?[s/2,s/2]:[30,s-30]),k=Math.min(34,Math.max(18,s/Math.max(n.length*2.2,6))),A=L=>L.code==="W"?l*.86:L.code==="T"?l*.52:L.code==="NR"?l*.36:l*.24,$=L=>L.code==="W"?"is-win":L.code==="L"?"is-loss":L.code==="T"?"is-tie":"is-nr";if(h.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",L=>`rdmD3Stem ${$(L)}`).attr("x",(L,U)=>w(U)-k/2).attr("y",L=>l-A(L)).attr("width",k).attr("height",L=>A(L)).attr("rx",5),n.length>1){const L=Rc().x((j,st)=>w(st)).y0(l).y1(j=>f(j.runningWinPct)).curve(gs);h.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${p})`).attr("d",L);const U=go().x((j,st)=>w(st)).y(j=>f(j.runningWinPct)).curve(gs);h.append("path").datum(n).attr("class","rdmD3Line").attr("d",U)}const x=L=>{const U=_(L||"Opp");return U.length>10?U.slice(0,9)+"…":U};h.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(L,U)=>`rdmD3XLabel${U===n.length-1?" is-latest":""}`).attr("x",(L,U)=>w(U)).attr("y",l+20).attr("text-anchor","middle").text((L,U)=>`M${U+1} · ${x(L.opponent)}`);const O=h.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),M=t.querySelector(".matchTrendTooltip"),T=L=>{if(h.selectAll("rect.rdmD3Stem").classed("is-hovered",(U,j)=>j===L),h.selectAll("g.rdmD3Node").classed("is-hovered",(U,j)=>j===L),L>=0&&L<n.length){const U=w(L);O.attr("x1",U).attr("x2",U).style("opacity",1)}else O.style("opacity",0)},B=(L,U)=>{if(!M)return;T(U);const j=_(L.opponent||"Opponent"),st=L.dateLabel||L.date||"Result logged",C=L.venue?_(L.venue):"",v=L.ourScore||L.oppScore?`RDM ${L.ourScore||"—"} vs ${L.oppScore||"—"}`:"",W=L.code==="W"?"WIN":L.code==="L"?"LOSS":L.code==="T"?"TIE":"NR",R=L.result?_(L.result):L.code==="W"?"RDM Won":L.code==="L"?"RDM Lost":L.code==="T"?"Match Tied":"No Result",N=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${m(j)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${m(st)}</strong></div>`];C&&N.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${m(C)}</strong></div>`),v&&N.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${m(v)}</strong></div>`);const X=L.potm?`<span>POTM: <b>${m(_(L.potm))}</b></span>`:"";M.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${$(L)}">${m(W)}</b><span class="matchTrendTipMatchNum">Match ${U+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${N.join("")}</div><div class="matchTrendTipMeta">${m(R)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${m(String(L.runningWinPct))}%</b></span>${X}</div>`,M.hidden=!1;const rt=(i.left+w(U))/o*100,Z=(i.top+f(L.runningWinPct))/a*100,et=Z<50;M.classList.toggle("is-below",et),M.style.left=`${Math.min(78,Math.max(22,rt))}%`,M.style.top=et?`${Math.min(84,Z+11)}%`:`${Math.max(14,Z-9)}%`},G=()=>{T(-1),M&&(M.hidden=!0,M.classList.remove("is-below"))},E=n.length>1?(s-60)/(n.length-1):s,I=n.length>1?Math.max(44,E):s;h.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(L,U)=>w(U)-I/2).attr("y",0).attr("width",I).attr("height",l).on("mouseenter",function(L,U){B(U,n.indexOf(U))}).on("click",function(L,U){const j=n.indexOf(U);M&&!M.hidden&&M.dataset.activeIdx===String(j)?(G(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(j)),B(U,j))});const Q=h.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(L,U)=>`rdmD3Node ${$(L)}${U===n.length-1?" is-latest":""}`).attr("transform",(L,U)=>`translate(${w(U)},${f(L.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(L,U)=>`Match ${U+1}, Opponent ${_(L.opponent)}, Date ${L.dateLabel||"logged date"}, Result ${L.code}, running win rate ${L.runningWinPct}%`);Q.append("circle").attr("class","rdmD3Hit").attr("r",16),Q.append("circle").attr("class","rdmD3Dot").attr("r",(L,U)=>U===n.length-1?7:5.5),Q.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(L=>L.code),Q.on("mouseenter focus",function(L,U){B(U,n.indexOf(U))}).on("click",function(L,U){const j=n.indexOf(U);M&&!M.hidden&&M.dataset.activeIdx===String(j)?(G(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(j)),B(U,j))}).on("blur",()=>{M&&delete M.dataset.activeIdx,G()}),c.on("mouseleave",()=>{M&&delete M.dataset.activeIdx,G()})}function Po(t){return String(t||"").split(/[\s,|/]+/).map(e=>e.trim()).filter(Boolean).slice(-5)}function Fc({stat:t,potmCount:e=0}={}){const n=t||{},r=[],o=bt(n.runs),a=bt(n.highScore),i=bt(n.ballsFaced),s=bt(n.fours),l=bt(n.sixes),c=bt(n.fifties),u=bt(n.hundreds),p=bt(n.wickets),d=bt(n.economy),h=bt(n.strikeRate)||(i>0?Math.round(o/i*1e3)/10:0),f=bt(e);return u>0||a>=100?r.push({label:"100+ Club",tone:"gold"}):(c>0||a>=50)&&r.push({label:`${Math.max(c,1)}× 50+ Knock`,tone:"gold"}),p>=5?r.push({label:`${p} Wicket Haul`,tone:"gold"}):p>=3&&r.push({label:`${p} Wickets`,tone:"accent"}),f>0&&r.push({label:`${f}× POTM Winner`,tone:"gold"}),h>=150&&(o>=20||i>=10)&&r.push({label:`SR ${h} Blaster`,tone:"accent"}),s+l>=8&&r.push({label:`Boundary Blitz (${s}×4 / ${l}×6)`,tone:"neutral"}),d>0&&d<=6.5&&p>=1&&r.push({label:`Economical (${d})`,tone:"accent"}),bt(n.runOuts)>=2&&r.push({label:`${bt(n.runOuts)} Run Outs`,tone:"neutral"}),r}function Uc(t,e){const n=new Map;return(Array.isArray(t)?t:[]).forEach(r=>{const o=String(e(r)||"").trim();if(!o)return;const a=o.toLowerCase(),i=Zt(r);if(i==="CANCELLED")return;const s=ko(r),l=n.get(a)||{name:o,played:0,won:0,lost:0,tied:0,nr:0,runsFor:0,runsAgainst:0};o.length>l.name.length&&(l.name=o),(i==="COMPLETED"||s)&&(l.played++,s==="WIN"?l.won++:s==="LOSS"?l.lost++:s==="TIE"?l.tied++:s==="NO_RESULT"&&l.nr++);const c=nn(r.ourScore),u=nn(r.oppScore);c&&(l.runsFor+=c.runs),u&&(l.runsAgainst+=u.runs),n.set(a,l)}),Array.from(n.values()).filter(r=>r.played>0).map(r=>{const o=r.won+r.lost+r.tied,a=o>0?Math.round(r.won/o*1e3)/10:0;return{...r,winPct:a}}).sort((r,o)=>o.played-r.played||o.won-r.won||r.name.localeCompare(o.name))}function k0(t){return Uc(t,e=>e.opponent||"")}function $0(t){return Uc(t,e=>e.venueName||e.venue||"")}function A0({match:t={},liveState:e=null,stats:n=[],players:r=[]}={}){var h,f;const o=b=>String(b||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=b=>{const g=o(b);return g&&((r||[]).find(S=>o(S.id)===g||o(S.name)===g)||(r||[]).find(S=>g.includes(o(S.name))||o(S.name).includes(g)))||null},i=b=>(n||[]).find(g=>g.playerId===b)||{},s=new Map,l=b=>{if(!b)return null;if(!s.has(b.id)){const g=i(b.id);s.set(b.id,{player:b,prev:g,matchRuns:0,matchBalls:0,matchFours:0,matchSixes:0,matchWkts:0,matchBowlBalls:0,matchBowlRuns:0,batted:!1,bowled:!1})}return s.get(b.id)};(Array.isArray((h=e==null?void 0:e.bt)==null?void 0:h.R)?e.bt.R:[]).forEach(b=>{const g=a(b==null?void 0:b.n),S=l(g);S&&(S.batted=!0,S.matchRuns+=bt(b.r),S.matchBalls+=bt(b.b),S.matchFours+=bt(b.f4),S.matchSixes+=bt(b.f6))}),(Array.isArray((f=e==null?void 0:e.bw)==null?void 0:f.R)?e.bw.R:[]).forEach(b=>{const g=a(b==null?void 0:b.n),S=l(g);S&&(S.bowled=!0,S.matchWkts+=bt(b.w),S.matchBowlBalls+=bt(b.b),S.matchBowlRuns+=bt(b.r))});const p=b=>{const g=String(b||"").match(/(\d+)\s*[\/\-]\s*(\d+)/);return g?{w:Number(g[1])||0,r:Number(g[2])||0}:null},d=[];return s.forEach(b=>{if(!b.batted&&!b.bowled)return;const g=b.prev||{},S=bt(g.matches)+1,w=bt(g.runs)+b.matchRuns,k=bt(g.ballsFaced)+b.matchBalls,A=bt(g.fours)+b.matchFours,$=bt(g.sixes)+b.matchSixes,x=bt(g.wickets)+b.matchWkts,O=bt(g.fifties)+(b.matchRuns>=50&&b.matchRuns<100?1:0),M=bt(g.hundreds)+(b.matchRuns>=100?1:0),T=Math.max(bt(g.highScore),b.matchRuns),B=k>0?Math.round(w/k*1e3)/10:bt(g.strikeRate);let G=String(g.bestBowling||"").trim();if(b.bowled){const U=p(G);(!U||b.matchWkts>U.w||b.matchWkts===U.w&&b.matchBowlRuns<U.r)&&(G=`${b.matchWkts}/${b.matchBowlRuns}`)}let E=bt(g.economy);if(b.bowled&&b.matchBowlBalls>0){const U=Math.round(b.matchBowlRuns/(b.matchBowlBalls/6)*100)/100;E=E>0?Math.round((E+U)/2*100)/100:U}const I=Po(g.last5),Q=b.batted?b.matchWkts>0?`${b.matchRuns}r/${b.matchWkts}w`:String(b.matchRuns):`${b.matchWkts}/${b.matchBowlRuns}`,L=[...I,Q].slice(-5).join(", ");d.push({playerId:b.player.id,playerName:b.player.name,summary:`${b.batted?`${b.matchRuns}(${b.matchBalls})`:""}${b.batted&&b.bowled?" · ":""}${b.bowled?`${b.matchWkts}/${b.matchBowlRuns}`:""}`,payload:{playerId:b.player.id,matches:S,runs:w,ballsFaced:k,highScore:T,fours:A,sixes:$,fifties:O,hundreds:M,wickets:x,runOuts:bt(g.runOuts),strikeRate:B,economy:E,bestBowling:G,last5:L,season:String(g.season||t.season||new Date().getFullYear()),updatedMs:Date.now()}})}),d}const qc=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function vt(t,e=""){return String(t??e).trim()}function it(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function P0(t=""){return String(t||"").replace(qc,"").trim()}function oe(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function bs(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,o=Math.min(5,Number(n[2])||0);return r*6+o}function ys(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function he(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function dr(t){return t==="R"?"O":"R"}function rn(t){return JSON.parse(JSON.stringify(t))}function Ti(t="",e="",n=0,r=0){const o=ys(t,n),a=Math.max(0,Math.floor(Number(r)||0));return{r:o.runs,w:o.wickets,b:bs(e),x:{wd:a,nb:0,b:0,lb:0,p:0}}}function Ri(t){return!t||!t.n?null:{n:vt(t.n),r:it(t.r),b:it(t.b),f4:it(t.f4),f6:it(t.f6),out:vt(t.out,"not out")}}function Li(t){return!t||!t.n?null:{n:vt(t.n),b:it(t.b),m:it(t.m),r:it(t.r),w:it(t.w)}}function x0(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:he(t.k||"R"),w:Math.max(1,it(t.w,1)),b1:vt(t.b1,"Batter 1"),b2:vt(t.b2,"Batter 2"),r:Math.max(0,it(t.r)),b:Math.max(0,it(t.b))}}function C0(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:he(t.k||"R"),o:Math.max(1,it(t.o,1)),b:vt(t.b,"Bowler"),r:Math.max(0,it(t.r)),w:Math.max(0,it(t.w)),m:t.m?1:0,t:Math.max(0,it(t.t)),wt:Math.max(0,it(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function vs(t={},e={}){const n=Math.max(1,Math.min(50,it(e.oversLimit??t.overs,20)||20)),r=vt(t.opponent,"Opponent");let o=vt(e.battingSide);const a=vt(e.tossWinner??t.tossWinner).toUpperCase(),i=vt(e.tossDecision??t.tossDecision).toUpperCase();o||(a==="RDM"&&(i==="BOWL"||i==="BOWLING")||(a==="OPPONENT"||a==="OPP")&&(i==="BAT"||i==="BATTING")?o="OPP":o="RDM");const s=he(o),l=Ti(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=Ti(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),u=it(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,p=it(e.target,u===2?s==="R"?c.r+1:l.r+1:0),d=vt(e.striker,s==="R"?"Rehan Akhtar":`${r} Batter 1`),h=vt(e.nonStriker,s==="R"?"Saif Ali":`${r} Batter 2`),f=vt(e.bowler,s==="R"?`${r} Bowler 1`:"Rehan Akhtar"),b={R:[],O:[]},g={R:[],O:[]};d&&b[s].push({n:d,r:0,b:0,f4:0,f6:0,out:"not out"}),h&&h.toLowerCase()!==d.toLowerCase()&&b[s].push({n:h,r:0,b:0,f4:0,f6:0,out:"not out"});const S=dr(s);return f&&g[S].push({n:f,b:0,m:0,r:0,w:0}),{v:2,inn:u,bat:s==="R"?"RDM":"OPP",ov:n,tgt:p,tw:a==="OPPONENT"?"OPP":a==="RDM"||a==="OPP"?a:"",td:i.startsWith("BOWL")?"BOWL":i.startsWith("BAT")?"BAT":"",str:d,nstr:h,bwl:f,s:{R:l,O:c},pt:{r:0,b:0,b1:d,b2:h},co:[],cor:0,cow:0,rb:[],bt:b,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:vt(e.lastEvent,`Match live · ${s==="R"?"RDM":r} batting`),ts:Date.now()}}function ur(t={}){var r,o,a,i,s,l,c,u,p,d,h,f,b,g,S,w,k,A,$,x,O,M;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(qc);if(!n)return null;try{const T=JSON.parse(n[1]);if(!T||typeof T!="object")return null;const B=vs(t,{innings:T.inn,battingSide:T.bat,oversLimit:T.ov??t.overs,target:T.tgt,tossWinner:T.tw,tossDecision:T.td,striker:T.str,nonStriker:T.nstr,bowler:T.bwl,lastEvent:T.ev}),G=((r=T.s)==null?void 0:r.R)||{},E=((o=T.s)==null?void 0:o.O)||{};return B.s={R:{r:it(G.r,B.s.R.r),w:it(G.w,B.s.R.w),b:it(G.b,B.s.R.b),x:{wd:it((a=G.x)==null?void 0:a.wd),nb:it((i=G.x)==null?void 0:i.nb),b:it((s=G.x)==null?void 0:s.b),lb:it((l=G.x)==null?void 0:l.lb),p:it((c=G.x)==null?void 0:c.p)}},O:{r:it(E.r,B.s.O.r),w:it(E.w,B.s.O.w),b:it(E.b,B.s.O.b),x:{wd:it((u=E.x)==null?void 0:u.wd),nb:it((p=E.x)==null?void 0:p.nb),b:it((d=E.x)==null?void 0:d.b),lb:it((h=E.x)==null?void 0:h.lb),p:it((f=E.x)==null?void 0:f.p)}}},B.pt={r:it((b=T.pt)==null?void 0:b.r),b:it((g=T.pt)==null?void 0:g.b),b1:vt((S=T.pt)==null?void 0:S.b1,B.str),b2:vt((w=T.pt)==null?void 0:w.b2,B.nstr)},B.co=Array.isArray(T.co)?T.co.map(String).slice(-14):[],B.cor=it(T.cor),B.cow=it(T.cow),B.rb=Array.isArray(T.rb)?T.rb.map(String).slice(-30):[],B.bt={R:Array.isArray((k=T.bt)==null?void 0:k.R)?T.bt.R.map(Ri).filter(Boolean).slice(0,12):B.bt.R,O:Array.isArray((A=T.bt)==null?void 0:A.O)?T.bt.O.map(Ri).filter(Boolean).slice(0,12):B.bt.O},B.bw={R:Array.isArray(($=T.bw)==null?void 0:$.R)?T.bw.R.map(Li).filter(Boolean).slice(0,10):B.bw.R,O:Array.isArray((x=T.bw)==null?void 0:x.O)?T.bw.O.map(Li).filter(Boolean).slice(0,10):B.bw.O},B.fw={R:Array.isArray((O=T.fw)==null?void 0:O.R)?T.fw.R.map(String).slice(0,10):[],O:Array.isArray((M=T.fw)==null?void 0:M.O)?T.fw.O.map(String).slice(0,10):[]},B.ph=Array.isArray(T.ph)?T.ph.map(x0).filter(Boolean).slice(0,20):[],B.oh=Array.isArray(T.oh)?T.oh.map(C0).filter(Boolean).slice(0,100):[],B.oc=T.oc?1:0,B.ts=it(T.ts,Date.now()),B}catch{return null}}function Oe(t,e,n){const r=vt(n);if(!r)return null;const o=t.bt[e];let a=o.find(i=>i.n.toLowerCase()===r.toLowerCase());return a?a.out==="retired hurt"&&(a.out="not out"):(a={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},o.length<12&&o.push(a)),a}function xo(t,e,n){const r=vt(n);if(!r)return null;const o=t.bw[e];let a=o.find(i=>i.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,b:0,m:0,r:0,w:0},o.length<10&&o.push(a)),a}function M0(t){const e=rn(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function La(t,e,n,r="RENAME"){var c,u;const o=vt(n);if(!o)return rn(t);const a=rn(t),i=he(a.bat),s=dr(i),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const p=l==="STR"?a.str:a.nstr;if(r==="RENAME"&&p){const d=a.bt[i].find(h=>h.n.toLowerCase()===p.toLowerCase());d&&(d.n=o),(c=a.pt)!=null&&c.b1&&a.pt.b1.toLowerCase()===p.toLowerCase()&&(a.pt.b1=o),(u=a.pt)!=null&&u.b2&&a.pt.b2.toLowerCase()===p.toLowerCase()&&(a.pt.b2=o),(a.ph||[]).forEach(h=>{h.k===i&&h.b1.toLowerCase()===p.toLowerCase()&&(h.b1=o),h.k===i&&h.b2.toLowerCase()===p.toLowerCase()&&(h.b2=o)})}l==="STR"?a.str=o:a.nstr=o,Oe(a,i,o),r!=="RENAME"&&(l==="STR"?a.pt.b1=o:a.pt.b2=o)}else if(l==="BWL"){const p=a.bwl;if(r==="RENAME"&&p){const d=a.bw[s].find(h=>h.n.toLowerCase()===p.toLowerCase());d&&(d.n=o),(a.oh||[]).forEach(h=>{h.k===i&&h.b.toLowerCase()===p.toLowerCase()&&(h.b=o)})}a.bwl=o,xo(a,s,o),a.oc=0}return a.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${o}`,a.ts=Date.now(),a}function E0(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const o=rn(t),a=he(o.bat),i=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",s=i==="STR"?o.str:o.nstr;if(s){const c=o.bt[a].find(u=>u.n.toLowerCase()===s.toLowerCase());c&&(c.out=vt(r,"retired hurt"))}const l=vt(n);return l&&Oe(o,a,l),i==="STR"?(o.str=l,o.pt.b1=l||o.pt.b1):(o.nstr=l,o.pt.b2=l||o.pt.b2),o.ev=`${s||"Batter"} ${r}${l?` · ${l} in`:""}`,o.ts=Date.now(),o}function _0(t,e,n){const r=Math.max(0,it(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Sr(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:o=!1,dismissal:a="b",fielder:i="",outSide:s="STR",nextBatter:l="",bowler:c="",striker:u="",nonStriker:p="",commentary:d=""}={}){const h=rn(t),f=he(h.bat),b=dr(f);u&&(h.str=vt(u)),p&&(h.nstr=vt(p)),c&&(h.bwl=vt(c));const g=h.s[f],S=Oe(h,f,h.str),w=Oe(h,f,h.nstr),k=xo(h,b,h.bwl),A=String(n||"NONE").toUpperCase(),$=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),x=A==="WD",O=A==="NB",M=A==="B",T=A==="LB",B=A==="PEN",G=!x&&!O&&!B;let E=$,I=0,Q=0,L=0,U=0;if(B){const Z=Math.max(1,$||5);E=Z,g.x.p=it(g.x.p)+Z}else if(x)U=1+$,E=U,L=U,g.x.wd+=U;else if(O)U=1,E=1+$,I=r?0:$,Q=1,L=1+(r?0:$),g.x.nb+=1,r&&$>0&&(g.x.b+=$);else if(M){const Z=Math.max(1,$);E=Z,Q=1,g.x.b+=Z}else if(T){const Z=Math.max(1,$);E=Z,Q=1,g.x.lb+=Z}else E=$,I=$,Q=1,L=$;g.r+=E,G&&(g.b+=1),h.pt.r+=E,G&&(h.pt.b+=1),h.pt.b1||(h.pt.b1=h.str),h.pt.b2||(h.pt.b2=h.nstr),S&&(S.r+=I,S.b+=Q,I===4&&(S.f4+=1),I===6&&(S.f6+=1)),k&&(k.r+=L,G&&(k.b+=1));const j=M||T?Math.max(1,$):B?Math.max(1,$||5):$,st=_0(j,A,o);h.co.push(st),h.cor=it(h.cor)+E,o&&(h.cow=it(h.cow)+1),h.oc=0;const C=oe(g.b),v=h.str||"Batter",W=h.nstr||"Batter 2",R=h.bwl||"Bowler",N=vt(i);let X=v;if(o){g.w=Math.min(10,g.w+1);const Z=vt(a,"b").toLowerCase(),et=/run\s*out/i.test(Z),dt=/retire/i.test(Z),V=et&&String(s||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";X=V==="NSTR"?W:v;const D=V==="NSTR"?w:S;k&&!et&&!dt&&(k.w+=1),D&&(dt?D.out="retired out":et?D.out=N?`run out (${N})`:"run out":Z==="c&b"||/c\s*&\s*b/i.test(Z)?D.out=`c & b ${R}`:/caught|^c$/i.test(Z)?D.out=N?`c ${N} b ${R}`:`c sub b ${R}`:/lbw/i.test(Z)?D.out=`lbw b ${R}`:/stump|^st$/i.test(Z)?D.out=N?`st ${N} b ${R}`:`st b ${R}`:/hit/i.test(Z)?D.out=`hit wicket b ${R}`:D.out=`b ${R}`),h.fw[f].push(`${g.r}-${g.w} (${X}, ${C} ov)`),h.ph=h.ph||[],h.ph.push({i:h.inn,k:f,w:g.w,b1:h.pt.b1||v,b2:h.pt.b2||W,r:h.pt.r,b:h.pt.b});const F=vt(l);if(V==="NSTR"?(h.nstr=F,F&&Oe(h,f,F)):(h.str=F,F&&Oe(h,f,F)),$%2===1&&h.str&&h.nstr){const Y=h.str;h.str=h.nstr,h.nstr=Y}h.pt={r:0,b:0,b1:h.str||"Batter 1",b2:h.nstr||"Batter 2"}}else if($%2===1&&h.str&&h.nstr){const Z=h.str;h.str=h.nstr,h.nstr=Z}const rt=d?vt(d):o?`WICKET! ${X} out (${C} ov)`:B?`Penalty +${E} runs`:x?`Wide ball${$>0?` + ${$}`:""} (${U} extra${U>1?"s":""})`:O?`No ball + ${$} run${$===1?"":"s"}`:M?`${j} Bye${j>1?"s":""}`:T?`${j} Leg Bye${j>1?"s":""}`:$===6?`SIX! ${v} hits 6 off ${R}`:$===4?`FOUR! ${v} hits 4 off ${R}`:$===0?`Dot ball · ${R} to ${v}`:`${$} run${$===1?"":"s"} · ${v}`;if(h.rb.push(`${C}|${st}|${v}|${R}|${rt.slice(0,60)}`),h.rb.length>30&&(h.rb=h.rb.slice(-30)),h.ev=`${C} · ${rt}`,G&&g.b>0&&g.b%6===0){const Z=Math.floor(g.b/6),et=h.co.slice(),dt=et.length>=6&&it(h.cor)===0;if(dt&&k&&(k.m+=1),h.oh=h.oh||[],h.oh.push({i:h.inn,k:f,o:Z,b:R,r:it(h.cor),w:it(h.cow),m:dt?1:0,t:g.r,wt:g.w,c:et.slice(0,14)}),h.str&&h.nstr){const V=h.str;h.str=h.nstr,h.nstr=V}h.co=[],h.cor=0,h.cow=0,h.oc=1}return h.ts=Date.now(),h}function T0(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const o=rn(t),a=he(o.bat),i=o.s[a];(o.pt.r>0||o.pt.b>0)&&(o.str||o.nstr)&&(o.ph=o.ph||[],o.ph.push({i:o.inn,k:a,w:i.w+1,b1:o.pt.b1||o.str||"Batter 1",b2:o.pt.b2||o.nstr||"Batter 2",r:o.pt.r,b:o.pt.b})),o.co.length>0&&(o.oh=o.oh||[],o.oh.push({i:o.inn,k:a,o:Math.floor(i.b/6)+1,b:o.bwl||"Bowler",r:it(o.cor),w:it(o.cow),m:0,t:i.r,wt:i.w,c:o.co.slice(0,14)}));const s=dr(a),l=i.r;return o.inn=2,o.bat=s==="R"?"RDM":"OPP",o.tgt=l+1,o.co=[],o.cor=0,o.cow=0,o.oc=0,o.str=vt(e),o.nstr=vt(n),o.bwl=vt(r),o.pt={r:0,b:0,b1:o.str,b2:o.nstr},o.str&&Oe(o,s,o.str),o.nstr&&Oe(o,s,o.nstr),o.bwl&&xo(o,a,o.bwl),o.ev=`2nd Innings started · Target ${o.tgt}`,o.ts=Date.now(),o}function Ss(t){return it(t==null?void 0:t.wd)+it(t==null?void 0:t.nb)+it(t==null?void 0:t.b)+it(t==null?void 0:t.lb)+it(t==null?void 0:t.p)}function R0(t,e="Opponent"){const n=[],r=(o,a)=>{const i=t.bt[o]||[],s=t.s[o];if(!(i.length>0||s.r>0||s.b>0))return;const c=he(t.bat),u=i.map(h=>{const f=h.b>0?(h.r/h.b*100).toFixed(1):"0.0",b=c===o&&t.str&&h.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${h.n}${b} — ${h.r} (${h.b}b, ${h.f4}×4, ${h.f6}×6, SR ${f}) [${h.out}]`}),p=Ss(s.x),d=s.x.p?`, Pen ${s.x.p}`:"";u.push(`Extras: ${p} (Wd ${s.x.wd}, Nb ${s.x.nb}, B ${s.x.b}, Lb ${s.x.lb}${d})`),n.push(`[${a} BATTING]
${u.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function L0(t,e="Opponent"){const n=[],r=(o,a)=>{const i=t.bw[o]||[];if(!i.length)return;const s=i.map(l=>{const c=oe(l.b),u=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${u})`});n.push(`[${a} BOWLING]
${s.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function N0(t,e="Opponent"){var r,o;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(o=t.fw.O)!=null&&o.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function B0(t){var a,i,s;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=rn(t);let o=JSON.stringify(r);for(;n.length+o.length+18>3820&&r.rb.length>6;)r.rb.shift(),o=JSON.stringify(r);if(n.length+o.length+18>3820&&((a=r.oh)==null?void 0:a.length)>12){for(let l=0;l<r.oh.length-8;l++)(s=(i=r.oh[l])==null?void 0:i.c)!=null&&s.length&&(r.oh[l].c=[]);o=JSON.stringify(r)}return n.length+o.length+18>3850&&(r.rb=r.rb.slice(-4),o=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${o}]]`.slice(0,3980)}function Na(t={},e,{complete:n=!1,result:r="",margin:o="",potm:a=""}={}){const i=vt(t.opponent,"Opponent"),s=e.s.R,l=e.s.O,c=Ss(s.x),u=Ss(l.x),p={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${s.r}/${s.w}`,ourOvers:oe(s.b),ourWickets:s.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:oe(l.b),oppWickets:l.w,oppExtras:u,batting:R0(e,i),bowling:L0(e,i),fow:N0(e,i),partnerships:B0(e),updatedMs:Date.now()};if(e.tw&&(p.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(p.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let d=vt(r),h=vt(o);d||(s.r>l.r?(d="RDM WON",h||(h=he(e.bat)==="R"?`by ${Math.max(1,10-s.w)} wicket${10-s.w===1?"":"s"}`:`by ${s.r-l.r} run${s.r-l.r===1?"":"s"}`)):l.r>s.r?(d="RDM LOST",h||(h=he(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-s.r} run${l.r-s.r===1?"":"s"}`)):d="TIE"),p.result=d,h&&(p.margin=h),a!==void 0&&(p.potm=vt(a))}return p}function Pn(t={}){var Z,et,dt,V,D,F;const e=vt(t.opponent,"Opponent"),n=ur(t),r=Math.max(1,it((n==null?void 0:n.ov)??t.overs,20)||20),o=r*6,a=ys(t.ourScore,t.ourWickets),i=ys(t.oppScore,t.oppWickets),s=n?n.s.R:{r:a.runs,w:a.wickets,b:bs(t.ourOvers),x:{wd:it(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:i.runs,w:i.wickets,b:bs(t.oppOvers),x:{wd:it(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?he(n.bat):s.b>0&&l.b===0?"R":l.b>0&&s.b===0?"O":"R",u=c==="R"?s:l,p=c==="R"?l:s,d=(n==null?void 0:n.inn)||(s.b>0&&l.b>0?2:1),h=(n==null?void 0:n.tgt)||(d===2&&p.r>0?p.r+1:0),f=c==="R"?"RDM":e,b=c==="R"?e:"RDM",g=u.b>0?u.r/(u.b/6):0,S=Math.max(0,o-u.b),w=Math.max(0,10-u.w);let k=0,A=0,$="",x="",O="neutral",M=50,T=u.b>0?Math.round(g*r):r*8;T=Math.max(u.r,T);const B=o>0?u.b/o:0,G=B<=.3?"Powerplay":B<=.75?"Middle Overs":"Death Overs";if(d===2&&h>0)if(k=Math.max(0,h-u.r),A=S>0?k/(S/6):k>0?99.99:0,k===0)$=`${f} reached the target of ${h}!`,x=`${f} Winning Target Achieved`,O=c==="R"?"win":"loss",M=c==="R"?98:2;else if(S===0||w===0)$=`${b} defend ${h-1} · Short by ${k} run${k===1?"":"s"}`,x=`${b} Ahead at Close`,O=c==="R"?"loss":"win",M=c==="R"?5:95;else{$=`${f} need ${k} run${k===1?"":"s"} from ${S} ball${S===1?"":"s"} · RRR ${A.toFixed(2)}`;const Y=(g||A)-A,nt=(w-5)*4.5,ct=Math.max(6,Math.min(94,Math.round(50+Y*9+nt)));M=c==="R"?ct:100-ct,A<=6.5&&w>=5?(x=`${f} in Control · Easy Chase`,O=c==="R"?"win":"loss"):Y>=.75&&w>=4?(x=`${f} Ahead of Required Rate`,O=c==="R"?"win":"loss"):A>12||w<=2?(x=`${b} on Top · Steep Ask (${A.toFixed(2)} RPO)`,O=c==="R"?"loss":"win"):(x=`Tight Finish · ${A.toFixed(2)} RPO Required`,O="neutral")}else{$=`${f} ${u.r}/${u.w} (${oe(u.b)} / ${r} ov) · Proj ${T}`;const nt=(g||0)-7.5,ct=Math.max(15,Math.min(85,Math.round(50+nt*5+(w-6)*3)));M=c==="R"?ct:100-ct,g>=9&&w>=5?(x=`${G} Acceleration · Projected ${T}`,O=c==="R"?"win":"loss"):u.w>=5&&B<.6?(x=`Rebuilding Under Pressure · ${w} wkts left`,O=c==="R"?"loss":"win"):(x=`${G} · Current Rate ${g.toFixed(2)} RPO`,O="neutral")}const E=((n==null?void 0:n.rb)||[]).map(Y=>{const nt=String(Y).split("|");return{over:nt[0]||"",code:nt[1]||"",batter:nt[2]||"",bowler:nt[3]||"",text:nt[4]||""}}),I=Y=>{const ct=String(Y||"").toLowerCase().match(/(\d+)/);return ct?Number(ct[1]):0},Q=E.slice(-6),L=E.slice(-12),U=Q.reduce((Y,nt)=>Y+I(nt.code),0),j=L.reduce((Y,nt)=>Y+I(nt.code),0),st=Q.filter(Y=>Y.code.startsWith("W")).length,C=((et=(Z=n==null?void 0:n.bt)==null?void 0:Z[c])==null?void 0:et.find(Y=>Y.n.toLowerCase()===(n.str||"").toLowerCase()))||null,v=((V=(dt=n==null?void 0:n.bt)==null?void 0:dt[c])==null?void 0:V.find(Y=>Y.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,W=dr(c),R=((F=(D=n==null?void 0:n.bw)==null?void 0:D[W])==null?void 0:F.find(Y=>Y.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,N=(n==null?void 0:n.oh)||[],X=N.length?N[N.length-1]:null,rt=!!(n&&n.oc&&u.b>0&&u.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:o,innings:d,batKey:c,battingTeam:f,bowlingTeam:b,rSide:s,oSide:l,ourDisplay:`${s.r}/${s.w} (${oe(s.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${oe(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:A,rrrText:A>0?A.toFixed(2):"—",target:h,runsNeeded:k,ballsRemaining:S,wicketsInHand:w,projectedScore:T,phase:G,equation:$,verdict:x,tone:O,rdmMomentumPct:M,oppMomentumPct:100-M,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:rt,lastCompletedOver:X,overHistory:N,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:E,last6Runs:U,last6Wkts:st,last12Runs:j,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:C,nonStrikerRow:v,bowlerRow:R,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function D0(t,e="Opponent"){var U;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,o=(t==null?void 0:t.batKey)||"R",a=o==="R"?t.rSide:t.oSide,i=n.map(j=>({...j}));r&&((U=r.co)!=null&&U.length)&&i.push({i:r.inn,k:o,o:Math.floor(a.b/6)+1,b:r.bwl||"Bowler",r:it(r.cor),w:it(r.cow),m:0,t:a.r,wt:a.w,c:r.co});const s=i.filter(j=>j.k==="R").sort((j,st)=>j.o-st.o),l=i.filter(j=>j.k==="O").sort((j,st)=>j.o-st.o);if(!s.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&s.length?o==="O"?l:s:s.length?s:l,u=c===s?"RDM":e,p=Math.max(12,...c.map(j=>j.r)),d=520,h=158,f=28,b=24,g=16,S=d-f-12,w=h-b-g,k=Math.max(12,Math.min(34,S/Math.max(1,c.length))),A=Math.max(3,Math.min(8,k*.22)),$=Math.max(8,k-A),x=c.map((j,st)=>{const C=f+st*k+A*.5,v=Math.max(2,j.r/p*w),W=g+w-v,R=j.w>0?"#dc2626":c===s?"#1D4ED8":"#0f766e",N=j.w>0?`<circle cx="${(C+$/2).toFixed(1)}" cy="${Math.max(7,W-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(C+$/2).toFixed(1)}" y="${Math.max(10,W-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${j.w}</text>`:"";return`
      <rect x="${C.toFixed(1)}" y="${W.toFixed(1)}" width="${$.toFixed(1)}" height="${v.toFixed(1)}" rx="3" fill="${R}" opacity="0.9"></rect>
      <text x="${(C+$/2).toFixed(1)}" y="${(g+w+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${j.o}</text>
      ${N}
    `}).join(""),O=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${u})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${d} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${f}" y1="${g}" x2="${f}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${f}" y1="${g+w}" x2="${d-8}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${f-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${p}</text>
        <text x="${f-4}" y="${g+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(p/2)}</text>
        <text x="${f-4}" y="${g+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${x}
      </svg>
    </div>
  `,M=Math.max(1,...s.map(j=>j.o),...l.map(j=>j.o)),T=Math.max(20,...s.map(j=>j.t),...l.map(j=>j.t)),B=j=>{if(!j.length)return"";const st=[[f,g+w]];return j.forEach(C=>{const v=f+C.o/M*(S-8),W=g+w-C.t/T*w;st.push([v,W])}),st.map(C=>`${C[0].toFixed(1)},${C[1].toFixed(1)}`).join(" ")},G=B(s),E=B(l),I=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${s.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${d} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${f}" y1="${g}" x2="${f}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${f}" y1="${g+w}" x2="${d-8}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${f-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${T}</text>
        <text x="${f-4}" y="${g+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(T/2)}</text>
        <text x="${f-4}" y="${g+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${G?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${G}"/>`:""}
        ${E?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${G?"5 3":""}" points="${E}"/>`:""}
      </svg>
    </div>
  `,L=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...i].reverse().map(j=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${j.k==="R"?"RDM":e} · Ov ${j.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${j.b||"Bowler"} · ${j.r}r, ${j.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(j.c||[]).map(st=>`<span class="ballChip ${st.startsWith("W")?"is-wicket":st==="4"?"is-four":st==="6"?"is-six":/wd|nb|b|lb|pen/i.test(st)?"is-extra":""}">${st}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${j.t}/${j.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${O}${I}${L}`}function I0(t={},e=null){const n=e||Pn(t),r=vt(t.opponent,"Opponent"),o=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],a=(s,l)=>{if(!(s!=null&&s.length))return;const c=[...s].sort((u,p)=>p.r-u.r).slice(0,3);o.push(`*${l} Top Bat:* `+c.map(u=>`${u.n} ${u.r}(${u.b})`).join(" · "))},i=(s,l)=>{if(!(s!=null&&s.length))return;const c=[...s].sort((u,p)=>p.w-u.w||u.r-p.r).slice(0,3);o.push(`*${l} Top Bowl:* `+c.map(u=>`${u.n} ${u.w}/${u.r} (${oe(u.b)})`).join(" · "))};return a(n.batters.R,"RDM"),i(n.bowlers.O,r),a(n.batters.O,r),i(n.bowlers.R,"RDM"),o.filter(Boolean).join(`
`)}const P={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",recordsSeason:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"xi",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:F0(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,biometricAvailable:!1,lastBackPressAt:0},ht=[];function Co(){return{screen:P.screen,publicTab:P.publicTab,matchesSubTab:P.matchesSubTab,detailPlayerId:P.detailPlayerId,morePage:P.morePage,adminTab:P.adminTab,playerAuthSelectedId:P.playerAuthSelectedId}}function O0(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function ae(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&P.portalPlayerId?`#portal-${P.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function Kr(t){let e=t.screen,n=t.publicTab||"home",r=t.morePage||"news";e==="public"&&n==="more"&&(n="xi"),e==="subpage"&&r==="xi"&&(e="public",n="xi"),P.screen=e,P.publicTab=n,P.matchesSubTab=t.matchesSubTab||"fixtures",P.detailPlayerId=t.detailPlayerId||null,P.morePage=r,P.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(P.playerAuthSelectedId=t.playerAuthSelectedId),P.drawerOpen=!1,tt(),window.scrollTo({top:0,behavior:"auto"})}function kt(t,{push:e=!0,replace:n=!1}={}){var i,s,l;if(t.publicTab==="more"&&(t={...t,publicTab:"xi"}),t.screen==="subpage"&&t.morePage==="xi"&&(t={screen:"public",publicTab:"xi"}),t.screen==="admin"&&(Dt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const c=t.portalPlayerId||P.portalPlayerId||Me();!c||!Qe(c)?t={screen:"playerAuth",playerAuthSelectedId:c||P.playerAuthSelectedId||"RDM001"}:(P.portalMode="player",P.portalPlayerId=c)}t.screen,t.screen;const r={...Co(),...t},o=ht[ht.length-1],a=()=>({...r,screen:"public",publicTab:"home",detailPlayerId:null});if(!O0(o,r)){if(r.screen==="public")if((r.publicTab||"home")==="home"){const u=!!((i=window.history.state)!=null&&i.rdmPushed&&((s=window.history.state)==null?void 0:s.rdmIdx)===1);ht.length=0,ht.push(r);try{u?window.history.back():window.history.replaceState({rdmIdx:0,rdmPushed:!1},"",ae(r))}catch{}}else{const u=ht.length===1&&(o==null?void 0:o.screen)==="public"&&((o==null?void 0:o.publicTab)||"home")==="home";ht.length=0,ht.push(a(),r);try{u&&!n&&e?window.history.pushState({rdmIdx:1,rdmPushed:!0},"",ae(r)):window.history.replaceState({rdmIdx:1,rdmPushed:!!((l=window.history.state)!=null&&l.rdmPushed)},"",ae(r))}catch{}}else if(r.screen==="admin"&&(o==null?void 0:o.screen)==="admin"){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(r))}catch{}}else if(n&&ht.length>0){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(r))}catch{}}else if(r.screen==="subpage"&&(o==null?void 0:o.screen)==="subpage"){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(r))}catch{}}else if(e||ht.length===0){ht.push(r),ht.length>4&&ht.splice(1,ht.length-4);try{window.history.pushState({rdmIdx:ht.length-1},"",ae(r))}catch{}}}Kr(r)}function be(t){P.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",P.drawerOpen),e.setAttribute("aria-hidden",P.drawerOpen?"false":"true")}else tt()}function Hc(){if(De())return ul(),!0;if(P.drawerOpen)return be(!1),!0;if(ht.length>1){ht.pop();const e=ht[ht.length-1];try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(e))}catch{}return Kr(e),!0}const t=ht[0]||Co();if(t.screen!=="public"||(t.publicTab||"home")!=="home"){const e={...t,screen:"public",publicTab:"home",detailPlayerId:null};ht.length=0,ht.push(e);try{window.history.replaceState({rdmIdx:0},"",ae(e))}catch{}return Kr(e),!0}return!1}function F0(){try{const t=localStorage.getItem("rdm-app-theme")||"royal",e=As(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"royal"}}function U0(t){return Ps(t).label}function On(t){var n;const e=As(t);P.theme=e,document.documentElement.setAttribute("data-theme",e),document.documentElement.classList.toggle("dark",!!((n=Ps(e))!=null&&n.dark));try{localStorage.setItem("rdm-app-theme",e)}catch{}ji(e),tt()}function Mt(){return y.brandLogo||J.logoPath}function Yr(){return te(y.apkDownloadUrl)||J.apkDownloadUrl}function q0(){return te(y.apkReleasesUrl)||J.apkReleasesUrl}function Pr(){return String(y.nativeVersionName||y.appVersion||Ct.versionName||J.appVersion||"1.3.1").replace(/^v/i,"")}function an(t){const e=or(t,Mt()),n=e===Mt()||e===J.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Yt(t){return{home:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M3 10.6 12 3l9 7.6v8.9a2 2 0 0 1-2 2h-4.5v-6.2a1.5 1.5 0 0 0-1.5-1.5h-2a1.5 1.5 0 0 0-1.5 1.5v6.2H5a2 2 0 0 1-2-2v-8.9Z" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',squad:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0 1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z" fill="currentColor"/><circle cx="16.6" cy="9" r="2.6" fill="currentColor" fill-opacity="0.72"/><path d="M15.6 13.7a4.6 4.6 0 0 1 5.9 4.4v.9a1 1 0 0 1-1 1h-4.8a6.8 6.8 0 0 0-.1-6.3Z" fill="currentColor" fill-opacity="0.72"/></svg>',matches:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M3 9.5h18" stroke="currentColor" stroke-width="1.9"/><rect x="7" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><rect x="14.8" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><circle cx="9" cy="14" r="1.4" fill="currentColor"/><circle cx="15" cy="14" r="1.4" fill="currentColor"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><circle cx="8.5" cy="9.2" r="1.8" fill="currentColor"/><path d="M4.5 18.5 9.8 13a1.2 1.2 0 0 1 1.7 0l2.2 2.2 1.9-1.9a1.2 1.2 0 0 1 1.7 0l2.8 3.2v1.3a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2v-.3Z" fill="currentColor"/></svg>',records:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3.5" y="12" width="4.2" height="8.5" rx="1.4" fill="currentColor" fill-opacity="0.78"/><rect x="9.9" y="5" width="4.2" height="15.5" rx="1.4" fill="currentColor"/><rect x="16.3" y="9" width="4.2" height="11.5" rx="1.4" fill="currentColor" fill-opacity="0.88"/></svg>',xi:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="4" width="16" height="17" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><rect x="8.5" y="2.2" width="7" height="3.6" rx="1.2" fill="currentColor"/><path d="m8.2 13 2.6 2.6 5.2-5.4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'}[t]||""}function xn(t){return{home:Yt("home"),squad:Yt("squad"),matches:Yt("matches"),gallery:Yt("gallery"),xi:Yt("xi"),records:Yt("records"),squadstats:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="14" x2="21" y2="14"/><line x1="9" y1="9" x2="9" y2="20"/></svg>',playerrecords:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',teamrecords:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',partnerships:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0M10.5 19a5.5 5.5 0 0 1 11 0"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M8.4 13.7 7 21.2a.8.8 0 0 0 1.2.8L12 19.7l3.8 2.3a.8.8 0 0 0 1.2-.8l-1.4-7.5a7.2 7.2 0 0 1-7.2 0Z" fill="currentColor" fill-opacity="0.72"/><circle cx="12" cy="9" r="2.3" fill="rgba(255,255,255,0.42)"/></svg>',honours:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M7 3h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-3.3 3.94A5.5 5.5 0 0 1 13 15.9V18h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a5.5 5.5 0 0 1-4.7-3.96A4 4 0 0 1 3 8V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1a2 2 0 0 0 1.4 1.9A5.6 5.6 0 0 1 7 7Zm10 0a5.6 5.6 0 0 1 .6 2.9A2 2 0 0 0 19 8V7h-2Z" fill="currentColor"/></svg>',news:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M4 21h15a2.5 2.5 0 0 0 2.5-2.5V5.5A2 2 0 0 0 19.5 3.5H8A2 2 0 0 0 6 5.5v13a2.5 2.5 0 0 1-2.5 2.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8"/><rect x="9.5" y="7" width="8.5" height="3.2" rx="1" fill="currentColor"/><path d="M9.5 13h8.5M9.5 16.5h5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',updates:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 2.4 14.3 8.2 20 10.5l-5.7 2.3L12 18.6l-2.3-5.8L4 10.5l5.7-2.3L12 2.4Z" fill="currentColor"/><path d="M18.6 15.2 19.5 17.6 22 18.5l-2.5.9-.9 2.4-.9-2.4-2.5-.9 2.5-.9.9-2.4Z" fill="currentColor" fill-opacity="0.72"/></svg>',socials:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="8.8" cy="11.5" r="1.2" fill="currentColor"/><circle cx="12.2" cy="11.5" r="1.2" fill="currentColor"/><circle cx="15.6" cy="11.5" r="1.2" fill="currentColor"/></svg>',about:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.3" fill="currentColor"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 3a6 6 0 0 0-6 6v4l-2 2.5h16L18 13V9a6 6 0 0 0-6-6Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.6 18.8a2.5 2.5 0 0 0 4.8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',download:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="6" y="2.5" width="12" height="19" rx="2.8" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M12 7v6.5m0 0-2.6-2.5m2.6 2.5 2.6-2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="17.8" r="1.2" fill="currentColor"/></svg>',calc:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="2.5" width="16" height="19" rx="3" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><rect x="7.5" y="5.8" width="9" height="3.2" rx="1" fill="currentColor"/><circle cx="9" cy="13" r="1.15" fill="currentColor"/><circle cx="12" cy="13" r="1.15" fill="currentColor"/><circle cx="15" cy="13" r="1.15" fill="currentColor"/><circle cx="9" cy="17" r="1.15" fill="currentColor"/><circle cx="12" cy="17" r="1.15" fill="currentColor"/><circle cx="15" cy="17" r="1.15" fill="currentColor"/></svg>',poster:Yt("gallery"),posters:Yt("gallery"),commentary:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',calendar:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',leaderboards:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',points:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',h2h:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',availability:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',bestmatch:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',mvp:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',compare:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',breakdowns:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',challenge:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M13 2 3.5 13.5h7L9.8 22l10.7-12h-7L13 2Z" fill="currentColor"/></svg>'}[t]||""}function _e({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const o=[["home","Home"],["squad","Squad"],["matches","Matches"],["records","Records"],["gallery","Gallery"]],a=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,s=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${Al()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,l='<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>',c='<button type="button" class="topThemeBtn" id="btnOpenSpotlight" aria-label="Search RDM"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>',u=r?`${s}${c}${r}`:`${s}${l}${c}`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${a}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${m(Mt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <span class="topBrandText">${m(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${o.map(([p,d])=>`
              <button type="button" class="topNavLink ${P.screen==="public"&&P.publicTab===p?"active":""}" data-public-tab="${p}">${d}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${u?`<div class="topBarActions">${u}</div>`:""}
      </div>
    </header>
  `}function H0(){const t=[{label:"Matchday",items:[["xi","Playing XI"],["availability","Player Availability"],["commentary","Live Commentary"],["calendar","Match Calendar"],["posters","Poster Studio"]]},{label:"Stats & Records",items:[["squadstats","Squad Career Stats"],["points","Points Table"],["bestmatch","Best Match"],["mvp","All-Time MVP"],["compare","Player Compare"],["playerrecords","Player Records"],["teamrecords","Team Records"],["partnerships","Partnerships"]]},{label:"Competitions & Team",items:[["tournaments","Tournaments"],["h2h","Head-to-Head"],["honours","Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["download","Get App"]]}],e=al(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${m(_(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Dt()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${P.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${P.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${m(Mt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          ${t.map(o=>`
            <div class="drawerGroup">
              <div class="drawerGroupLabel">${m(o.label)}</div>
              ${o.items.map(([a,i])=>`
                <button type="button" class="drawerNavBtn ${P.screen==="subpage"&&P.morePage===a?"active":""}" data-open-subpage="${a}">
                  <span class="drawerNavLeft">
                    <span class="drawerNavIcon" aria-hidden="true">${xn(a)}</span>
                    <span>${i}</span>
                  </span>
                  <span aria-hidden="true">›</span>
                </button>
              `).join("")}
            </div>
          `).join("")}
          ${ip()}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${m(U0(P.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Xr(){const t=al();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${m(Mt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
          <div>
            <strong>${m(_(J.orgName))}</strong>
            <span>${m(J.location)} · Est. ${m(J.founded)}</span>
          </div>
        </div>
        <div class="webFooterLinks">
          <button type="button" class="webFooterLink" data-public-tab="home">Home</button>
          <button type="button" class="webFooterLink" data-public-tab="squad">Squad</button>
          <button type="button" class="webFooterLink" data-public-tab="matches">Matches</button>
          <button type="button" class="webFooterLink" data-public-tab="records">Records</button>
          <button type="button" class="webFooterLink" data-public-tab="gallery">Gallery</button>
          <button type="button" class="webFooterLink" data-open-subpage="xi">Playing XI</button>
          <button type="button" class="webFooterLink" data-open-subpage="squadstats">Career Stats</button>
          <button type="button" class="webFooterLink" data-open-subpage="honours">Honours</button>
          <button type="button" class="webFooterLink" data-open-subpage="download">Get App</button>
          <button type="button" class="webFooterLink" data-ext-url="${m(J.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function Wc(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${m(Mt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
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
  `}function W0(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["records","Records"],["gallery","Gallery"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${P.screen==="public"&&P.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${P.screen==="public"&&P.publicTab===e?"page":"false"}">
            <span class="navIconPill">${Yt(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function j0(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(_).join(" · "),o=[n.result,n.margin].filter(Boolean).map(_).join(" · ")||_(n.note||"Completed Match"),a=n.potm?Oc(n.potm,y.players):null,i=_(a?a.name:n.potm||""),s=rr((a==null?void 0:a.image)||"",Mt()),l=n.potm?`
    <div class="spotlightPotmRow${a?" is-clickable":""}"${a?` role="button" tabindex="0" data-open-player="${m(a.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${s.isCrest?"is-crest":"is-photo"}" src="${m(s.src)}" alt="${m(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        ${nr(1,`Player of the Match: ${i}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${Ao("Player of the Match")}
        <strong>${m(i)}</strong>
        ${a!=null&&a.role?`<small>${m(_(a.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${m(t.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${m(_(n.opponent||"Opponent"))}</h3>
        </div>
      </div>
      ${r?`<p class="spotlightMeta num">${m(r)}</p>`:""}
      ${l}
      ${n.ourScore||n.oppScore?`
        <div class="spotlightScoreStrip">
          <div class="spotlightScoreCell">
            <span>RDM Score</span>
            <strong class="num">${m(n.ourScore||"—")}${n.ourOvers?` (${m(n.ourOvers)} ov)`:""}</strong>
          </div>
          <div class="spotlightScoreCell">
            <span>${m(_(n.opponent||"Opponent"))}</span>
            <strong class="num">${m(n.oppScore||"—")}${n.oppOvers?` (${m(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${m(o)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function V0(){const t=Ic(y.matches),n=Xe(y.players,y.stats,y.matches,y.achievements).bestPlayer;let r="";if(n){const o=rr(n.p.image,Mt()),a=n.potmCount>0?nr(n.potmCount,`${n.potmCount}× Player of the Match`):"",i=n.potmCount>0?Ao(`${n.potmCount}× Player of the Match`):"",s=ie[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${m(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${m(o.src)}" alt="${m(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${a}
          </div>
          <div class="mvpIdentity">
            <small class="num">${m(n.p.id)} · ${m(s)} · ${m(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${m(_(n.p.name))}</h3>
            <b>${m(_(n.p.role))}</b>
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
          <button type="button" class="btnSecondary btnSm" data-open-player="${m(n.p.id)}">View Profile</button>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${m(n.p.id)}">Compare Players</button>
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
      </div>
      <div id="homePerformanceHighlights" class="homeHighlightsGrid">
        ${j0(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function G0(){const t=y.matches.find(d=>Zt(d)==="LIVE"),e=t||y.matches.find(d=>Zt(d)==="UPCOMING"),n=y.matches.find(d=>Zt(d)==="COMPLETED"),r=t||e||n,o=y.updates.find(d=>d.pinned)||y.updates[0],a=y.news.find(d=>d.pinned)||y.news[0],i=o||a,s=y.players.find(d=>d.id==="RDM001")||y.players[0],l=y.players.find(d=>d.id==="RDM003"),c=y.players.find(d=>d.id==="RDM006"),u=[s,l,c].filter(Boolean),p=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${m(r.date||"Scheduled")}${r.time?" · "+m(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${m(_(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${m(_(r.venueName||r.venue||J.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${y.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${m(_(J.motto))}</div>
      <div class="heroTicketBottom">
        <span>${m(J.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${y.loadError?`<div class="infoBanner"><span>${m(y.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${m(J.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${m(Mt())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${m(J.founded)}</span>
              <h1 class="heroDisplayTitle">${m(_(J.orgName))}</h1>
              <p>${m(J.locationLabel)} · Limited Overs &amp; T20</p>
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
          <span class="kpiIconBox" aria-hidden="true">${Yt("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${xn("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Yt("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Yt("gallery")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.gallery.length}</strong>
          <span class="kpiLabel">Gallery Photos</span>
        </div>
      </button>
    </section>

    <div class="homeSplitGrid">
      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:10px;">
            <div>
              <span class="sectionKicker">${t?'<span class="liveTagInline"><span class="liveStreamDot"></span>Live Match</span>':"Match Centre"}</span>
              <h2 class="sectionTitle">${t?"Live Match &amp; Strategy":e?"Upcoming Fixture":n?"Recent Match":"Match Schedule"}</h2>
            </div>
          </div>
          ${e||n?jc(e||n):'<p class="sectionSub" style="margin-top:4px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:10px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${i?m(_(i.title||"Team Update")):"Team Announcements"}</h2>
            </div>
          </div>
          ${i?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${m(_(i.text||""))}</p>
            ${i.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${m(i.date)}</p>`:""}
          `:'<p class="sectionSub" style="margin-top:4px;">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        <div class="apkCardBottomAction">
          ${o!=null&&o.url&&te(o.url)?`<button type="button" class="btnSecondary btnSm" data-ext-url="${m(te(o.url))}">Open Link</button>`:""}
          <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
        </div>
      </article>
    </div>

    <section>
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Team Leadership</span>
          <h2 class="sectionTitle">Leading the Dominators</h2>
        </div>
      </div>
      <div class="leaderRow">
        ${u.map(d=>{const h=an(d.image),f=ie[d.id]||d.id;return`
            <button type="button" class="leaderCard" data-open-player="${m(d.id)}">
              <div class="leaderCardTop">
                <img class="${h.cls}" src="${m(h.src)}" alt="${m(d.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
                <span class="metaCode">${m(d.jersey?"#"+d.jersey:f)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${m(_(d.role))}</div>
                <div class="leaderCardTitle">${m(_(d.name))}</div>
                ${d.detail?`<div class="leaderCardSub">${m(_(d.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
      <div class="apkCardBottomAction">
        <button type="button" class="btnGhost btnSm" data-public-tab="squad">Full Squad ›</button>
      </div>
    </section>

    ${V0()}
    ${z0()}
  `}function z0(){var t,e,n,r;try{const o=Array.isArray(y.players)?y.players:[],a=Array.isArray(y.matches)?y.matches:[],i=Array.isArray(y.honours)?y.honours:[],s=Xe(o,y.stats||[],a,y.achievements||[]),l=Array.isArray(s==null?void 0:s.ranked)?s.ranked:[],c=$o(a)||{},u={BATSMAN:0,ALLROUNDER:0,BOWLER:0,LEADERS:0};o.forEach(R=>{const N=String((R==null?void 0:R.role)||"").toUpperCase();(N.includes("CAPTAIN")||N.includes("KEEPER")||N.includes("WK"))&&u.LEADERS++,N.includes("ALL-ROUNDER")||N.includes("ALL ROUNDER")?u.ALLROUNDER++:N.includes("BOWLER")?u.BOWLER++:(N.includes("BATSMAN")||N.includes("BATTER"))&&u.BATSMAN++});const p=Math.max(1,o.length||17),d=Number(c.played||0),h=Number(c.wins||0),f=Number(c.losses||0),b=typeof c.winPctNum=="number"&&Number.isFinite(c.winPctNum)?c.winPctNum:0,g=d>0&&typeof c.winPctText=="string"&&c.winPctText!=="—"?c.winPctText:"—",S=Array.isArray(c.recentForm)?c.recentForm.slice(0,5):[],w=2*Math.PI*30,k=d>0?Math.max(0,Math.min(1,b/100)):.72,A=w*(1-k),$=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.runs)||0)},x=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.highScore)||0)},O=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.wickets)||0)},M=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.matches)||0)},T=R=>Number((R==null?void 0:R.mvpPoints)||0),B=[...l].sort((R,N)=>$(N)-$(R)||x(N)-x(R)||T(N)-T(R)),G=[...l].sort((R,N)=>O(N)-O(R)||M(N)-M(R)||T(N)-T(R)),E=B[0]||null,I=G.find(R=>{var N,X;return((N=R==null?void 0:R.p)==null?void 0:N.id)!==((X=E==null?void 0:E.p)==null?void 0:X.id)&&O(R)>0})||G[0]||null,Q=(s==null?void 0:s.bestPlayer)||l[0]||null,L=l.reduce((R,N)=>R+$(N),0),U=l.reduce((R,N)=>R+O(N),0),j=[{year:"2024",title:"MPL Champions",img:"assets/trophy-2024.png"},{year:"2025",title:"Defending Winners",img:"assets/trophy-2025.png"},{year:"2026",title:"Season Honours",img:"assets/trophy-2026.png"}];i.slice(0,3).forEach((R,N)=>{!j[N]||!R||(R.year&&(j[N].year=String(R.year)),R.title&&(j[N].title=String(R.title)))});const st=(R,N,X,rt,Z,et)=>{if(!(Z!=null&&Z.p))return"";const dt=an(Z.p.image);return`
        <button type="button" class="apkSpotCard ${et}" data-open-player="${m(Z.p.id)}">
          <div class="apkSpotTop">
            <span class="apkSpotLabel">${m(R)}</span>
            <span class="apkSpotCode num">${m(Z.p.id||"")}</span>
          </div>
          <div class="apkSpotRow">
            <img class="apkSpotAvatar ${dt.cls}" src="${m(dt.src)}" alt="${m(Z.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <div class="apkSpotMeta">
              <strong>${m(_(Z.p.name))}</strong>
              <span>${m(rt)}</span>
            </div>
            <div class="apkSpotStat">
              <b class="num">${m(N)}</b>
              <small>${m(X)}</small>
            </div>
          </div>
        </button>
      `},C=E?`${_(((t=E.p)==null?void 0:t.role)||"Batter")}${x(E)>0?` · HS ${x(E)}`:""}`:"Batter",v=I?`${_(((e=I.p)==null?void 0:e.role)||"Bowler")}${(n=I.s)!=null&&n.bestBowling?` · Best ${I.s.bestBowling}`:""}`:"Bowler",W=Q?`${_(((r=Q.p)==null?void 0:r.role)||"All-Rounder")}${Q.potmCount>0?` · ${Q.potmCount}× POTM`:""}`:"Core Impact";return`
      <section class="apkProSection" aria-label="Quick Matchday Access">
        <div class="apkQuickGrid">
          <button type="button" class="apkQuickTile" data-public-tab="matches">
            <span class="apkQuickIcon" aria-hidden="true">${Yt("matches")}</span>
            <span class="apkQuickKicker">Center</span>
            <strong>Matches</strong>
            <small class="num">${a.length} Logged</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="xi">
            <span class="apkQuickIcon" aria-hidden="true">${Yt("xi")}</span>
            <span class="apkQuickKicker">Lineup</span>
            <strong>Playing XI</strong>
            <small>Matchday Squad</small>
          </button>
          <button type="button" class="apkQuickTile" data-public-tab="records">
            <span class="apkQuickIcon" aria-hidden="true">${xn("records")}</span>
            <span class="apkQuickKicker">Leaders</span>
            <strong>Records</strong>
            <small>Season Leaders</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="honours">
            <span class="apkQuickIcon" aria-hidden="true">${xn("honours")}</span>
            <span class="apkQuickKicker">Legacy</span>
            <strong>Honours</strong>
            <small class="num">${Math.max(3,i.length)} Trophies</small>
          </button>
        </div>
      </section>

      <section class="apkProSection">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Team Intelligence</span>
            <h2 class="sectionTitle">Form, Balance &amp; Leaders</h2>
          </div>
        </div>

        <article class="apkIntelCard">
          <div class="apkIntelTop">
            <div class="apkRingWrap">
              <svg viewBox="0 0 74 74" width="74" height="74" aria-hidden="true">
                <circle class="apkRingTrack" cx="37" cy="37" r="30" fill="none" stroke-width="6"/>
                <circle class="apkRingFill" cx="37" cy="37" r="30" fill="none" stroke-width="6" stroke-linecap="round"
                  stroke-dasharray="${w.toFixed(1)}" stroke-dashoffset="${A.toFixed(1)}" transform="rotate(-90 37 37)"/>
              </svg>
              <div class="apkRingCenter">
                <strong class="num">${m(g)}</strong>
                <span>Win Rate</span>
              </div>
            </div>
            <div class="apkIntelNums">
              <div><span>Runs</span><strong class="num">${L>0?L:"—"}</strong></div>
              <div><span>Wickets</span><strong class="num">${U>0?U:"—"}</strong></div>
              <div><span>Played</span><strong class="num">${d>0?d:a.length}</strong></div>
              <div><span>Record</span><strong class="num">${d>0?`${h}W-${f}L`:"Ready"}</strong></div>
            </div>
          </div>
          <div class="apkFormStrip">
            <span class="apkFormLbl">Recent Form</span>
            <div class="apkFormChips">
              ${S.length?S.map(R=>`<span class="apkFormChip is-${m(R.code)}" title="${m(R.opponent||"Match")}">${m(R.code)}</span>`).join(""):'<span class="apkFormMuted">Updates after match results</span>'}
            </div>
          </div>
        </article>

        <article class="apkRolesCard">
          <div class="apkRoleHead">
            <strong>Squad Composition</strong>
            <span class="num">${o.length} Players</span>
          </div>
          <div class="apkRoleBar" aria-hidden="true">
            <span class="is-bat" style="width:${Math.max(10,u.BATSMAN/p*100).toFixed(1)}%"></span>
            <span class="is-all" style="width:${Math.max(10,u.ALLROUNDER/p*100).toFixed(1)}%"></span>
            <span class="is-lead" style="width:${Math.max(10,u.LEADERS/p*100).toFixed(1)}%"></span>
          </div>
          <div class="apkRoleBtns">
            <button type="button" class="apkRoleBtn" data-apk-role="BATSMAN"><i class="is-bat"></i><span>Batters</span><strong class="num">${u.BATSMAN}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="ALLROUNDER"><i class="is-all"></i><span>All-Round</span><strong class="num">${u.ALLROUNDER}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="LEADERS"><i class="is-lead"></i><span>Leaders</span><strong class="num">${u.LEADERS}</strong></button>
          </div>
        </article>

        <div class="apkSpotStack">
          ${(()=>{var Z,et,dt,V,D,F;const R=$(E)>0,N=O(I)>0,X=T(Q)>0;if(!R&&!N&&!X)return st("Team Captain · Lead",`${o.length}`,"Squad",C,E,"is-bat");const rt=[];return rt.push(st("Batting Leader",R?String($(E)):"—","Runs",C,E,"is-bat")),(N||((Z=I==null?void 0:I.p)==null?void 0:Z.id)!==((et=E==null?void 0:E.p)==null?void 0:et.id))&&rt.push(st("Bowling Leader",N?String(O(I)):"—","Wkts",v,I,"is-bowl")),Q&&((dt=Q.p)==null?void 0:dt.id)!==((V=E==null?void 0:E.p)==null?void 0:V.id)&&((D=Q.p)==null?void 0:D.id)!==((F=I==null?void 0:I.p)==null?void 0:F.id)&&X&&rt.push(st("Core Impact",String(T(Q)),"MVP",W,Q,"is-mvp")),rt.join("")})()}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnGhost btnSm" data-public-tab="records">Records ›</button>
        </div>
      </section>

      <section class="apkProSection apkTrophySectionBg">
        <div class="apkSecBgBody">
          <div class="sectionHeader apkTrophyHead" style="margin-bottom:10px;">
            <div>
              <span class="sectionKicker">Silverware</span>
              <h2 class="sectionTitle">Trophy Cabinet</h2>
            </div>
          </div>
          <div class="apkTrophyShelfWrap">
            <div class="apkTrophyRow">
              ${j.map((R,N)=>`
                <button type="button" class="apkTrophyCard ${N===1?"is-featured":""}" data-open-subpage="honours">
                  <span class="apkTrophyYear num">${m(R.year)}</span>
                  <div class="apkTrophyStage">
                    <img src="${m(R.img)}" alt="${m(R.year+" "+R.title)}" loading="lazy" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
                  </div>
                  <strong class="apkTrophyLabel">${m(_(R.title))}</strong>
                </button>
              `).join("")}
            </div>
            <div class="apkTrophyShelfBar" aria-hidden="true"></div>
          </div>
          <div class="apkCardBottomAction is-trophy">
            <button type="button" class="btnGhost btnSm" data-open-subpage="honours">All Honours ›</button>
          </div>
        </div>
      </section>

      <section class="apkProSection apkEraSectionBg">
        <img class="apkSecBgImg" src="src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg" alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
        <span class="apkSecBgScrim is-tunnel" aria-hidden="true"></span>
        <div class="apkSecBgBody">
          <div class="sectionHeader" style="margin-bottom:8px;">
            <div>
              <span class="sectionKicker">Team Journey</span>
              <h2 class="sectionTitle">2024 – 2026 Era</h2>
            </div>
          </div>
          <div class="apkEraRow">
            <div class="apkEraCard"><span class="num">2024</span><strong>First Title</strong><small>Founded &amp; MPL win</small></div>
            <div class="apkEraCard"><span class="num">2025</span><strong>Defended</strong><small>Back-to-back crown</small></div>
            <div class="apkEraCard is-active"><span class="num">2026</span><strong>Pro Hub</strong><small>Live stats &amp; APK</small></div>
          </div>
        </div>
      </section>

      <section class="apkProSection apkPosterSectionCompact">
        <button type="button" class="apkPosterBanner" data-apk-tool="poster">
          <img src="src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg" alt="Matchday Poster Studio" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.opacity='0'">
          <span class="apkPosterScrim" aria-hidden="true"></span>
          <span class="apkPosterContent">
            <span class="apkPosterCopy">
              <small>POSTER STUDIO</small>
              <strong>Matchday Poster Studio</strong>
              <span>HD 1080×1350 result &amp; fixture posters</span>
            </span>
            <span class="apkPosterCta">Create ›</span>
          </span>
        </button>
      </section>
    `}catch(o){return console.warn("renderApkProShowcaseSections skipped:",o),""}}function Jr(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${m(e)}</span>`}function jc(t){var h,f,b,g,S,w;const e=Zt(t),n=e==="LIVE",r=_(t.matchStatus||t.status||"Match"),o=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(_).join(" · "),a=t.potm?Oc(t.potm,y.players):null,i=_(a?a.name:t.potm||""),s=a?rr(a.image,Mt()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?Pn(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),u=!!(Dt()&&t._docId&&(n||e==="UPCOMING")),p=!!(t._docId&&(e==="COMPLETED"||!n&&(t.ourScore||t.oppScore))),d=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${m(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${m(l.crrText)}${l.target>0?` · RRR ${m(l.rrrText)}`:` · ${m(l.phase)}`} · ${m(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${m(((h=l.live)==null?void 0:h.str)||((f=l.strikerRow)==null?void 0:f.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${m(((b=l.live)==null?void 0:b.nstr)||((g=l.nonStrikerRow)==null?void 0:g.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${m(((S=l.live)==null?void 0:S.bwl)||((w=l.bowlerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${oe(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(Jr).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${m(_(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${m(r)}</span>`}
      </div>
      ${o?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${m(o)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${m(t.ourScore||"0/0")}${t.ourOvers?` (${m(t.ourOvers)})`:""}</span>
          <span>${m(_(t.opponent||"Opp"))}: ${m(t.oppScore||"0/0")}${t.oppOvers?` (${m(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${d}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${m(_(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?a?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${m(a.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${s.isCrest?"is-crest":"is-photo"}" src="${m(s.src)}" alt="${m(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${nr(1,`Player of the Match: ${i}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${Ao("Player of the Match")}
            <strong>${m(i)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${m(i)}</p>`:""}
      ${c||u||p?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${m(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${p?`<button type="button" class="btnSecondary btnSm" data-match-poster="${m(t._docId)}">Result Poster</button>`:""}
          ${u?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${m(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function sn({kicker:t,title:e,sub:n="",img:r,actionHtml:o="",tone:a="default",titleTag:i="h2"}){const s=i==="h1"?"h1":"h2";return`
    <div class="apkPageBanner ${a!=="default"?`is-${m(a)}`:""}">
      <img class="apkPageBannerImg" src="${m(r)}" alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
      <span class="apkPageBannerScrim" aria-hidden="true"></span>
      <div class="apkPageBannerBody">
        <div class="apkPageBannerCopy">
          <span class="sectionKicker">${m(t)}</span>
          <${s} class="sectionTitle">${m(e)}</${s}>
          ${n?`<p class="sectionSub">${n}</p>`:""}
        </div>
        ${o?`<div class="apkPageBannerAction">${o}</div>`:""}
      </div>
    </div>
  `}function K0(){const t=P.squadQuery.trim().toLowerCase(),e=y.players.filter(n=>{const r=String(n.role||"").toUpperCase();return P.squadFilter==="ALL"||P.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||P.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||P.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${ie[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
    ${sn({kicker:"Official Roster",title:"RDM Squad",sub:`<span class="num">${y.players.length}</span> registered players`,img:"src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg",actionHtml:'<button type="button" class="btnSecondary btnSm" data-compare-players="">Compare</button>',tone:"crimson"})}

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${m(P.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All"],["LEADERS","Leaders"],["ALLROUNDER","All-Round"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${P.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=ie[n.id]||n.id,o=an(n.image);return`
            <button type="button" class="playerCard" data-open-player="${m(n.id)}">
              <img class="playerCardAvatar ${o.cls}" src="${m(o.src)}" alt="${m(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${m(r)}${n.jersey?" · #"+m(n.jersey):""}</span>
                <h3>${m(_(n.name))}</h3>
                <div class="playerCardRole">${m(_(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${m(_(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Y0(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",o=[`${t.losses} Lost`];t.ties>0&&o.push(`${t.ties} Tied`),t.noResult>0&&o.push(`${t.noResult} NR`);const a=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",i=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),s=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",u=t.highestScore?t.highestScore.display:"—",p=t.highestScore?`vs ${_(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",d=t.recentTrend,h=d.filter(A=>A.code==="W").length,f=d.filter(A=>A.code==="L").length,b=d.filter(A=>A.code==="T").length,g=d.length?`Win / Loss Trend · Last ${d.length} Match${d.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",S=d.length?`${h}W · ${f}L${b?` · ${b}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",w=t.winStreak>0?"is-hot":"is-neutral",k=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${m(r)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${m(o.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${m(t.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${i}%"></i></div>
        <small class="matchSummarySub">${m(a)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${m(s)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${m(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${m(u)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${m(p)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${m(g)}</span>
            <small class="matchSummarySub">${m(S)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${w}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${m(k)}</strong>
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
  `}function X0(){const t=$o(y.matches),e=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],n=y.matches.filter(r=>{const o=Zt(r);return P.matchesStatusFilter==="ALL"||o===P.matchesStatusFilter});return`
    ${sn({kicker:"Schedule & Results",title:"Matches Centre",sub:`${y.matches.length} official fixtures &amp; results`,img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"})}
    ${Y0(t)}
    ${lp()}
    ${y.matches.length?`
      <div class="filterRow filterRowAuto">
        ${e.map(([r,o,a])=>`<button type="button" class="segTab ${P.matchesStatusFilter===r?"active":""}" data-matches-status-filter="${r}">${o} (${a})</button>`).join("")}
      </div>
    `:""}
    ${n.length?`<div class="stackList">${n.map(r=>`<article class="surfaceCard">${jc(r)}${pp(r)}</article>`).join("")}</div>`:`<div class="emptyState">${y.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
  `}function Vc(){return y.lineups.length?`<div class="stackList">${y.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${m(_(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${m(_(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((n,r)=>{const o=y.players.find(i=>i.id===n),a=`${r+1}. ${_((o==null?void 0:o.name)||n)}`;return o?`<button type="button" class="xiPlayerBtn" data-open-player="${m(n)}">${m(a)}</button>`:`<div style="padding:6px 8px;">${m(a)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(n=>{var r;return m(_(((r=y.players.find(o=>o.id===n))==null?void 0:r.name)||n))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function J0(t){const e=String((t==null?void 0:t.year)||"").trim(),n=String((t==null?void 0:t.title)||""),r=/win|champ/i.test(n),o=String((t==null?void 0:t.story)||(t==null?void 0:t.detail)||(t==null?void 0:t.note)||"").trim();return e==="2024"&&r?{status:"Champion",story:o||"Inaugural MPL title triumph in Gopalganj that launched Rehan Dominators Mahuawan’s winning legacy.",chips:["MPL Season 1","First Title"]}:e==="2025"&&r?{status:"2× Champion",story:o||"Back-to-back championship defence powered by RDM’s united 17-player squad in Mahuawan Premier League.",chips:["MPL Season 2","Title Defended"]}:e==="2026"&&!r?{status:"Finalist",story:o||"Reached the championship final and secured Runner-Up honours to extend RDM’s silverware streak.",chips:["2026 Campaign","Silver Medal"]}:{status:r?"Champion":"Honour",story:o||"Official team silverware earned by Rehan Dominators Mahuawan in competitive tournament play.",chips:[e||"Official",r?"Title Winner":"Podium Finish"]}}function Q0(){return`
    <div class="honoursGrid">
      ${y.honours.map((t,e)=>{const n=t.image||Mt(),r=!t.image||n===Mt()||n===J.logoPath||/rdm-logo/i.test(n),o=/win|champ/i.test(String(t.title||"")),a=J0(t);return`
        <article class="honourCard ${o?"is-winner":"is-runner"} ${e===1?"is-featured":""}">
          <button type="button" class="honourMediaBtn" data-zoom-src="${m(n)}" data-zoom-cap="${m(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${r?"is-crest":""}" src="${m(n)}" alt="${m(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourBadgeRow">
              <span class="honourYearBadge num">${m(t.year)}</span>
              <span class="honourStatusTag">${m(a.status)}</span>
            </div>
            <h3 class="honourCardTitle">${m(_(t.title))}</h3>
            <p class="honourCardSub">${m(_(t.sub))}</p>
            <p class="honourCardStory">${m(a.story)}</p>
            <div class="honourChipRow">${a.chips.map(i=>`<span class="honourMetaChip">${m(i)}</span>`).join("")}</div>
          </div>
        </article>`}).join("")}
    </div>
  `}function Z0(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=y.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return P.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===P.galleryAlbum});return`
    ${sn({kicker:"Team Memories",title:"Team Gallery",sub:`${y.gallery.length} team photos &amp; moments`,img:"src/assets/images/club_victory_gallery_scene_1796305990889.jpg",tone:"gold"})}

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${P.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${m(n==="ALL"?"All Photos":_(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${m(n.image)}" alt="${m(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${m(_(n.album||"Memories"))}</strong>
              <span>${m(_(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${xn("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${y.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function tg(){const t=o=>{const a=String(o||"").toLowerCase();return a.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':a.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':a.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':a.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':a.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=te(J.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${J.captainPhoneDisplay}`,actionLabel:"Message",url:e})),y.socials.forEach(o=>{const a=te(o.url);if(!a||n.has(a.toLowerCase()))return;n.add(a.toLowerCase());const i=_(o.displayName||o.name||"Official Channel"),s=_(o.name||""),l=s&&s.toLowerCase()!==i.toLowerCase()?`Official ${s}`:"Official RDM Channel";r.push({iconKey:`${o.name||""} ${i}`,label:i,sub:l,actionLabel:"Open",url:a})}),`
    <div class="socialChannelList">
      ${r.map(o=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(o.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${m(o.label)}</strong>
              ${o.sub?`<span>${m(o.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${m(o.url)}"><span>${m(o.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function eg(){const t=new Set(["2027","2026","2025","2024"]),e=n=>{const r=String(n||"").match(/\b(20\d{2})\b/);r&&t.add(r[1])};return(y.stats||[]).forEach(n=>e((n==null?void 0:n.season)||(n==null?void 0:n.year))),(y.matches||[]).forEach(n=>e((n==null?void 0:n.season)||(n==null?void 0:n.year)||(n==null?void 0:n.date))),(y.tournaments||[]).forEach(n=>e((n==null?void 0:n.season)||(n==null?void 0:n.year))),(y.records||[]).forEach(n=>e((n==null?void 0:n.season)||(n==null?void 0:n.year))),Array.from(t).sort((n,r)=>Number(r)-Number(n))}function Ni(t,e){const n=String(e||"ALL").trim().toUpperCase();if(!n||n==="ALL")return!0;const r=String((t==null?void 0:t.season)||(t==null?void 0:t.year)||"").trim(),o=r.match(/\b(20\d{2})\b/);if(o)return o[1]===n;const a=String((t==null?void 0:t.date)||"").match(/\b(20\d{2})\b/);return a?a[1]===n:r.toUpperCase()===n}function Gc(t,e){const n=eg(),r=String(e||"ALL").toUpperCase();return`
    <div class="apkSeasonSelectWrap">
      <label class="apkSeasonSelectLabel" for="${m(t)}">Season / Year</label>
      <select class="apkSeasonSelect" id="${m(t)}" data-apk-season-select="1" data-no-premium="1" aria-label="Filter by season or year">
        <option value="ALL"${r==="ALL"?" selected":""}>All Seasons</option>
        ${n.map(o=>`<option value="${m(o)}"${r===o?" selected":""}>${m(o)}</option>`).join("")}
      </select>
    </div>
  `}function ng(t){const e=!t||String(t).toUpperCase()==="ALL",n=e?y.stats||[]:(y.stats||[]).filter(s=>Ni(s,t)),r=e?y.matches||[]:(y.matches||[]).filter(s=>Ni(s,t)),a=Xe(y.players,n,r,e?y.achievements:[]).ranked||[],i=e?"All Seasons":`Season ${t}`;return`
    <article class="rdmSeparateCard" data-suite-tone="indigo">
      <div class="apkSquadStatsHead">
        <div>
          <span class="sectionKicker">${m(i)} · ${a.length} Players</span>
          <h3 class="sectionTitle is-sub">Squad Career Statistics</h3>
          <p class="rdmSuiteDesc">Full player-by-player career ledger. Swipe horizontally to see every column.</p>
        </div>
      </div>
      <div class="apkSquadStatsScroll">
        <table class="apkSquadStatsTable num">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th>Mat</th>
              <th>Runs</th>
              <th>Balls</th>
              <th>HS</th>
              <th>SR</th>
              <th>4s/6s</th>
              <th>Wkts</th>
              <th>Econ</th>
              <th>MVP</th>
            </tr>
          </thead>
          <tbody>
            ${a.map((s,l)=>{const c=s.s||{},u=c.ballsFaced>0?c.runs*100/c.ballsFaced:c.strikeRate||0;return`
                <tr data-open-player="${m(s.p.id)}" role="button" tabindex="0">
                  <td>${l+1}</td>
                  <td>
                    <strong class="apkStatsPlayerName">${m(_(s.p.name))}</strong>
                    <span class="apkStatsPlayerRole">${m(_(s.p.role||"Player"))}</span>
                  </td>
                  <td>${Number(c.matches||0)}</td>
                  <td class="is-accent"><strong>${Number(c.runs||0)}</strong></td>
                  <td>${Number(c.ballsFaced||0)}</td>
                  <td>${Number(c.highScore||0)}</td>
                  <td>${u>0?u.toFixed(1):"—"}</td>
                  <td>${Number(c.fours||0)}/${Number(c.sixes||0)}</td>
                  <td>${Number(c.wickets||0)}</td>
                  <td>${Number(c.economy||0)>0?Number(c.economy).toFixed(2):"—"}</td>
                  <td><strong>${Number(s.mvpPoints||0)}</strong></td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    </article>
  `}function rg(){return`
    ${sn({kicker:"03. Team Almanac",title:"Season Leaderboards",sub:"Orange Cap, Purple Cap, boundaries, POTM, strike rate &amp; economy leaders.",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",actionHtml:'<button type="button" class="btnGhost btnSm" data-open-subpage="squadstats">Career Table ›</button>',tone:"gold"})}
    ${Gc("apkRecordsSeasonSelect",P.recordsSeason)}
    ${Cd({state:y,season:P.recordsSeason})}
    <button type="button" class="trophyJumpCard" data-open-subpage="squadstats">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${xn("squadstats")}</span>
        <div>
          <strong>Squad Career Stats Table</strong>
          <span>Full row-by-row stats for all ${y.players.length} squad players ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function ag(){return`
    ${sn({kicker:"Matchday Selection",title:"Playing XI",sub:"Official matchday squad &amp; starting eleven lineups.",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",actionHtml:'<button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>',tone:"pitch"})}
    ${Vc()}
  `}function sg(){const t=y.players.find(d=>d.id===P.detailPlayerId);if(!t)return`
      ${_e({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Xr()}
    `;const e=an(t.image),n=y.stats.find(d=>d.playerId===t.id),r=y.availability.find(d=>d.playerId===t.id),o=ie[t.id]||t.id,a=(Array.isArray(t.socials)?t.socials:[]).filter(d=>te((d==null?void 0:d.url)||d)),i=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0),s=String(t.name||"").trim().toUpperCase(),l=y.matches.filter(d=>{const h=String((d==null?void 0:d.potm)||"").trim().toUpperCase();return h&&(h===t.id.toUpperCase()||s&&h===s)}).length,c=Fc({stat:n,potmCount:l}),u=Po(n==null?void 0:n.last5),p=`${J.websiteUrl}#player=${encodeURIComponent(t.id||"")}`;return`
    ${_e({title:_(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true">
          <img class="profileBackdropImg" src="src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg" alt="" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
        </div>
        <img class="fullProfileAvatar ${e.cls}" src="${m(e.src)}" alt="${m(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${m(o)} · ${m(t.id)}${t.jersey?" · #"+m(t.jersey):""}</span>
          <h1 class="fullProfileName">${m(_(t.name))}</h1>
          <div class="fullProfileRole">${m(_(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${m(_(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${m(_(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${m(_(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download ID Card PNG</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${m(t.id)}">${Qe(t.id)?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${m(_(t.bio))}</p>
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
            <span>Best: ${m(n.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">No verified career statistics recorded for this player yet.</p>'}
        ${c.length?`
          <div class="rdmMilestonesStrip">
            ${c.map(d=>`<span class="rdmMilestoneTag${d.tone==="gold"?" is-gold":d.tone==="accent"?" is-brand":""}">${m(d.label)}</span>`).join("")}
          </div>
        `:""}
        ${u.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${u.map(d=>`<span class="rdmFormBadge">${m(d)}</span>`).join("")}
          </div>
        `:""}
      </section>

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${Hi(p,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${m(_(t.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${m(o)} · ${m(t.id)})</span>
          </div>
        </div>
      </section>

      ${a.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${a.map((d,h)=>{const f=te(typeof d=="string"?d:d.url),b=typeof d=="string"?`Social ${h+1}`:d.name||`Social ${h+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${m(f)}">${m(_(b))}</button>`}).join("")}
          </div>
        </section>
      `:""}
      ${up({player:t,stat:n})}
    </div>
    ${Xr()}
  `}function og(){var i,s,l,c,u,p,d,h,f;const e={availability:"Player Availability",commentary:"Live Commentary",calendar:"Match Calendar",posters:"Poster Studio",squadstats:"Squad Career Stats",points:"Points Table",bestmatch:"Best Match",mvp:"All-Time MVP",compare:"Player Compare",playerrecords:"Player Records",teamrecords:"Team Records",partnerships:"Partnerships",h2h:"Head-to-Head & Grounds",news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments",xi:"Playing XI",honours:"Honours",socials:"Channels & Contact",about:"About RDM",download:"Get App"}[P.morePage]||"Team Info";let n="";const r=b=>String((b==null?void 0:b.recordType)||(b==null?void 0:b.category)||"").trim().toUpperCase(),o=(b,g)=>b.length?`<div class="stackList">${b.map(S=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${m(_(S.season||S.category||"Record"))}</span>
          <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${m(_(S.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${m(_(S.value||""))}${S.player?" · "+m(_(S.player)):""}${S.player2?" &amp; "+m(_(S.player2)):""}</p>
        </article>
      `).join("")}</div>`:`<div class="emptyState">${m(g)}</div>`;if(P.morePage==="availability")n=$d({state:y});else if(P.morePage==="commentary")n=Ad({state:y,parseLiveMatchState:ur});else if(P.morePage==="calendar")n=Pd({state:y});else if(P.morePage==="posters")n=xd({state:y});else if(P.morePage==="squadstats")n=Gc("apkSquadSeasonSelect",P.recordsSeason)+ng(P.recordsSeason);else if(P.morePage==="points")n=Md({state:y});else if(P.morePage==="bestmatch"){const b=Ic(y.matches);n=b?`
      <article class="rdmSeparateCard" data-suite-tone="amber">
        <span class="sectionKicker">Standout Contest</span>
        <h3 class="sectionTitle is-sub">RDM vs ${m(_(((i=b.match)==null?void 0:i.opponent)||"Opponent"))}</h3>
        <p class="rdmSuiteDesc">${m(_(b.reason||"Top completed team performance"))}</p>
        ${(s=b.match)!=null&&s.ourScore||(l=b.match)!=null&&l.oppScore||(c=b.match)!=null&&c.result?`<p class="rdmSuiteDesc" style="margin-top:6px;font-weight:700;color:var(--ink-primary);">${[(u=b.match)!=null&&u.ourScore?`RDM ${b.match.ourScore}`:"",(p=b.match)!=null&&p.oppScore?`${_(((d=b.match)==null?void 0:d.opponent)||"Opp")} ${b.match.oppScore}`:"",(h=b.match)!=null&&h.result?_(b.match.result):""].filter(Boolean).map(m).join(" · ")}</p>`:""}
      </article>
    `:`
      <article class="rdmSeparateCard" data-suite-tone="amber">
        <span class="sectionKicker">Standout Contest</span>
        <h3 class="sectionTitle is-sub">Best Match Spotlight</h3>
        <p class="rdmSuiteDesc">No completed match logged yet. Once scorecards are added, the standout contest highlights here automatically.</p>
      </article>
    `}else if(P.morePage==="mvp"){const g=Xe(y.players,y.stats,y.matches,y.achievements).bestPlayer;n=`
      <article class="rdmSeparateCard" data-suite-tone="violet">
        <span class="sectionKicker">Impact Leader</span>
        <h3 class="sectionTitle is-sub">All-Time MVP</h3>
        ${g?`<p class="rdmSuiteDesc"><strong>${m(_(g.p.name))}</strong> · ${g.mvpPoints} MVP Pts (${g.s.runs} Runs, ${g.s.wickets} Wkts, ${g.potmCount} POTM)</p>`:'<p class="rdmSuiteDesc">Impact rankings unlock automatically as match stats and POTM awards are logged.</p>'}
      </article>
    `}else if(P.morePage==="compare"){const g=Xe(y.players,y.stats,y.matches,y.achievements).bestPlayer;n=`
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Side-by-Side</span>
        <h3 class="sectionTitle is-sub">Player Compare</h3>
        <p class="rdmSuiteDesc">Compare batting, bowling, POTM, and impact numbers of any two squad members.</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm btnFull" data-compare-players="${m(((f=g==null?void 0:g.p)==null?void 0:f.id)||"")}">Compare Two Players</button>
        </div>
      </article>
    `}else if(P.morePage==="playerrecords"){const g=Xe(y.players,y.stats,y.matches,y.achievements).ranked||[],S=$=>{const x=[...g].filter(O=>$(O)>0).sort((O,M)=>$(M)-$(O))[0];return x?{name:_(x.p.name),val:$(x)}:null},k=`
      <div class="surfaceCard">
        <span class="sectionKicker">Auto Milestones</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Individual Player Records</h3>
        <div class="stackList">
          ${[["Most Runs",S($=>$.s.runs),$=>`${$} Runs`],["Highest Score",S($=>$.s.highScore),$=>`${$}*`],["Most Wickets",S($=>$.s.wickets),$=>`${$} Wkts`],["Most Sixes",S($=>$.s.sixes),$=>`${$} × 6`],["Most Fours",S($=>$.s.fours),$=>`${$} × 4`],["Most 50s",S($=>$.s.fifties),$=>`${$} × 50`],["Most 100s",S($=>$.s.hundreds),$=>`${$} × 100`],["Most POTM",S($=>$.potmCount),$=>`${$} Awards`]].map(([$,x,O])=>`
            <div class="listRowItem">
              <div><strong style="font-size:0.88rem;">${m($)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${x?m(x.name):"Awaiting match stats"}</span></div>
              <span class="tagChip num">${x?m(O(x.val)):"—"}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `,A=(y.records||[]).filter($=>r($)==="PLAYER");n=k+(A.length?o(A,""):"")}else if(P.morePage==="teamrecords"||P.morePage==="records"){const b=(y.records||[]).filter(g=>{const S=r(g);return S!=="PLAYER"&&S!=="PARTNERSHIP"});n=o(b,"No team records recorded yet.")}else if(P.morePage==="partnerships"){const b=(y.records||[]).filter(g=>r(g)==="PARTNERSHIP");n=o(b,"No partnership records recorded yet.")}else if(P.morePage==="h2h"||P.morePage==="breakdowns"){const b=y.opponents.length?`<div class="stackList">${y.opponents.map(k=>`
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">RDM vs ${m(_(k.name||"Opponent"))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${Number(k.played||0)} Played · ${Number(k.won||0)} Won · ${Number(k.lost||0)} Lost</span>
            </div>
            <span class="tagChip num">${Number(k.played||0)?Math.round(Number(k.won||0)/Number(k.played||1)*100):0}%</span>
          </div>
        `).join("")}</div>`:'<p class="sectionSub">No manual head-to-head rivalries recorded yet.</p>',g=k0(y.matches),S=$0(y.matches),w=(k,A,$)=>`
      <div class="surfaceCard">
        <span class="sectionKicker">${m(A)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${m(k)}</h3>
        ${$.length?`
          <div class="rdmBreakdownTableWrap">
            <table class="rdmBreakdownTable num">
              <thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead>
              <tbody>
                ${$.map(x=>`<tr><td><strong>${m(_(x.name))}</strong></td><td class="num">${x.played}</td><td class="num">${x.won}</td><td class="num">${x.lost}</td><td class="num"><strong>${x.winPct}%</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        `:'<p class="sectionSub" style="margin:0;">No completed matches recorded yet.</p>'}
      </div>
    `;n=`
      <article class="rdmSeparateCard" data-suite-tone="teal">
        <span class="sectionKicker">Rivalries</span>
        <h3 class="sectionTitle is-sub">Head-to-Head Records</h3>
        <p class="rdmSuiteDesc">Manual rivalries plus auto-calculated opponent and ground breakdowns.</p>
        ${b}
      </article>
      <div class="rdmBreakdownGrid">
        ${w("Opponent Breakdown","Auto Matchup Summary",g)}
        ${w("Ground Breakdown","Auto Venue Summary",S)}
      </div>
    `}else if(P.morePage==="news")n=y.news.length?`<div class="stackList">${y.news.map(b=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${b.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${m(_(b.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${m(_(b.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(P.morePage==="updates")n=y.updates.length?`<div class="stackList">${y.updates.map(b=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${m(_(b.category||"Official Update"))}${b.date?" · "+m(b.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${m(_(b.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${m(_(b.text||""))}</p>
            ${b.url&&te(b.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${m(te(b.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(P.morePage==="xi")n=Vc();else if(P.morePage==="tournaments")n=`
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Competitions</span>
        <h3 class="sectionTitle is-sub">Tournaments</h3>
        <p class="rdmSuiteDesc">Official tournaments &amp; season finishes.</p>
        ${y.tournaments.length?`<div class="stackList">${y.tournaments.map(g=>`
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">${m(_(g.name||"Tournament"))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${[g.season,g.position,g.venueName||g.venue].filter(Boolean).map(_).join(" · ")}</span>
            </div>
            <span class="tagChip">${m(_(g.status||"Tournament"))}</span>
          </div>
        `).join("")}</div>`:'<p class="sectionSub">No tournaments recorded yet.</p>'}
      </article>
    `;else if(P.morePage==="honours")n=Q0();else if(P.morePage==="socials")n=tg()+dp();else if(P.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${m(Mt())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:76px;height:76px;aspect-ratio:1/1;border-radius:0;background:transparent;border:0;object-fit:contain;padding:0;overflow:visible;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${m(J.founded)} · ${m(J.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${m(_(J.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${m(J.motto)}</p>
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
    `;else{const b=Wd(),g=Kn(),S=g.otaBuild?` · OTA #${g.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${m(g.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${Je()?`You are running the native RDM Official Android App (v${m(g.currentVersion)}${m(S)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${g.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${m(g.latestVersion)} ready — ${m(g.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${Je()?`Installed: v${m(g.currentVersion)} (Code ${Number(g.currentCode)||Ct.versionCode})${m(S)}`:`Web Version: v${m(g.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${m(g.latestVersion)} (Code ${Number(g.latestCode)||Ct.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${Tt()?g.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${m(g.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${m(g.latestVersion)})</button>`}
          <button type="button" class="${Tt()&&!g.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${b?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}const a={availability:{kicker:"Matchday Poll",sub:"Confirm your squad availability for the next game",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},commentary:{kicker:"Ball-by-Ball",sub:"Live over updates &amp; key match moments",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"default"},calendar:{kicker:"Season Schedule",sub:"Monthly fixture grid &amp; upcoming match dates",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"default"},posters:{kicker:"Share Cards",sub:"Instant matchday, MOTM &amp; champion graphics",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},squadstats:{kicker:"Full Ledger",sub:"Player-by-player career &amp; season statistics",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},points:{kicker:"Standings",sub:"Auto-calculated tournament points &amp; net run rate",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"pitch"},bestmatch:{kicker:"Standout Fixture",sub:"Top completed contest across all seasons",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"gold"},mvp:{kicker:"Impact Leader",sub:"All-time most valuable player rankings",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},compare:{kicker:"Side-by-Side",sub:"Compare batting, bowling &amp; POTM stats",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"default"},playerrecords:{kicker:"Individual Marks",sub:"Auto player milestones &amp; individual records",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},teamrecords:{kicker:"Team Almanac",sub:"Official team milestones &amp; records",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},partnerships:{kicker:"Stands",sub:"Best batting partnerships in RDM history",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},h2h:{kicker:"Rivalries &amp; Grounds",sub:"Head-to-head rivalries, opponent &amp; ground form",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"crimson"},news:{kicker:"Team Desk",sub:"Announcements, fixtures &amp; match notices",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"crimson"},updates:{kicker:"Official Dispatch",sub:"Latest website &amp; APK releases",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"default"},records:{kicker:"Team Almanac",sub:"Team milestones &amp; records",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},tournaments:{kicker:"Competitions",sub:"Official season campaigns &amp; finishes",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"default"},xi:{kicker:"Matchday Selection",sub:"Starting eleven &amp; substitutes",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},honours:{kicker:"Silverware Archive",sub:"Trophy cabinet &amp; titles won",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},socials:{kicker:"Connect",sub:"Captain desk &amp; official channels",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"crimson"},about:{kicker:`Est. ${J.founded}`,sub:"Our journey, home turf &amp; leadership",img:"src/assets/images/portals_club_pavilion_1796305991604.jpg",tone:"default"},download:{kicker:"Android APK &amp; PWA",sub:"In-app OTA updates &amp; offline access",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"gold"}}[P.morePage]||{kicker:"Rehan Dominators Mahuawan",sub:"",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"default"};return`
    ${_e({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      ${sn({kicker:a.kicker,title:e,sub:a.sub,img:a.img,tone:a.tone,titleTag:"h1"})}
      ${n}
    </div>
    ${Xr()}
  `}function zc(){return`
    ${_e({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${m(Mt())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${P.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${m(P.loginError)}</div>`:""}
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
  `}function Kc(){const t=y.players.length?y.players:[],e=t.find(i=>i.id===P.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||P.playerAuthSelectedId||"RDM001",r=an(e==null?void 0:e.image),o=ie[n]||n,a=P.playerAuthTab!=="firebase";return`
    ${_e({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${m(r.src)}" alt="${m((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${m(o)} · ${m(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?m(_(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?m(_(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${a?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${a?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${a?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${a?"false":"true"}">Firebase Account</button>
        </div>

        ${P.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${m(P.playerLoginError)}</div>`:""}

        ${a?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(i=>{const s=ie[i.id]||i.id;return`<option value="${m(i.id)}" ${i.id===n?"selected":""}>${m(_(i.name))} · ${m(i.id)} (${m(s)})</option>`}).join("")}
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
  `}function ig(){var b;const t=P.portalPlayerId||Me();if(!t||!Qe(t))return Kc();const e=y.players.find(g=>g.id===t);if(!e)return`
      ${_e({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=an(e.image),r=y.stats.find(g=>g.playerId===e.id),o=((b=y.availability.find(g=>g.playerId===e.id))==null?void 0:b.status)||"NOT SET",a=ie[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).map((g,S)=>typeof g=="string"?{name:`Social ${S+1}`,url:g}:{name:(g==null?void 0:g.name)||`Social ${S+1}`,url:(g==null?void 0:g.url)||""}).filter(g=>te(g.url));ea(e.id)||zn();const s=_s(e.id),l=Ts(e.id),c=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.ballsFaced)>0||Number(r.wickets)>0||Number(r.highScore)>0),u=String(e.name||"").trim().toUpperCase(),p=y.matches.filter(g=>{const S=String((g==null?void 0:g.potm)||"").trim().toUpperCase();return S&&(S===e.id.toUpperCase()||u&&S===u)}).length,d=Fc({stat:r,potmCount:p}),h=Po(r==null?void 0:r.last5),f=`${J.websiteUrl}#player=${encodeURIComponent(e.id||"")}`;return`
    ${_e({title:`${_(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${m(n.src)}" alt="${m(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${m(a)} · ${m(e.id)}${e.jersey?" · #"+m(e.jersey):""}</span>
          <h1 class="fullProfileName">${m(_(e.name))}</h1>
          <div class="fullProfileRole">${m(_(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${m(_(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${m(_(e.nick))}</p>`:""}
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
            <p class="sectionSub">${s?l?"Editing unlocked for this session — lock anytime.":"Locked — 4-digit PIN required before any profile edit.":"Add an extra 4-digit numeric PIN alongside your Player Password."}</p>
          </div>
          <span class="pinBadge ${s?l?"is-unlocked":"is-locked":"is-off"}">${s?l?"PIN Unlocked":"PIN Locked":"PIN Off"}</span>
        </div>
        <div class="equalBtnGrid pinSecurityActions">
          ${s?`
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${m(_(o))}</p>
          </div>
          <div class="equalBtnGrid availEqualGrid">
            <button type="button" class="btnPrimary btnSm" id="btnPortalAvailYes">Available</button>
            <button type="button" class="btnSecondary btnSm" id="btnPortalAvailNo">Unavailable</button>
          </div>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <span class="sectionKicker">My Profile Control</span>
            <h2 class="sectionTitle is-sub">Personal Info &amp; Bio</h2>
          </div>
        </div>
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+m(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?m(_(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?m(_(e.bio)):"No bio added yet."}</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" id="btnPortalEditProfile">Edit Info</button>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
        </div>
        ${i.length?i.map((g,S)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${m(_(g.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${m(g.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${m(te(g.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${S}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
        ${i.length<3?'<div class="apkCardBottomAction"><button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button></div>':""}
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
            <span>Best: ${m(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
        ${d.length?`
          <div class="rdmMilestonesStrip">
            ${d.map(g=>`<span class="rdmMilestoneTag${g.tone==="gold"?" is-gold":g.tone==="accent"?" is-brand":""}">${m(g.label)}</span>`).join("")}
          </div>
        `:""}
        ${h.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${h.map(g=>`<span class="rdmFormBadge">${m(g)}</span>`).join("")}
          </div>
        `:""}
      </section>

      ${mp(e)}

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${Hi(f,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${m(_(e.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${m(a)} · ${m(e.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${Wc("player")}
  `}function lg(){if(!Dt())return zc();let t="";return P.adminTab==="overview"?t=`
      ${sn({kicker:"Command Centre",title:"Admin Console",sub:`Live sync · v${m(Pr())}`,img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"gold"})}
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${y.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${y.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${y.news.length+y.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${y.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      ${cp()}
      <div class="apkAdminSplitGrid">
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="blue">
          <div class="apkAdminCatHead"><span class="sectionKicker">01 · Matchday</span><h3 class="sectionTitle is-sub">Scoring, Matches &amp; Playing XI</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5c2 2 2 5 0 7"/><path d="M15.5 8.5c-2 2-2 5 0 7"/></svg><span>Live Scorer</span></button>
            <button type="button" class="btnPrimary btnSm" data-admin-action="addMatch">+ Match / Result</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addLineup">+ Playing XI</button>
          </div>
        </div>
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="indigo">
          <div class="apkAdminCatHead"><span class="sectionKicker">02 · Team Roster</span><h3 class="sectionTitle is-sub">Squad Profiles</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addSocial">+ Social Link</button>
          </div>
        </div>
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="violet">
          <div class="apkAdminCatHead"><span class="sectionKicker">03 · Almanac &amp; Silverware</span><h3 class="sectionTitle is-sub">Records, Tournaments &amp; Honours</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addRecord">+ Team Record</button>
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addHonour">+ Team Honour</button>
          </div>
        </div>
        <div class="surfaceCard apkAdminCatCard" data-admin-tone="rose">
          <div class="apkAdminCatHead"><span class="sectionKicker">04 · Media &amp; Dispatch</span><h3 class="sectionTitle is-sub">News, Updates &amp; Gallery</h3></div>
          <div class="adminActionGrid">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ Team News</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addUpdate">+ Official Update</button>
            <button type="button" class="btnPrimary btnSm is-soft" data-admin-action="addGallery">+ Gallery Photo</button>
          </div>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">APK Admin v${m(Pr())} · ${zn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${zn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>

      ${(()=>{const e=[],n=(a,i,s,l)=>{i&&e.push({tag:a,title:String(i),detail:String(s||""),ts:Number(l||0)})};(y.matches||[]).forEach(a=>n("Match",`vs ${a.opponent||"Opponent"}`,a.result||a.date||a.status||"",a.updatedMs||a.createdMs||0)),(y.news||[]).forEach(a=>n("News",a.title||"Team News",a.date||"",a.updatedMs||a.createdMs||0)),(y.updates||[]).forEach(a=>n("Update",a.title||String(a.text||"").slice(0,48)||"Official Update",a.date||"",a.updatedMs||a.createdMs||0)),(y.gallery||[]).forEach(a=>n("Gallery",a.title||a.caption||"Gallery Photo",a.date||"",a.updatedMs||a.createdMs||0)),(y.players||[]).forEach(a=>{a.updatedMs&&n("Squad",a.name||"Player",a.role||"",a.updatedMs)}),e.sort((a,i)=>i.ts-a.ts);const r=e.slice(0,6),o=a=>{if(!a)return"Recent";const i=Math.floor((Date.now()-a)/6e4);if(i<1)return"Just now";if(i<60)return`${i}m ago`;const s=Math.floor(i/60);if(s<24)return`${s}h ago`;const l=Math.floor(s/24);if(l<30)return`${l}d ago`;try{return new Date(a).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}catch{return"Recent"}};return`
          <div class="surfaceCard">
            <span class="sectionKicker">Audit Trail</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">Recent Team Activity</h3>
            ${r.length?r.map(a=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${m(a.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--muted);">${m(a.detail?a.detail+" · ":"")}${m(o(a.ts))}</span>
                </div>
                <span class="tagChip">${m(a.tag)}</span>
              </div>
            `).join(""):'<p class="sectionSub">No recent activity yet.</p>'}
          </div>
        `})()}
    `:P.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
        </div>
        <div>
          ${y.players.map(e=>{var r;const n=((r=y.availability.find(o=>o.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${m(_(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${m(e.id)} · ${m(_(n))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${m(e.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${m(e.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${m(e.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${m(e.id)}">Remove</button>
                </div>
              </div>
            `}).join("")}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
      </div>
    `:P.adminTab==="matches"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${y.matches.length})</h3>
        </div>
        ${y.matches.length?y.matches.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${m(_(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${m(_(e.matchStatus||e.status||"Match"))} · ${m(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${m(e.ourScore||"0/0")} vs ${m(e.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${m(e._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${m(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${m(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No matches yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Playing XI (${y.lineups.length})</h3>
        </div>
        ${y.lineups.length?y.lineups.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${m(_(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${m(_(e.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${m(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${m(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No lineups yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${y.tournaments.length+y.records.length})</h3>
        </div>
        ${[...y.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...y.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${m(_(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${m(e._col)}${e.sub?" · "+m(_(e.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${m(e._col)}:${m(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${m(e._col)}:${m(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No tournaments or records added yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
        </div>
      </div>
    `:t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">News &amp; Official Updates</h3>
        </div>
        ${[...y.news.map(e=>({...e,_col:"News"})),...y.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${m(_(e.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${m(e._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${m(e._col)}:${m(e._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${m(e._col)}:${m(e._docId)}:${e.pinned?"0":"1"}">${e.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${m(e._col)}:${m(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No news or updates yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ News</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addUpdate">+ Update</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Team Honours (${y.honours.length})</h3>
        </div>
        ${y.honours.length?y.honours.map(e=>{const n=e.image||Mt(),r=!e.image||n===Mt()||n===J.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${m(n)}" alt="${m(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:${r?"0":"50%"};object-fit:${r?"contain":"cover"};background:${r?"transparent":"var(--bg-subtle)"};border:${r?"0":"1.5px solid var(--border-strong)"};padding:0;overflow:${r?"visible":"hidden"};flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${m(e.year||"")} · ${m(_(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${m(_(e.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${m(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${m(e._docId)}">Delete</button>
            </div>
          </div>`}).join(""):'<p class="sectionSub">No honours yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Gallery Photos (${y.gallery.length})</h3>
        </div>
        ${y.gallery.length?y.gallery.map(e=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${m(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${m(_(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${m(_(e.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${m(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${m(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No gallery photos yet.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Social Channels</h3>
        </div>
        ${y.socials.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${m(_(e.displayName||e.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${m(e.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${m(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${m(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addSocial">+ Social</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle is-sub">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${m(Pr())} (Code ${m(String(y.appVersionCode||Ct.versionCode))})</p>
          </div>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
      </div>
    `,`
    ${_e({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${P.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${Wc("admin")}
  `}function cg(){let t="";return P.publicTab==="home"?t=G0():P.publicTab==="squad"?t=K0():P.publicTab==="matches"?t=X0():P.publicTab==="records"?t=rg():P.publicTab==="gallery"?t=Z0():t=ag(),`
    ${_e({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Xr()}
    ${W0()}
  `}function dg(){const t=typeof navigator<"u"&&navigator.onLine===!1,e=Va();if(!t&&e<=0)return null;const n=document.createElement("div");n.className=`offlineSyncBar${t?" is-offline":""}`;const r=t?e>0?`Offline Mode · ${e} pending change${e===1?"":"s"} queued`:"Offline Mode · Using cached team records":`Pending Cloud Sync (${e})`,o=t?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineRetry">Retry</button>':e>0?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>':"";n.innerHTML=`<span>${m(r)}</span>${o}`;const a=n.querySelector("#btnApkOfflineRetry");a==null||a.addEventListener("click",async()=>{if(typeof navigator<"u"&&navigator.onLine===!1){q("Still offline — check internet and retry");return}a.disabled=!0,a.textContent="Checking…";const s=await Tr();q(s.remaining===0?"Back online — data synced":`${s.remaining} update${s.remaining===1?"":"s"} still queued`),tt()});const i=n.querySelector("#btnApkOfflineSyncNow");return i==null||i.addEventListener("click",async()=>{i.disabled=!0,i.textContent="Syncing…";const s=await Tr();s.remaining===0?q(s.synced>0?`Synced ${s.synced} queued update${s.synced===1?"":"s"}`:"All data up to date"):q(`${s.remaining} update${s.remaining===1?"":"s"} still waiting`),tt()}),n}function tt(){const t=document.getElementById("appViewport");if(!t)return;let e="";P.screen==="playerDetail"?e=sg():P.screen==="subpage"?e=og():P.screen==="playerPortal"?e=ig():P.screen==="playerAuth"?e=Kc():P.screen==="portalAuth"?e=zc():P.screen==="admin"?e=lg():e=cg(),t.innerHTML=e+H0();const n=t.querySelector(".tabContent");if(n){const r=dg();r&&n.prepend(r)}if(ug(),fp({root:t,navigateTo:kt,openPlayerDetail:r=>kt({screen:"playerDetail",detailPlayerId:r}),closeDrawer:()=>be(!1)}),Yn(t),P.screen==="public"&&P.publicTab==="matches"&&P.matchesSubTab==="fixtures"){const r=document.getElementById("androidMatchTrendWrap");r&&w0(r,$o(y.matches))}}function ug(){var l,c,u,p,d,h,f,b,g,S,w,k,A,$,x,O,M,T,B,G,E,I,Q,L,U,j,st;const t=C=>document.getElementById(C);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{Hc()||kt({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{be(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",C=>{C.target.id==="drawerOverlay"&&be(!1)}),e&&n){let C=0,v=0,W=!1;n.addEventListener("touchstart",N=>{!P.drawerOpen||N.touches.length!==1||(C=N.touches[0].clientX,v=0,W=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",N=>{if(!W||N.touches.length!==1)return;const X=N.touches[0].clientX-C;v=Math.min(0,X),n.style.transform=`translateX(${v}px)`},{passive:!0});const R=()=>{W&&(W=!1,e.classList.remove("dragging"),n.style.transform="",v<=-68&&be(!1))};n.addEventListener("touchend",R,{passive:!0}),n.addEventListener("touchcancel",R,{passive:!0})}const r=async()=>{const C=await Mr();Zu({perms:C,alerts:ra(),isNative:Tt(),onAllowAll:async()=>{ts();const v=await Yi();return await Xi(),v},onOpenAppSettings:()=>tu(),onOpenInstallSettings:()=>Gi(),onMarkAllRead:()=>{yp(),ks()},onClearAlerts:()=>{vp(),ks()},onOpenAlertTarget:v=>kt(v)})};(u=t("btnOpenAlerts"))==null||u.addEventListener("click",()=>{r()}),(p=t("btnPickTheme"))==null||p.addEventListener("click",()=>{$a({currentTheme:P.theme,onSelectTheme:On})}),document.querySelectorAll("[data-pick-theme]").forEach(C=>{C.addEventListener("click",()=>{$a({currentTheme:P.theme,onSelectTheme:On})})}),(d=t("btnDrawerTheme"))==null||d.addEventListener("click",()=>{be(!1),$a({currentTheme:P.theme,onSelectTheme:On})}),document.querySelectorAll("[data-quick-theme]").forEach(C=>{C.addEventListener("click",()=>On(C.dataset.quickTheme))}),(h=t("btnBrandHome"))==null||h.addEventListener("click",()=>{kt({screen:"public",publicTab:"home"})}),(f=t("btnPortalPublicView"))==null||f.addEventListener("click",()=>{kt({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(C=>{C.addEventListener("click",()=>{kt({screen:"public",publicTab:"home"})})});const o=(C=null)=>{var W;be(!1);const v=Me();if(C){if(Qe(C)){P.portalMode="player",P.portalPlayerId=C,kt({screen:"playerPortal"});return}P.playerLoginError="",P.playerAuthSelectedId=C,kt({screen:"playerAuth",playerAuthSelectedId:C});return}if(v&&Qe(v)){P.portalMode="player",P.portalPlayerId=v,kt({screen:"playerPortal"});return}P.playerLoginError="",P.playerAuthSelectedId=P.playerAuthSelectedId||((W=y.players[0])==null?void 0:W.id)||"RDM001",kt({screen:"playerAuth",playerAuthSelectedId:P.playerAuthSelectedId})};(b=t("btnOpenPlayerPortal"))==null||b.addEventListener("click",()=>o()),(g=t("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>o()),(S=t("btnDetailPlayerPortal"))==null||S.addEventListener("click",()=>{var v;const C=((v=t("btnDetailPlayerPortal"))==null?void 0:v.dataset.detailLoginPlayer)||P.detailPlayerId;o(C)});const a=()=>{be(!1),kt({screen:Dt()?"admin":"portalAuth",adminTab:"overview"})};(w=t("btnOpenAdminPortal"))==null||w.addEventListener("click",a),(k=t("btnFooterAdminPortal"))==null||k.addEventListener("click",a),(A=t("btnDownloadLatestApk"))==null||A.addEventListener("click",()=>{const C=Kn();if(Tt()){Zc(C);return}zi(C.apkUrl||Yr()),q(`Downloading RDM Official APK v${C.latestVersion}...`)}),($=t("btnCheckAppUpdate"))==null||$.addEventListener("click",async()=>{var v;q("Checking for latest update...");const C=await Ga();if(tt(),(v=C==null?void 0:C.otaResult)!=null&&v.updated){q(`App updated silently to OTA v${C.otaResult.otaVersion||""}`);return}await Fn(!0)}),(x=t("btnRetrySync"))==null||x.addEventListener("click",async()=>{await Wt(),tt()}),(O=t("btnInstallWebApp"))==null||O.addEventListener("click",async()=>{await jd()&&(tt(),q("App installed"))});const i=()=>{Sn({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await sl(),P.drawerOpen=!1,P.portalMode="public",P.portalPlayerId=null,P.screen==="playerPortal"?kt({screen:"playerAuth"},{replace:!0}):tt(),q("Player profile locked")}})};(M=t("btnPlayerLogout"))==null||M.addEventListener("click",i),(T=t("btnLogout"))==null||T.addEventListener("click",()=>{Sn({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const C=P.portalMode==="admin";await ol(),P.drawerOpen=!1,P.portalMode="public",P.portalPlayerId=null,C?kt({screen:"portalAuth"},{replace:!0}):P.screen==="admin"?kt({screen:"public",publicTab:"home"},{replace:!0}):tt(),q("Signed out")}})}),(B=t("btnTogglePw"))==null||B.addEventListener("click",()=>{const C=t("loginPassword"),v=t("btnTogglePw");if(!C||!v)return;const W=C.type==="password";C.type=W?"text":"password",v.textContent=W?"Hide":"Show"}),(G=t("rdmPortalAuthForm"))==null||G.addEventListener("submit",async C=>{var W;C.preventDefault();const v=((W=t("loginPassword"))==null?void 0:W.value)||"";P.loginBusy=!0,P.loginError="",tt();try{const R=await Tu(v);P.loginBusy=!1,q(R.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),kt({screen:"admin",adminTab:"overview"},{replace:!0})}catch(R){P.loginBusy=!1;const N=String((R==null?void 0:R.code)||(R==null?void 0:R.message)||"");N==="INVALID_ADMIN_PASSWORD"||N==="PASSWORD_REQUIRED"?P.loginError="Incorrect Admin password. Please enter the correct password.":P.loginError="Unable to unlock Admin Panel. Please try again.",tt()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(C=>{C.addEventListener("click",()=>{P.playerAuthTab=C.dataset.playerAuthTab==="firebase"?"firebase":"password",P.playerLoginError="",tt()})}),(E=t("playerLoginSelect"))==null||E.addEventListener("change",C=>{const v=String(C.target.value||"RDM001").toUpperCase();P.playerAuthSelectedId=v,P.playerLoginError="";const W=y.players.find(R=>R.id===v);if(W){const R=an(W.image),N=t("playerLoginAvatar");N&&(N.src=R.src,N.className=R.cls,N.alt=W.name);const X=t("playerLoginMeta");X&&(X.textContent=`${ie[W.id]||W.id} · ${W.id}`);const rt=t("playerLoginTitle");rt&&(rt.textContent=_(W.name));const Z=t("playerLoginRole");Z&&(Z.textContent=_(W.role))}}),(I=t("btnTogglePlayerPw"))==null||I.addEventListener("click",()=>{const C=t("playerLoginPassword"),v=t("btnTogglePlayerPw");if(!C||!v)return;const W=C.type==="password";C.type=W?"text":"password",v.textContent=W?"Hide":"Show"}),(Q=t("btnTogglePlayerFbPw"))==null||Q.addEventListener("click",()=>{const C=t("playerFbPassword"),v=t("btnTogglePlayerFbPw");if(!C||!v)return;const W=C.type==="password";C.type=W?"text":"password",v.textContent=W?"Hide":"Show"}),(L=t("btnPlayerForgotPw"))==null||L.addEventListener("click",()=>{var v,W;const C=((W=(v=t("playerFbEmail"))==null?void 0:v.value)==null?void 0:W.trim())||"";ye({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:C,required:!0}],submitLabel:"Send Reset Link",onSubmit:async R=>{await Du(R.email),q("Password reset email sent")}})}),(U=t("rdmPlayerPasswordForm"))==null||U.addEventListener("submit",async C=>{var R,N;C.preventDefault();const v=((R=t("playerLoginSelect"))==null?void 0:R.value)||P.playerAuthSelectedId||"RDM001",W=((N=t("playerLoginPassword"))==null?void 0:N.value)||"";P.playerAuthSelectedId=v,P.playerLoginBusy=!0,P.playerLoginError="",tt();try{const X=await Ru(v,W);P.playerLoginBusy=!1,P.portalMode="player",P.portalPlayerId=X.playerId;const rt=y.players.find(Z=>Z.id===X.playerId);q(`${_((rt==null?void 0:rt.name)||X.playerId)} profile unlocked`),kt({screen:"playerPortal"},{replace:!0})}catch(X){P.playerLoginBusy=!1;const rt=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");if(rt==="INVALID_PLAYER_PASSWORD"||rt==="PASSWORD_REQUIRED"){const Z=y.players.find(et=>et.id===v);P.playerLoginError=`Incorrect password for ${_((Z==null?void 0:Z.name)||v)}. Please try again.`}else P.playerLoginError="Unable to unlock player profile. Please try again.";tt()}}),(j=t("rdmPlayerFirebaseForm"))==null||j.addEventListener("submit",async C=>{var R,N,X;C.preventDefault();const v=((N=(R=t("playerFbEmail"))==null?void 0:R.value)==null?void 0:N.trim())||"",W=((X=t("playerFbPassword"))==null?void 0:X.value)||"";P.playerLoginBusy=!0,P.playerLoginError="",tt();try{const rt=await Nu(v,W);P.playerLoginBusy=!1,P.portalMode="player",P.portalPlayerId=rt.playerId;const Z=y.players.find(et=>et.id===rt.playerId);q(`Signed in as ${_((Z==null?void 0:Z.name)||rt.playerId)}`),kt({screen:"playerPortal"},{replace:!0})}catch(rt){P.playerLoginBusy=!1;const Z=String((rt==null?void 0:rt.message)||(rt==null?void 0:rt.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(Z)?P.playerLoginError="Invalid email or password. Please check your credentials.":P.playerLoginError=Z||"Unable to sign in with Firebase account.",tt()}}),pg(),document.querySelectorAll("[data-public-tab]").forEach(C=>{C.addEventListener("click",()=>{kt({screen:"public",publicTab:C.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(C=>{C.addEventListener("click",()=>{const v=C.dataset.openSubpage;if(v==="alerts"){be(!1),r();return}if(v==="leaderboards"){kt({screen:"public",publicTab:"records"});return}if(v==="breakdowns"){kt({screen:"subpage",morePage:"h2h"});return}kt({screen:"subpage",morePage:v})})}),document.querySelectorAll("[data-apk-season-select]").forEach(C=>{C.addEventListener("change",()=>{P.recordsSeason=String(C.value||"ALL").toUpperCase(),tt()})}),document.querySelectorAll("[data-open-player]").forEach(C=>{C.addEventListener("click",()=>{C.dataset.openPlayer&&kt({screen:"playerDetail",detailPlayerId:C.dataset.openPlayer})}),C.tagName!=="BUTTON"&&C.addEventListener("keydown",v=>{(v.key==="Enter"||v.key===" ")&&C.dataset.openPlayer&&(v.preventDefault(),kt({screen:"playerDetail",detailPlayerId:C.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(C=>{C.addEventListener("click",()=>{fg(C.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(C=>{C.addEventListener("click",()=>{Qc(C.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(C=>{C.addEventListener("click",()=>{Mo(C.dataset.openLiveScorer||"")})}),document.querySelectorAll("[data-match-poster]").forEach(C=>{C.addEventListener("click",async()=>{const v=y.matches.find(W=>W._docId===C.dataset.matchPoster);if(v)try{await Hs({match:v,liveState:ur(v),brandLogo:Mt()})}catch{q("Unable to export match poster")}})}),Ed({state:y,logoPath:Mt(),showToast:q,rerender:tt}),(st=t("btnDownloadDetailCard"))==null||st.addEventListener("click",()=>{const C=y.players.find(v=>v.id===P.detailPlayerId);if(C)try{bl(C.id)}catch{q("Unable to export profile card")}});const s=t("squadSearchInput");s&&s.addEventListener("input",C=>{const v=C.target.selectionStart;P.squadQuery=C.target.value,tt();const W=document.getElementById("squadSearchInput");if(W){W.focus();try{W.setSelectionRange(v,v)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(C=>{C.addEventListener("click",()=>{P.squadFilter=C.dataset.squadFilter,tt()})}),document.querySelectorAll("[data-apk-role]").forEach(C=>{C.addEventListener("click",()=>{P.squadFilter=C.dataset.apkRole||"ALL",P.publicTab="squad",tt(),window.scrollTo({top:0,behavior:"smooth"})})}),document.querySelectorAll("[data-matches-sub]").forEach(C=>{C.addEventListener("click",()=>{P.matchesSubTab=C.dataset.matchesSub,tt()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(C=>{C.addEventListener("click",()=>{P.matchesStatusFilter=C.dataset.matchesStatusFilter||"ALL",tt()})}),document.querySelectorAll("[data-gallery-album]").forEach(C=>{C.addEventListener("click",()=>{P.galleryAlbum=C.dataset.galleryAlbum,tt()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(C=>{C.addEventListener("click",()=>{const W=y.gallery.filter(R=>{const N=String(R.album||"MEMORIES").toUpperCase();return P.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(N):N===P.galleryAlbum})[Number(C.dataset.zoomGallery)];W!=null&&W.image&&Ya(W.image,_(W.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(C=>{C.addEventListener("click",()=>Ya(C.dataset.zoomSrc,C.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(C=>{C.addEventListener("click",()=>vn(C.dataset.extUrl))}),hg()}function Be(t){ye({title:`Connect Sync · ${_(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await Fs(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await sl(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);tt(),q("Cloud sync connected")}})}function pg(){var s,l,c,u,p,d,h,f,b,g,S,w,k;const t=P.portalPlayerId||Me();if(P.screen!=="playerPortal"||!t||!Qe(t))return;const e=y.players.find(A=>A.id===t);if(!e)return;const n=A=>document.getElementById(A),r=()=>Us(e.id)?!0:(Be(e),!1),o=A=>{np({player:e,mode:A,cloudSyncDefault:bu(e.id),verifyPassword:Lu,onSavePinCloud:Ou,onChanged:()=>tt()})},a=A=>{if(!hu(e.id))return A();ep({player:e,biometricAvailable:P.biometricAvailable,onBiometricUnlock:async()=>(await ru({title:"Unlock Profile Editing",subtitle:`${_(e.name)} · Verify Biometrics`}),vu(e.id),tt(),!0),onUnlocked:()=>{tt(),A()},onOpenPasswordReset:()=>o("reset")})};(s=n("btnPlayerPortalVerify"))==null||s.addEventListener("click",()=>Be(e)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>o("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>o("change")),(u=n("btnPortalRemovePin"))==null||u.addEventListener("click",()=>o("remove")),(p=n("btnPortalTogglePinLock"))==null||p.addEventListener("click",()=>{Ts(e.id)?(mu(e.id),tt(),q("Profile editing locked with 4-digit PIN")):a(()=>{})}),(d=n("btnDownloadPortalCard"))==null||d.addEventListener("click",async()=>{var A;try{const $=y.stats.find(T=>T.playerId===e.id)||null,x=((A=y.availability.find(T=>T.playerId===e.id))==null?void 0:A.status)||"",O=String(e.name||"").trim().toUpperCase(),M=y.matches.filter(T=>{const B=String((T==null?void 0:T.potm)||"").trim().toUpperCase();return B&&(B===e.id.toUpperCase()||O&&B===O)}).length;await Qu({player:e,stat:$,availability:x,potmCount:M,brandLogo:Mt()})}catch{q("Unable to export profile card")}}),(h=n("btnPortalPhoto"))==null||h.addEventListener("click",()=>{r()&&a(()=>{Ju({onSaveDataUrl:async A=>{try{await Rn(e.id,{image:A}),tt(),q("Profile photo updated live")}catch($){if(zt($)){Be(e);return}throw $}}})})}),(f=n("btnPortalResetPhoto"))==null||f.addEventListener("click",()=>{r()&&a(()=>{Sn({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Rn(e.id,{image:""}),tt(),q("Photo reset to RDM logo")},onPermissionDenied:()=>Be(e)})})}),(b=n("btnPortalEditProfile"))==null||b.addEventListener("click",()=>{r()&&a(()=>{let A=null;ye({title:`Edit ${_(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async $=>{A={jersey:$.jersey,nick:$.nick,bio:$.bio},await Rn(e.id,A),tt(),q("Profile updated live")},onPermissionDenied:()=>Be(e)})})}),(g=n("btnPortalEditKitSize"))==null||g.addEventListener("click",()=>{a(()=>{hp(e,()=>tt())})});const i=A=>{r()&&a(async()=>{try{await ll(e.id,A),tt(),q(`Availability: ${A}`)}catch($){if(zt($)){Be(e);return}q(($==null?void 0:$.message)||"Failed to save availability")}})};(S=n("btnPortalAvailYes"))==null||S.addEventListener("click",()=>i("AVAILABLE")),(w=n("btnPortalAvailNo"))==null||w.addEventListener("click",()=>i("UNAVAILABLE")),(k=n("btnPortalAddSocial"))==null||k.addEventListener("click",()=>{r()&&a(()=>{const A=Array.isArray(e.socials)?e.socials:[];if(A.length>=3)return q("Maximum 3 social links allowed");ye({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async $=>{const x=te($.url);if(!x)throw new Error("Valid https:// link required");const O=[...A,{name:$.name,url:x}].slice(0,3);await Rn(e.id,{socials:O}),tt(),q("Social link added live")},onPermissionDenied:()=>Be(e)})})}),document.querySelectorAll("[data-portal-ext]").forEach(A=>{A.addEventListener("click",()=>vn(A.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(A=>{A.addEventListener("click",()=>{r()&&a(()=>{const $=Number(A.dataset.portalDelSocial),x=Array.isArray(e.socials)?[...e.socials]:[];x.splice($,1),Sn({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Rn(e.id,{socials:x}),tt(),q("Social link removed")},onPermissionDenied:()=>Be(e)})})})})}function hg(){var t;Dt()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{kt({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>mg(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=y.players.find(r=>r.id===e.dataset.adminEditPlayer);n&&Nt({title:`Edit ${_(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const o={...r};r.photo&&(o.image=await Ge(r.photo,700,.74)),await Fu(n.id,o),tt(),q("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,r=y.players.find(a=>a.id===n),o=async()=>{await ju(n),tt(),q("Player removed")};Sn({title:"Remove Player",message:`Remove ${_((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:o,onPermissionDenied:()=>Ce(o)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{Ce()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,r=y.players.find(a=>a.id===n),o=y.stats.find(a=>a.playerId===n)||{};Nt({title:`Stats · ${_((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:o.matches||0},{name:"runs",label:"Runs",type:"number",value:o.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:o.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:o.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:o.wickets||0},{name:"fours",label:"Fours",type:"number",value:o.fours||0},{name:"sixes",label:"Sixes",type:"number",value:o.sixes||0},{name:"fifties",label:"50s",type:"number",value:o.fifties||0},{name:"hundreds",label:"100s",type:"number",value:o.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:o.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:o.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:o.economy||0},{name:"bestBowling",label:"Best Bowling",value:o.bestBowling||""},{name:"season",label:"Season",value:o.season||"2027"}],onSubmit:async a=>{const i=s=>Number(s||0)||0;await Bt("PlayerStats",n,{playerId:n,matches:i(a.matches),runs:i(a.runs),ballsFaced:i(a.ballsFaced),highScore:i(a.highScore),wickets:i(a.wickets),fours:i(a.fours),sixes:i(a.sixes),fifties:i(a.fifties),hundreds:i(a.hundreds),runOuts:i(a.runOuts),strikeRate:i(a.strikeRate),economy:i(a.economy),bestBowling:String(a.bestBowling||"").trim(),season:String(a.season||"2027").trim()}),tt(),q("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var o;const n=e.dataset.adminAvail,r=((o=y.availability.find(a=>a.playerId===n))==null?void 0:o.status)||"AVAILABLE";Nt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async a=>{await ll(n,a.status),tt(),q("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=y.matches.find(r=>r._docId===e.dataset.adminEditMatch);n&&Xc(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=y.lineups.find(r=>r._docId===e.dataset.adminEditLineup);n&&Yc(n)})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),r=n.indexOf(":"),o=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(o==="Tournaments"){const i=y.tournaments.find(s=>s._docId===a);if(!i)return;Nt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:i.name||"",required:!0},{name:"season",label:"Season / Year",value:i.season||""},{name:"status",label:"Status",type:"select",value:i.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:i.position||""},{name:"venueName",label:"Venue",value:i.venueName||i.venue||""}],onSubmit:async s=>{await Bt("Tournaments",i._docId,{name:String(s.name||"").trim(),season:String(s.season||"").trim(),status:String(s.status||"UPCOMING").trim(),position:String(s.position||"").trim(),venueName:String(s.venueName||"").trim(),venue:String(s.venueName||"").trim(),createdMs:i.createdMs||Date.now()}),tt(),q("Tournament updated")}})}else if(o==="TeamRecords"){const i=y.records.find(s=>s._docId===a);if(!i)return;Nt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:i.title||"",required:!0},{name:"value",label:"Record Value",value:i.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:i.player||""},{name:"season",label:"Season / Year",value:i.season||""}],onSubmit:async s=>{await Bt("TeamRecords",i._docId,{title:String(s.title||"").trim(),value:String(s.value||"").trim(),player:String(s.player||"").trim(),season:String(s.season||"").trim(),createdMs:i.createdMs||Date.now()}),tt(),q("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),r=n.indexOf(":"),o=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(o==="News"){const i=y.news.find(s=>s._docId===a);if(!i)return;Nt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!i.pinned}],onSubmit:async s=>{await Bt("News",i._docId,{title:s.title,text:s.text,pinned:!!s.pinned,createdMs:i.createdMs||Date.now()}),tt(),q("News updated")}})}else if(o==="Updates"){const i=y.updates.find(s=>s._docId===a);if(!i)return;Nt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:i.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:i.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!i.pinned}],onSubmit:async s=>{await Bt("Updates",i._docId,{category:s.category,title:s.title,text:s.text,url:s.url,pinned:!!s.pinned,date:i.date||new Date().toISOString().slice(0,10),createdMs:i.createdMs||Date.now()}),tt(),q("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=y.honours.find(r=>r._docId===e.dataset.adminEditHonour);n&&Nt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const o=r.photo?await Ge(r.photo,900,.78):n.image||J.logoPath;await Bt("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:o,order:n.order||99}),tt(),q("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=y.gallery.find(r=>r._docId===e.dataset.adminEditGallery);n&&Nt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const o=r.photo?await Ge(r.photo,960,.72):n.image;await Bt("Gallery",n._docId,{image:o,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),tt(),q("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=y.socials.find(r=>r._docId===e.dataset.adminEditSocial);n&&Nt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await Bt("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),tt(),q("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),r=n[0]||"",o=n[1]||"",a=n[2]||"0";if(!r||!o)return;const i=async()=>{await Vu(r,o,a==="1"),tt(),q(a==="1"?"Pinned to Home":"Unpinned")};try{await i()}catch(s){if(zt(s)){Ce(i);return}q((s==null?void 0:s.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),r=n.indexOf(":"),o=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(!o||!a){q("Invalid record identifier");return}const i=async()=>{await Wu(o,a),tt(),q("Deleted")};Sn({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:i,onPermissionDenied:()=>Ce(i)})})}))}function Ce(t){ye({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await Bu(e.email,e.password),typeof t=="function"?await t():(tt(),q("Firebase Cloud Sync connected"))}})}function Nt(t){let e=null;ye({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>Ce(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function Yc(t=null){const e=new Map((y.availability||[]).map(u=>[u.playerId,String(u.status||"").toUpperCase()])),n=u=>{const p=e.get(u)||"";return p==="AVAILABLE"?0:p==="UNAVAILABLE"?2:1},r=[...y.players].sort((u,p)=>{const d=n(u.id)-n(p.id);return d!==0?d:Number(u.order||999)-Number(p.order||999)}),o=new Set(Array.isArray(t==null?void 0:t.players)?t.players:[]),a=new Set(Array.isArray(t==null?void 0:t.subs)?t.subs.filter(u=>!o.has(u)):[]);!t&&!o.size&&(r.filter(u=>e.get(u.id)!=="UNAVAILABLE").slice(0,11).forEach(u=>o.add(u.id)),r.filter(u=>!o.has(u.id)&&e.get(u.id)!=="UNAVAILABLE").slice(0,4).forEach(u=>a.add(u.id)));let i=(t==null?void 0:t.title)||"Playing XI",s=(t==null?void 0:t.match)||"",l=!1;const c=()=>`
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${m(i)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${m(s)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${o.size}/11 · Subs: ${a.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${r.map(u=>{const p=e.get(u.id)||"NOT SET",d=o.has(u.id),h=a.has(u.id),f=p==="AVAILABLE"?"Available":p==="UNAVAILABLE"?"Unavailable":"Not Set";return`
            <div class="rdmSmartXiRow${d?" is-xi":h?" is-sub":""}">
              <div class="rdmSmartXiInfo">
                <strong>${m(_(u.name))} <span style="font-weight:500;color:var(--ink-muted);">(${m(u.id)})</span></strong>
                <small>${m(_(u.role))} · ${m(f)}</small>
              </div>
              <div class="rdmSmartXiPicks">
                <button type="button" class="rdmXiToggleBtn${d?" is-active":""}" data-smart-xi="${m(u.id)}">XI</button>
                <button type="button" class="rdmXiToggleBtn${h?" is-sub-active":""}" data-smart-sub="${m(u.id)}">Sub</button>
              </div>
            </div>
          `}).join("")}
      </div>
      <div class="equalBtnGrid" style="margin-top:8px;">
        <button type="button" class="btnPrimary btnSm" id="btnSmartXiSave">${t?"Update Playing XI":"Publish Playing XI"}</button>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiCancel">Cancel</button>
      </div>
    </div>
  `;Qt({title:t?"Smart Playing XI · Edit":"Smart Playing XI Selector",subtitle:"Players sorted by Match Availability — pick 11 XI + up to 4 Subs",wide:!0,bodyHtml:c(),onReady:(u,p)=>{const d=u.querySelector(".customSheetBody"),h=()=>{var b,g;i=((b=d.querySelector("#smartXiTitle"))==null?void 0:b.value)??i,s=((g=d.querySelector("#smartXiMatch"))==null?void 0:g.value)??s,d.innerHTML=c(),f()},f=()=>{var b,g,S;(b=d.querySelector("#btnSmartXiAutoFill"))==null||b.addEventListener("click",()=>{o.clear(),a.clear(),r.filter(w=>e.get(w.id)!=="UNAVAILABLE").slice(0,11).forEach(w=>o.add(w.id)),r.filter(w=>!o.has(w.id)&&e.get(w.id)!=="UNAVAILABLE").slice(0,4).forEach(w=>a.add(w.id)),h()}),d.querySelectorAll("[data-smart-xi]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartXi;if(o.has(k))o.delete(k);else{if(o.size>=11){q("Playing XI already has 11 players");return}a.delete(k),o.add(k)}h()})}),d.querySelectorAll("[data-smart-sub]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartSub;if(a.has(k))a.delete(k);else{if(a.size>=4){q("Maximum 4 substitutes allowed");return}o.delete(k),a.add(k)}h()})}),(g=d.querySelector("#btnSmartXiCancel"))==null||g.addEventListener("click",p),(S=d.querySelector("#btnSmartXiSave"))==null||S.addEventListener("click",async()=>{var x,O;if(l)return;const w=String(((x=d.querySelector("#smartXiTitle"))==null?void 0:x.value)||"Playing XI").trim()||"Playing XI",k=String(((O=d.querySelector("#smartXiMatch"))==null?void 0:O.value)||"").trim(),A=r.map(M=>M.id).filter(M=>o.has(M)).slice(0,11),$=r.map(M=>M.id).filter(M=>a.has(M)&&!A.includes(M)).slice(0,4);if(A.length!==11){q(`Select 11 players for Playing XI (${A.length}/11 selected)`);return}l=!0;try{await Bt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:A,subs:$,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),p(),tt(),q(t?"Playing XI updated":"Playing XI published")}catch(M){zt(M)?Ce(async()=>{await Bt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:A,subs:$,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),p(),tt(),q(t?"Playing XI updated":"Playing XI published")}):q((M==null?void 0:M.message)||"Unable to save Playing XI")}finally{l=!1}})};f()}})}function Xc(t=null){Nt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await Bt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),tt(),q("Match saved")}})}function mg(t){if(t==="liveScorer")return Mo("");if(t==="addMatch")return Xc(null);if(t==="addNews")return Nt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await Bt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),tt(),q("News added")}});if(t==="addUpdate")return Nt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await Bt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),tt(),q("Update saved")}});if(t==="addGallery")return Nt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await Ge(e.photo,960,.72);await Bt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),tt(),q("Photo uploaded")}});if(t==="addPlayer"){const e=y.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return Nt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const o=r.photo?await Ge(r.photo,700,.74):"",a=Date.now();await Bt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:o,socials:[],order:y.players.length+1,active:!0,createdMs:a,updatedMs:a}),tt(),q("Player added")}})}if(t==="addLineup")return Yc(null);if(t==="addHonour")return Nt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await Ge(e.photo,900,.78):J.logoPath;await Bt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:y.honours.length+1}),tt(),q("Honour saved")}});if(t==="addTournament")return Nt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await Bt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),tt(),q("Tournament added")}});if(t==="addRecord")return Nt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await Bt("TeamRecords",null,{...e,createdMs:Date.now()}),tt(),q("Record saved")}});if(t==="editAppConfig")return Nt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:Pr(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(y.appVersionCode||Ct.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:y.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Yr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:q0()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!y.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await Ge(e.logoPhoto,600,.8):"";await Uu({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),tt(),q("APK update settings synced to all devices")}});if(t==="addSocial")return Nt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await Bt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:y.socials.length+1}),tt(),q("Social channel added")}})}function fg(t=""){const n=Xe(y.players,y.stats,y.matches,y.achievements).ranked;if(!n.length){q("No squad players available to compare");return}let r=t&&n.some(i=>i.p.id===t)?t:n[0].p.id,o=(n.find(i=>i.p.id!==r)||n[0]).p.id;const a=()=>{const i=n.find(h=>h.p.id===r)||n[0],s=n.find(h=>h.p.id===o)||n[Math.min(1,n.length-1)]||i,l=rr(i.p.image,Mt()),c=rr(s.p.image,Mt()),u=h=>n.map(f=>`
      <option value="${m(f.p.id)}" ${f.p.id===h?"selected":""}>${m(_(f.p.name))} (${m(ie[f.p.id]||f.p.id)})</option>
    `).join(""),d=[["MVP Points",i.mvpPoints,s.mvpPoints,"high"],["Matches",i.s.matches,s.s.matches,"high"],["Runs",i.s.runs,s.s.runs,"high"],["Balls Faced",i.s.ballsFaced||0,s.s.ballsFaced||0,"high"],["High Score",i.s.highScore,s.s.highScore,"high"],["Wickets",i.s.wickets,s.s.wickets,"high"],["4s / 6s",`${i.s.fours}/${i.s.sixes}`,`${s.s.fours}/${s.s.sixes}`,"none",i.s.fours+i.s.sixes*2,s.s.fours+s.s.sixes*2],["50s / 100s",`${i.s.fifties}/${i.s.hundreds}`,`${s.s.fifties}/${s.s.hundreds}`,"none",i.s.fifties+i.s.hundreds*2,s.s.fifties+s.s.hundreds*2],["Strike Rate",i.s.strikeRate||0,s.s.strikeRate||0,"high"],["Economy",i.s.economy||"—",s.s.economy||"—",i.s.economy>0&&s.s.economy>0?"low":"none",i.s.economy||0,s.s.economy||0],["Best Bowling",i.s.bestBowling||"—",s.s.bestBowling||"—","none"],["POTM Awards",i.potmCount,s.potmCount,"high"]].map(([h,f,b,g,S,w])=>{const k=Number(S!==void 0?S:f),A=Number(w!==void 0?w:b);let $=!1,x=!1;return g==="high"||g==="none"&&S!==void 0?k>A?$=!0:A>k&&(x=!0):g==="low"&&k>0&&A>0&&(k<A?$=!0:A<k&&(x=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${$?" is-leader":""}">${m(String(f))}</div>
          <div class="compareMetricLabel">${m(h)}</div>
          <div class="compareVal num${x?" is-leader":""}">${m(String(b))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${u(i.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${u(s.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${m(l.src)}" alt="${m(i.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${i.potmCount>0?nr(i.potmCount,`${i.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${m(_(i.p.name))}</strong>
            <span>${m(_(i.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${m(c.src)}" alt="${m(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${s.potmCount>0?nr(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${m(_(s.p.name))}</strong>
            <span>${m(_(s.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${d}</div>
    `};Qt({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:a(),onReady:i=>{const s=i.querySelector(".customSheetBody"),l=()=>{var c,u;(c=s.querySelector("#cmpSelectA"))==null||c.addEventListener("change",p=>{r=p.target.value,s.innerHTML=a(),l()}),(u=s.querySelector("#cmpSelectB"))==null||u.addEventListener("change",p=>{o=p.target.value,s.innerHTML=a(),l()})};l()}})}const ws="RDM_SCORER_UNDO_";function Ba(t){if(!t)return[];try{const e=localStorage.getItem(`${ws}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Bi(t,e){if(t)try{localStorage.setItem(`${ws}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${ws}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function Di(t){var n,r,o,a;const e=new Set;return y.players.forEach(i=>{i!=null&&i.name&&e.add(_(i.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),[...e].map(i=>`<option value="${m(i)}">`).join("")}function gg(t,e=new Set){var a,i,s,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),o=c=>{const u=String(c||"").trim();if(!u)return;const p=u.toLowerCase();r.has(p)||(r.add(p),n.push(u))};return y.players.forEach(c=>o(_((c==null?void 0:c.name)||""))),(((a=t==null?void 0:t.bt)==null?void 0:a.R)||[]).forEach(c=>o(c==null?void 0:c.n)),(((i=t==null?void 0:t.bt)==null?void 0:i.O)||[]).forEach(c=>o(c==null?void 0:c.n)),(((s=t==null?void 0:t.bw)==null?void 0:s.R)||[]).forEach(c=>o(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>o(c==null?void 0:c.n)),n.slice(0,14)}async function Jc(t,e){const n=I0(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${_(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),q("Scorecard summary copied to share!")}catch{q("Unable to copy scorecard")}}function Qc(t){const e=()=>y.matches.find(i=>i._docId===t),n=e();if(!n){q("Match not found");return}let r="strategy",o="ALL";const a=i=>{const l=Zt(i)==="LIVE",c=_(i.opponent||"Opponent"),u=Pn(i),p=u.rSide.x.wd+u.rSide.x.nb+u.rSide.x.b+u.rSide.x.lb+(u.rSide.x.p||0),d=u.oSide.x.wd+u.oSide.x.nb+u.oSide.x.b+u.oSide.x.lb+(u.oSide.x.p||0),h=P0(i.partnerships||""),f=(S,w,k,A)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${m(w)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${S.map($=>{var M;const x=$.b>0?($.r/$.b*100).toFixed(1):"0.0",O=l&&((M=u.live)==null?void 0:M.str)&&$.n.toLowerCase()===u.live.str.toLowerCase();return`<tr><td><strong>${m($.n)}${O?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${m($.out||"not out")}</div></td><td><strong>${$.r}</strong></td><td>${$.b}</td><td>${$.f4}</td><td>${$.f6}</td><td>${x}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${A} (Wd ${k.wd}, Nb ${k.nb}, B ${k.b}, Lb ${k.lb}${k.p?`, Pen ${k.p}`:""})</div>
        </div>
      `,b=(S,w)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${m(w)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${S.map(k=>{const A=k.b>0?(k.r/(k.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${m(k.n)}</strong></td><td>${oe(k.b)}</td><td>${k.m}</td><td>${k.r}</td><td><strong>${k.w}</strong></td><td>${A}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const S=u.lastCompletedOver;g=`
        <div class="liveStrategyBanner ${u.tone==="win"?"is-win":u.tone==="loss"?"is-loss":""}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${m(u.equation)}</div>
          <div class="liveStrategyVerdict">${m(u.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${u.rdmMomentumPct}%</span>
            <span>Match Momentum · ${m(u.phase)}</span>
            <span>${m(c)} ${u.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${u.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${u.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${m(u.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${m(u.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${u.target>0?u.target:u.projectedScore}</strong><span>${u.target>0?"Target":"Projected"}</span></div>
          <div class="statCell"><strong class="num">${u.partnership.r} (${u.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${u.hasLiveState?`
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${m(u.live.str||"TBA")}</strong>
              <small>${u.strikerRow?`${u.strikerRow.r} (${u.strikerRow.b}b, ${u.strikerRow.f4}×4, ${u.strikerRow.f6}×6)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${m(u.live.nstr||"TBA")}</strong>
              <small>${u.nonStrikerRow?`${u.nonStrikerRow.r} (${u.nonStrikerRow.b}b)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${m(u.live.bwl||"TBA")}</strong>
              <small>${u.bowlerRow?`${oe(u.bowlerRow.b)}-${u.bowlerRow.m}-${u.bowlerRow.r}-${u.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${u.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${u.thisOverRuns}r)</span>
              ${u.thisOver.map(Jr).join("")}
            </div>
          `:""}
          ${S?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${S.o} · ${m(S.b)}): <strong>${S.r} run${S.r===1?"":"s"}</strong>, ${S.w} wkt · Score: <strong>${S.t}/${S.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${u.last6Runs} runs</strong> (${u.last6Wkts} wkt${u.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${u.last12Runs} runs</strong> · Wickets in hand: <strong>${u.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${i.date?`<div><strong>Schedule:</strong> ${m([i.date,i.time,i.venueName||i.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${i.tossWinner&&i.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${m(i.tossWinner)} opted to ${m(i.tossDecision||"bat")}</div>`:""}
          ${i.result?`<div><strong>Result:</strong> ${m(_(`${i.result}${i.margin?" · "+i.margin:""}`))}</div>`:""}
          ${i.potm?`<div><strong>Player of the Match:</strong> ${m(_(i.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const S=u.batters.R.length||u.batters.O.length||u.bowlers.R.length||u.bowlers.O.length,w=[...u.partnershipsHistory||[]];u.hasLiveState&&(u.partnership.r>0||u.partnership.b>0)&&w.push({k:u.batKey,w:(u.batKey==="R"?u.rSide.w:u.oSide.w)+1,b1:u.live.str||"Batter 1",b2:u.live.nstr||"Batter 2",r:u.partnership.r,b:u.partnership.b,active:!0});const k=w.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${w.map(x=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${x.w}${x.w===1?"st":x.w===2?"nd":x.w===3?"rd":"th"} wkt</strong> · ${m(x.b1)} &amp; ${m(x.b2)}${x.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${x.r} (${x.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",A=u.fow.R.length||u.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${u.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${m(u.fow.R.join(" · "))}</div>`:""}
          ${u.fow.O.length?`<div><strong>${m(c)}:</strong> ${m(u.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",$=S?"":`
        ${i.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(i.batting)}</pre></div>`:""}
        ${i.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(i.bowling)}</pre></div>`:""}
        ${h?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(h)}</pre></div>`:""}
        ${i.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(i.fow)}</pre></div>`:""}
      `;g=S?`${f(u.batters.R,"RDM",u.rSide.x,p)}${b(u.bowlers.O,c)}${f(u.batters.O,c,u.oSide.x,d)}${b(u.bowlers.R,"RDM")}${k}${A}`:$||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=D0(u,c);else{const S=[...u.recentBalls].reverse().filter(k=>o==="BOUNDARY"?k.code==="4"||k.code==="6":o==="WICKET"?k.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${o==="ALL"?"active":""}" data-ball-filter="ALL">All (${u.recentBalls.length})</button>
          <button type="button" class="segTab ${o==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${o==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${S.length?`<div class="stackList">${S.map(k=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${Jr(k.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${m(k.over)} · ${m(k.text||k.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${m(k.bowler||"")} to ${m(k.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${m(u.ourDisplay)}</span>
        <span>${m(c)}: ${m(u.oppDisplay)}</span>
      </div>
      <div class="filterRow filterRowAuto" style="margin-bottom:10px;">
        <button type="button" class="segTab ${r==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${r==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${r==="graphs"?"active":""}" data-live-sc-tab="graphs">Overs &amp; Stats</button>
        <button type="button" class="segTab ${r==="balls"?"active":""}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${g}
      <div class="liveActionBar" style="margin-top:12px;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${Zt(i)==="COMPLETED"||i.ourScore||i.oppScore?'<button type="button" class="btnSecondary btnSm" data-sheet-match-poster>Result Poster</button>':""}
        ${Dt()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};Qt({title:`RDM vs ${_(n.opponent||"Opponent")}`,subtitle:`${Zt(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:a(n),onReady:(i,s)=>{const l=i.querySelector(".customSheetBody"),c=()=>{var d,h,f;l.querySelectorAll("[data-live-sc-tab]").forEach(b=>{b.addEventListener("click",()=>{r=b.dataset.liveScTab||"strategy";const g=e();g&&(l.innerHTML=a(g),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(b=>{b.addEventListener("click",()=>{o=b.dataset.ballFilter||"ALL";const g=e();g&&(l.innerHTML=a(g),c())})}),(d=l.querySelector("[data-sheet-share-scorecard]"))==null||d.addEventListener("click",()=>{const b=e();b&&Jc(b,Pn(b))}),(h=l.querySelector("[data-sheet-match-poster]"))==null||h.addEventListener("click",async()=>{const b=e();if(b)try{await Hs({match:b,liveState:ur(b),brandLogo:Mt()})}catch{q("Unable to export match poster")}}),(f=l.querySelector("[data-sheet-open-scorer]"))==null||f.addEventListener("click",()=>{s(),Mo(t)})};c();const u=()=>{if(!i.isConnected){window.removeEventListener("rdm-matches-updated",u);return}const d=e();d&&(l.innerHTML=a(d),c())};window.addEventListener("rdm-matches-updated",u);const p=new MutationObserver(()=>{i.isConnected||(window.removeEventListener("rdm-matches-updated",u),p.disconnect())});p.observe(document.body,{childList:!0})}})}function Mo(t=""){if(!Dt()){q("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,o="",a="",i=!1;const s=()=>y.matches.find(d=>d._docId===e)||null,l=d=>ur(d)||vs(d),c=(d,h)=>{if(!d||!h)return;const f=Ba(d);f.push(JSON.stringify(h)),Bi(d,f)},u=()=>{var b,g;const d=y.matches.filter(S=>Zt(S)!=="CANCELLED"),h=(b=y.players[0])!=null&&b.name?_(y.players[0].name):"Rehan Akhtar",f=(g=y.players[2])!=null&&g.name?_(y.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${m(h)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${m(f)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${Di(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${d.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${d.slice(0,10).map(S=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${m(_(S.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${m(_(S.matchStatus||S.status||"Match"))} · ${m(S.ourScore||"0/0")} vs ${m(S.oppScore||"0/0")} · ${m(S.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${m(S._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},p=d=>{const h=l(d),f=Pn(d),b=_(d.opponent||"Opponent"),g=Ba(e).length,S=Di(h),w=f.batKey,k=w==="R"?"O":"R",A=(h.bt[w]||[]).filter(E=>E.out==="retired hurt"||E.out==="not out"&&E.n!==h.str&&E.n!==h.nstr),$=(h.bw[k]||[]).map(E=>E.n).filter(E=>E&&E.toLowerCase()!==(h.bwl||"").toLowerCase()),x=new Set((h.bt[w]||[]).filter(E=>E.out&&E.out!=="not out"&&E.out!=="retired hurt").map(E=>E.n)),O=gg(h,x),M=n!=="NONE"?`
      <div class="kdmModBanner">
        <div>
          <strong>${n==="WD"?"Wide Ball + Runs":n==="NB"?"No Ball + Runs":n==="B"?"Bye Runs":"Leg Bye Runs"}</strong>
          <span>Tap a run button below (${n==="WD"?"0 = 1wd":n==="NB"?"0 = 1nb, 4 = 5nb":"1–6 runs"})</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${n==="NB"?`<button type="button" class="btnSecondary btnSm" id="btnToggleNbBye" style="min-height:32px;font-size:0.72rem;display:inline-flex;align-items:center;gap:4px;${r?"border-color:var(--brand-blue);color:var(--brand-text);":""}">${r?'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Bye off NB':"Bat off NB"}</button>`:""}
          <button type="button" class="btnSecondary btnSm" id="btnClearExtraMod" style="min-height:32px;display:inline-flex;align-items:center;gap:4px;"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>Normal</button>
        </div>
      </div>
    `:"",T=f.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${$.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${$.slice(0,6).map(E=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${m(E)}">${m(E)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",B=o==="STR"?`Edit / Change Striker (${h.str||"TBA"})`:o==="NSTR"?`Edit / Change Non-Striker (${h.nstr||"TBA"})`:o==="BWL"?`Edit / Change Bowler (${h.bwl||"TBA"})`:"",G=o?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${m(B)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot" aria-label="Close edit" style="width:30px;height:30px;min-height:30px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${m(o==="STR"?h.str:o==="NSTR"?h.nstr:h.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${O.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${O.slice(0,8).map(E=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${m(E)}">${m(E)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${h.inn} · ${h.bat==="RDM"?"RDM Batting":`${m(b)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${h.ov} Ov${h.tgt>0?` · Target ${h.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${m(f.ourDisplay)}</span>
          <span>${m(b)}: ${m(f.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${f.tone==="win"?"is-win":f.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${m(f.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${m(f.crrText)}${f.target>0?` · RRR ${m(f.rrrText)}`:""} · P'ship ${h.pt.r} (${h.pt.b}b)</div>
        </div>
        ${h.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${h.cor||0}r)</span>${h.co.map(Jr).join("")}</div>`:""}
      </div>

      ${T}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${o==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Tap to edit</small></div>
          <strong>${m(h.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${f.strikerRow?`${f.strikerRow.r} (${f.strikerRow.b}) · ${f.strikerRow.f4}×4 ${f.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${o==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Tap to edit</small></div>
          <strong>${m(h.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${f.nonStrikerRow?`${f.nonStrikerRow.r} (${f.nonStrikerRow.b}) · ${f.nonStrikerRow.f4}×4 ${f.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${o==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Change</small></div>
          <strong>${m(h.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${f.bowlerRow?`${oe(f.bowlerRow.b)}-${f.bowlerRow.m}-${f.bowlerRow.r}-${f.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${G}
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
                <option value="STR">Striker (${m(h.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${m(h.nstr||"Non-Striker")})</option>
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
            ${A.length?`<div class="kdmChipRow" style="margin-top:4px;">${A.map(E=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${m(E.n)}">${m(E.n)} (resume)</button>`).join("")}</div>`:""}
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
                <option value="STR">Striker (${m(h.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${m(h.nstr||"Non-Striker")})</option>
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${m(d.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          ${d.statsSynced||(()=>{try{return localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"}catch{return!1}})()?'<p class="sectionSub" style="margin:8px 0;color:var(--success-text);font-weight:700;">Career stats already synced for this match.</p>':`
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
          ${h.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `};Qt({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&s()?p(s()):u(),onReady:(d,h)=>{const f=d.querySelector(".customSheetBody"),b=()=>{const w=e?s():null;f.innerHTML=w?p(w):u(),S()},g=async(w,k={})=>{if(i||!e)return;const A=s();if(A){i=!0;try{const $=Na(A,w,k);await ya(e,$),tt(),b(),k.complete&&q("Match completed & synced live!")}catch($){zt($)?Ce(()=>b()):q(($==null?void 0:$.message)||"Unable to sync ball")}finally{i=!1}}},S=()=>{var $,x,O,M,T,B,G,E,I,Q,L,U,j,st,C,v,W,R,N,X,rt,Z,et,dt,V;const w=f.querySelector("#liveQuickStartForm");if(w){f.querySelectorAll("[data-qs-overs]").forEach(F=>{F.addEventListener("click",()=>{const Y=f.querySelector("#qsOversInput");Y&&(Y.value=F.dataset.qsOvers)})});const D=()=>{var ct,pt;const F=(ct=f.querySelector("#qsTossWinner"))==null?void 0:ct.value,Y=(pt=f.querySelector("#qsTossDecision"))==null?void 0:pt.value,nt=f.querySelector("#qsBattingSide");nt&&F&&Y&&(nt.value=F==="RDM"&&Y==="BAT"||F==="OPP"&&Y==="BOWL"?"RDM":"OPP")};($=f.querySelector("#qsTossWinner"))==null||$.addEventListener("change",D),(x=f.querySelector("#qsTossDecision"))==null||x.addEventListener("change",D),w.addEventListener("submit",async F=>{if(F.preventDefault(),!i){i=!0;try{const Y=new FormData(w),nt=String(Y.get("opponent")||"").trim(),ct=Math.max(1,Math.min(50,Number(Y.get("overs"))||20)),pt=String(Y.get("tossWinner")||"RDM"),K=String(Y.get("tossDecision")||"BAT"),ot=String(Y.get("battingSide")||"RDM"),gt=String(Y.get("venueName")||"Mahuawan Ground").trim(),yt=String(Y.get("striker")||"").trim(),St=String(Y.get("nonStriker")||"").trim(),H=String(Y.get("bowler")||"").trim(),z={opponent:nt,overs:ct,tossWinner:pt==="OPP"?"OPPONENT":"RDM",tossDecision:K==="BOWL"?"BOWLING":"BATTING",venueName:gt,venue:gt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},at=vs(z,{battingSide:ot,oversLimit:ct,tossWinner:pt,tossDecision:K,striker:yt,nonStriker:St,bowler:H}),ut={...z,...Na(z,at)};e=await ya(null,ut),tt(),b(),q("Live match started!")}catch(Y){zt(Y)?Ce(()=>b()):q((Y==null?void 0:Y.message)||"Unable to start live match")}finally{i=!1}}})}f.querySelectorAll("[data-pick-live-match]").forEach(D=>{D.addEventListener("click",()=>{e=D.dataset.pickLiveMatch,b()})});const k=s();if(!k)return;f.querySelectorAll("[data-tap-edit-slot]").forEach(D=>{D.addEventListener("click",()=>{const F=D.dataset.tapEditSlot;o=o===F?"":F,b()})}),(O=f.querySelector("#btnCloseEditSlot"))==null||O.addEventListener("click",()=>{o="",b()}),f.querySelectorAll("[data-fill-edit-name]").forEach(D=>{D.addEventListener("click",()=>{const F=f.querySelector("#inpEditSlotName");F&&(F.value=D.dataset.fillEditName)})});const A=async D=>{var ct,pt;const F=(pt=(ct=f.querySelector("#inpEditSlotName"))==null?void 0:ct.value)==null?void 0:pt.trim();if(!F){q("Enter a player name");return}const Y=l(k);c(e,Y);const nt=La(Y,o,F,D);o="",await g(nt),q(D==="RENAME"?"Player renamed":"Player switched")};(M=f.querySelector("#btnEditSlotRename"))==null||M.addEventListener("click",()=>A("RENAME")),(T=f.querySelector("#btnEditSlotReplace"))==null||T.addEventListener("click",()=>A("REPLACE")),f.querySelectorAll("[data-quick-next-bowler]").forEach(D=>{D.addEventListener("click",async()=>{const F=l(k);c(e,F),await g(La(F,"BWL",D.dataset.quickNextBowler,"REPLACE")),q(`Bowler: ${D.dataset.quickNextBowler}`)})}),(B=f.querySelector("#btnConfirmNextBowler"))==null||B.addEventListener("click",async()=>{var Y,nt;const D=(nt=(Y=f.querySelector("#inpNextBowlerPrompt"))==null?void 0:Y.value)==null?void 0:nt.trim();if(!D){q("Select next bowler");return}const F=l(k);c(e,F),await g(La(F,"BWL",D,"REPLACE"))}),f.querySelectorAll("[data-toggle-extra]").forEach(D=>{D.addEventListener("click",()=>{const F=D.dataset.toggleExtra;n=n===F?"NONE":F,n!=="NB"&&(r=!1),b()})}),(G=f.querySelector("#btnClearExtraMod"))==null||G.addEventListener("click",()=>{n="NONE",r=!1,b()}),(E=f.querySelector("#btnToggleNbBye"))==null||E.addEventListener("click",()=>{r=!r,b()}),f.querySelectorAll("[data-score-runs]").forEach(D=>{D.addEventListener("click",async()=>{const F=Number(D.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&F===0){q("Bye/Leg Bye needs at least 1 run");return}const Y=l(k);c(e,Y);const nt=Sr(Y,{runs:F,extraType:n,nbBye:r});n="NONE",r=!1,await g(nt)})}),(I=f.querySelector("[data-score-custom-5]"))==null||I.addEventListener("click",async()=>{const D=l(k);c(e,D);const F=Sr(D,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(F)}),(Q=f.querySelector("#btnScrSwapStrike"))==null||Q.addEventListener("click",async()=>{const D=l(k);c(e,D),await g(M0(D))}),(L=f.querySelector("#btnScrUndo"))==null||L.addEventListener("click",async()=>{const D=Ba(e),F=D.pop();F&&(Bi(e,D),await g(JSON.parse(F)),q("Undid last action"))}),f.querySelectorAll("[data-close-subpanel]").forEach(D=>{D.addEventListener("click",()=>{a="",b()})}),(U=f.querySelector("#btnScrToggleWicket"))==null||U.addEventListener("click",()=>{a=a==="WICKET"?"":"WICKET",b()}),(j=f.querySelector("#scrDismissal"))==null||j.addEventListener("change",D=>{const F=f.querySelector("#scrOutBatterWrap");F&&(F.style.display=D.target.value==="run out"?"block":"none")}),f.querySelectorAll("[data-fill-next-batter]").forEach(D=>{D.addEventListener("click",()=>{const F=f.querySelector("#scrNextBatter");F&&(F.value=D.dataset.fillNextBatter)})}),(st=f.querySelector("#btnScrConfirmWicket"))==null||st.addEventListener("click",async()=>{var gt,yt,St,H,z,at,ut;const D=l(k),F=((gt=f.querySelector("#scrDismissal"))==null?void 0:gt.value)||"b",Y=((yt=f.querySelector("#scrOutSide"))==null?void 0:yt.value)||"STR",nt=((H=(St=f.querySelector("#scrFielder"))==null?void 0:St.value)==null?void 0:H.trim())||"",ct=Number((z=f.querySelector("#scrWicketRuns"))==null?void 0:z.value)||0,pt=((ut=(at=f.querySelector("#scrNextBatter"))==null?void 0:at.value)==null?void 0:ut.trim())||"";c(e,D),a="";const K=n;n="NONE",r=!1;const ot=Sr(D,{runs:ct,extraType:K,isWicket:!0,dismissal:F,fielder:nt,outSide:Y,nextBatter:pt});await g(ot)}),(C=f.querySelector("#btnScrRetireToggle"))==null||C.addEventListener("click",()=>{a=a==="RETIRE"?"":"RETIRE",b()}),(v=f.querySelector("#btnScrConfirmRetire"))==null||v.addEventListener("click",async()=>{var nt,ct,pt;const D=l(k),F=((nt=f.querySelector("#scrRetireWho"))==null?void 0:nt.value)||"STR",Y=((pt=(ct=f.querySelector("#scrRetireNext"))==null?void 0:ct.value)==null?void 0:pt.trim())||"";c(e,D),a="",await g(E0(D,{who:F,nextBatter:Y}))}),(W=f.querySelector("#btnScrPenaltyToggle"))==null||W.addEventListener("click",()=>{a=a==="PENALTY"?"":"PENALTY",b()}),(R=f.querySelector("#btnScrConfirmPenalty"))==null||R.addEventListener("click",async()=>{var nt,ct,pt;const D=l(k),F=Math.max(1,Number((nt=f.querySelector("#scrPenaltyRuns"))==null?void 0:nt.value)||5),Y=((pt=(ct=f.querySelector("#scrPenaltyNote"))==null?void 0:ct.value)==null?void 0:pt.trim())||"";c(e,D),a="",await g(Sr(D,{runs:F,extraType:"PEN",commentary:Y?`Penalty +${F} (${Y})`:""}))}),(N=f.querySelector("#btnScrSwitchInnings"))==null||N.addEventListener("click",()=>{a=a==="INNINGS"?"":"INNINGS",b()}),(X=f.querySelector("#btnScrConfirmInnings"))==null||X.addEventListener("click",async()=>{var Y,nt,ct,pt,K,ot;const D=l(k);c(e,D),a="";const F=T0(D,{striker:((nt=(Y=f.querySelector("#scrInnStriker"))==null?void 0:Y.value)==null?void 0:nt.trim())||"",nonStriker:((pt=(ct=f.querySelector("#scrInnNonStriker"))==null?void 0:ct.value)==null?void 0:pt.trim())||"",bowler:((ot=(K=f.querySelector("#scrInnBowler"))==null?void 0:K.value)==null?void 0:ot.trim())||""});await g(F),q("2nd Innings started")}),(rt=f.querySelector("#btnScrFinishToggle"))==null||rt.addEventListener("click",()=>{a=a==="FINISH"?"":"FINISH",b()}),(Z=f.querySelector("#btnScrFinishPoster"))==null||Z.addEventListener("click",async()=>{try{await Hs({match:k,liveState:l(k),brandLogo:Mt()})}catch{q("Unable to export match poster")}}),(et=f.querySelector("#btnScrConfirmFinish"))==null||et.addEventListener("click",async()=>{var K,ot,gt,yt;const D=l(k),F=((K=f.querySelector("#scrFinishResult"))==null?void 0:K.value)||"",Y=((gt=(ot=f.querySelector("#scrFinishPotm"))==null?void 0:ot.value)==null?void 0:gt.trim())||"",nt=!!((yt=f.querySelector("#scrFinishAutoSync"))!=null&&yt.checked);let ct=!!k.statsSynced;try{!ct&&localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"&&(ct=!0)}catch{}a="";const pt=Na(k,D,{complete:!0,result:F,potm:Y});nt&&!ct&&(pt.statsSynced=!0,pt.note=k.note||"");try{if(await ya(e,pt),nt&&!ct){const St=A0({match:k,liveState:D,players:y.players,stats:y.stats});for(const H of St)await Bt("PlayerStats",H.playerId,H.payload);try{localStorage.setItem(`rdm_apk_stats_synced_${e}`,"1")}catch{}St.length?q(`Match finished · ${St.length} player stats synced!`):q("Match completed & synced live!")}else q("Match completed & synced live!");tt(),h()}catch(St){zt(St)?Ce(()=>b()):q((St==null?void 0:St.message)||"Unable to finish match")}}),(dt=f.querySelector("#btnScrShare"))==null||dt.addEventListener("click",()=>{Jc(k,Pn(k))}),(V=f.querySelector("#btnScrViewPublic"))==null||V.addEventListener("click",()=>{h(),Qc(e)})};S()}})}async function Zc(t){const e=Tt(),n=e?await zd():!0;tp({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>Gi(),onSubscribeProgress:r=>Xd(r),onDownload:async()=>e?await Yd(t.apkUrl||Yr()):(zi(t.apkUrl||Yr()),q(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function Fn(t=!1){const e=Kn();if(!e.hasUpdate)return t&&q(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await cu({checkResult:e,forcePrompt:t,onPrompt:r=>Zc(r)});return!!(n!=null&&n.prompted)}function bg(){if(Hc())return;const t=Date.now();if(t-P.lastBackPressAt<2e3){Gd();return}P.lastBackPressAt=t,q("Press back again to exit RDM Official")}function yg(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:650)}function ks(){const t=document.getElementById("btnOpenAlerts");if(!t)return;const e=Al();let n=t.querySelector(".topAlertDot");e>0&&!n?(n=document.createElement("span"),n.className="topAlertDot",n.setAttribute("aria-hidden","true"),t.appendChild(n)):e===0&&n&&n.remove()}async function vg(){On(P.theme),Gu(o=>{const a=(y.players||[]).find(i=>String((i==null?void 0:i.id)||"")===String(o||"").trim());return a!=null&&a.image?or(a.image):""}),Xu(),yg(),requestAnimationFrame(()=>hr());try{const o=new URLSearchParams(window.location.search).get("key")||"";if(o.trim()){const a=await pd(o);(a==null?void 0:a.role)==="admin"?(P.portalMode="admin",P.screen="portalAuth"):(a==null?void 0:a.role)==="player"&&a.playerId&&(P.portalMode="player",P.portalPlayerId=a.playerId,P.screen="playerPortal")}}catch{}const t=Co();ht.length=0,t.screen==="public"&&(t.publicTab||"home")!=="home"?ht.push({...t,screen:"public",publicTab:"home",detailPlayerId:null},t):ht.push(t);try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(t))}catch{}window.addEventListener("popstate",()=>{if(De()){ul();try{window.history.pushState({rdmIdx:ht.length-1},"",ae(ht[ht.length-1]))}catch{}return}if(P.drawerOpen){be(!1);try{window.history.pushState({rdmIdx:ht.length-1},"",ae(ht[ht.length-1]))}catch{}return}ht.length>1&&(ht.pop(),Kr(ht[ht.length-1]))}),await Vd(bg),nu().then(o=>{P.biometricAvailable=!!o}).catch(()=>{}),window.addEventListener("rdm-pwa-ready",()=>{P.screen==="subpage"&&P.morePage==="download"&&tt()}),await Wt();const e=async()=>{try{if(await Xi(),!bp())return;if((await Mr()).allRuntimeGranted){ts();return}Tt()&&(ts(),await Yi());return}catch{}};window.addEventListener("rdm-alerts-updated",ks);let n=Date.now(),r=!1;fr(y).catch(()=>{}),e(),Ga().then(o=>{var a;(a=o==null?void 0:o.otaResult)!=null&&a.updated&&q(`Updated silently to v${o.otaResult.otaVersion||""}`),Fn(!1)}).catch(()=>{}),Jd(()=>{Wt().then(()=>{fr(y).catch(()=>{}),De()?r=!0:tt()}).catch(()=>{});const o=Date.now();o-n<3e4||(n=o,Ga().then(()=>{Fn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{Tr().catch(()=>{}),Wt().then(()=>{fr(y).catch(()=>{}),De()?r=!0:tt()}).catch(()=>{})}),window.addEventListener("offline",()=>{De()||tt()}),window.addEventListener("rdm-sync-queue-changed",()=>{De()||tt()}),window.addEventListener("rdm-overlay-closed",()=>{r&&!De()&&(r=!1,tt(),Fn(!1))}),_u(()=>{fr(y).catch(()=>{});const o=document.activeElement,a=o&&(o.tagName==="INPUT"||o.tagName==="TEXTAREA"||o.tagName==="SELECT");!De()&&!a?(r=!1,tt(),Fn(!1)):r=!0}),Iu(({role:o,playerId:a,verified:i})=>{if(i&&o==="player"&&a&&(P.portalPlayerId=a,P.screen==="playerAuth")){P.portalMode="player",kt({screen:"playerPortal"},{replace:!0}),hr();return}P.portalMode==="admin"?i&&o==="admin"?kt({screen:"admin",adminTab:"overview"},{replace:!0}):kt({screen:"portalAuth"},{replace:!0}):P.screen==="portalAuth"&&i&&o==="admin"?kt({screen:"admin",adminTab:"overview"},{replace:!0}):P.screen==="admin"&&!(i&&o==="admin")?kt({screen:"portalAuth"},{replace:!0}):P.screen==="playerPortal"&&!Qe(P.portalPlayerId||Me())?kt({screen:"playerAuth",playerAuthSelectedId:P.portalPlayerId||Me()||"RDM001"},{replace:!0}):tt(),hr()}),setTimeout(()=>hr(),1200)}vg();od();export{xs as W};
