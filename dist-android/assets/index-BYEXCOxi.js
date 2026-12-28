(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();const Zc=[{top:"7%",left:"10%",size:13,color:"#F59E0B",delay:"0s"},{top:"14%",right:"9%",size:12,color:"#7C3AED",delay:"0.8s"},{top:"26%",left:"5%",size:10,color:"#E11D48",delay:"1.6s"},{top:"35%",right:"5%",size:11,color:"#0D9488",delay:"1.1s"},{top:"46%",left:"6%",size:12,color:"#2563EB",delay:"0.4s"},{top:"57%",right:"7%",size:13,color:"#E11D48",delay:"0.5s"},{top:"69%",left:"9%",size:11,color:"#F59E0B",delay:"1.9s"},{top:"81%",right:"11%",size:12,color:"#0D9488",delay:"1.3s"},{top:"90%",left:"16%",size:10,color:"#7C3AED",delay:"0.9s"}],td=[{top:"5%",left:"34%",size:5,color:"#2563EB"},{top:"11%",left:"72%",size:5,color:"#F59E0B"},{top:"22%",right:"16%",size:4,color:"#0D9488"},{top:"31%",right:"8%",size:5,color:"#E11D48"},{top:"42%",left:"4%",size:5,color:"#0D9488"},{top:"52%",left:"18%",size:4,color:"#7C3AED"},{top:"63%",right:"5%",size:5,color:"#2563EB"},{top:"74%",left:"5%",size:5,color:"#D97706"},{top:"84%",right:"22%",size:4,color:"#E11D48"},{top:"93%",right:"34%",size:5,color:"#0284C7"}],ed=[{top:"20%",left:"2.5%",color:"#7C3AED",svg:'<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="1.6"/>',cls:"rdmFloatMid"},{top:"49%",right:"2.5%",color:"#0D9488",svg:'<polygon points="12,3 22,20 2,20" fill="none" stroke="currentColor" stroke-width="1.6"/>',cls:"rdmFloatSlow"},{top:"76%",left:"3%",color:"#F59E0B",svg:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/>',cls:"rdmFloatMid"}];function ha(t){return`top:${t.top};${t.left?`left:${t.left};`:""}${t.right?`right:${t.right};`:""}`}function nd(){let t=document.getElementById("rdmApkDeskDecor");if(t&&t.dataset.v==="5")return;t&&t.remove(),t=document.createElement("div"),t.id="rdmApkDeskDecor",t.dataset.v="5",t.className="rdmApkDeskDecor",t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;";const e=Zc.map(i=>`<svg viewBox="0 0 24 24" class="rdmApkSparkle rdmTwinkle" style="position:absolute;${ha(i)}width:${i.size}px;height:${i.size}px;color:${i.color};animation-delay:${i.delay};pointer-events:none;"><path fill="currentColor" d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z"/></svg>`).join(""),n=td.map(i=>`<span class="rdmApkDot" style="position:absolute;${ha(i)}width:${i.size}px;height:${i.size}px;border-radius:9999px;background:${i.color};pointer-events:none;"></span>`).join(""),r=ed.map(i=>`<svg viewBox="0 0 24 24" class="rdmApkShape ${i.cls}" style="position:absolute;${ha(i)}width:17px;height:17px;color:${i.color};pointer-events:none;">${i.svg}</svg>`).join("");t.innerHTML=`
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
  `,document.body.insertBefore(t,document.body.firstChild)}const Rs=["#2563EB","#0D9488","#D97706","#7C3AED"];function rd(){return`<svg aria-hidden="true" class="rdmApkBannerCollage" viewBox="0 0 480 160" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.24;">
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
  </svg>`}function Ls(){document.querySelectorAll(".heroBannerCard, .apkPosterBanner").forEach(t=>{t.dataset.rdmBannerDecor!=="3"&&(t.querySelectorAll(".rdmApkBannerHairline,.rdmApkBannerCollage").forEach(e=>e.remove()),t.dataset.rdmBannerDecor="3",t.insertAdjacentHTML("afterbegin",`<span class="rdmApkBannerHairline" aria-hidden="true" style="position:absolute;top:0;left:20px;right:20px;height:1.5px;pointer-events:none;z-index:2;"></span>${rd()}`))}),document.querySelectorAll(".kpiStripGrid > .kpiCardBtn").forEach((t,e)=>{if(t.dataset.rdmKpiDecor==="3")return;t.querySelectorAll(".rdmApkKpiHairline,.rdmApkKpiRingBg,.rdmApkMiniRing").forEach(r=>r.remove()),t.dataset.rdmKpiDecor="3";const n=Rs[e%Rs.length];t.style.setProperty("--kpi-hex",n),t.insertAdjacentHTML("beforeend",`
      <span class="rdmApkKpiHairline" aria-hidden="true" style="position:absolute;top:0;left:12px;right:12px;height:2.5px;pointer-events:none;"></span>
      <svg viewBox="0 0 90 90" class="rdmApkKpiRingBg" aria-hidden="true" style="position:absolute;right:-16px;bottom:-16px;width:74px;height:74px;opacity:0.13;pointer-events:none;">
        <circle cx="58" cy="58" r="28" fill="none" stroke="${n}" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="58" cy="58" r="16" fill="none" stroke="${n}" stroke-width="1.4"/>
        <circle cx="58" cy="58" r="4.5" fill="${n}"/>
      </svg>
    `)}),document.querySelectorAll(".rdmApkSparkDivider").forEach(t=>t.remove())}function ad(){nd(),Ls();const t=document.getElementById("appViewport")||document.getElementById("rdmAppRoot");if(t&&typeof MutationObserver=="function"){let e=0;new MutationObserver(()=>{clearTimeout(e),e=setTimeout(Ls,50)}).observe(t,{childList:!0,subtree:!0})}}const Mt={versionName:"1.3.1",versionCode:6},Bi="https://rehandominatorsmahuawan.github.io/metadata.json",od="https://rehandominatorsmahuawan.github.io/version.json",sd="https://rehandominatorsmahuawan.github.io/ota/manifest.json",id=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],Ns={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Di(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(Ns,n)?Ns[n]:e}function Da(t="0.0.0",e="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),i=n(e),a=Math.max(r.length,i.length,3);for(let s=0;s<a;s++){const o=r[s]||0,l=i[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const J={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:Mt.versionName,metadataUrl:Bi,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png?v=38000",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},ie={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Ia={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},Pe=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=Ia[t[0]])==null?void 0:n.nick)||"",bio:((r=Ia[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),ar=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],or=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function E(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,i=>n[i]||i);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(a,s,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,a=>a.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function f(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Zt(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function un(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function sr(t,e=""){const n=String(t||"").trim();return un(n)?e&&!un(e)?e:J.logoPath:n}const $o=[{id:"royal",label:"Daylight Sapphire",desc:"Light Canvas · Sapphire & Indigo Accents",dark:!1,statusBg:"#F3F6FC",swatches:["#F3F6FC","#FFFFFF","#2563EB"]},{id:"midnight",label:"Midnight Multi-Hue",desc:"Rich Midnight · Luminous Sapphire & Violet",dark:!0,statusBg:"#080C15",swatches:["#080C15","#101829","#3B82F6"]}],ld=new Set(["dark","floodlight","obsidian","midnight","turf-night","amethyst","ember","arctic-dark","graphite","carbon","night"]),cd=new Map($o.map(t=>[t.id,t]));function Ao(t){const e=String(t||"").trim().toLowerCase();return ld.has(e)?"midnight":"royal"}function Po(t){return cd.get(Ao(t))||$o[0]}async function dd(){return null}const On=new Uint8Array(512),Oa=new Uint8Array(256);(()=>{let t=1;for(let e=0;e<255;e++)On[e]=t,Oa[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)On[e]=On[e-255]})();function Ii(t,e){return t===0||e===0?0:On[Oa[t]+Oa[e]]}function ud(t){let e=[1];for(let n=0;n<t;n++){const r=new Array(e.length+1).fill(0),i=On[n];for(let a=0;a<e.length;a++)r[a]^=e[a],r[a+1]^=Ii(e[a],i);e=r}return e}function pd(t,e){const n=ud(e),r=new Uint8Array(t.length+e);r.set(t,0);for(let i=0;i<t.length;i++){const a=r[i];if(a!==0)for(let s=0;s<n.length;s++)r[i+s]^=Ii(n[s],a)}return r.slice(t.length)}const Oi={1:{size:21,cap:17,total:26,ec:7,blocks:1,align:[]},2:{size:25,cap:32,total:44,ec:10,blocks:1,align:[6,18]},3:{size:29,cap:53,total:70,ec:15,blocks:1,align:[6,22]},4:{size:33,cap:78,total:100,ec:20,blocks:1,align:[6,26]},5:{size:37,cap:106,total:134,ec:26,blocks:1,align:[6,30]},6:{size:41,cap:134,total:172,ec:18,blocks:2,align:[6,34]}};function hd(t){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(t));const e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n)&255);return e}function fd(t){for(let e=1;e<=6;e++)if(t<=Oi[e].cap)return e;return 6}function md(t,e){const n=e.total-e.ec*e.blocks,r=Math.min(t.length,e.cap),i=[],a=(h,m)=>{for(let b=m-1;b>=0;b--)i.push(h>>b&1)};a(4,4),a(r,8);for(let h=0;h<r;h++)a(t[h],8);const s=n*8-i.length;for(let h=0;h<Math.min(4,Math.max(0,s));h++)i.push(0);for(;i.length%8!==0;)i.push(0);const o=[];for(let h=0;h<i.length;h+=8){let m=0;for(let b=0;b<8;b++)m=m<<1|i[h+b];o.push(m)}let l=0;for(;o.length<n;)o.push(l%2===0?236:17),l++;const c=Math.floor(n/e.blocks),d=[],p=[];for(let h=0;h<e.blocks;h++){const m=new Uint8Array(o.slice(h*c,(h+1)*c));d.push(m),p.push(pd(m,e.ec))}const u=[];for(let h=0;h<c;h++)for(let m=0;m<e.blocks;m++)u.push(d[m][h]);for(let h=0;h<e.ec;h++)for(let m=0;m<e.blocks;m++)u.push(p[m][h]);return u}function gd(t){const e=8|t&7;let n=e<<10;const r=1335;for(let i=14;i>=10;i--)n>>i&1&&(n^=r<<i-10);return(e<<10|n)^21522}function bd(t){const e=t.size,n=Array.from({length:e},()=>new Int8Array(e).fill(-1)),r=Array.from({length:e},()=>new Uint8Array(e)),i=(o,l,c)=>{o<0||o>=e||l<0||l>=e||(n[o][l]=c?1:0,r[o][l]=1)},a=(o,l)=>{for(let c=-1;c<=7;c++)for(let d=-1;d<=7;d++){const p=o+c,u=l+d;if(p<0||p>=e||u<0||u>=e)continue;const h=c===0||c===6||d===0||d===6,m=c>=2&&c<=4&&d>=2&&d<=4,b=c>=0&&c<=6&&d>=0&&d<=6;i(p,u,b&&(h||m)?1:0)}};a(0,0),a(0,e-7),a(e-7,0);for(let o=8;o<e-8;o++){const l=o%2===0?1:0;r[6][o]||i(6,o,l),r[o][6]||i(o,6,l)}const s=t.align;for(const o of s)for(const l of s)if(!(o===6&&l===6||o===6&&l===e-7||o===e-7&&l===6))for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){const p=Math.max(Math.abs(c),Math.abs(d))===2||c===0&&d===0;i(o+c,l+d,p?1:0)}i(e-8,8,1);for(let o=0;o<9;o++)r[8][o]||(r[8][o]=1),r[o][8]||(r[o][8]=1);for(let o=0;o<8;o++)r[8][e-1-o]=1,o<7&&(r[e-1-o][8]=1);return{n:e,grid:n,reserved:r}}function yd(t,e,n){const r=t.n,i=t.grid.map(u=>Int8Array.from(u)),a=t.reserved;let s=0;const o=e.length*8,l=(u,h)=>{switch(n){case 0:return(u+h)%2===0;case 1:return u%2===0;case 2:return h%3===0;case 3:return(u+h)%3===0;case 4:return(Math.floor(u/2)+Math.floor(h/3))%2===0;case 5:return u*h%2+u*h%3===0;case 6:return(u*h%2+u*h%3)%2===0;default:return((u+h)%2+u*h%3)%2===0}};let c=!0;for(let u=r-1;u>0;u-=2){u===6&&u--;for(let h=0;h<r;h++){const m=c?r-1-h:h;for(let b=0;b<2;b++){const g=u-b;if(a[m][g])continue;let S=0;s<o&&(S=e[s>>3]>>7-(s&7)&1,s++),i[m][g]=l(m,g)?S^1:S}}c=!c}const d=gd(n),p=u=>d>>u&1;for(let u=0;u<=5;u++)i[8][u]=p(14-u);i[8][7]=p(8),i[8][8]=p(7),i[7][8]=p(6);for(let u=0;u<=5;u++)i[5-u][8]=p(u);for(let u=0;u<=7;u++)i[8][r-1-u]=p(u);for(let u=0;u<=6;u++)i[r-1-u][8]=p(14-u);return i}function vd(t){const e=t.length;let n=0;for(let r=0;r<e;r++){let i=1;for(let a=1;a<e;a++)t[r][a]===t[r][a-1]?i++:(i>=5&&(n+=3+(i-5)),i=1);i>=5&&(n+=3+(i-5))}for(let r=0;r<e;r++){let i=1;for(let a=1;a<e;a++)t[a][r]===t[a-1][r]?i++:(i>=5&&(n+=3+(i-5)),i=1);i>=5&&(n+=3+(i-5))}for(let r=0;r<e-1;r++)for(let i=0;i<e-1;i++){const a=t[r][i];a===t[r][i+1]&&a===t[r+1][i]&&a===t[r+1][i+1]&&(n+=3)}return n}function Fi(t){const e=hd(String(t||"https://rehandominatorsmahuawan.github.io/")),n=fd(e.length),r=Oi[n],i=md(e,r),a=bd(r);let s=null,o=1/0;for(let l=0;l<8;l++){const c=yd(a,i,l),d=vd(c);d<o&&(o=d,s=c)}return s}function Jr(t,e,n,r,i,a={}){const s=Fi(e),o=s.length,l=a.quietModules??2,c=o+l*2,d=i/c,p=a.fg||"#0F172A",u=a.bg||"#FFFFFF";t.save(),t.fillStyle=u,t.fillRect(n,r,i,i),t.fillStyle=p;for(let h=0;h<o;h++)for(let m=0;m<o;m++)if(s[h][m]===1){const b=n+(m+l)*d,g=r+(h+l)*d;t.fillRect(b,g,Math.ceil(d*1.02),Math.ceil(d*1.02))}t.restore()}function Ui(t,e=112,n={}){const r=Fi(t),i=r.length,a=n.quietModules??2,s=i+a*2,o=n.fg||"#0F172A",l=n.bg||"#FFFFFF";let c="";for(let d=0;d<i;d++)for(let p=0;p<i;p++)r[d][p]===1&&(c+=`M${p+a},${d+a}h1v1h-1z`);return`<svg viewBox="0 0 ${s} ${s}" width="${e}" height="${e}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${s}" height="${s}" fill="${l}"/><path d="${c}" fill="${o}"/></svg>`}const Pt={matchTab:"commentary",commFilter:"ALL",recordsTab:"leaderboards",calYear:new Date().getFullYear(),calMonth:new Date().getMonth(),calSelected:""};function Bs(t){const e=String(t||"").trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);return e?{runs:Number(e[1])||0,wkts:e[2]!==void 0?Number(e[2]):null}:null}function Fn(t){const e=String((t==null?void 0:t.result)||(t==null?void 0:t.matchResult)||"").toLowerCase(),n=Bs(t==null?void 0:t.ourScore),r=Bs(t==null?void 0:t.oppScore);return/\b(won|win|beat|victory|champion)\b/.test(e)&&!/\b(lost|loss)\b/.test(e)?"W":/\b(lost|loss|defeat)\b/.test(e)?"L":/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(e)?"T":n&&r&&String((t==null?void 0:t.ourScore)||"").trim()&&String((t==null?void 0:t.oppScore)||"").trim()?n.runs>r.runs?"W":n.runs<r.runs?"L":"T":""}function Sd(t){const e=String((t==null?void 0:t.date)||(t==null?void 0:t.matchDate)||"").trim();if(!e)return"";if(/^\d{4}-\d{2}-\d{2}/.test(e))return e.slice(0,10);const n=Date.parse(e);if(!Number.isFinite(n))return"";const r=new Date(n);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function Ds(t){const e=String(t||"").trim().toUpperCase();return e==="4"?"is-four":e==="6"?"is-six":e.includes("W")&&!e.startsWith("WD")?"is-wicket":e.startsWith("WD")||e.startsWith("NB")||e.startsWith("LB")||e.startsWith("B")?"is-extra":""}function fa(t,e){const n=String(t||"").trim().toUpperCase(),r=e?` by ${e}`:"";return n==="6"?["SIX! Over the boundary!",`Massive hit${r}`]:n==="4"?["FOUR! Crisp boundary!",`Raced to the rope${r}`]:n.includes("W")&&!n.startsWith("WD")?["WICKET! Breakthrough!",`Batter departs${r}`]:n.startsWith("WD")?["Wide ball",`Extra run${r}`]:n.startsWith("NB")?["No ball",`Extra run & free hit${r}`]:n==="0"||n==="•"||n==="."?["Dot ball",`Tight delivery${r}`]:/^[123]$/.test(n)?[`${n} run${n==="1"?"":"s"}`,`Rotating strike${r}`]:[`Ball: ${t||"0"}`,`Match update${r}`]}function wd({state:t,parseLiveMatchState:e}){var l,c;const n=t.matches||[],r=t.players||[],i=t.honours||[],a=t.availability||[],s=n.find(d=>/live|progress|innings/i.test(String(d.status||d.matchStatus||"")))||n.find(d=>e==null?void 0:e(d))||n[0]||null;let o="";if(Pt.matchTab==="commentary")if(!s)o='<p class="sectionSub">No matches added yet.</p>';else{const d=e==null?void 0:e(s),p=[];if(d){(d.oh||[]).forEach((b,g)=>{const S=b.o??b.over??g+1;(Array.isArray(b.bl||b.balls)?b.bl||b.balls:[]).forEach((k,$)=>{const[A,_]=fa(k,b.b||b.bowler||"");p.push({over:`${Math.max(0,Number(S)-1)}.${$+1}`,tok:String(k),t:A,s:_})})});const m=Math.floor((((c=(l=d.s)==null?void 0:l[d.bat])==null?void 0:c.b)||0)/6);(d.co||[]).forEach((b,g)=>{const[S,w]=fa(b,d.bwl||"");p.push({over:`${m}.${g+1}`,tok:String(b),t:S,s:w})}),!p.length&&Array.isArray(d.rb)&&d.rb.forEach((b,g)=>{const[S,w]=fa(b,d.bwl||"");p.push({over:`#${g+1}`,tok:String(b),t:S,s:w})})}const u=p.reverse().filter(m=>{const b=m.tok.toUpperCase();return Pt.commFilter==="BOUNDARY"?b==="4"||b==="6":Pt.commFilter==="WICKET"?b.includes("W")&&!b.startsWith("WD"):!0}),h=d?((d.rb&&d.rb.length?d.rb:d.co)||[]).slice(-10):[];o=`
        <div class="suiteSubHead">
          <div>
            <strong>RDM vs ${f(s.opponent||"Opponent")}</strong>
            <span>${f(s.ourScore||"0/0")} vs ${f(s.oppScore||"0/0")}</span>
          </div>
          <div class="filterRow filterRowAuto" style="margin:0;">
            ${[["ALL","All"],["BOUNDARY","4s/6s"],["WICKET","Wkts"]].map(([m,b])=>`<button type="button" class="segTab ${Pt.commFilter===m?"active":""}" data-suite-comm="${m}">${b}</button>`).join("")}
          </div>
        </div>
        ${h.length?`<div class="suiteBalls">${h.map(m=>`<span class="suiteBallPill ${Ds(m)}">${f(m)}</span>`).join("")}</div>`:""}
        <div class="suiteCommList">
          ${u.length?u.slice(0,32).map(m=>`
            <div class="suiteCommRow">
              <span class="suiteCommOver num">${f(m.over)}</span>
              <span class="suiteBallPill ${Ds(m.tok)}">${f(m.tok)}</span>
              <div class="suiteCommCopy"><strong>${f(m.t)}</strong><span>${f(m.s)}</span></div>
            </div>
          `).join(""):'<p class="sectionSub">Use Live Match Scorer to stream ball-by-ball commentary here.</p>'}
        </div>
      `}else if(Pt.matchTab==="poll"){const d={in:[],out:[],pending:[]};r.forEach(S=>{const w=a.find($=>String($.playerId||"").toUpperCase()===String(S.id||"").toUpperCase()),k=String((w==null?void 0:w.status)||"").toUpperCase();k==="AVAILABLE"||k==="IN"||k==="YES"?d.in.push(S):k==="UNAVAILABLE"||k==="OUT"||k==="NO"?d.out.push(S):d.pending.push(S)});const p=Math.max(1,r.length),u=n.find(S=>!Fn(S))||s,h=(u==null?void 0:u.opponent)||"Next Match",m=(u==null?void 0:u.date)||"Date TBA",b=d.pending.map(S=>S.name).join(", "),g=encodeURIComponent(`Assalamu Alaikum Team RDM! Confirm availability for vs ${h} (${m}).
In: ${d.in.length} | Out: ${d.out.length} | Pending: ${d.pending.length}${b?`
Waiting: ${b}`:""}`);o=`
      <div class="suitePollGrid">
        <div class="suitePollBox in"><strong class="num">${d.in.length}</strong><span>In</span></div>
        <div class="suitePollBox out"><strong class="num">${d.out.length}</strong><span>Out</span></div>
        <div class="suitePollBox pending"><strong class="num">${d.pending.length}</strong><span>Pending</span></div>
      </div>
      <div class="suiteProgress">
        <div style="width:${d.in.length/p*100}%;background:#059669;"></div>
        <div style="width:${d.out.length/p*100}%;background:#DC2626;"></div>
        <div style="width:${d.pending.length/p*100}%;background:#D97706;"></div>
      </div>
      <div class="suiteChipWrap">${d.pending.length?d.pending.map(S=>`<span class="suiteChip pending">${f(S.name)}</span>`).join(""):'<span class="suiteChip in">All players responded!</span>'}</div>
      <a class="btnPrimary btnSm" href="https://wa.me/?text=${g}" target="_blank" rel="noopener" style="width:100%;justify-content:center;display:inline-flex;margin-top:8px;">Send WhatsApp Poll Reminder</a>
    `}else if(Pt.matchTab==="calendar"){const d=Pt.calYear,p=Pt.calMonth,u=new Date(d,p,1).toLocaleDateString("en-IN",{month:"long",year:"numeric"}),h=new Date(d,p,1).getDay(),m=new Date(d,p+1,0).getDate(),b=new Map;n.forEach(w=>{const k=Sd(w);k&&(b.has(k)||b.set(k,[]),b.get(k).push(w))});let g=["S","M","T","W","T","F","S"].map(w=>`<div class="suiteCalHead">${w}</div>`).join("");for(let w=0;w<h;w++)g+='<div class="suiteCalCell empty"></div>';for(let w=1;w<=m;w++){const k=`${d}-${String(p+1).padStart(2,"0")}-${String(w).padStart(2,"0")}`,A=(b.get(k)||[]).length>0;g+=`<button type="button" class="suiteCalCell ${A?"has-match":""} ${Pt.calSelected===k?"selected":""}" data-suite-day="${k}"><span>${w}</span>${A?'<i class="suiteCalDot"></i>':""}</button>`}const S=Pt.calSelected?b.get(Pt.calSelected)||[]:n.filter(w=>!Fn(w)).slice(0,3);o=`
      <div class="suiteCalNav">
        <button type="button" class="btnSecondary btnSm" data-suite-cal="-1">‹</button>
        <strong>${f(u)}</strong>
        <button type="button" class="btnSecondary btnSm" data-suite-cal="1">›</button>
      </div>
      <div class="suiteCalGrid">${g}</div>
      <div style="margin-top:10px;">
        ${S.length?S.map(w=>`
          <div class="listRowItem">
            <div><strong style="font-size:0.86rem;">RDM vs ${f(w.opponent||"Opponent")}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);">${f(w.date||"TBA")}${w.venue?" · "+f(w.venue):""}</span></div>
            <span class="tagChip">${Fn(w)?"Done":"Match"}</span>
          </div>
        `).join(""):'<p class="sectionSub">No fixtures on this date.</p>'}
      </div>
    `}else{const d=n.filter(u=>String(u.potm||"").trim()).slice(0,4),p=i.slice(0,4);o=`
      <div class="suiteBoardCard">
        <h4>MOTM Posters</h4>
        ${d.length?d.map((u,h)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${f(u.potm)}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">vs ${f(u.opponent||"Opponent")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-motm="${h}">Share</button></div>`).join(""):'<p class="sectionSub">Assign Player of the Match to unlock posters.</p>'}
      </div>
      <div class="suiteBoardCard" style="margin-top:10px;">
        <h4>Champion Posters</h4>
        ${p.length?p.map((u,h)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${f(u.title||u.tournament||"Champion")}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">${f(u.year||"")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-champ="${h}">Share</button></div>`).join(""):'<p class="sectionSub">Add team honours to unlock posters.</p>'}
      </div>
    `}return`
    <article class="surfaceCard suiteCard">
      <span class="sectionKicker">Matchday Suite</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Commentary, Poll, Calendar &amp; Posters</h3>
      <div class="filterRow filterRowAuto" style="margin-bottom:12px;">
        ${[["commentary","Commentary"],["poll","Availability"],["calendar","Calendar"],["posters","Posters"]].map(([d,p])=>`<button type="button" class="segTab ${Pt.matchTab===d?"active":""}" data-suite-mtab="${d}">${p}</button>`).join("")}
      </div>
      ${o}
    </article>
  `}function kd({state:t}){const e=t.players||[],n=t.stats||[],r=t.matches||[];let i="";if(Pt.recordsTab==="leaderboards"){const a=e.map(o=>{const l=n.find(b=>String(b.playerId||"").toUpperCase()===String(o.id||"").toUpperCase())||{},c=Number(l.runs||0),d=Number(l.balls||l.ballsFaced||0),p=Number(l.wickets||0),u=Number(l.sixes||0),h=String(o.name||"").trim().toUpperCase(),m=r.filter(b=>String(b.potm||"").trim().toUpperCase()===h||String(b.potm||"").trim().toUpperCase()===String(o.id||"").toUpperCase()).length;return{name:o.name,runs:c,wkts:p,sixes:u,sr:d>0?c*100/d:0,motm:m}}),s=(o,l,c)=>`
      <div class="suiteBoardCard" style="margin-bottom:8px;">
        <h4>${f(o)}</h4>
        ${l.length?l.map((d,p)=>`<div class="suiteLeaderRow"><span>${p+1}. ${f(d.name)}</span><strong class="num">${f(c(d))}</strong></div>`).join(""):'<p class="sectionSub">No data yet</p>'}
      </div>
    `;i=s("Orange Cap · Top Runs",a.filter(o=>o.runs>0).sort((o,l)=>l.runs-o.runs).slice(0,5),o=>`${o.runs} R`)+s("Purple Cap · Top Wickets",a.filter(o=>o.wkts>0).sort((o,l)=>l.wkts-o.wkts).slice(0,5),o=>`${o.wkts} W`)+s("Most Sixes",a.filter(o=>o.sixes>0).sort((o,l)=>l.sixes-o.sixes).slice(0,5),o=>`${o.sixes} × 6`)+s("MOTM Leaders",a.filter(o=>o.motm>0).sort((o,l)=>l.motm-o.motm).slice(0,5),o=>`${o.motm} ★`)}else if(Pt.recordsTab==="h2h"){const a=new Map;r.forEach(o=>{const l=String(o.opponent||"").trim();if(!l)return;const c=l.toUpperCase();a.has(c)||a.set(c,{opp:l,p:0,w:0,l:0,t:0});const d=a.get(c),p=Fn(o);d.p++,p==="W"?d.w++:p==="L"?d.l++:p==="T"&&d.t++});const s=Array.from(a.values()).sort((o,l)=>l.p-o.p);i=s.length?s.map(o=>{const l=o.w+o.l+o.t?Math.round(o.w/(o.w+o.l+o.t)*100):0;return`<div class="listRowItem"><div><strong style="font-size:0.88rem;">vs ${f(o.opp)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${o.p}P · ${o.w}W · ${o.l}L</span></div><span class="tagChip num">${l}%</span></div>`}).join(""):'<p class="sectionSub">No opponent history yet.</p>'}else{const a=new Map,s=l=>{const c=l.toUpperCase();return a.has(c)||a.set(c,{name:l,p:0,w:0,l:0,t:0,pts:0}),a.get(c)};r.forEach(l=>{const c=Fn(l);if(!c)return;const d=s("Rehan Dominators"),p=s(String(l.opponent||"Opponent").trim());d.p++,p.p++,c==="W"?(d.w++,d.pts+=2,p.l++):c==="L"?(d.l++,p.w++,p.pts+=2):(d.t++,p.t++,d.pts++,p.pts++)});const o=Array.from(a.values()).sort((l,c)=>c.pts-l.pts||c.w-l.w);i=o.length?o.map((l,c)=>`<div class="listRowItem"><div><strong style="font-size:0.88rem;">${c+1}. ${f(l.name)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${l.p}P · ${l.w}W · ${l.l}L · ${l.t}T</span></div><span class="tagChip num">${l.pts} pts</span></div>`).join(""):'<p class="sectionSub">Completed matches build the points table automatically.</p>'}return`
    <article class="surfaceCard suiteCard" style="margin-top:12px;">
      <span class="sectionKicker">Season Analytics</span>
      <h3 class="sectionTitle is-sub" style="margin-bottom:10px;">Leaderboards, Head-to-Head &amp; Points</h3>
      <div class="filterRow filterRowAuto" style="margin-bottom:12px;">
        ${[["leaderboards","Leaders"],["h2h","H2H"],["points","Points"]].map(([a,s])=>`<button type="button" class="segTab ${Pt.recordsTab===a?"active":""}" data-suite-rtab="${a}">${s}</button>`).join("")}
      </div>
      ${i}
    </article>
  `}async function Is({kicker:t,title:e,subtitle:n,highlight:r,logoPath:i,fileName:a,showToast:s}){const o=document.createElement("canvas");o.width=1080,o.height=1350;const l=o.getContext("2d"),c=l.createLinearGradient(0,0,1080,1350);c.addColorStop(0,"#090D16"),c.addColorStop(.55,"#1B0E17"),c.addColorStop(1,"#4A0D18"),l.fillStyle=c,l.fillRect(0,0,1080,1350),l.strokeStyle="rgba(251, 191, 36, 0.55)",l.lineWidth=6,l.strokeRect(44,44,992,1262),await new Promise(h=>{const m=new Image;m.crossOrigin="anonymous",m.onload=()=>{l.drawImage(m,390,104,300,300),h()},m.onerror=h,m.src=i||"assets/rdm-logo.png"}),l.textAlign="center",l.fillStyle="#FBBF24",l.font='700 30px "Outfit", sans-serif',l.fillText(String(t).toUpperCase(),540,470),l.fillStyle="#FFFFFF",l.font='800 66px "Outfit", sans-serif',l.fillText(String(e).slice(0,26),540,580),l.fillStyle="#FCA5A5",l.font='700 34px "Plus Jakarta Sans", sans-serif',l.fillText(String(n).slice(0,40),540,650),l.fillStyle="rgba(255,255,255,0.1)",l.fillRect(140,720,800,150),l.fillStyle="#FFFFFF",l.font='700 36px "Plus Jakarta Sans", sans-serif',l.fillText(String(r).slice(0,38),540,806);try{l.fillStyle="#FFFFFF",l.fillRect(468,1020,144,144),Jr(l,"https://rehandominatorsmahuawan.github.io/",478,1030,124,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}l.fillStyle="#E2E8F0",l.font='700 24px "Plus Jakarta Sans", sans-serif',l.fillText("REHAN DOMINATORS MAHUAWAN",540,1218);const d=await new Promise(h=>{try{o.toBlob(h,"image/png")}catch{h(null)}});if(d&&typeof File=="function"&&navigator.share&&navigator.canShare)try{const h=new File([d],a,{type:"image/png"});if(navigator.canShare({files:[h]})){await navigator.share({files:[h],title:e}),s==null||s("Poster shared!");return}}catch(h){if((h==null?void 0:h.name)==="AbortError")return}const p=d?URL.createObjectURL(d):o.toDataURL("image/png"),u=document.createElement("a");u.href=p,u.download=a,document.body.appendChild(u),u.click(),u.remove(),d&&setTimeout(()=>URL.revokeObjectURL(p),5e3),s==null||s("Poster saved!")}function $d({state:t,logoPath:e,showToast:n,rerender:r}){document.querySelectorAll("[data-suite-mtab]").forEach(i=>i.addEventListener("click",()=>{Pt.matchTab=i.dataset.suiteMtab,r()})),document.querySelectorAll("[data-suite-comm]").forEach(i=>i.addEventListener("click",()=>{Pt.commFilter=i.dataset.suiteComm,r()})),document.querySelectorAll("[data-suite-rtab]").forEach(i=>i.addEventListener("click",()=>{Pt.recordsTab=i.dataset.suiteRtab,r()})),document.querySelectorAll("[data-suite-cal]").forEach(i=>i.addEventListener("click",()=>{Pt.calMonth+=Number(i.dataset.suiteCal||0),Pt.calMonth<0&&(Pt.calMonth=11,Pt.calYear--),Pt.calMonth>11&&(Pt.calMonth=0,Pt.calYear++),r()})),document.querySelectorAll("[data-suite-day]").forEach(i=>i.addEventListener("click",()=>{const a=i.dataset.suiteDay;Pt.calSelected=Pt.calSelected===a?"":a,r()})),document.querySelectorAll("[data-suite-motm]").forEach(i=>i.addEventListener("click",()=>{const a=(t.matches||[]).filter(s=>String(s.potm||"").trim())[Number(i.dataset.suiteMotm)];a&&Is({kicker:"Player of the Match",title:a.potm,subtitle:`RDM vs ${a.opponent||"Opponent"}`,highlight:a.result||`${a.ourScore||"—"} vs ${a.oppScore||"—"}`,logoPath:e,fileName:`RDM-MOTM-${String(a.potm).replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})})),document.querySelectorAll("[data-suite-champ]").forEach(i=>i.addEventListener("click",()=>{const a=(t.honours||[])[Number(i.dataset.suiteChamp)];a&&Is({kicker:"Champions · Official Honour",title:a.title||a.tournament||"Champions",subtitle:`Season ${a.year||""}`,highlight:a.detail||"Trophy Winners",logoPath:e,fileName:`RDM-Champion-${String(a.year||"Poster").replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})}))}/*! Capacitor: https://capacitorjs.com/ - MIT License */var gn;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(gn||(gn={}));class ma extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const Ad=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Pd=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>e!==null?e.name:Ad(t),a=()=>i()!=="web",s=p=>{const u=c.get(p);return!!(u!=null&&u.platforms.has(i())||o(p))},o=p=>{var u;return(u=n.PluginHeaders)===null||u===void 0?void 0:u.find(h=>h.name===p)},l=p=>t.console.error(p),c=new Map,d=(p,u={})=>{const h=c.get(p);if(h)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),h.proxy;const m=i(),b=o(p);let g;const S=async()=>(!g&&m in u?g=typeof u[m]=="function"?g=await u[m]():g=u[m]:e!==null&&!g&&"web"in u&&(g=typeof u.web=="function"?g=await u.web():g=u.web),g),w=(C,T)=>{var D,z;if(b){const M=b==null?void 0:b.methods.find(I=>T===I.name);if(M)return M.rtype==="promise"?I=>n.nativePromise(p,T.toString(),I):(I,Q)=>n.nativeCallback(p,T.toString(),I,Q);if(C)return(D=C[T])===null||D===void 0?void 0:D.bind(C)}else{if(C)return(z=C[T])===null||z===void 0?void 0:z.bind(C);throw new ma(`"${p}" plugin is not implemented on ${m}`,gn.Unimplemented)}},k=C=>{let T;const D=(...z)=>{const M=S().then(I=>{const Q=w(I,C);if(Q){const L=Q(...z);return T=L==null?void 0:L.remove,L}else throw new ma(`"${p}.${C}()" is not implemented on ${m}`,gn.Unimplemented)});return C==="addListener"&&(M.remove=async()=>T()),M};return D.toString=()=>`${C.toString()}() { [capacitor code] }`,Object.defineProperty(D,"name",{value:C,writable:!1,configurable:!1}),D},$=k("addListener"),A=k("removeListener"),_=(C,T)=>{const D=$({eventName:C},T).then(I=>I),z=async()=>{const I=await D;await A({eventName:C,callbackId:I})},M=new Promise(I=>D.then(()=>I({remove:z})));return M.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await z()},M},q=new Proxy({},{get(C,T){switch(T){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return b?_:$;case"removeListener":return A;default:return k(T)}}});return r[p]=q,c.set(p,{name:p,proxy:q,platforms:new Set([...Object.keys(u),...b?[m]:[]])}),q};return n.convertFileSrc||(n.convertFileSrc=p=>p),n.getPlatform=i,n.handleError=l,n.isNativePlatform=a,n.isPluginAvailable=s,n.registerPlugin=d,n.Exception=ma,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},xd=t=>t.Capacitor=Pd(t),jt=xd(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Te=jt.registerPlugin;class xo{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const a=this.windowListeners[e];a&&!a.registered&&this.addWindowListener(a),r&&this.sendRetainedArgumentsForEvent(e);const s=async()=>this.removeListener(e,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const i=this.listeners[e];if(!i){if(r){let a=this.retainedEventArguments[e];a||(a=[]),a.push(n),this.retainedEventArguments[e]=a}return}i.forEach(a=>a(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new jt.Exception(e,gn.Unimplemented)}unavailable(e="not available"){return new jt.Exception(e,gn.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const i=r.indexOf(n);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const Os=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Fs=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Cd extends xo{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[i,a]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Fs(i).trim(),a=Fs(a).trim(),n[i]=a}),n}async setCookie(e){try{const n=Os(e.key),r=Os(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",a=(e.path||"/").replace("path=",""),s=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${i}; path=${a}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Te("CapacitorCookies",{web:()=>new Cd});const Md=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const i=r.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>n(i),r.readAsDataURL(t)}),Ed=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(i=>i.toLocaleLowerCase()).reduce((i,a,s)=>(i[a]=t[e[s]],i),{})},_d=(t,e=!0)=>t?Object.entries(t).reduce((r,i)=>{const[a,s]=i;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${a}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(s):s,l=`${a}=${o}`),`${r}&${l}`},"").substr(1):null,Td=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),i=Ed(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(i.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[s,o]of Object.entries(t.data||{}))a.set(s,o);n.body=a.toString()}else if(i.includes("multipart/form-data")||t.data instanceof FormData){const a=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{a.append(l,o)});else for(const o of Object.keys(t.data))a.append(o,t.data[o]);n.body=a;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(i.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Rd extends xo{async request(e){const n=Td(e,e.webFetchExtra),r=_d(e.params,e.shouldEncodeUrlParams),i=r?`${e.url}?${r}`:e.url,a=await fetch(i,n),s=a.headers.get("content-type")||"";let{responseType:o="text"}=a.ok?e:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await a.blob(),l=await Md(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const d={};return a.headers.forEach((p,u)=>{d[u]=p}),{data:l,headers:d,status:a.status,url:a.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Te("CapacitorHttp",{web:()=>new Rd});var Us;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Us||(Us={}));var qs;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(qs||(qs={}));class Ld extends xo{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Te("SystemBars",{web:()=>new Ld});const Nd="modulepreload",Bd=function(t,e){return new URL(t,e).href},Ws={},Co=function(e,n,r){let i=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=s(n.map(d=>{if(d=Bd(d,r),d in Ws)return;Ws[d]=!0;const p=d.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(!!r)for(let b=o.length-1;b>=0;b--){const g=o[b];if(g.href===d&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const m=document.createElement("link");if(m.rel=p?"stylesheet":Nd,p||(m.as="script"),m.crossOrigin="",m.href=d,c&&m.setAttribute("nonce",c),document.head.appendChild(m),p)return new Promise((b,g)=>{m.addEventListener("load",b),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return i.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},Mo=Te("App",{web:()=>Co(()=>import("./web-BdGTwJqr.js"),[],import.meta.url).then(t=>new t.AppWeb)});var xr;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(xr||(xr={}));var Hs;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(Hs||(Hs={}));const ga=Te("StatusBar"),Dd=Te("SplashScreen",{web:()=>Co(()=>import("./web-DHRqTsiR.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var Vs;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Vs||(Vs={}));var Gs;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(Gs||(Gs={}));const js=Te("Keyboard"),qi=Te("Browser",{web:()=>Co(()=>import("./web-jKc5FlXU.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),kt=jt.isNativePlatform()?Te("RdmUpdater"):null;let zs=!1,ln=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),ln=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function Rt(){return jt.isNativePlatform()&&jt.getPlatform()==="android"}function Xe(){return jt.isNativePlatform()}function Id(){return!jt.isNativePlatform()&&!!ln}async function Od(){if(!ln)return!1;try{await ln.prompt();const t=await ln.userChoice;if((t==null?void 0:t.outcome)==="accepted")return ln=null,!0}catch{}return!1}async function Wi(t="crimson"){const e=Po(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!jt.isNativePlatform())try{await ga.setOverlaysWebView({overlay:!1}),await ga.setBackgroundColor({color:n}),await ga.setStyle({style:e.dark?xr.Dark:xr.Light})}catch{}}async function Fd(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await Wi(e),jt.isNativePlatform()){try{js.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),js.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!zs&&typeof t=="function"){zs=!0;try{Mo.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function hr(){if(jt.isNativePlatform())try{await Dd.hide({fadeOutDuration:220})}catch{}}async function Ud(){if(jt.isNativePlatform())try{await Mo.exitApp()}catch{}}async function bn(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(jt.isNativePlatform())try{return await qi.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Hi(){if(!Rt()||!kt)return null;try{return await kt.getVersionInfo()}catch{return null}}async function qd(){if(!Rt()||!kt)return!1;try{const t=await kt.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function Vi(){if(!Rt()||!kt)return!1;try{const t=await kt.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Wd(t){if(!Rt()||!kt)return{updated:!1};try{return await kt.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Hd(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!Rt()||!kt)throw new Error("Native APK updater is only available inside the Android app.");return await kt.downloadAndInstallApk({url:e})}function Vd(t){if(!Rt()||!kt||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=kt.addListener("apkDownloadProgress",i=>{n||t(i||{})});Promise.resolve(r).then(i=>{var a;if(n)try{(a=i==null?void 0:i.remove)==null||a.call(i)}catch{}else e=i}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function Gd(t){if(!jt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=Mo.addListener("appStateChange",({isActive:i})=>{i&&!n&&t()});Promise.resolve(r).then(i=>{var a;if(n)try{(a=i==null?void 0:i.remove)==null||a.call(i)}catch{}else e=i}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function Gi(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Rt()&&kt)return await kt.downloadAndInstallApk({url:e});if(jt.isNativePlatform())try{return await qi.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function jd(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function zd(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),i=r?r[1]:e,a=atob(n[1]),s=new Uint8Array(a.length);for(let o=0;o<a.length;o++)s[o]=a.charCodeAt(o);return new Blob([s],{type:i})}catch{return null}}async function ji({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var d;const i=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),a=t||(e?await jd(e):""),s=e||(a?zd(a):null);if(Rt()&&kt&&a)try{const p=await kt.saveImageToGallery({dataUrl:a,fileName:i});if(p!=null&&p.saved)return{ok:!0,method:p.shared?"share":"gallery",fileName:p.fileName||i}}catch{}if(typeof window<"u"&&((d=window.RdmAndroidBridge)!=null&&d.saveImageToGallery)&&a)try{if(window.RdmAndroidBridge.saveImageToGallery(a,i))return{ok:!0,method:"gallery",fileName:i}}catch{}if(s&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const p=new File([s],i,{type:s.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[p]}))return await navigator.share({files:[p],title:i,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:i}}catch(p){if(p&&p.name==="AbortError")return{ok:!1,method:"cancelled",fileName:i}}if(jt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:a,blob:s,fileName:i,playerId:String(r||"").trim()};let o=a||"",l=!1;if(s&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(o=URL.createObjectURL(s),l=!0),!o)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=o,c.download=i,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},1e4),{ok:!0,method:"downloads",fileName:i}}async function Cr(){if(Rt()&&kt)try{const e=await kt.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function zi(){if(Rt()&&kt)try{return await kt.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await Cr()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await Cr()}async function Kd(){if(Rt()&&kt)try{const t=await kt.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function Yd({title:t,body:e,tag:n="updates",id:r}){var s;const i=String(t||"Rehan Dominators Mahuawan"),a=String(e||"New update available in RDM Official.");if(Rt()&&kt)try{const o=await kt.showNotification({title:i,body:a,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((s=navigator.serviceWorker)!=null&&s.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(i,{body:a,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(i,{body:a,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function Ki(){if(!Rt()||!kt)return!1;try{const t=await kt.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}async function Xd(){if(!Rt()||!kt)return!1;try{const t=await kt.getBiometricStatus();return!!(t!=null&&t.available)}catch{return!1}}async function Jd({title:t="Unlock RDM Profile Editing",subtitle:e="Verify with fingerprint, face, or device lock"}={}){if(!Rt()||!kt)throw new Error("Biometric unlock requires the native Android APK.");const n=await kt.authenticateBiometric({title:t,subtitle:e});return!!(n!=null&&n.verified)}const Wn=Bi;function Fa(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function Hn(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function Qd(t,e){const n=String(t||"").trim()||"0.0.0",r=Hn(e);return`rdm-dismiss-update-${n}-${r}`}function Zd(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=Hn(n),i=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),a=String(i||"").trim();if(!r&&!a)return null;const s=String(e.versionName||Mt.versionName).trim(),o=Hn(e.versionCode)||Mt.versionCode;return{versionCode:r||o,versionName:a||s,apkDownloadUrl:Fa(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||J.apkDownloadUrl),apkReleasesUrl:Fa(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||J.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function tu({metadataUrl:t=Wn,isNative:e=Xe(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:i=Date.now()}={}){const a=Fa(t,Wn),s=c=>`${c}${c.includes("?")?"&":"?"}t=${i}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(a)),[...new Set(o)]}async function Yi({metadataUrl:t=Wn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=Xe(),fallback:i=Mt}={}){if(typeof e!="function")return null;const a=tu({metadataUrl:t,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of a)try{const c=await e(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const d=await c.json(),p=Zd(d,i);if(p)return{...p,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Xi({installedVersionCode:t=Mt.versionCode,installedVersionName:e=Mt.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const i=Number(t)||0,a=Number(n)||0;if(a>0&&i>0){if(a>i)return!0;if(a<i)return!1}return r&&e?Da(e,r)<0:!1}async function eu({metadataUrl:t=Wn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=Hi,installedFallback:i=Mt,isNative:a=Xe()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=Hn(s==null?void 0:s.versionCode)||Hn(i==null?void 0:i.versionCode)||Mt.versionCode,l=String((s==null?void 0:s.versionName)||(i==null?void 0:i.versionName)||Mt.versionName).trim(),c=await Yi({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:a,fallback:{versionCode:o,versionName:l,apkDownloadUrl:J.apkDownloadUrl,apkReleasesUrl:J.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Xi({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Wn}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:J.apkDownloadUrl,releasesUrl:J.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function nu(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=Qd(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function ru({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...i}={}){const a=t||await eu(i);return!a||!a.hasUpdate?{prompted:!1,result:a}:!e&&!a.forceUpdate&&nu(a,r)?{prompted:!1,dismissed:!0,result:a}:typeof n=="function"?(await n(a),{prompted:!0,result:a}):{prompted:!1,result:a}}const Qr="rdm_apk_player_edit_pin_v1_",Mr="rdm_apk_player_pin_attempts_v1_",Eo=900*1e3,Ks=5,Ys=60*1e3,Fe=new Map;function ce(t){return String(t||"").trim().toUpperCase()}function Er(t){return String(t??"").replace(/\D+/g,"").slice(0,4)}function Zr(t){return/^\d{4}$/.test(String(t??""))}function au(t){function e(p,u){return p>>>u|p<<32-u}const n=Math.pow,r=n(2,32);let i="";const a=[],s=t.length*8,o=[],l=[];let c=0;const d={};for(let p=2;c<64;p++)if(!d[p]){for(let u=0;u<313;u+=p)d[u]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const u=t.charCodeAt(p);a[p>>2]|=u<<(3-p)%4*8}a[a.length]=s/r|0,a[a.length]=s;for(let p=0;p<a.length;){const u=a.slice(p,p+=16),h=o.slice(0);for(let m=0;m<64;m++){const b=u[m-15],g=u[m-2],S=o[0],w=o[4],k=o[7]+(e(w,6)^e(w,11)^e(w,25))+(w&o[5]^~w&o[6])+l[m]+(u[m]=m<16?u[m]:u[m-16]+(e(b,7)^e(b,18)^b>>>3)+u[m-7]+(e(g,17)^e(g,19)^g>>>10)|0),$=(e(S,2)^e(S,13)^e(S,22))+(S&o[1]^S&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+k|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=k+$|0}for(let m=0;m<8;m++)o[m]=o[m]+h[m]|0}for(let p=0;p<8;p++)for(let u=3;u+1;u--){const h=o[p]>>u*8&255;i+=(h<16?0:"")+h.toString(16)}return i}async function ou(t){var r,i;const e=String(t??"");try{if((i=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&i.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return au(n)}function su(t=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const r=new Uint8Array(t);return globalThis.crypto.getRandomValues(r),Array.from(r,i=>i.toString(16).padStart(2,"0")).join("")}}catch{}let e="";for(let r=0;r<t;r++)e+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return e}function Vn(t){const e=ce(t);if(!e)return null;try{const n=localStorage.getItem(Qr+e);if(!n)return null;const r=JSON.parse(n);if(r&&typeof r.salt=="string"&&typeof r.hash=="string"&&r.hash.length===64)return r}catch{}return null}function Ji(t){const e=ce(t);if(!e)return{count:0,lockUntil:0};try{const n=localStorage.getItem(Mr+e);if(n){const r=JSON.parse(n);return{count:Number(r==null?void 0:r.count)||0,lockUntil:Number(r==null?void 0:r.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function pn(t,e,n){const r=ce(t);if(r)try{e<=0&&n<=0?localStorage.removeItem(Mr+r):localStorage.setItem(Mr+r,JSON.stringify({count:e,lockUntil:n}))}catch{}}async function Qi(t,e,n){const r=ce(t);return ou(`rdm-edit-pin-v1:${r}:${e}:${n}`)}function _o(t){return!!Vn(t)}function To(t){const e=ce(t);if(!e)return!1;if(!_o(e))return!0;const n=Fe.get(e);return n?Date.now()>n.expiresAt?(Fe.delete(e),!1):!0:!1}function iu(t){const e=ce(t);return e?_o(e)&&!To(e):!1}function lu(t){const e=ce(t);e&&Fe.delete(e)}function Zi(){Fe.clear()}function Ua(t){const n=Ji(t).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}function cu(t,e){const n=String(t||"").trim(),r=String(e||"").trim();return!n||r.length!==64?"":`epin1:${n}:${r}`}function du(t){const e=String(t||"").trim();if(!e.startsWith("epin1:"))return null;const n=e.split(":");if(n.length!==3)return null;const r=n[1],i=n[2];return!r||!/^[a-f0-9]{64}$/i.test(i)?null:{v:1,salt:r,hash:i.toLowerCase(),cloudSync:!0}}function uu(t){const e=Vn(t);return e?e.cloudSync!==!1:!0}function pu(t,e){const n=ce(t);if(!n||e===void 0||e===null)return;const r=String(e).trim();if(r.startsWith("epin1:")){const i=du(r);if(!i)return;const a=Vn(n);if(!a||a.hash!==i.hash||a.salt!==i.salt)try{localStorage.setItem(Qr+n,JSON.stringify({v:1,salt:i.salt,hash:i.hash,cloudSync:!0,updatedMs:Date.now()})),pn(n,0,0)}catch{}}else if(r===""){const i=Vn(n);i&&i.cloudSync===!0&&tl(n)}}function hu(t){const e=ce(t);return e?(pn(e,0,0),Fe.set(e,{expiresAt:Date.now()+Eo}),!0):!1}async function fu(t,e,{cloudSync:n=!0}={}){const r=ce(t),i=String(e??"").trim();if(!r)throw new Error("PLAYER_ID_REQUIRED");if(!Zr(i))throw new Error("INVALID_PIN_FORMAT");const a=su(16),s=await Qi(r,a,i);return localStorage.setItem(Qr+r,JSON.stringify({v:1,salt:a,hash:s,cloudSync:!!n,updatedMs:Date.now()})),pn(r,0,0),Fe.set(r,{expiresAt:Date.now()+Eo}),n?cu(a,s):""}function tl(t){const e=ce(t);if(e){try{localStorage.removeItem(Qr+e),localStorage.removeItem(Mr+e)}catch{}Fe.delete(e)}}async function mu(t,e){const n=ce(t),r=Vn(n);if(!r)return{ok:!0,skipped:!0};const i=Ua(n);if(i>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:i};const a=String(e??"").trim();if(!Zr(a))return{ok:!1,code:"INVALID_FORMAT"};if(await Qi(n,r.salt,a)===r.hash)return pn(n,0,0),Fe.set(n,{expiresAt:Date.now()+Eo}),{ok:!0};const o=Ji(n),l=o.lockUntil>0&&Date.now()>=o.lockUntil?1:o.count+1;if(l>=Ks){const c=Date.now()+Ys;return pn(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(Ys/1e3)}}return pn(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,Ks-l)}}const gu="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",qa="rdm_apk_admin_unlocked_v1",Wa="rdm_apk_player_unlocked_v1",Ro={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function bu(t){function e(p,u){return p>>>u|p<<32-u}const n=Math.pow,r=n(2,32);let i="";const a=[],s=t.length*8,o=[],l=[];let c=0;const d={};for(let p=2;c<64;p++)if(!d[p]){for(let u=0;u<313;u+=p)d[u]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const u=t.charCodeAt(p);a[p>>2]|=u<<(3-p)%4*8}a[a.length]=s/r|0,a[a.length]=s;for(let p=0;p<a.length;){const u=a.slice(p,p+=16),h=o.slice(0);for(let m=0;m<64;m++){const b=u[m-15],g=u[m-2],S=o[0],w=o[4],k=o[7]+(e(w,6)^e(w,11)^e(w,25))+(w&o[5]^~w&o[6])+l[m]+(u[m]=m<16?u[m]:u[m-16]+(e(b,7)^e(b,18)^b>>>3)+u[m-7]+(e(g,17)^e(g,19)^g>>>10)|0),$=(e(S,2)^e(S,13)^e(S,22))+(S&o[1]^S&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+k|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=k+$|0}for(let m=0;m<8;m++)o[m]=o[m]+h[m]|0}for(let p=0;p<8;p++)for(let u=3;u+1;u--){const h=o[p]>>u*8&255;i+=(h<16?0:"")+h.toString(16)}return i}async function Gn(t){var r,i;const e=String(t??"");try{if((i=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&i.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return bu(n)}function yu(){try{return localStorage.getItem(qa)==="1"}catch{return!1}}function Lo(t){try{t?localStorage.setItem(qa,"1"):localStorage.removeItem(qa)}catch{}}function vu(){try{const t=String(localStorage.getItem(Wa)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Ro,t)?t:null}catch{return null}}function ir(t){try{t?localStorage.setItem(Wa,String(t).trim().toUpperCase()):localStorage.removeItem(Wa)}catch{}}function Re(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function Yt(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function No(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const Su=/\s*\[\[RDM_BEST\]\]\s*/g,wu=/\s*\[\[RDM_STATS_SYNCED\]\]\s*/g,ku={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function Bo(t){return String(t??"").replace(Su," ").replace(wu," ").replace(/[ \t]+\n/g,`
`).trim()}function el(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function xt(t,e,{includeTimestamp:n=!0}={}){const r=el(e);if(t==="Matches"){const s=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES",o=r.statsSynced===!0||typeof r.note=="string"&&/\[\[RDM_STATS_SYNCED\]\]/.test(r.note);if("isBestMatch"in r||"bestMatch"in r||"statsSynced"in r||typeof r.note=="string"&&(/\[\[RDM_BEST\]\]/.test(r.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(r.note))){let c=Bo(r.note||"");s&&(c=`${c}${c?" ":""}[[RDM_BEST]]`),o&&(c=`${c}${c?" ":""}[[RDM_STATS_SYNCED]]`),r.note=c.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,delete r.statsSynced,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const s=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(s)?s:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const i=ku[t],a={};if(Array.isArray(i))for(const s of i)s in r&&r[s]!==void 0&&r[s]!==null&&(a[s]=r[s]);else Object.assign(a,r);return n&&!("updatedAt"in a)&&(a.updatedAt=No()),a}function zt(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function Le(t){if(zt(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Gt=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&(/\[\[RDM_BEST\]\]/.test(n.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(n.note))&&(/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(n.note)&&(n.statsSynced=!0),n.note=Bo(n.note)),n},y={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:yu(),apkPlayerId:vu(),user:null,account:null,role:"guest",playerId:null,brandLogo:J.logoPath,apkDownloadUrl:J.apkDownloadUrl,apkReleasesUrl:J.apkReleasesUrl,appVersion:Mt.versionName,appVersionCode:Mt.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:Pe.map(t=>({...t})),matches:[],news:[],updates:[],honours:ar.map(t=>({...t})),gallery:[],socials:or.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function jn(){return!!(y.user&&y.account&&y.account.active===!0&&y.account.role==="admin"&&y.role==="admin")}function Dt(){return!!(jn()||y.apkAdminUnlocked)}function ta(t=""){return!(y.user&&y.account&&y.account.active===!0&&y.role==="player"&&y.playerId)?!1:t?y.playerId===t:!0}function Me(){return ta()?y.playerId:y.apkPlayerId?y.apkPlayerId:null}function Je(t=""){const e=Me();return e?t?e===t:!0:!1}function nl(){const t=Me();return t&&y.players.find(e=>e.id===t)||null}function $u(t,e,n){const r=new Map(Pe.map((l,c)=>[l.id,c+1])),i=new Map(Pe.map(l=>[l.id,l])),a=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let s;return t.length>0?(s=t.map(l=>{if("pass"in l)try{pu(l.id,l.pass)}catch{}const c=i.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:un(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:a(l),_docId:l._docId||l.id}}),Pe.forEach(l=>{s.some(c=>c.id===l.id)||s.push({...l,_teamUpdatedMs:0})})):s=Pe.map(l=>({...l,_teamUpdatedMs:0})),s.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const d=a(l)-a(c);if(d!==0)return d;const p=n&&l._docId===n?1:0,u=n&&c._docId===n?1:0;return p-u}).forEach(l=>{const c=s.find(h=>h.id===l.playerId);if(!c)return;const d=a(l),p=Number(c._teamUpdatedMs||0);d===0||p===0||d>=p?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=un(l.image)?"":String(l.image))):!c.image&&l.image&&!un(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),s.forEach(l=>{const c=Ia[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),s.filter(l=>l.active!==!1)}let Do=[],Io=[],on=[];function Ha(){var e,n;const t=((n=(e=Re())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";y.players=$u(Do,Io,t)}function Au(t){const e=Yt();if(!e)return()=>{};on.forEach(a=>{try{a()}catch{}}),on=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{y.ready=!0,t()},50))},i=(a,s)=>{try{const o=e.collection(a).onSnapshot(l=>{s(l.docs.map(Gt)),r()},()=>{});on.push(o)}catch{}};i("TeamPlayers",a=>{Do=a,Ha()}),i("PlayerProfiles",a=>{Io=a,Ha()}),i("Matches",a=>{if(y.matches=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),i("News",a=>{y.news=a.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),i("Honours",a=>{y.honours=a.length?a.sort((s,o)=>(s.order||999)-(o.order||999)):ar.map(s=>({...s}))}),i("Gallery",a=>{y.gallery=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Socials",a=>{y.socials=a.length?a.sort((s,o)=>(s.order||999)-(o.order||999)):or.map(s=>({...s}))}),i("PlayerStats",a=>{y.stats=a}),i("Achievements",a=>{y.achievements=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Availability",a=>{y.availability=a}),i("PlayingXI",a=>{y.lineups=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("TeamRecords",a=>{y.records=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Tournaments",a=>{y.tournaments=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Opponents",a=>{y.opponents=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Updates",a=>{y.updates=a.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const a=e.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(il(s.data()||{}),r())},()=>{});on.push(a)}catch{}return()=>{clearTimeout(n),on.forEach(a=>{try{a()}catch{}}),on=[]}}async function Ht(){const t=Yt();if(!t)return y.loadError="Firebase is unavailable. Check your internet connection and retry.",y.ready=!0,!1;y.loadingData=!0,y.loadError="";try{const[e,n,r,i,a,s,o,l,c,d,p,u,h,m,b]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);Do=e.docs.map(Gt),Io=o.docs.map(Gt),Ha(),y.matches=n.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.news=r.docs.map(Gt).sort((g,S)=>(S.pinned?1:0)-(g.pinned?1:0)||(S.createdMs||0)-(g.createdMs||0)),y.honours=i.empty?ar.map(g=>({...g})):i.docs.map(Gt).sort((g,S)=>(g.order||999)-(S.order||999)),y.gallery=a.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.socials=s.empty?or.map(g=>({...g})):s.docs.map(Gt).sort((g,S)=>(g.order||999)-(S.order||999)),y.stats=l.docs.map(Gt),y.achievements=c.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.availability=d.docs.map(Gt),y.lineups=p.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.records=u.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.tournaments=h.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.opponents=m.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),y.updates=b.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(Gt).sort((g,S)=>(S.pinned?1:0)-(g.pinned?1:0)||(S.createdMs||0)-(g.createdMs||0));try{const g=await t.collection("BrandSettings").doc("main").get();g.exists&&il(g.data()||{})}catch{y.brandLogo=J.logoPath}return y.ready=!0,!0}catch(e){return console.error("Team data load failed",e),y.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",y.ready=!0,!1}finally{y.loadingData=!1}}async function Oo(t){var r,i,a,s;const e=Re(),n=Yt();if(!t||!n)return y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return y.user=t,y.account=l,y.role="admin",y.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(y.players.some(p=>p.id===c)||Pe.some(p=>p.id===c))?(y.user=t,y.account=l,y.role="player",y.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),y.user=null,y.account=null,y.role="guest",y.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function Fo(t,e){const n=Re();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=Di(t),i=String(e||"");if(!r||!i)throw new Error("EMAIL_PASSWORD_REQUIRED");const a=await n.signInWithEmailAndPassword(r,i),s=await Oo(a.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await Ht(),s}async function Pu(t){const e=String(t||"");if(!e){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await Gn(e);if(!(n?n===gu:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}y.apkAdminUnlocked=!0,y.role="admin",Lo(!0);let i=jn();const a=Re();if(a&&!i)for(const s of id)try{const o=await a.signInWithEmailAndPassword(s,e),l=await Oo(o.user);if(l.ok&&l.role==="admin"){i=!0;break}}catch{}try{await Ht()}catch{}return{ok:!0,role:"admin",cloudSynced:i}}async function xu(t,e){const n=String(t).trim().toUpperCase(),r=Ro[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const i=String(e||""),a=i.trim();if(!a){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await Gn(i),o=a!==i?await Gn(a):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}y.apkPlayerId=n,ir(n),Dt()||(y.role="player",y.playerId=n);try{await Ht()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:ta(n)}}async function Cu(t,e){var o,l,c;const n=String(t||"").trim().toUpperCase(),r=String(e||""),i=r.trim();if(!n||!i)return!1;const a=Ro[n];if(a){const d=await Gn(r),p=i!==r?await Gn(i):d;if(d===a||p===a)return!0}const s=Re();if((o=s==null?void 0:s.currentUser)!=null&&o.email&&ta(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const d=window.firebase.auth.EmailAuthProvider.credential(s.currentUser.email,r);return await s.currentUser.reauthenticateWithCredential(d),!0}catch{return!1}return!1}async function Mu(t,e){const n=await Fo(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const i=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw i.code="NOT_PLAYER_ACCOUNT",i}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return y.apkPlayerId=n.playerId,ir(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function Eu(t,e){const n=await Fo(t,e);if(n.role!=="admin"){await al();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return y.apkAdminUnlocked=!0,y.role="admin",Lo(!0),n}async function _u(t){const e=Re();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=Di(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function rl(){if(Zi(),y.apkPlayerId=null,ir(null),y.role==="player"||y.account&&y.account.role==="player"){const t=Re();if(t)try{await t.signOut()}catch{}y.user=null,y.account=null}y.apkAdminUnlocked?(y.role="admin",y.playerId=null):(y.role="guest",y.playerId=null)}async function al(){Zi(),y.apkAdminUnlocked=!1,y.apkPlayerId=null,Lo(!1),ir(null);const t=Re();if(t)try{await t.signOut()}catch{}y.user=null,y.account=null,y.role="guest",y.playerId=null}function Tu(t){const e=Re();return e?e.onAuthStateChanged(async n=>{if(!n){if(y.user=null,y.account=null,y.apkAdminUnlocked){y.role="admin",y.playerId=null,y.authChecked=!0,t({role:"admin",verified:!0});return}if(y.apkPlayerId){y.role="player",y.playerId=y.apkPlayerId,y.authChecked=!0,t({role:"player",playerId:y.apkPlayerId,verified:!0});return}y.role="guest",y.playerId=null,y.authChecked=!0,t({role:"guest",verified:!1});return}const r=await Oo(n);if(y.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(y.apkPlayerId=r.playerId,ir(r.playerId)),!r.ok&&y.apkAdminUnlocked){y.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&y.apkPlayerId){y.role="player",y.playerId=y.apkPlayerId,t({role:"player",playerId:y.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(y.authChecked=!0,y.apkAdminUnlocked?(y.role="admin",t({role:"admin",verified:!0})):y.apkPlayerId?(y.role="player",y.playerId=y.apkPlayerId,t({role:"player",playerId:y.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function Uo(t){return t?Dt()||Me()===t?!0:!!(y.user&&y.account&&y.account.active===!0&&y.role==="player"&&y.playerId===t):!1}const Va="rdm_apk_pending_sync_v1";let ba=!1;function qo(){try{const t=JSON.parse(localStorage.getItem(Va)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function ol(t){try{!Array.isArray(t)||!t.length?localStorage.removeItem(Va):localStorage.setItem(Va,JSON.stringify(t.slice(-40)))}catch{}if(typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-sync-queue-changed"))}catch{}}function Ga(){return qo().length}function le(t){const e=qo(),n=`${t.type}:${t.collection||""}:${t.docId||t.playerId||""}`,r=n&&!n.endsWith(":")?e.filter(i=>`${i.type}:${i.collection||""}:${i.docId||i.playerId||""}`!==n):e;r.push({...t,queuedAt:Date.now()}),ol(r)}async function _r(){var i,a;if(ba)return{synced:0,remaining:Ga()};const t=Yt();if(!t||typeof navigator<"u"&&navigator.onLine===!1)return{synced:0,remaining:Ga()};const e=qo();if(!e.length)return{synced:0,remaining:0};ba=!0;const n=[];let r=0;try{for(const s of e)try{if(s.type==="profile"&&s.playerId){const o=y.players.find(c=>c.id===s.playerId)||Pe.find(c=>c.id===s.playerId),l=s.docId||(o==null?void 0:o._profileUid)||`profile_${s.playerId}`;await t.collection("PlayerProfiles").doc(l).set(xt("PlayerProfiles",s.payload),{merge:!0}),s.teamPatch&&await t.collection("TeamPlayers").doc(s.playerId).set(xt("TeamPlayers",s.teamPatch),{merge:!0}).catch(()=>{}),r++}else if(s.type==="availability"&&s.playerId)await t.collection("Availability").doc(s.playerId).set(xt("Availability",s.payload),{merge:!0}),r++;else if(s.type==="cloudPin"&&s.playerId)await t.collection("TeamPlayers").doc(s.playerId).set(xt("TeamPlayers",{id:s.playerId,pass:String(s.token||""),updatedMs:Date.now()}),{merge:!0}),r++;else if(s.type==="upsert"&&s.collection){const o=xt(s.collection,s.payload),l=s.docId&&!String(s.docId).startsWith("loc_")?String(s.docId):"";l?await t.collection(s.collection).doc(l).set(o,{merge:!0}):await t.collection(s.collection).add(xt(s.collection,{...s.payload,createdMs:((i=s.payload)==null?void 0:i.createdMs)||Date.now()})),r++}else if(s.type==="match"){const o=xt("Matches",s.payload),l=s.docId&&!String(s.docId).startsWith("loc_")?String(s.docId):"";l?await t.collection("Matches").doc(l).set(o,{merge:!0}):await t.collection("Matches").add(xt("Matches",{...s.payload,createdMs:((a=s.payload)==null?void 0:a.createdMs)||Date.now()})),r++}else s.type==="player"&&s.playerId&&(await t.collection("TeamPlayers").doc(s.playerId).set(xt("TeamPlayers",s.playerPayload),{merge:!0}),await t.collection("PlayerProfiles").doc(s.profileDocId||`profile_${s.playerId}`).set(xt("PlayerProfiles",s.profPayload),{merge:!0}),r++)}catch(o){zt(o)||n.push(s)}ol(n),r>0&&await Ht().catch(()=>{})}finally{ba=!1}return{synced:r,remaining:n.length}}typeof window<"u"&&!window.__rdmApkQueueOnlineBound&&(window.__rdmApkQueueOnlineBound=!0,window.addEventListener("online",()=>{_r().catch(()=>{})}));async function Ru(t,e){const n=String(t||"").trim().toUpperCase();if(!n)return!1;const r=Yt();if(!r||typeof navigator<"u"&&navigator.onLine===!1)return le({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0};try{return await r.collection("TeamPlayers").doc(n).set(xt("TeamPlayers",{id:n,pass:String(e||""),updatedMs:Date.now()}),{merge:!0}),!0}catch(i){return zt(i)?!1:(le({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0})}}async function _n(t,e){const n=Yt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Uo(t))throw new Error("NOT_ALLOWED");const r=y.players.find(l=>l.id===t)||Pe.find(l=>l.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const i=r._profileUid||`profile_${t}`,a=Array.isArray(e.socials)?e.socials.slice(0,3).map(l=>({name:String((l==null?void 0:l.name)||"").trim()||"Social",url:String((l==null?void 0:l.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:a,updatedMs:Date.now(),updatedAt:No()};"image"in e&&(s.image=String(e.image||""));const o="jersey"in e||"image"in e?{id:t,jersey:s.jersey,updatedMs:s.updatedMs,..."image"in e?{image:s.image}:{}}:null;if(Object.assign(r,{jersey:s.jersey,nick:s.nick,bio:s.bio,socials:a,..."image"in e?{image:s.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"profile",playerId:t,docId:i,payload:s,teamPatch:o}),{queued:!0};try{if(await n.collection("PlayerProfiles").doc(i).set(xt("PlayerProfiles",s),{merge:!0}),o)try{await n.collection("TeamPlayers").doc(t).set(xt("TeamPlayers",o),{merge:!0})}catch{}return await Ht(),!0}catch(l){if(!zt(l))return le({type:"profile",playerId:t,docId:i,payload:s,teamPatch:o}),{queued:!0};throw Le(l)}}async function sl(t,e){const n=Yt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!Uo(t))throw new Error("NOT_ALLOWED");const i=y.availability.findIndex(a=>a.playerId===t);if(i>=0?y.availability[i]={...y.availability[i],status:r}:y.availability.push({playerId:t,status:r,_docId:t}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};try{return await n.collection("Availability").doc(t).set(xt("Availability",{playerId:t,status:r}),{merge:!0}),await Ht(),!0}catch(a){if(!zt(a))return le({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};throw Le(a)}}async function Bt(t,e,n){const r=Yt();if(!r||!Dt())throw new Error("ADMIN_REQUIRED");const i=xt(t,n),a=e&&!String(e).startsWith("loc_")?String(e):"";if(typeof navigator<"u"&&navigator.onLine===!1)return le({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?ar:or,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==a){const{_docId:d,...p}=c;l.set(r.collection(t).doc(d),xt(t,p),{merge:!0})}}),await l.commit()}return a?await r.collection(t).doc(a).set(i,{merge:!0}):await r.collection(t).add(xt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Ht(),!0}catch(s){if(!zt(s))return le({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};throw Le(s)}}async function ya(t,e){const n=Yt();if(!n||!Dt())throw new Error("ADMIN_REQUIRED");const r=xt("Matches",e),i=t&&!String(t).startsWith("loc_")?String(t):"",a=s=>{const o={...e};typeof o.note=="string"&&(/\[\[RDM_BEST\]\]/.test(o.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(o.note))&&(/\[\[RDM_BEST\]\]/.test(o.note)&&(o.isBestMatch=!0,o.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(o.note)&&(o.statsSynced=!0),o.note=Bo(o.note));const l=y.matches.findIndex(c=>c._docId===s||t&&c._docId===t);if(l>=0?y.matches[l]={...y.matches[l],...o,_docId:s}:y.matches.unshift({...o,_docId:s,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}};if(typeof navigator<"u"&&navigator.onLine===!1){const s=t||`loc_${Date.now()}`;return a(s),le({type:"match",docId:i,payload:e}),s}try{let s=i;return i?await n.collection("Matches").doc(i).set(r,{merge:!0}):s=(await n.collection("Matches").add(xt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id,a(s),s}catch(s){if(!zt(s)){const o=t||`loc_${Date.now()}`;return a(o),le({type:"match",docId:i,payload:e}),o}throw Le(s)}}async function Lu(t,e){const n=Yt();if(!n||!Dt())throw new Error("ADMIN_REQUIRED");const r=Date.now(),i=y.players.find(p=>p.id===t),a=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(i==null?void 0:i.socials)?i.socials.slice(0,3):[],s={id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},o=xt("TeamPlayers",s),l=(i==null?void 0:i._profileUid)||`profile_${t}`,c={playerId:t,name:o.name,role:o.role,detail:o.detail,jersey:o.jersey,nick:String(e.nick??(i==null?void 0:i.nick)??"").trim(),bio:String(e.bio??(i==null?void 0:i.bio)??"").trim(),socials:a,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},d=xt("PlayerProfiles",c);if(i&&Object.assign(i,{name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:c.nick,bio:c.bio,socials:a,..."image"in s?{image:s.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"player",playerId:t,profileDocId:l,playerPayload:s,profPayload:c}),{queued:!0};try{return await n.collection("TeamPlayers").doc(t).set(o,{merge:!0}),await n.collection("PlayerProfiles").doc(l).set(d,{merge:!0}),await Ht(),!0}catch(p){if(!zt(p))return le({type:"player",playerId:t,profileDocId:l,playerPayload:s,profPayload:c}),{queued:!0};throw Le(p)}}async function Nu(t){const e=Yt();if(!e||!Dt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=xt("BrandSettings",{appVersion:String(t.appVersion||J.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:y.appVersionCode||Mt.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||J.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||J.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Ht()}catch(i){throw Le(i)}}function il(t){t&&(t.logo&&!un(t.logo)&&(y.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(y.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(y.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(y.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(y.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(y.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(y.forceUpdate=!!t.forceUpdate))}async function Bu(){const t=await Hi();return t&&(t.versionName||t.versionCode)&&(y.nativeVersionName=String(t.versionName||Mt.versionName).trim(),y.nativeVersionCode=Number(t.versionCode)||Mt.versionCode,y.otaBuild=Number(t.otaBuild)||0,y.otaVersion=String(t.otaVersion||""),y.canInstallPackages=!!t.canInstallPackages),t}function zn(){var a;const t=y.nativeVersionName||Mt.versionName,e=Number(y.nativeVersionCode)||Mt.versionCode,n=[];(y.appVersion||y.appVersionCode)&&n.push({versionName:y.appVersion||t,versionCode:Number(y.appVersionCode)||e,apkDownloadUrl:y.apkDownloadUrl||J.apkDownloadUrl,apkReleasesUrl:y.apkReleasesUrl||J.apkReleasesUrl,notes:y.updateNotes||"",forceUpdate:!!y.forceUpdate}),y.remoteVersionInfo&&n.push(y.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:y.apkDownloadUrl||J.apkDownloadUrl,apkReleasesUrl:y.apkReleasesUrl||J.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Da(r.versionName,o)<0,d=Da(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:Xi({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(y.otaBuild)||0,otaVersion:y.otaVersion||"",canInstallPackages:!!y.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((a=y.remoteVersionInfo)==null?void 0:a.source)||"metadata.json"}}async function Du(){await Bu().catch(()=>null);const t=await Yi({isNative:Xe()}).catch(()=>null);if(t)return y.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},zn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!Xe()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${od}?t=${Date.now()}`);for(const i of r)try{const a=await fetch(i,{cache:"no-store",signal:e==null?void 0:e.signal});if(!a.ok)continue;const s=await a.json();if(s&&(s.versionName||s.versionCode)){y.remoteVersionInfo={versionName:String(s.versionName||Mt.versionName).trim(),versionCode:Number(s.versionCode)||Mt.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||J.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||J.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),zn()}async function ja(){const t=await Wd(sd).catch(()=>({updated:!1})),e=await Du();return{otaResult:t,apkUpdate:e}}async function Iu(t,e){const n=Yt();if(!n||!Dt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const i=t==="Honours"?ar:or,a=n.batch();i.forEach(s=>{if(s._docId&&s._docId!==String(e)){const{_docId:o,...l}=s;a.set(n.collection(t).doc(o),el({...l,updatedAt:No()}),{merge:!0})}}),await a.commit(),await Ht();return}await n.collection(t).doc(String(e)).delete(),await Ht()}catch(r){throw Le(r)}}async function Ou(t){const e=Yt();if(!e||!Dt()||!t)throw new Error("ADMIN_REQUIRED");const n=Pe.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(xt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Ht()}catch(r){throw Le(r)}}async function Fu(t,e,n){const r=Yt();if(!r||!Dt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const i=await r.collection(t).where("pinned","==",!0).get();if(!i.empty){const a=r.batch();i.docs.forEach(s=>{s.id!==e&&a.set(s.ref,xt(t,{pinned:!1}),{merge:!0})}),await a.commit()}}await r.collection(t).doc(e).set(xt(t,{pinned:!!n}),{merge:!0}),await Ht()}catch(i){throw Le(i)}}function je(t,e=960,n=.74){return new Promise((r,i)=>{if(!t)return r("");const a=new FileReader;a.onerror=()=>i(new Error("READ_FAILED")),a.onload=()=>{const s=new Image;s.onerror=()=>i(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,e/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return i(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=a.result},a.readAsDataURL(t)})}const za="__rdmPremiumSelectAttached";let wr=null,va=null,Ka=null,Sa=!1;function Uu(t){Ka=typeof t=="function"?t:null}function Ne(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wa(t){const e=String(t||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!e)return"RD";const n=e.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}function ll(t,e){var o;const n=String(t||"").trim(),r=String((e==null?void 0:e.value)??""),i=((o=e==null?void 0:e.getAttribute)==null?void 0:o.call(e,"data-sub"))||"",a=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(a)return{title:a[1].trim(),sub:i||a[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(r)||/\bRDM\d+\b/i.test(n),initials:wa(a[1])};const s=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return s?{title:s[1].trim(),sub:i||s[2].trim(),isEntity:/\bRDM\d+\b/i.test(r),initials:wa(s[1])}:{title:n||"Select Option",sub:i,isEntity:/^RDM\d+$/i.test(r),initials:wa(n)}}function qu(t){const e=t.getAttribute("data-select-title");if(e)return e.trim();const n=t.getAttribute("aria-label");if(n)return n.trim();const r=t.closest("label");if(r){const i=r.querySelector(":scope > span, :scope > .proLabel");if(i!=null&&i.textContent)return i.textContent.replace(/\*/g,"").trim();const a=r.cloneNode(!0);a.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(o=>o.remove());const s=a.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(s)return s}if(t.id){const i=document.querySelector(`label[for="${CSS.escape(t.id)}"]`);if(i!=null&&i.textContent)return i.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function Wu(t){var e;return(e=t==null?void 0:t.options)!=null&&e.length?t.selectedIndex>=0&&t.options[t.selectedIndex]?t.options[t.selectedIndex]:t.options[0]||null:null}function Ge(t){if(!t||!t._rdmTrigger)return;const e=t._rdmTrigger,n=t._rdmWrap,r=Wu(t),i=r?r.textContent.trim():"Select…",a=ll(i,r),s=e.querySelector(".rdmSelectTriggerValue"),o=e.querySelector(".rdmSelectTriggerMeta");s&&(s.textContent=a.title),o&&(a.sub?(o.textContent=a.sub,o.hidden=!1):(o.textContent="",o.hidden=!0));const l=!!t.disabled;e.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!t.hidden)}function Tn(t=!0){if(!wr)return;const{overlay:e,trigger:n,cleanup:r}=wr;if(wr=null,r==null||r(),e.classList.remove("is-open"),setTimeout(()=>e.remove(),180),t&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function ka(t){var b;if(!t||t.disabled||!((b=t.options)!=null&&b.length))return;Tn(!1);const e=qu(t),n=Array.from(t.options),r=t.value,i=t.selectedIndex,a=n.length>=7||t.getAttribute("data-searchable")==="true",s=document.createElement("div");s.className="rdmSelectOverlay",s.setAttribute("role","presentation");const o=n.map((g,S)=>{const w=ll(g.textContent,g),k=g.getAttribute("data-avatar")||(Ka?Ka(g.value,g):""),$=S===i||i<0&&g.value===r;return{idx:S,value:g.value,disabled:!!g.disabled,rawText:g.textContent.trim(),title:w.title,sub:w.sub,isEntity:w.isEntity||!!k,initials:w.initials,avatarUrl:k||"",selected:$}}),l=g=>g.length?g.map(S=>`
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
    `).join(""):'<div class="rdmSelectEmpty">No matching option found</div>';s.innerHTML=`
    <div class="rdmSelectDialog" role="dialog" aria-modal="true" aria-label="${Ne(e)}">
      <div class="rdmSelectHandle" aria-hidden="true"></div>
      <div class="rdmSelectHead">
        <div class="rdmSelectHeadText">
          <span class="rdmSelectKicker">Choose Option</span>
          <h3 class="rdmSelectTitle">${Ne(e)}</h3>
          <span class="rdmSelectCount">${o.length} ${o.length===1?"option":"options"}</span>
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
        ${l(o)}
      </div>
    </div>
  `,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-open"));const c=s.querySelector(".rdmSelectList"),d=s.querySelector(".rdmSelectSearchInput"),p=s.querySelector(".rdmSelectClose"),u=t._rdmTrigger;u&&u.setAttribute("aria-expanded","true");const h=g=>{const S=Number(g),w=t.options[S];if(!w||w.disabled)return;const k=t.selectedIndex!==S||t.value!==w.value;t.selectedIndex=S,t.value!==w.value&&(t.value=w.value),Ge(t),Tn(!0),k&&(t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",g=>{const S=g.target.closest(".rdmSelectOption");S&&!S.disabled&&h(S.dataset.optIdx)}),d&&d.addEventListener("input",()=>{const g=d.value.trim().toLowerCase(),S=g?o.filter(w=>`${w.rawText} ${w.title} ${w.sub} ${w.value}`.toLowerCase().includes(g)):o;c.innerHTML=l(S)}),p==null||p.addEventListener("click",()=>Tn(!0)),s.addEventListener("click",g=>{g.target===s&&Tn(!0)});const m=g=>{var S;if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),Tn(!0);return}if(g.key==="ArrowDown"||g.key==="ArrowUp"){const w=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!w.length)return;g.preventDefault();const k=w.findIndex(A=>A===document.activeElement),$=g.key==="ArrowDown"?k<w.length-1?k+1:0:k>0?k-1:w.length-1;(S=w[$])==null||S.focus()}};document.addEventListener("keydown",m,!0),wr={overlay:s,trigger:u,cleanup:()=>{document.removeEventListener("keydown",m,!0),u&&u.setAttribute("aria-expanded","false")}},setTimeout(()=>{var S,w;const g=c.querySelector(".rdmSelectOption.is-selected");g&&g.scrollIntoView({block:"center",behavior:"instant"}),d&&((S=window.matchMedia)!=null&&S.call(window,"(pointer: fine)").matches)?d.focus({preventScroll:!0}):(w=g||c.querySelector(".rdmSelectOption"))==null||w.focus({preventScroll:!0})},45)}function Hu(t){var a;if(!t||t[za]||t.hasAttribute("data-native-select")||t.multiple)return;t[za]=!0;const e=document.createElement("div");e.className="rdmSelectWrap",t.className&&(e.dataset.sourceClass=t.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(a=t.parentNode)==null||a.insertBefore(e,t),e.appendChild(n),e.appendChild(t),t.classList.add("rdmNativeSelectHidden"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-hidden","true"),t._rdmTrigger=n,t._rdmWrap=e,n.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation(),ka(t)}),n.addEventListener("keydown",s=>{(s.key==="ArrowDown"||s.key==="ArrowUp"||s.key===" "||s.key==="Enter")&&(s.preventDefault(),ka(t))}),t.addEventListener("change",()=>Ge(t)),t.addEventListener("invalid",s=>{s.preventDefault(),n.focus({preventScroll:!1}),ka(t)});const r=t.form;r&&!r.__rdmSelectResetBound&&(r.__rdmSelectResetBound=!0,r.addEventListener("reset",()=>{requestAnimationFrame(()=>Kn(r))}));try{const s=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),o=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");s!=null&&s.get&&(s!=null&&s.set)&&Object.defineProperty(t,"value",{configurable:!0,get(){return s.get.call(this)},set(l){s.set.call(this,l),Ge(this)}}),o!=null&&o.get&&(o!=null&&o.set)&&Object.defineProperty(t,"selectedIndex",{configurable:!0,get(){return o.get.call(this)},set(l){o.set.call(this,l),Ge(this)}})}catch{}new MutationObserver(()=>Ge(t)).observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),Ge(t)}function Kn(t=document){if(!t)return;(t instanceof Element||t instanceof Document?t:document).querySelectorAll("select").forEach(r=>{r[za]?Ge(r):Hu(r)})}function Vu(){Kn(document),!(va||!document.body)&&(va=new MutationObserver(t=>{var e;for(const n of t)if(n.type==="childList"&&((e=n.addedNodes)!=null&&e.length)){Sa||(Sa=!0,requestAnimationFrame(()=>{Sa=!1,Kn(document)}));break}}),va.observe(document.body,{childList:!0,subtree:!0}))}let Un=[];function U(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function De(){return!!document.querySelector(".rdmSelectOverlay")||Un.length>0}function cl(){const t=document.querySelector(".rdmSelectOverlay");if(t){const n=t.querySelector(".rdmSelectClose");return n?n.click():t.remove(),!0}const e=Un.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function fe(t){return Un.push(t),()=>{Un=Un.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function dl(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function yn({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:i,onPermissionDenied:a}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
  `,document.body.appendChild(s);const o=fe(s);s.querySelector("[data-cancel]").onclick=o,s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await i(),o()}catch(d){if(dl(d)&&typeof a=="function"){o(),a(d);return}c.disabled=!1,U((d==null?void 0:d.message)||"Action failed")}}}function ye({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:i,onPermissionDenied:a}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",p=f(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <textarea name="${f(c.name)}" rows="${c.rows||4}" placeholder="${f(c.placeholder||"")}" ${d}>${p}</textarea>
        </label>
      `;if(c.type==="select"){const u=(c.options||[]).map(h=>{const m=typeof h=="object"?h.value:h,b=typeof h=="object"?h.label:h,g=String(m)===String(c.value??"")?"selected":"";return`<option value="${f(m)}" ${g}>${f(b)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <select name="${f(c.name)}">${u}</select>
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
        <input type="${f(c.type||"text")}" name="${f(c.name)}" value="${p}" placeholder="${f(c.placeholder||"")}" ${d}>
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
  `,document.body.appendChild(s),Kn(s);const l=fe(s);s.querySelector("[data-cancel]").onclick=l,s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,p=d.querySelector('[type="submit"]');p.disabled=!0;try{const u={};n.forEach(h=>{var b;const m=d.elements[h.name];m&&(h.type==="checkbox"?u[h.name]=m.checked:h.type==="file"?u[h.name]=((b=m.files)==null?void 0:b[0])||null:h.type==="textarea"?u[h.name]=String(m.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):u[h.name]=String(m.value??"").trim())}),await i(u),l()}catch(u){if(dl(u)&&typeof a=="function"){l(),a(u);return}p.disabled=!1,U((u==null?void 0:u.message)||"Save failed")}}}function $a({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${$o.map(i=>`
          <button type="button" class="themeChoiceRow ${t===i.id?"active":""}" data-pick-theme="${i.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${i.swatches.map(a=>`<span style="background:${a}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${f(i.label)}</strong>
              <span>${f(i.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===i.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=fe(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",i=>{i.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(i=>{i.addEventListener("click",()=>{e(i.dataset.pickTheme),r()})})}function Ya(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=fe(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",i=>{(i.target===n||i.target.classList.contains("lightboxCanvas"))&&r()})}function Gu({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var i;const n=(i=e.files)==null?void 0:i[0];if(!n)return;const r=new FileReader;r.onload=()=>{const a=new Image;a.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=fe(s);s.querySelector("[data-close-sheet]").onclick=o;const l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),d=l.getContext("2d"),p={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},u=()=>{d.clearRect(0,0,300,300);const m=Math.max(300/a.width,300/a.height)*p.scale,b=a.width*m,g=a.height*m,S=(300-b)/2+p.x,w=(300-g)/2+p.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(a,S,w,b,g),d.restore()};u(),c.oninput=h=>{p.scale=Number(h.target.value)||1,u()},l.onpointerdown=h=>{p.drag=!0,p.lx=h.clientX,p.ly=h.clientY,l.setPointerCapture(h.pointerId)},l.onpointermove=h=>{p.drag&&(p.x+=h.clientX-p.lx,p.y+=h.clientY-p.ly,p.lx=h.clientX,p.ly=h.clientY,u())},l.onpointerup=()=>{p.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",h=>{h.target===s&&o()}),s.querySelector("[data-save]").onclick=async h=>{const m=h.currentTarget;m.disabled=!0;try{const b=document.createElement("canvas");b.width=320,b.height=320,b.getContext("2d").drawImage(l,0,0,320,320);const g=b.toDataURL("image/jpeg",.72);await t(g),o()}catch(b){m.disabled=!1,U((b==null?void 0:b.message)||"Photo save failed")}}},a.src=r.result},r.readAsDataURL(n)},e.click()}async function ju({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:i}){var N;try{(N=document.fonts)!=null&&N.ready&&await Promise.race([document.fonts.ready,new Promise(X=>setTimeout(X,400))])}catch{}const a=1080,o=document.createElement("canvas").getContext("2d"),l=(X,rt,Z,et)=>{X.font=et;const dt=String(rt||"").replace(/\r/g,"").split(`
`),G=[];for(const B of dt){const O=B.trim();if(!O){G.length&&G[G.length-1]!==""&&G.push("");continue}const Y=O.split(/\s+/);let nt="";for(const ct of Y){const pt=nt?`${nt} ${ct}`:ct;if(X.measureText(pt).width<=Z)nt=pt;else if(nt&&G.push(nt),X.measureText(ct).width<=Z)nt=ct;else{let K="";for(const st of ct)X.measureText(K+st).width<=Z?K+=st:(K&&G.push(K),K=st);nt=K}}nt&&G.push(nt)}for(;G.length&&G[G.length-1]==="";)G.pop();return G},c=ie[t.id]||t.id,d=E(t.name||"RDM Player"),p=E(t.role||"Squad Member"),u=E(t.detail||""),h=E(t.nick||""),m=E(n||"Squad Member"),b=E(t.bio||""),g=(Array.isArray(t.socials)?t.socials:[]).filter(X=>X&&(typeof X=="string"||X.url||X.name)),S=l(o,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),w=u?l(o,u,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],k=b?l(o,b,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],$=Math.max(1,S.length)*56,A=w.length?w.length*32+12:0,_=h?34:0,q=r>0?44:0,C=440+$+A+_+q,T=114,D=386,z=k.length?96+k.length*32:120,M=g.length?Math.ceil(g.length/2):0,I=M?88+M*80:0,Q=148,L=68,F=24;let V=24+C+F+T+F+D+F+z;I&&(V+=F+I),V+=F+Q;const ot=Math.max(1520,V+88),P=document.createElement("canvas");P.width=a,P.height=ot;const v=P.getContext("2d"),H=async X=>{const rt=String(X||"").trim();if(!rt)throw new Error("empty image");const Z=et=>new Promise((dt,G)=>{const B=new Image;!et.startsWith("data:")&&!et.startsWith("blob:")&&(B.crossOrigin="anonymous");const O=setTimeout(()=>G(new Error("image timeout")),6500);B.onload=()=>{clearTimeout(O),dt(B)},B.onerror=()=>{clearTimeout(O),G(new Error("image load failed"))},B.src=et});if(/^https?:\/\//i.test(rt)&&typeof fetch=="function"){const et=typeof AbortController<"u"?new AbortController:null,dt=et?setTimeout(()=>{try{et.abort()}catch{}},6e3):null;try{const G=await fetch(rt,{mode:"cors",credentials:"omit",cache:"no-store",signal:et==null?void 0:et.signal});if(G.ok){const B=await G.blob(),O=URL.createObjectURL(B);return R.push(O),await Z(O)}}catch{}finally{dt&&clearTimeout(dt)}}return await Z(rt)},R=[];try{const X=(lt,mt,Ct,Ft,We)=>{const Vt=Math.min(We,Ct/2,Ft/2);v.beginPath(),v.moveTo(lt+Vt,mt),v.arcTo(lt+Ct,mt,lt+Ct,mt+Ft,Vt),v.arcTo(lt+Ct,mt+Ft,lt,mt+Ft,Vt),v.arcTo(lt,mt+Ft,lt,mt,Vt),v.arcTo(lt,mt,lt+Ct,mt,Vt),v.closePath()},rt=(lt,mt,Ct,Ft,We,Vt,ge,pa=1.5)=>{X(lt,mt,Ct,Ft,We),Vt&&(v.fillStyle=Vt,v.fill()),ge&&(v.strokeStyle=ge,v.lineWidth=pa,v.stroke())},Z=v.createLinearGradient(0,0,0,ot);Z.addColorStop(0,"#E9EAF0"),Z.addColorStop(.45,"#F5F5F7"),Z.addColorStop(1,"#E6E7ED"),v.fillStyle=Z,v.fillRect(0,0,a,ot);const et=v.createRadialGradient(a/2,160,40,a/2,160,560);et.addColorStop(0,"rgba(200, 30, 37, 0.10)"),et.addColorStop(1,"rgba(200, 30, 37, 0)"),v.fillStyle=et,v.fillRect(0,0,a,720),v.save(),v.shadowColor="rgba(15, 23, 42, 0.16)",v.shadowBlur=44,v.shadowOffsetY=16,rt(44,44,a-88,ot-88,44,"#FFFFFF",null),v.restore();const dt=v.createLinearGradient(44,44,a-44,ot-44);dt.addColorStop(0,"#D4AF37"),dt.addColorStop(.5,"#C81E25"),dt.addColorStop(1,"#D4AF37"),rt(44,44,a-88,ot-88,44,null,dt,3);const G=68,B=L,O=a-136;v.save(),X(G,B,O,C,34),v.clip();const Y=v.createLinearGradient(G,B,G+O,B+C);Y.addColorStop(0,"#090B12"),Y.addColorStop(.52,"#1D0A12"),Y.addColorStop(1,"#10162B"),v.fillStyle=Y,v.fillRect(G,B,O,C),v.strokeStyle="rgba(245, 200, 105, 0.045)",v.lineWidth=26;for(let lt=G-240;lt<G+O+240;lt+=108)v.beginPath(),v.moveTo(lt,B+C),v.lineTo(lt+280,B),v.stroke();v.fillStyle="rgba(255, 255, 255, 0.032)";for(let lt=G+24;lt<G+O-12;lt+=28)for(let mt=B+24;mt<B+C-12;mt+=28)v.beginPath(),v.arc(lt,mt,1.1,0,Math.PI*2),v.fill();const nt=v.createRadialGradient(a/2,B+240,20,a/2,B+240,360);nt.addColorStop(0,"rgba(245, 200, 105, 0.24)"),nt.addColorStop(.5,"rgba(225, 29, 72, 0.26)"),nt.addColorStop(1,"rgba(225, 29, 72, 0)"),v.fillStyle=nt,v.fillRect(G,B,O,C);const ct=v.createLinearGradient(G+80,0,G+O-80,0);ct.addColorStop(0,"rgba(245,200,105,0)"),ct.addColorStop(.5,"rgba(253,230,138,0.92)"),ct.addColorStop(1,"rgba(245,200,105,0)"),v.fillStyle=ct,v.fillRect(G+80,B+1,O-160,3.5),v.save(),v.strokeStyle="rgba(253, 230, 138, 0.58)",v.lineWidth=2.2,v.lineCap="round";const pt=22,K=G+18,st=B+18,gt=O-36,yt=C-36;v.beginPath(),v.moveTo(K,st+pt),v.lineTo(K,st),v.lineTo(K+pt,st),v.moveTo(K+gt-pt,st),v.lineTo(K+gt,st),v.lineTo(K+gt,st+pt),v.moveTo(K,st+yt-pt),v.lineTo(K,st+yt),v.lineTo(K+pt,st+yt),v.moveTo(K+gt-pt,st+yt),v.lineTo(K+gt,st+yt),v.lineTo(K+gt,st+yt-pt),v.stroke(),v.restore();let St=null;try{St=await H(i||J.logoPath)}catch{try{St=await H(J.logoPath)}catch{}}St?(v.save(),v.beginPath(),v.arc(G+60,B+56,26,0,Math.PI*2),v.closePath(),v.clip(),v.drawImage(St,G+34,B+30,52,52),v.restore()):(v.save(),v.beginPath(),v.arc(G+60,B+56,28,0,Math.PI*2),v.fillStyle="#C81E25",v.fill(),v.fillStyle="#FFFFFF",v.font='700 18px "Outfit", sans-serif',v.textAlign="center",v.fillText("RDM",G+60,B+62),v.restore()),v.strokeStyle="#F5C869",v.lineWidth=2.2,v.beginPath(),v.arc(G+60,B+56,28,0,Math.PI*2),v.stroke(),v.textAlign="left",v.fillStyle="#FFFFFF",v.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Rehan Dominators Mahuawan",G+102,B+52),v.fillStyle="rgba(255, 255, 255, 0.68)",v.font='600 15px "Plus Jakarta Sans", sans-serif',v.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",G+102,B+75);const W=`${c} · ${t.id}`;v.font='700 16px "JetBrains Mono", monospace';const j=Math.max(150,v.measureText(W).width+36);rt(G+O-j-30,B+34,j,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),v.textAlign="center",v.fillStyle="#F8FAFC",v.fillText(W,G+O-j/2-30,B+60);let at=null;try{at=await H(sr(t.image,i))}catch{at=St}const ut=B+236,At=118;if(v.save(),v.beginPath(),v.arc(a/2,ut,At,0,Math.PI*2),v.fillStyle="#18181B",v.fill(),v.clip(),at){const lt=Math.max(At*2/at.width,At*2/at.height);v.drawImage(at,a/2-at.width*lt/2,ut-at.height*lt/2,at.width*lt,at.height*lt)}else{const lt=d.split(/\s+/).filter(Boolean).slice(0,2).map(mt=>mt[0].toUpperCase()).join("")||"RD";v.fillStyle="#E11D48",v.fillRect(a/2-At,ut-At,At*2,At*2),v.fillStyle="#FFFFFF",v.font='700 72px "Outfit", sans-serif',v.textAlign="center",v.fillText(lt,a/2,ut+24)}v.restore();const Lt=v.createLinearGradient(a/2-At,ut-At,a/2+At,ut+At);Lt.addColorStop(0,"#FDE68A"),Lt.addColorStop(.5,"#E11D48"),Lt.addColorStop(1,"#F5C869"),v.strokeStyle=Lt,v.lineWidth=6,v.beginPath(),v.arc(a/2,ut,At+5,0,Math.PI*2),v.stroke(),v.save(),v.setLineDash([10,7]),v.strokeStyle="rgba(253, 230, 138, 0.52)",v.lineWidth=2.2,v.beginPath(),v.arc(a/2,ut,At+16,0,Math.PI*2),v.stroke(),v.restore(),v.font='700 18px "Plus Jakarta Sans", sans-serif';const Xt=Math.min(O-80,Math.max(200,v.measureText(p).width+48));rt(a/2-Xt/2,B+372,Xt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),v.fillStyle="#FECDD3",v.textAlign="center",v.fillText(p,a/2,B+397);let It=B+462;v.fillStyle="#FFFFFF",v.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const lt of S)v.fillText(lt,a/2,It),It+=56;if(r>0){const lt=`★ ${r}× Player of the Match`;v.font='700 17px "Plus Jakarta Sans", sans-serif';const mt=Math.max(210,v.measureText(lt).width+40);rt(a/2-mt/2,It-22,mt,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),v.fillStyle="#FDE68A",v.fillText(lt,a/2,It+2),It+=44}if(h&&(v.fillStyle="rgba(255, 255, 255, 0.78)",v.font='600 19px "Plus Jakarta Sans", sans-serif',v.fillText(`Nickname: "${h}"`,a/2,It),It+=34),w.length){v.fillStyle="rgba(255, 255, 255, 0.86)",v.font='500 22px "Plus Jakarta Sans", sans-serif';for(const lt of w)v.fillText(lt,a/2,It+6),It+=32}v.restore(),rt(G,B,O,C,34,null,"rgba(255,255,255,0.12)",1.5);let ft=B+C+F;const Wt=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",m]],Kt=(O-36)/4;Wt.forEach(([lt,mt],Ct)=>{const Ft=G+Ct*(Kt+12);rt(Ft,ft,Kt,T,22,"#F5F5F7","#E4E4EA",1.5),v.textAlign="center",v.fillStyle="#C81E25",v.font='700 13px "Plus Jakarta Sans", sans-serif',v.fillText(lt,Ft+Kt/2,ft+38),v.fillStyle="#0F172A",v.font=mt.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',v.fillText(mt,Ft+Kt/2,ft+78,Kt-20)}),ft+=T+F,rt(G,ft,O,D,28,"#F5F5F7","#E4E4EA",1.5),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("PERFORMANCE RECORD",G+28,ft+38),v.fillStyle="#0F172A",v.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Verified Career Statistics",G+28,ft+70),v.textAlign="right",v.fillStyle="#64748B",v.font='600 15px "JetBrains Mono", monospace',v.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",G+O-28,ft+56);const de=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],_t=(O-56-36)/4,ke=ft+94;de.forEach(([lt,mt],Ct)=>{const Ft=G+28+Ct*(_t+12);rt(Ft,ke,_t,118,20,"#FFFFFF","#E4E4EA",1.5),v.textAlign="center",v.fillStyle="#0F172A",v.font='700 42px "Outfit", sans-serif',v.fillText(mt,Ft+_t/2,ke+62),v.fillStyle="#64748B",v.font='700 13px "Plus Jakarta Sans", sans-serif',v.fillText(lt,Ft+_t/2,ke+94)});const Cn=[["BALLS FACED",String(Number((e==null?void 0:e.ballsFaced)||0))],["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["RUN OUTS",String(Number((e==null?void 0:e.runOuts)||0))],["POTM AWARDS",String(r)]],Mn=(O-56-36)/4,$e=ke+134;if(Cn.forEach(([lt,mt],Ct)=>{const Ft=Ct%4,We=Math.floor(Ct/4),Vt=G+28+Ft*(Mn+12),ge=$e+We*68;rt(Vt,ge,Mn,58,16,"#FFFFFF","#E4E4EA",1.2),v.textAlign="left",v.fillStyle="#64748B",v.font='700 12px "Plus Jakarta Sans", sans-serif',v.fillText(lt,Vt+12,ge+34),v.textAlign="right",v.fillStyle="#0F172A",v.font='700 17px "JetBrains Mono", monospace',v.fillText(mt,Vt+Mn-12,ge+35)}),ft+=D+F,rt(G,ft,O,z,28,"#F5F5F7","#E4E4EA",1.5),rt(G+24,ft+26,6,z-52,3,"#C81E25",null),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("ABOUT PLAYER",G+44,ft+42),v.fillStyle="#0F172A",v.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("Player Biography & Squad Profile",G+44,ft+70),k.length){v.fillStyle="#334155",v.font='500 22px "Plus Jakarta Sans", sans-serif';let lt=ft+104;for(const mt of k)mt&&v.fillText(mt,G+44,lt),lt+=32}else v.fillStyle="#475569",v.font='500 21px "Plus Jakarta Sans", sans-serif',v.fillText(`Official squad member of Rehan Dominators Mahuawan (${p}).`,G+44,ft+102);if(ft+=z+F,I){rt(G,ft,O,I,28,"#F5F5F7","#E4E4EA",1.5),v.textAlign="left",v.fillStyle="#C81E25",v.font='700 14px "Plus Jakarta Sans", sans-serif',v.fillText("OFFICIAL CONNECTIONS",G+28,ft+38),v.fillStyle="#0F172A",v.font='700 22px "Outfit", sans-serif',v.fillText("Verified Social Profiles",G+28,ft+66);const lt=(O-56-14)/2;g.forEach((mt,Ct)=>{const Ft=Ct%2,We=Math.floor(Ct/2),Vt=G+28+Ft*(lt+14),ge=ft+84+We*74,pa=E(typeof mt=="string"?`Social ${Ct+1}`:mt.name||`Social ${Ct+1}`),Qc=String(typeof mt=="string"?mt:mt.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");rt(Vt,ge,lt,64,18,"#FFFFFF","#E4E4EA",1.2),v.textAlign="left",v.fillStyle="#0F172A",v.font='700 17px "Plus Jakarta Sans", sans-serif',v.fillText(pa,Vt+18,ge+27,lt-36),v.fillStyle="#64748B",v.font='500 14px "JetBrains Mono", monospace',v.fillText(Qc||"Verified RDM Link",Vt+18,ge+49,lt-36)}),ft+=I+F}v.strokeStyle="#E4E4EA",v.lineWidth=1.5,v.beginPath(),v.moveTo(G,ft+4),v.lineTo(G+O,ft+4),v.stroke();const an=`${J.websiteUrl}#player=${encodeURIComponent(t.id||"")}`,ee=104,Es=G+O-ee-10,_s=ft+18;try{rt(Es-6,_s-6,ee+12,ee+12,14,"#FFFFFF","#D4D4DD",1.5),Jr(v,an,Es,_s,ee,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}v.textAlign="left",v.fillStyle="#B45309",v.font='700 19px "Outfit", "Plus Jakarta Sans", sans-serif',v.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",G+8,ft+44),v.fillStyle="#0F172A",v.font='700 15px "JetBrains Mono", monospace',v.fillText("REHAN DOMINATORS MAHUWAN · EST. 2024",G+8,ft+74),v.fillStyle="#64748B",v.font='600 14px "Plus Jakarta Sans", sans-serif',v.fillText("Scan QR on right for Live Stats & Official Squad Profile",G+8,ft+102);const Ts=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let En=null;try{En=await new Promise(lt=>{try{P.toBlob(lt,"image/png")}catch{lt(null)}})}catch{}let pr="";try{pr=P.toDataURL("image/png")}catch{En&&typeof FileReader<"u"&&(pr=await new Promise(mt=>{const Ct=new FileReader;Ct.onload=()=>mt(String(Ct.result||"")),Ct.onerror=()=>mt(""),Ct.readAsDataURL(En)}))}const Ot=await ji({dataUrl:pr,blob:En,fileName:Ts,playerId:t.id});(Ot==null?void 0:Ot.method)==="gallery"?U("Player card saved to Gallery"):(Ot==null?void 0:Ot.method)==="share"?U("Choose Photos / Gallery to save card"):(Ot==null?void 0:Ot.method)==="downloads"?U("Player card saved to Downloads"):(Ot==null?void 0:Ot.method)==="cancelled"?U("Card save cancelled"):(Ot==null?void 0:Ot.method)==="preview"?ul({dataUrl:Ot.dataUrl||pr,blob:Ot.blob||En,fileName:Ot.fileName||Ts,playerName:d,playerId:Ot.playerId||t.id}):U("Unable to save card to Gallery")}finally{setTimeout(()=>{R.forEach(X=>{try{URL.revokeObjectURL(X)}catch{}})},4e3)}}async function Wo({match:t,liveState:e=null,brandLogo:n=""}){var rt,Z,et,dt,G,B,O,Y,nt,ct,pt;if(!t){U("Match record unavailable");return}try{(rt=document.fonts)!=null&&rt.ready&&await Promise.race([document.fonts.ready,new Promise(K=>setTimeout(K,450))])}catch{}const r=1080,i=1350,a=document.createElement("canvas");a.width=r,a.height=i;const s=a.getContext("2d"),o=(K,st,gt,yt,St)=>{const W=Math.min(St,gt/2,yt/2);s.beginPath(),s.moveTo(K+W,st),s.arcTo(K+gt,st,K+gt,st+yt,W),s.arcTo(K+gt,st+yt,K,st+yt,W),s.arcTo(K,st+yt,K,st,W),s.arcTo(K,st,K+gt,st,W),s.closePath()},l=(K,st,gt,yt,St,W,j,at=1.5)=>{o(K,st,gt,yt,St),W&&(s.fillStyle=W,s.fill()),j&&(s.strokeStyle=j,s.lineWidth=at,s.stroke())},c=K=>new Promise((st,gt)=>{if(!K)return gt(new Error("empty"));const yt=new Image;!K.startsWith("data:")&&!K.startsWith("blob:")&&(yt.crossOrigin="anonymous");const St=setTimeout(()=>gt(new Error("timeout")),5e3);yt.onload=()=>{clearTimeout(St),st(yt)},yt.onerror=()=>{clearTimeout(St),gt(new Error("failed"))},yt.src=K}),d=s.createLinearGradient(0,0,0,i);d.addColorStop(0,"#0F1117"),d.addColorStop(.5,"#190B11"),d.addColorStop(1,"#0F1117"),s.fillStyle=d,s.fillRect(0,0,r,i),l(38,38,r-76,i-76,36,"#FFFFFF","#E2E4EB",2);const p=64,u=64,h=r-128,m=420;s.save(),o(p,u,h,m,28),s.clip();const b=s.createLinearGradient(p,u,p+h,u+m);b.addColorStop(0,"#101218"),b.addColorStop(.6,"#230A13"),b.addColorStop(1,"#3D0F1C"),s.fillStyle=b,s.fillRect(p,u,h,m);let g=null;try{g=await c(n||J.logoPath)}catch{try{g=await c(J.logoPath)}catch{}}g&&(s.save(),s.drawImage(g,p+30,u+26,56,56),s.restore()),s.textAlign="left",s.fillStyle="#FFFFFF",s.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',s.fillText("REHAN DOMINATORS MAHUAWAN",p+98,u+50),s.fillStyle="rgba(255,255,255,0.72)",s.font='600 14px "Plus Jakarta Sans", sans-serif',s.fillText("OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR",p+98,u+72);const S=E(t.tournament||t.matchType||"OFFICIAL MATCH").slice(0,30);s.font='700 14px "JetBrains Mono", monospace';const w=Math.min(340,Math.max(150,s.measureText(S).width+32));l(p+h-w-26,u+34,w,36,18,"rgba(255,255,255,0.12)","rgba(255,255,255,0.25)",1.2),s.textAlign="center",s.fillStyle="#F8FAFC",s.fillText(S,p+h-w/2-26,u+57);const k=[E(t.date||t.matchDate||""),E(t.venueName||t.venue||"Mahuawan Ground")].filter(Boolean).join(" · ");s.fillStyle="#FCA5A5",s.font='700 16px "Plus Jakarta Sans", sans-serif',s.fillText(k.slice(0,68),r/2,u+128);const $=E(t.opponent||"Opponent XI").slice(0,24);s.fillStyle="#FFFFFF",s.font='800 34px "Outfit", "Plus Jakarta Sans", sans-serif',s.fillText(`RDM  vs  ${$}`,r/2,u+178);const A=(h-76)/2,_=u+206;l(p+26,_,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),l(p+50+A,_,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),s.textAlign="center",s.fillStyle="rgba(255,255,255,0.75)",s.font='700 15px "Plus Jakarta Sans", sans-serif',s.fillText("REHAN DOMINATORS",p+26+A/2,_+34),s.fillText($.toUpperCase(),p+50+A+A/2,_+34);const q=String(t.ourScore||(e?`${((et=(Z=e.s)==null?void 0:Z.R)==null?void 0:et.r)??0}/${((G=(dt=e.s)==null?void 0:dt.R)==null?void 0:G.w)??0}`:"—")),C=String(t.oppScore||(e?`${((O=(B=e.s)==null?void 0:B.O)==null?void 0:O.r)??0}/${((nt=(Y=e.s)==null?void 0:Y.O)==null?void 0:nt.w)??0}`:"—"));s.fillStyle="#FFFFFF",s.font='800 44px "JetBrains Mono", monospace',s.fillText(q,p+26+A/2,_+86),s.fillText(C,p+50+A+A/2,_+86);const T=t.ourOvers?`${t.ourOvers} Ov`:t.overs?`${t.overs} Ov`:"",D=t.oppOvers?`${t.oppOvers} Ov`:t.overs?`${t.overs} Ov`:"";s.fillStyle="rgba(255,255,255,0.68)",s.font='600 15px "JetBrains Mono", monospace',T&&s.fillText(T,p+26+A/2,_+112),D&&s.fillText(D,p+50+A+A/2,_+112);const z=E([t.result,t.margin].filter(Boolean).join(" · ")||t.matchStatus||"Match Result"),M=/won|win|victory|champion/i.test(String(t.result||""));l(p+26,u+352,h-52,48,14,M?"rgba(16, 185, 129, 0.24)":"rgba(225, 29, 72, 0.28)",M?"rgba(52, 211, 153, 0.55)":"rgba(251, 113, 133, 0.5)",1.5),s.fillStyle=M?"#A7F3D0":"#FECDD3",s.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',s.fillText(z.slice(0,56),r/2,u+383),s.restore();let I=u+m+28;const Q=(h-22)/2,L=440;l(p,I,Q,L,24,"#F6F7FA","#E4E6EE",1.5),l(p+Q+22,I,Q,L,24,"#F6F7FA","#E4E6EE",1.5),s.textAlign="left",s.fillStyle="#C81E25",s.font='700 14px "Plus Jakarta Sans", sans-serif',s.fillText("RDM TOP BATTERS",p+24,I+38),s.fillText("RDM TOP BOWLERS",p+Q+46,I+38),s.fillStyle="#0F172A",s.font='700 22px "Outfit", sans-serif',s.fillText("Batting Leaders",p+24,I+68),s.fillText("Bowling Leaders",p+Q+46,I+68);const F=[...((ct=e==null?void 0:e.bt)==null?void 0:ct.R)||[]].filter(K=>K&&K.n).sort((K,st)=>Number(st.r||0)-Number(K.r||0)||Number(K.b||0)-Number(st.b||0)).slice(0,3),V=[...((pt=e==null?void 0:e.bw)==null?void 0:pt.R)||[]].filter(K=>K&&K.n).sort((K,st)=>Number(st.w||0)-Number(K.w||0)||Number(K.r||0)-Number(st.r||0)).slice(0,3);for(let K=0;K<3;K++){const st=I+94+K*106,gt=F[K];l(p+20,st,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),gt?(s.textAlign="left",s.fillStyle="#0F172A",s.font='700 19px "Plus Jakarta Sans", sans-serif',s.fillText(E(gt.n).slice(0,20),p+36,st+36),s.fillStyle="#64748B",s.font='600 14px "JetBrains Mono", monospace',s.fillText(`${Number(gt.f4||0)}×4 · ${Number(gt.f6||0)}×6`,p+36,st+66),s.textAlign="right",s.fillStyle="#C81E25",s.font='800 24px "JetBrains Mono", monospace',s.fillText(`${Number(gt.r||0)}(${Number(gt.b||0)})`,p+Q-36,st+54)):K===0&&(s.textAlign="center",s.fillStyle="#64748B",s.font='600 16px "Plus Jakarta Sans", sans-serif',s.fillText(t.batting?String(t.batting).slice(0,28):"Scorecard summary recorded",p+Q/2,st+52));const yt=V[K],St=p+Q+42;if(l(St,st,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),yt){const W=`${Math.floor(Number(yt.b||0)/6)}.${Number(yt.b||0)%6}`;s.textAlign="left",s.fillStyle="#0F172A",s.font='700 19px "Plus Jakarta Sans", sans-serif',s.fillText(E(yt.n).slice(0,20),St+16,st+36),s.fillStyle="#64748B",s.font='600 14px "JetBrains Mono", monospace',s.fillText(`${W} Overs · ${Number(yt.m||0)}M`,St+16,st+66),s.textAlign="right",s.fillStyle="#0F172A",s.font='800 24px "JetBrains Mono", monospace',s.fillText(`${Number(yt.w||0)}/${Number(yt.r||0)}`,St+Q-56,st+54)}else K===0&&(s.textAlign="center",s.fillStyle="#64748B",s.font='600 16px "Plus Jakarta Sans", sans-serif',s.fillText(t.bowling?String(t.bowling).slice(0,28):"Bowling summary recorded",St+(Q-40)/2,st+52))}I+=L+26,l(p,I,h,110,22,"#FFFBEB","#FCD34D",1.5),s.textAlign="left",s.fillStyle="#B45309",s.font='700 14px "Plus Jakarta Sans", sans-serif',s.fillText("PLAYER OF THE MATCH",p+26,I+38),s.fillStyle="#0F172A",s.font='800 30px "Outfit", "Plus Jakarta Sans", sans-serif',s.fillText(t.potm?`★ ${E(t.potm)}`:"Team Effort · Rehan Dominators Mahuawan",p+26,I+80),I+=132,s.strokeStyle="#E4E6EE",s.lineWidth=1.5,s.beginPath(),s.moveTo(p,I),s.lineTo(p+h,I),s.stroke();const ot=114,P=p+h-ot-6,v=I+18;try{l(P-6,v-6,ot+12,ot+12,12,"#FFFFFF","#D4D4DD",1.5),Jr(s,`${J.websiteUrl}#matches`,P,v,ot,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}s.textAlign="left",s.fillStyle="#C81E25",s.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',s.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",p+8,I+48),s.fillStyle="#0F172A",s.font='700 15px "JetBrains Mono", monospace',s.fillText("REHAN DOMINATORS MAHUWAN · MATCH POSTER",p+8,I+80),s.fillStyle="#64748B",s.font='600 14px "Plus Jakarta Sans", sans-serif',s.fillText("Scan QR for complete ball-by-ball scorecard & league tables",p+8,I+108);const H=`RDM-vs-${String(t.opponent||"Match").replace(/[^a-zA-Z0-9]+/g,"-")}-Poster.png`;let R=null;try{R=await new Promise(K=>{try{a.toBlob(K,"image/png")}catch{K(null)}})}catch{}let N="";try{N=a.toDataURL("image/png")}catch{}const X=await ji({dataUrl:N,blob:R,fileName:H,playerId:""});(X==null?void 0:X.method)==="gallery"?U("Match poster saved to Gallery"):(X==null?void 0:X.method)==="share"?U("Choose Photos / Gallery to save poster"):(X==null?void 0:X.method)==="downloads"?U("Match poster downloaded"):(X==null?void 0:X.method)==="preview"&&ul({dataUrl:X.dataUrl||N,blob:X.blob||R,fileName:X.fileName||H,playerName:`vs ${$}`,playerId:""})}function ul({dataUrl:t,blob:e,fileName:n,playerName:r="Player",playerId:i=""}){var c,d;const a=document.createElement("div");a.className="sheetOverlay show";const s=t||(e&&typeof URL<"u"?URL.createObjectURL(e):""),o=i?`${J.websiteUrl}?downloadCard=${encodeURIComponent(i)}`:J.websiteUrl;a.innerHTML=`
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
  `,document.body.appendChild(a);const l=fe(a);a.querySelector("[data-close-sheet]").onclick=l,a.addEventListener("click",p=>{p.target===a&&l()}),(c=a.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await bn(o)||U("Unable to open browser — check internet connection")}),(d=a.querySelector("#btnCardPreviewShare"))==null||d.addEventListener("click",async()=>{var p;try{if(typeof window<"u"&&((p=window.RdmAndroidBridge)!=null&&p.saveImageToGallery)&&t&&window.RdmAndroidBridge.saveImageToGallery(t,n||"RDM-Player-Card.png")){U("Player card saved to Gallery"),l();return}if(e&&typeof File<"u"&&navigator.share){const u=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[u]})){await navigator.share({files:[u],title:n||"RDM Player Card"}),U("Choose Photos / Gallery to save card"),l();return}}}catch(u){if(u&&u.name==="AbortError")return}U('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function zu({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:i,onOpenInstallSettings:a,onMarkAllRead:s,onClearAlerts:o,onOpenAlertTarget:l}){var h,m,b,g,S;const c=document.createElement("div");c.className="sheetOverlay show";const d=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],p=w=>w.length?`
      <div class="alertList">
        ${w.map((k,$)=>`
          <button type="button" class="alertRow ${k.read?"":"is-unread"}" data-alert-idx="${$}">
            <div class="alertRowTop">
              <strong>${f(E(k.title||"RDM Update"))}</strong>
              <span>${k.timeMs?new Date(k.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${f(E(k.body||""))}</p>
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
              <strong>${f(w.label)}</strong>
              <span>${f(w.desc)}</span>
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
  `,document.body.appendChild(c);const u=fe(c);c.querySelector("[data-close-sheet]").onclick=u,c.addEventListener("click",w=>{w.target===c&&u()}),(h=c.querySelector("[data-allow-all]"))==null||h.addEventListener("click",async w=>{const k=w.currentTarget;k.disabled=!0;try{const $=await(r==null?void 0:r());U($!=null&&$.notifications?"All permissions updated":"Please allow permissions when prompted"),u()}catch{k.disabled=!1}}),(m=c.querySelector("[data-open-settings]"))==null||m.addEventListener("click",()=>{i==null||i()}),(b=c.querySelector("[data-install-perm]"))==null||b.addEventListener("click",()=>{a==null||a()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{s==null||s(),c.querySelectorAll(".alertRow.is-unread").forEach(w=>w.classList.remove("is-unread")),U("All alerts marked read")}),(S=c.querySelector("[data-clear-alerts]"))==null||S.addEventListener("click",()=>{o==null||o();const w=c.querySelector("#rdmAlertsInboxWrap");w&&(w.innerHTML=p([])),U("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(w=>{w.addEventListener("click",()=>{const k=e[Number(w.dataset.alertIdx)];s==null||s(),u(),k!=null&&k.target&&typeof l=="function"&&l(k.target)})})}function Ku({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:i,forceUpdate:a=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const p=document.createElement("div");p.id="rdmUpdateSheetOverlay",p.className="sheetOverlay show";let u=!!(s&&o);const h=s?u?"Allow App Updates Setting":`Update App In-Place (v${f(n)})`:`Download APK v${f(n)}`,m=Number(e)>0?` (Code ${Number(e)})`:"",b=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};p.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${s?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
        ${a?"":'<button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${f(t)}${f(m)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${f(n)}${f(b)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${f(i||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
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
      <div class="sheetActions"${a?' style="grid-template-columns:1fr;"':""}>
        ${a?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${h}</button>
      </div>
    </div>
  `,document.body.appendChild(p);const S=fe(p),w=p.querySelector("#rdmUpdatePermBox"),k=p.querySelector("#rdmUpdateProgressWrap"),$=p.querySelector("#rdmUpdateStatusText"),A=p.querySelector("#rdmUpdatePercentText"),_=p.querySelector("#rdmUpdateProgressFill"),q=p.querySelector("#rdmUpdateErrorBox"),C=p.querySelector("[data-download]"),T=p.querySelector("[data-later]");let D=()=>{};const z=()=>{D(),S()};typeof d=="function"&&(D=d(({percent:I=0,downloadedBytes:Q=0,totalBytes:L=0})=>{k.style.display="block",q.style.display="none";const F=Math.max(0,Math.min(100,Number(I)||0));_.style.width=`${F}%`,A.textContent=`${F}%`;const V=(Q/(1024*1024)).toFixed(1);if(L>0){const ot=(L/1048576).toFixed(1);$.textContent=F>=100?"Verifying & opening Android updater...":`Downloading ${V} / ${ot} MB...`}else $.textContent=`Downloading ${V} MB...`}));const M=p.querySelector("[data-close-sheet]");M&&!a&&(M.onclick=()=>{g(),z()}),T&&(T.onclick=()=>{g(),z()}),a||p.addEventListener("click",I=>{I.target===p&&(g(),z())}),C.onclick=async()=>{if(q.style.display="none",s&&u){u=!1,w.style.display="none",C.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),a||z();return}C.disabled=!0,C.textContent="Downloading Update...",k.style.display="block",$.textContent="Starting secure download...";try{const I=await(l==null?void 0:l());if(I&&I.needsPermission){u=!0,w.style.display="flex",k.style.display="none",C.disabled=!1,C.textContent="Allow App Updates Setting";return}$.textContent="Installer ready. Confirm Update on Android prompt.",A.textContent="100%",_.style.width="100%",C.disabled=!1,C.textContent=`Install Update v${n}`,a||setTimeout(()=>z(),900)}catch(I){C.disabled=!1,C.textContent=`Retry Update (v${n})`,q.textContent=(I==null?void 0:I.message)||"Unable to download update. Please check your connection and try again.",q.style.display="block"}}}function Jt({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:i}){const a=document.createElement("div");a.className="sheetOverlay show",a.innerHTML=`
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
  `,document.body.appendChild(a);const s=fe(a);return a.querySelector("[data-close-sheet]").onclick=s,a.addEventListener("click",o=>{o.target===a&&s()}),typeof i=="function"&&i(a,s),s}function Xa(t,{label:e="4-Digit Edit PIN",allowReveal:n=!0}={}){return`
    <label class="fieldBlock">
      <span>${f(e)}</span>
      <div class="pinInputRow">
        <div class="pinSlotsWrap" data-pin-wrap="${f(t)}">
          <div class="pinDotsTrack" aria-hidden="true">
            <div class="pinDigitBox is-active" data-pin-slot="0"></div>
            <div class="pinDigitBox" data-pin-slot="1"></div>
            <div class="pinDigitBox" data-pin-slot="2"></div>
            <div class="pinDigitBox" data-pin-slot="3"></div>
          </div>
          <input id="${f(t)}" class="pinSlotsOverlayInput" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" aria-label="${f(e)}" required>
        </div>
        ${n?`<button type="button" class="btnSecondary btnSm" data-pin-reveal="${f(t)}" style="min-width:68px;flex-shrink:0;">Show</button>`:""}
      </div>
    </label>
  `}function Ja(t,e,n){const r=t.querySelector(`#${e}`),i=t.querySelector(`[data-pin-wrap="${e}"]`),a=t.querySelector(`[data-pin-reveal="${e}"]`),s=Array.from((i==null?void 0:i.querySelectorAll("[data-pin-slot]"))||[]);let o=!1;const l=()=>{const c=Er((r==null?void 0:r.value)||"");r&&r.value!==c&&(r.value=c),s.forEach((d,p)=>{const u=c[p]||"";d.textContent=u?o?u:"•":"",d.classList.toggle("is-filled",!!u),d.classList.toggle("is-active",p===Math.min(c.length,3))})};return r==null||r.addEventListener("input",()=>{l(),typeof n=="function"&&n(r.value)}),r==null||r.addEventListener("focus",()=>{i==null||i.classList.add("is-focused"),l()}),r==null||r.addEventListener("blur",()=>{i==null||i.classList.remove("is-focused")}),a==null||a.addEventListener("click",()=>{o=!o,r&&(r.type=o?"text":"password"),a.textContent=o?"Hide":"Show",l(),r==null||r.focus()}),l(),{input:r,syncVisual:l}}function Yu({player:t,biometricAvailable:e=!1,onBiometricUnlock:n,onUnlocked:r,onOpenPasswordReset:i}){var S;const a=document.createElement("div");a.className="sheetOverlay show";const s=E((t==null?void 0:t.name)||"Player");a.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="Enter 4-Digit Edit PIN">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Edit Security Lock</span>
          <h3>Enter 4-Digit Edit PIN</h3>
          <p class="sheetSub">${f(s)} · Verify PIN before editing profile</p>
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
  `,document.body.appendChild(a);const o=fe(a);let l=null;const c=()=>{clearInterval(l),o()},d=a.querySelector("#rdmApkPinVerifyForm"),p=a.querySelector("#rdmApkPinErr"),u=a.querySelector("#rdmApkPinSubmit"),h=a.querySelector("#rdmApkPinBiometric"),{input:m,syncVisual:b}=Ja(a,"rdmApkPinInput",()=>{Ua(t==null?void 0:t.id)<=0&&(p.hidden=!0)}),g=()=>{const w=Ua(t==null?void 0:t.id);return w>0?(p.textContent=`Too many wrong attempts. Try again in ${w}s or reset PIN with your Password.`,p.hidden=!1,u.disabled=!0):u.disabled&&!l&&(u.disabled=!1),w};return g()>0&&(l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);g()<=0&&(clearInterval(l),l=null,p.hidden=!0,u.disabled=!1)},1e3)),a.querySelector("[data-close-sheet]").onclick=c,a.querySelector("[data-cancel-pin]").onclick=c,a.addEventListener("click",w=>{w.target===a&&c()}),(S=a.querySelector("#rdmApkPinForgot"))==null||S.addEventListener("click",()=>{c(),typeof i=="function"&&i()}),h==null||h.addEventListener("click",async()=>{if(typeof n=="function"){h.disabled=!0;try{if(await n()){c(),U("Unlocked via biometrics"),typeof r=="function"&&r();return}}catch(w){p.textContent=(w==null?void 0:w.message)||"Biometric verification cancelled.",p.hidden=!1}h.disabled=!1}}),d==null||d.addEventListener("submit",async w=>{w.preventDefault();const k=Er((m==null?void 0:m.value)||"");if(m&&(m.value=k),b(),!Zr(k)){p.textContent="Enter your exact 4-digit numeric PIN.",p.hidden=!1,m==null||m.focus();return}u.disabled=!0;try{const $=await mu(t==null?void 0:t.id,k);if($.ok){c(),U("Editing unlocked"),typeof r=="function"&&r();return}$.code==="LOCKED_OUT"?(clearInterval(l),g(),l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);g()<=0&&(clearInterval(l),l=null,p.hidden=!0,u.disabled=!1)},1e3)):(p.textContent=`Incorrect PIN. ${$.attemptsLeft} attempt${$.attemptsLeft===1?"":"s"} remaining.`,p.hidden=!1,u.disabled=!1,m&&(m.value=""),b(),m==null||m.focus())}catch($){p.textContent=($==null?void 0:$.message)||"Unable to verify PIN right now.",p.hidden=!1,u.disabled=!1}}),setTimeout(()=>m==null?void 0:m.focus(),60),c}function Xu({player:t,mode:e="setup",cloudSyncDefault:n=!0,verifyPassword:r,onSavePinCloud:i,onChanged:a}){const s=document.createElement("div");s.className="sheetOverlay show";const o=E((t==null?void 0:t.name)||"Player"),l=e==="remove",c={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},d={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${f(c[e]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${f(c[e]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${f(o)} · ${f(d[e]||"")}</p>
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
  `,document.body.appendChild(s);const p=fe(s);s.querySelector("[data-close-sheet]").onclick=p,s.querySelector("[data-cancel-pin]").onclick=p,s.addEventListener("click",_=>{_.target===s&&p()});const u=s.querySelector("#rdmApkPinManageForm"),h=s.querySelector("#rdmApkPinPw"),m=s.querySelector("#rdmApkPinPwToggle"),b=s.querySelector("#rdmApkPinManageErr"),g=s.querySelector("#rdmApkPinManageSubmit"),S=s.querySelector("#rdmApkPinCloudSync");m==null||m.addEventListener("click",()=>{if(!h)return;const _=h.type==="password";h.type=_?"text":"password",m.textContent=_?"Hide":"Show"});const w=l?null:Ja(s,"rdmApkPinNew",()=>{b.hidden=!0}),k=l?null:Ja(s,"rdmApkPinConfirm",()=>{b.hidden=!0}),$=w==null?void 0:w.input,A=k==null?void 0:k.input;return u==null||u.addEventListener("submit",async _=>{_.preventDefault(),b.hidden=!0;const q=String((h==null?void 0:h.value)||"");if(!q.trim()){b.textContent="Enter your Player Password to continue.",b.hidden=!1,h==null||h.focus();return}let C="";if(!l){C=Er(($==null?void 0:$.value)||"");const T=Er((A==null?void 0:A.value)||"");if(!Zr(C)){b.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",b.hidden=!1,$==null||$.focus();return}if(C!==T){b.textContent="PIN confirmation does not match.",b.hidden=!1,A==null||A.focus();return}}g.disabled=!0;try{if(!await(r==null?void 0:r(t==null?void 0:t.id,q))){b.textContent="Incorrect Player Password.",b.hidden=!1,g.disabled=!1,h==null||h.focus();return}if(l)tl(t==null?void 0:t.id),typeof i=="function"&&await i(t==null?void 0:t.id,"").catch(()=>{}),p(),U("Edit PIN lock removed");else{const D=await fu(t==null?void 0:t.id,C,{cloudSync:!!(S!=null&&S.checked)});S!=null&&S.checked&&typeof i=="function"&&D&&await i(t==null?void 0:t.id,D).catch(()=>{}),p(),U(e==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")}typeof a=="function"&&a()}catch(T){b.textContent=(T==null?void 0:T.message)||"Unable to save PIN settings.",b.hidden=!1,g.disabled=!1}}),setTimeout(()=>h==null?void 0:h.focus(),60),p}const pl="RDM_APPLE_SUITE_V1",Ju=new Set(["ledger","attendance","kits","scouting","reminder"]),ue={calc:{target:128,overs:12,runs:64,wickets:2,bowled:36},remLang:"HI"};function Qu(){try{return JSON.parse(localStorage.getItem(pl)||"{}")||{}}catch{return{}}}function He(t){try{localStorage.setItem(pl,JSON.stringify(t))}catch{}}function Ho(){const t=Qu();return{ledger:[{date:"2026-12-01",item:"MPL Entry Fund Collected",type:"IN",amt:2500},{date:"2026-12-05",item:"Match Balls & Tape",type:"OUT",amt:650}],attendance:{},kits:{},scouting:[{team:"Mahuawan Lions XI",danger:"Aggressive powerplay openers",plan:"Hard length early, yorkers at death"}],...t}}function Tt(t,e,n,r,i,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+r,n,e+r,n+i,a),t.arcTo(e+r,n+i,e,n+i,a),t.arcTo(e,n+i,e,n,a),t.arcTo(e,n,e+r,n,a),t.closePath()}function hl(t){const n=(Array.isArray(y.stats)?y.stats:[]).find(r=>String(r.playerId||r.id||r._docId||"")===String(t))||{};return{matches:+n.matches||0,runs:+n.runs||0,balls:+n.ballsFaced||0,hs:+n.highScore||0,sr:+n.strikeRate||0,wkts:+n.wickets||0,econ:+n.economy||0,last5:String(n.last5||"")}}function fr(t){return String(t||"").replace(/[A-Za-z]/g,e=>{const n=e.charCodeAt(0);return String.fromCodePoint(n>=97?120406+(n-97):120380+(n-65))})}function fl(t,e){const n=document.createElement("a");n.download=e,n.href=t,n.click()}function ml(t){const e=(y.players||[]).find(u=>u.id===t)||(y.players||[])[0];if(!e)return;const n=hl(e.id),r=ie[e.id]||e.id,i=document.createElement("canvas");i.width=1080,i.height=680;const a=i.getContext("2d"),s=u=>new Promise(h=>{if(!u)return h(null);const m=new Image;/^data:|^blob:/i.test(u)||(m.crossOrigin="anonymous");const b=setTimeout(()=>h(null),5e3);m.onload=()=>{clearTimeout(b),h(m)},m.onerror=()=>{clearTimeout(b),h(null)},m.src=u}),o=(u,h,m,b,g,S)=>{let w=m;for(;w>=b;){if(a.font=`${g} ${w}px ${S}`,a.measureText(u).width<=h)return w;w-=2}return a.font=`${g} ${b}px ${S}`,b},l=(u,h,m,b,g,S,w)=>{a.save(),a.strokeStyle=S,a.lineWidth=w,a.lineCap="round",a.beginPath(),a.moveTo(u,h+g),a.lineTo(u,h),a.lineTo(u+g,h),a.moveTo(u+m-g,h),a.lineTo(u+m,h),a.lineTo(u+m,h+g),a.moveTo(u,h+b-g),a.lineTo(u,h+b),a.lineTo(u+g,h+b),a.moveTo(u+m-g,h+b),a.lineTo(u+m,h+b),a.lineTo(u+m,h+b-g),a.stroke(),a.restore()},c=(u,h,m,b)=>{a.save(),a.beginPath(),a.arc(h,m,b,0,Math.PI*2),a.closePath(),a.clip();const g=Math.max(b*2/u.width,b*2/u.height),S=u.width*g,w=u.height*g;a.drawImage(u,h-S/2,m-w/2,S,w),a.restore()},d=sr(e.image)||J.logoPath,p=J.logoPath;Promise.all([s(d),s(p)]).then(([u,h])=>{const m='-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", system-ui, sans-serif',b='"Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',g='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',S=a.createLinearGradient(0,0,1080,680);S.addColorStop(0,"#07090F"),S.addColorStop(.42,"#160B15"),S.addColorStop(.75,"#0F1528"),S.addColorStop(1,"#07090E"),a.fillStyle=S,a.fillRect(0,0,1080,680);const w=a.createRadialGradient(176,250,18,176,250,380);w.addColorStop(0,"rgba(225, 29, 72, 0.34)"),w.addColorStop(1,"rgba(225, 29, 72, 0)"),a.fillStyle=w,a.fillRect(0,0,1080,680);const k=a.createRadialGradient(910,110,16,910,110,460);k.addColorStop(0,"rgba(245, 200, 105, 0.24)"),k.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=k,a.fillRect(0,0,1080,680),a.save(),Tt(a,26,26,1028,628,40),a.clip(),a.strokeStyle="rgba(245, 200, 105, 0.045)",a.lineWidth=24;for(let et=-300;et<1200;et+=110)a.beginPath(),a.moveTo(et,680),a.lineTo(et+340,0),a.stroke();a.fillStyle="rgba(255, 255, 255, 0.032)";for(let et=48;et<1040;et+=26)for(let dt=48;dt<640;dt+=26)a.beginPath(),a.arc(et,dt,1.1,0,Math.PI*2),a.fill();a.strokeStyle="rgba(245, 200, 105, 0.07)",a.lineWidth=1.5,a.beginPath(),a.arc(1060,680,420,Math.PI,Math.PI*1.5),a.stroke(),a.beginPath(),a.arc(1060,680,470,Math.PI,Math.PI*1.5),a.stroke();const $=a.createLinearGradient(0,0,560,420);$.addColorStop(0,"rgba(255, 255, 255, 0.065)"),$.addColorStop(.5,"rgba(255, 255, 255, 0.015)"),$.addColorStop(1,"rgba(255, 255, 255, 0)"),a.fillStyle=$,a.fillRect(0,0,1080,680),a.restore();const A=a.createLinearGradient(26,26,1054,654);A.addColorStop(0,"#FDE68A"),A.addColorStop(.32,"rgba(212, 175, 55, 0.45)"),A.addColorStop(.68,"rgba(225, 29, 72, 0.48)"),A.addColorStop(1,"#F5C869"),Tt(a,26,26,1028,628,40),a.strokeStyle=A,a.lineWidth=3,a.stroke(),Tt(a,38,38,1004,604,30),a.strokeStyle="rgba(255, 255, 255, 0.11)",a.lineWidth=1.2,a.stroke();const _=a.createLinearGradient(120,0,960,0);_.addColorStop(0,"rgba(245, 200, 105, 0)"),_.addColorStop(.5,"rgba(253, 230, 138, 0.92)"),_.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=_,a.fillRect(140,26,800,3.5),a.fillRect(220,650.5,640,2.5),l(52,52,976,576,22,"rgba(253, 230, 138, 0.62)",2.2),h?(a.save(),a.beginPath(),a.arc(96,88,26,0,Math.PI*2),a.fillStyle="#0F1526",a.fill(),a.restore(),c(h,96,88,23)):(a.beginPath(),a.arc(96,88,24,0,Math.PI*2),a.fillStyle="#E11D48",a.fill(),a.fillStyle="#FFFFFF",a.textAlign="center",a.font=`800 15px ${b}`,a.fillText("RDM",96,94),a.textAlign="left"),a.strokeStyle="#F5C869",a.lineWidth=2,a.beginPath(),a.arc(96,88,26,0,Math.PI*2),a.stroke(),a.fillStyle="#F8FAFC",a.font=`800 19px ${m}`,a.fillText("OFFICIAL PLAYER PASS",136,84),a.fillStyle="rgba(253, 230, 138, 0.85)",a.font=`600 12.5px ${g}`,a.fillText("SEASON 2024–26  ·  2× MPL CHAMPIONS",136,105),a.textAlign="right",a.fillStyle="#FDE68A",a.font=`800 20px ${b}`,a.fillText("REHAN DOMINATORS MAHUAWAN",1004,84),a.fillStyle="rgba(248, 250, 252, 0.62)",a.font=`600 12.5px ${g}`,a.fillText("VERIFIED SQUAD MEMBER  ·  BIHAR",1004,105),a.textAlign="left";const q=a.createLinearGradient(70,0,1010,0);q.addColorStop(0,"rgba(245, 200, 105, 0.55)"),q.addColorStop(.5,"rgba(255, 255, 255, 0.16)"),q.addColorStop(1,"rgba(245, 200, 105, 0.55)"),a.fillStyle=q,a.fillRect(70,128,940,1.5);const C=168,T=262,D=84,z=a.createRadialGradient(C,T,D-8,C,T,D+44);z.addColorStop(0,"rgba(245, 200, 105, 0.42)"),z.addColorStop(.55,"rgba(225, 29, 72, 0.22)"),z.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=z,a.beginPath(),a.arc(C,T,D+44,0,Math.PI*2),a.fill(),a.save(),a.setLineDash([8,6]),a.strokeStyle="rgba(253, 230, 138, 0.48)",a.lineWidth=2,a.beginPath(),a.arc(C,T,D+15,0,Math.PI*2),a.stroke(),a.restore();const M=a.createLinearGradient(C-D,T-D,C+D,T+D);if(M.addColorStop(0,"#FDE68A"),M.addColorStop(.5,"#E11D48"),M.addColorStop(1,"#F5C869"),a.strokeStyle=M,a.lineWidth=4.5,a.beginPath(),a.arc(C,T,D+4,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(C,T,D,0,Math.PI*2),a.fillStyle="#121520",a.fill(),u)c(u,C,T,D-1);else if(h)c(h,C,T,D-12);else{const et=String(e.name||"RD").split(/\s+/).filter(Boolean).slice(0,2).map(dt=>dt[0].toUpperCase()).join("")||"RD";a.fillStyle="#FFFFFF",a.textAlign="center",a.font=`800 54px ${b}`,a.fillText(et,C,T+19),a.textAlign="left"}const I=String(e.id||"").toUpperCase(),Q=I==="RDM001"||/\bCAPTAIN\b/i.test(String(e.detail||"")),L=I==="RDM003"||/\bVICE/i.test(String(e.detail||""));if(Q||L){const et=Q?"★ CAPTAIN":"★ VICE-CAPTAIN";a.font=`800 12px ${g}`;const dt=a.measureText(et).width+26;Tt(a,C-dt/2,T+D-12,dt,26,13);const G=a.createLinearGradient(C-dt/2,0,C+dt/2,0);G.addColorStop(0,"#B45309"),G.addColorStop(.5,"#FDE68A"),G.addColorStop(1,"#B45309"),a.fillStyle=G,a.fill(),a.fillStyle="#0B0F19",a.textAlign="center",a.fillText(et,C,T+D+5),a.textAlign="left"}const F=String(e.name||"Player");o(F,466,52,32,"800",b),a.fillStyle="#FFFFFF",a.shadowColor="rgba(0, 0, 0, 0.45)",a.shadowBlur=14,a.fillText(F,286,224),a.shadowBlur=0;const V=String(e.role||"Squad Player")+(e.nick?`  ·  "${e.nick}"`:"");o(V,466,22,16,"600",m),a.fillStyle="rgba(253, 230, 138, 0.90)",a.fillText(V,286,260);const ot=(et,dt,G,B,O,Y)=>{a.font=`700 16px ${g}`;const nt=a.measureText(G).width+28;return Tt(a,et,dt,nt,36,18),a.fillStyle=B,a.fill(),a.strokeStyle=O,a.lineWidth=1.4,a.stroke(),a.fillStyle=Y,a.fillText(G,et+14,dt+23.5),et+nt+10};let P=286;P=ot(P,286,`${e.id} · ${r}`,"rgba(255,255,255,0.09)","rgba(255,255,255,0.22)","#F8FAFC"),e.jersey&&(P=ot(P,286,`#${e.jersey}`,"rgba(245,200,105,0.16)","rgba(253,230,138,0.52)","#FDE68A")),P+104<766&&ot(P,286,"EST. 2024","rgba(225,29,72,0.16)","rgba(251,113,133,0.44)","#FECDD3"),a.fillStyle="rgba(248, 250, 252, 0.56)",a.font=`500 15.5px ${m}`,a.fillText("One Team  ·  One Dream  ·  One Domination",286,354),[["MATCHES",n.matches,"CAREER"],["RUNS",n.runs,n.hs?`HS ${n.hs}`:"BATTING"],["STRIKE RATE",n.sr||"—","SCORING"],["WICKETS",n.wkts,n.econ?`EC ${n.econ}`:"BOWLING"]].forEach(([et,dt,G],B)=>{const O=70+B*170,Y=400,nt=156,ct=140;Tt(a,O,Y,nt,ct,22);const pt=a.createLinearGradient(O,Y,O,Y+ct);pt.addColorStop(0,"rgba(255, 255, 255, 0.095)"),pt.addColorStop(1,"rgba(255, 255, 255, 0.035)"),a.fillStyle=pt,a.fill(),a.strokeStyle="rgba(245, 200, 105, 0.24)",a.lineWidth=1.4,a.stroke();const K=a.createLinearGradient(O+24,0,O+nt-24,0);K.addColorStop(0,"rgba(245, 200, 105, 0)"),K.addColorStop(.5,B===1||B===3?"rgba(253, 230, 138, 0.85)":"rgba(244, 63, 94, 0.8)"),K.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=K,a.fillRect(O+24,Y+1,nt-48,2.5),a.fillStyle="rgba(248, 250, 252, 0.62)",a.font=`700 13px ${g}`,a.fillText(et,O+18,Y+34),a.fillStyle="#FFFFFF";const st=String(dt);o(st,nt-34,42,26,"800",b),a.fillText(st,O+18,Y+90),a.fillStyle="rgba(253, 230, 138, 0.72)",a.font=`600 11.5px ${g}`,a.fillText(G,O+18,Y+120)});const H=774,R=266,N=236,X=274;a.save(),a.shadowColor="rgba(0, 0, 0, 0.5)",a.shadowBlur=24,a.shadowOffsetY=10,Tt(a,H,R,N,X,28),a.fillStyle="#FFFFFF",a.fill(),a.restore(),Tt(a,H-4,R-4,N+8,X+8,31),a.strokeStyle="rgba(245, 200, 105, 0.68)",a.lineWidth=2,a.stroke();try{Jr(a,`${J.websiteUrl}#player=${encodeURIComponent(e.id)}`,H+24,R+20,188,{fg:"#09090d",bg:"#ffffff",quietModules:1})}catch{}Tt(a,H+22,R+222,N-44,32,16),a.fillStyle="#0F1526",a.fill(),a.fillStyle="#FDE68A",a.textAlign="center",a.font=`700 12.5px ${g}`,a.fillText("SCAN FOR LIVE STATS",H+N/2,R+242.5),a.textAlign="left",a.fillStyle=q,a.fillRect(70,566,940,1.2),a.fillStyle="rgba(248, 250, 252, 0.72)",a.font=`600 15.5px ${m}`,a.fillText("Mahuawan · Gopalganj, Bihar",70,606),a.fillStyle="rgba(253, 230, 138, 0.72)",a.font=`600 14px ${g}`,a.fillText("rehandominatorsmahuawan.github.io",70,628);const rt=`${e.id}${r}RDM2026`;let Z=816;for(let et=0;et<34;et++){const dt=rt.charCodeAt(et%rt.length),G=(dt+et*7)%3===0?3.2:1.7;a.fillStyle=et%5===0?"rgba(253, 230, 138, 0.72)":"rgba(255, 255, 255, 0.42)",a.fillRect(Z,584,G,28),Z+=G+((dt+et)%2?2.4:3.6)}a.fillStyle="rgba(248, 250, 252, 0.56)",a.textAlign="right",a.font=`700 11.5px ${g}`,a.fillText(`AUTH · ${e.id} · ${r}`,1010,628),a.textAlign="left",fl(i.toDataURL("image/png"),`RDM-Pass-${e.id}.png`),U(`${e.name} Championship ID Card downloaded!`)})}const Qa={royal:{label:"Royal",bg0:"#030611",bg1:"#0C1736",bg2:"#040710",glowA:"rgba(99, 102, 241, 0.38)",glowB:"rgba(56, 189, 248, 0.24)",beam:"rgba(186, 220, 255, 0.14)",turf:"rgba(16, 185, 129, 0.16)",turfDeep:"rgba(6, 78, 59, 0.34)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#C68E28",cardA:"#818CF8",cardB:"#38BDF8",swatch:"#4F46E5"},gold:{label:"Gold",bg0:"#090602",bg1:"#231807",bg2:"#080502",glowA:"rgba(245, 158, 11, 0.36)",glowB:"rgba(253, 224, 71, 0.22)",beam:"rgba(254, 240, 178, 0.15)",turf:"rgba(132, 204, 22, 0.10)",turfDeep:"rgba(54, 83, 20, 0.26)",gold:"#FDE047",goldLight:"#FEF9C3",goldDeep:"#CA8A04",cardA:"#FBBF24",cardB:"#FB923C",swatch:"#D97706"},crimson:{label:"Crimson",bg0:"#0E0207",bg1:"#2D0A18",bg2:"#0B0206",glowA:"rgba(244, 63, 94, 0.40)",glowB:"rgba(245, 200, 105, 0.24)",beam:"rgba(254, 205, 211, 0.14)",turf:"rgba(16, 185, 129, 0.12)",turfDeep:"rgba(6, 78, 59, 0.28)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#B45309",cardA:"#FB7185",cardB:"#FBBF24",swatch:"#E11D48"},emerald:{label:"Turf",bg0:"#020E09",bg1:"#092B1D",bg2:"#020B07",glowA:"rgba(16, 185, 129, 0.38)",glowB:"rgba(56, 189, 248, 0.22)",beam:"rgba(167, 243, 208, 0.14)",turf:"rgba(16, 185, 129, 0.22)",turfDeep:"rgba(6, 78, 59, 0.40)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#CA8A04",cardA:"#34D399",cardB:"#38BDF8",swatch:"#059669"}};let sn=null;const Xs=new Map;function gl(t){if(sn&&sn.complete&&sn.naturalWidth>0){t(sn);return}const e=Array.from(document.querySelectorAll("img")).find(a=>/rdm-logo/i.test(a.getAttribute("src")||"")&&a.complete&&a.naturalWidth>0);if(e){sn=e,t(e);return}const n=[J.logoPath,"assets/rdm-logo.png?v=38000","assets/rdm-logo.png","./assets/rdm-logo.png",y.brandLogo].filter(Boolean);let r=0;const i=()=>{if(r>=n.length){t(null);return}const a=n[r++],s=new Image;/^https?:/i.test(a)&&(s.crossOrigin="anonymous"),s.onload=()=>{sn=s,t(s)},s.onerror=i,s.src=a};i()}function bl(t,e){const n=String(t||"").trim();if(!n){e(null);return}const r=Xs.get(n);if(r&&r.complete&&r.naturalWidth>0){e(r);return}const i=new Image;/^https?:/i.test(n)&&(i.crossOrigin="anonymous"),i.onload=()=>{Xs.set(n,i),e(i)},i.onerror=()=>e(null),i.src=n}function Js(t,e,n,r,i){const a=e.naturalWidth||e.width,s=e.naturalHeight||e.height;if(!a||!s)return!1;const o=i*2,l=Math.max(o/a,o/s),c=a*l,d=s*l;return t.drawImage(e,n-c/2,r-d/2,c,d),!0}function ne(t,e,n,r,i,a,s){let o=r;for(;o>i&&(t.font=`${a} ${o}px ${s}`,!(t.measureText(e).width<=n));)o-=2;return t.font=`${a} ${o}px ${s}`,e}function Zu(t,e,n,r=2){const i=String(e||"").trim().split(/\s+/).filter(Boolean);if(!i.length)return[""];const a=[];let s=i[0];for(let o=1;o<i.length;o++){const l=`${s} ${i[o]}`;if(t.measureText(l).width<=n)s=l;else if(a.push(s),s=i[o],a.length===r-1){s=[s,...i.slice(o+1)].join(" ");break}}return a.push(s),a.slice(0,r)}let Aa=null;function yl(t){if(typeof document>"u"||!document.fonts||!document.fonts.load){t();return}if(!Aa){const e=['800 68px "Barlow Condensed"','700 42px "Barlow Condensed"','700 32px "Oswald"','800 18px "Outfit"','700 18px "Outfit"','600 18px "Plus Jakarta Sans"'],n=Promise.allSettled(e.map(i=>document.fonts.load(i))),r=new Promise(i=>setTimeout(i,1200));Aa=Promise.race([n,r])}Aa.then(()=>t(),()=>t())}function wt(t,e){try{"letterSpacing"in t&&(t.letterSpacing=`${e}px`)}catch{}}function vl(t,e,n="royal",r=null,i=null){const a=e||(y.matches||[])[0]||{opponent:"Opponent XI",ourScore:"",oppScore:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),result:"One Team · One Dream · One Domination"},s=Qa[n]||Qa.royal;t.width=1080,t.height=1350;const o=t.getContext("2d"),l='"Barlow Condensed", "Oswald", "Outfit", sans-serif',c='"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',d='"Plus Jakarta Sans", "Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';wt(o,0);const p=W=>{const j=String(W||"").trim();return!j||/^(tbd|tba|-|—)$/i.test(j)?"":j},u=W=>{const j=String(W||"").trim();if(!j)return"MATCHDAY";const at=j.match(/^(\d{4})-(\d{2})-(\d{2})/);if(at){const ut=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];return`${Number(at[3])} ${ut[Number(at[2])-1]||""} ${at[1]}`}return j.toUpperCase().slice(0,18)},h=W=>{const j=String(W||"").match(/^(\d+)/);return j?Number(j[1]):-1},m=p(a.ourScore),b=p(a.oppScore),g=!!(m||b),S=String(a.result||"").trim(),w=h(m),k=h(b),$=g&&(/\b(rdm|rehan|dominators)\s+won\b/i.test(S)||w>=0&&k>=0&&w>k&&!/lost|opp.*won/i.test(S)),A=g&&!$&&(/\b(won|beat)\b/i.test(S)&&!/rdm|rehan|dominators/i.test(S)||w>=0&&k>=0&&k>w),_=o.createLinearGradient(0,0,0,1350);_.addColorStop(0,s.bg0),_.addColorStop(.28,s.bg1),_.addColorStop(.56,s.bg0),_.addColorStop(.84,s.bg1),_.addColorStop(1,s.bg2),o.fillStyle=_,o.fillRect(0,0,1080,1350),o.save();const q=o.createRadialGradient(540,995,40,540,995,620);q.addColorStop(0,"rgba(255, 255, 255, 0.08)"),q.addColorStop(.45,s.beam),q.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=q,o.fillRect(0,620,1080,460),o.strokeStyle="rgba(255,255,255,0.035)",o.lineWidth=2;for(let W=0;W<4;W++)o.beginPath(),o.ellipse(540,1020+W*28,760-W*55,190-W*20,0,Math.PI,Math.PI*2),o.stroke();o.restore(),o.save(),o.strokeStyle="rgba(255,255,255,0.018)",o.lineWidth=1;for(let W=-500;W<1600;W+=36)o.beginPath(),o.moveTo(W,0),o.lineTo(W+420,1350),o.stroke();o.restore();const C=o.createRadialGradient(268,735,30,268,735,520);C.addColorStop(0,s.glowA),C.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=C,o.fillRect(0,340,680,820);const T=o.createRadialGradient(812,735,30,812,735,520);T.addColorStop(0,s.glowB),T.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=T,o.fillRect(400,340,680,820);const D=(W,j,at)=>{o.save(),o.beginPath(),o.moveTo(W,0),o.lineTo(at,1060),o.lineTo(j,1060),o.closePath();const ut=o.createLinearGradient(W,0,(j+at)/2,1060);ut.addColorStop(0,s.beam),ut.addColorStop(.5,"rgba(255,255,255,0.032)"),ut.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=ut,o.fill();const At=o.createRadialGradient(W,18,4,W,18,195);At.addColorStop(0,"rgba(255,252,240,0.72)"),At.addColorStop(.24,s.beam),At.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=At,o.fillRect(W-195,0,390,240);const Lt=o.createLinearGradient(W-170,18,W+170,18);Lt.addColorStop(0,"rgba(255,255,255,0)"),Lt.addColorStop(.5,"rgba(255,250,235,0.38)"),Lt.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=Lt,o.fillRect(W-170,15,340,6),o.restore()};D(92,-180,630),D(988,450,1260),o.save();const z=968,M=o.createLinearGradient(0,z,0,1350);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.24,s.turf),M.addColorStop(1,s.turfDeep),o.fillStyle=M,o.fillRect(0,z,1080,382);for(let W=-6;W<6;W++)Math.abs(W)%2!==0&&(o.fillStyle="rgba(255,255,255,0.025)",o.beginPath(),o.moveTo(540+W*56,z+18),o.lineTo(540+(W+1)*56,z+18),o.lineTo(540+(W+1)*168,1350),o.lineTo(540+W*168,1350),o.closePath(),o.fill());o.strokeStyle="rgba(245, 200, 105, 0.28)",o.lineWidth=2,o.beginPath(),o.ellipse(540,1020,560,68,0,Math.PI,Math.PI*2),o.stroke(),o.setLineDash([12,12]),o.strokeStyle="rgba(255,255,255,0.14)",o.lineWidth=1.5,o.beginPath(),o.ellipse(540,1090,340,44,0,Math.PI,Math.PI*2),o.stroke(),o.setLineDash([]);const I=o.createLinearGradient(0,994,0,1350);I.addColorStop(0,"rgba(245, 200, 105, 0.06)"),I.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),I.addColorStop(1,"rgba(245, 200, 105, 0.05)"),o.fillStyle=I,o.beginPath(),o.moveTo(494,994),o.lineTo(586,994),o.lineTo(682,1350),o.lineTo(398,1350),o.closePath(),o.fill(),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=2,o.beginPath(),o.moveTo(456,1058),o.lineTo(624,1058),o.stroke(),o.restore(),o.save(),o.strokeStyle="rgba(255,255,255,0.042)",o.lineWidth=2.5;for(let W=0;W<5;W++){const j=42+W*24;o.beginPath(),o.moveTo(j,560),o.lineTo(j+56,738),o.lineTo(j,916),o.stroke(),o.beginPath(),o.moveTo(1080-j,560),o.lineTo(1080-j-56,738),o.lineTo(1080-j,916),o.stroke()}o.restore(),o.save(),[[158,196,3.2,.58],[236,332,2.2,.42],[318,154,2.8,.52],[788,168,3.2,.58],[886,288,2.4,.46],[938,402,3,.48],[132,438,2.6,.4],[408,302,1.8,.5],[682,286,2,.48],[540,492,3.4,.54],[198,956,2.4,.36],[872,946,2.8,.4],[342,1034,2,.32],[748,1026,2.2,.36]].forEach(([W,j,at,ut])=>{o.fillStyle=`rgba(253, 224, 130, ${ut})`,o.beginPath(),o.arc(W,j,at,0,Math.PI*2),o.fill()}),o.restore(),Tt(o,28,28,1024,1294,42),o.strokeStyle="rgba(255, 255, 255, 0.14)",o.lineWidth=2,o.stroke(),Tt(o,44,44,992,1262,32);const L=o.createLinearGradient(44,44,1036,1306);L.addColorStop(0,"rgba(245, 200, 105, 0.42)"),L.addColorStop(.5,"rgba(255, 255, 255, 0.14)"),L.addColorStop(1,"rgba(245, 200, 105, 0.42)"),o.strokeStyle=L,o.lineWidth=1.8,o.stroke();const F=(W,j,at,ut)=>{o.save(),o.strokeStyle=s.gold,o.lineWidth=6,o.lineCap="round",o.beginPath(),o.moveTo(W+at*56,j),o.lineTo(W,j),o.lineTo(W,j+ut*56),o.stroke(),o.restore()};F(64,64,1,1),F(1016,64,-1,1),F(64,1286,1,-1),F(1016,1286,-1,-1);const V=g?"OFFICIAL MATCH RESULT":String(a.status||"").toUpperCase().includes("LIVE")?"LIVE MATCHDAY":"UPCOMING FIXTURE";o.save(),o.strokeStyle="rgba(245, 200, 105, 0.52)",o.lineWidth=2,o.beginPath(),o.moveTo(146,104),o.lineTo(304,104),o.stroke(),o.beginPath(),o.moveTo(776,104),o.lineTo(934,104),o.stroke(),[[304,104],[776,104]].forEach(([W,j])=>{o.fillStyle=s.gold,o.beginPath(),o.moveTo(W,j-6),o.lineTo(W+6,j),o.lineTo(W,j+6),o.lineTo(W-6,j),o.closePath(),o.fill()}),Tt(o,322,78,436,52,26);const ot=o.createLinearGradient(322,78,758,130);ot.addColorStop(0,s.gold),ot.addColorStop(.5,s.goldLight),ot.addColorStop(1,s.goldDeep),o.fillStyle=ot,o.fill(),o.textAlign="center",o.fillStyle="#110C04",wt(o,2.5),ne(o,V,392,17,13,800,c),o.fillText(V,540,110),wt(o,0),o.restore(),o.save();const P=250,v=o.createRadialGradient(540,P,24,540,P,178);v.addColorStop(0,"rgba(245, 200, 105, 0.36)"),v.addColorStop(.52,s.glowA),v.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=v,o.beginPath(),o.arc(540,P,178,0,Math.PI*2),o.fill();for(let W=0;W<40;W++){const j=W/40*Math.PI*2,at=98,ut=W%5===0?112:105;o.strokeStyle=W%5===0?s.gold:"rgba(245, 200, 105, 0.32)",o.lineWidth=W%5===0?3:1.4,o.beginPath(),o.moveTo(540+Math.cos(j)*at,P+Math.sin(j)*at),o.lineTo(540+Math.cos(j)*ut,P+Math.sin(j)*ut),o.stroke()}const H=o.createLinearGradient(454,P-86,626,P+86);if(H.addColorStop(0,s.goldLight),H.addColorStop(.5,s.gold),H.addColorStop(1,s.goldDeep),o.beginPath(),o.arc(540,P,88,0,Math.PI*2),o.strokeStyle=H,o.lineWidth=6,o.stroke(),o.beginPath(),o.arc(540,P,82,0,Math.PI*2),o.fillStyle="#090F1E",o.fill(),o.clip(),r)try{Js(o,r,540,P,82)}catch{}else o.fillStyle=s.gold,wt(o,2),o.font=`800 56px ${l}`,o.textAlign="center",o.fillText("RDM",540,P+19),wt(o,0);o.restore(),o.save(),o.textAlign="center",o.shadowColor="rgba(0,0,0,0.72)",o.shadowBlur=24,o.shadowOffsetY=8;const R=o.createLinearGradient(0,372,0,442);R.addColorStop(0,"#FFFFFF"),R.addColorStop(.58,"#F8FAFC"),R.addColorStop(1,"#CBD5E1"),o.fillStyle=R,wt(o,1.8),ne(o,"REHAN DOMINATORS MAHUAWAN",944,68,40,800,l),o.fillText("REHAN DOMINATORS MAHUAWAN",540,428),wt(o,0),o.restore(),o.save(),o.textAlign="center",o.fillStyle=s.gold,wt(o,3.6),ne(o,"◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",880,18,13,700,c),o.fillText("◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",540,466),wt(o,0),o.restore();const N=o.createLinearGradient(220,488,860,488);N.addColorStop(0,"rgba(245,200,105,0)"),N.addColorStop(.5,"rgba(245,200,105,0.48)"),N.addColorStop(1,"rgba(245,200,105,0)"),o.strokeStyle=N,o.lineWidth=1.5,o.beginPath(),o.moveTo(220,488),o.lineTo(860,488),o.stroke();const X=String(a.opponent||"Opponent XI").trim(),rt=X.split(/\s+/).slice(0,2).map(W=>W[0]||"").join("").toUpperCase()||"OP",Z=m?a.ourOvers||a.overs?`${a.ourOvers||a.overs} OVERS`:"OFFICIAL INNINGS":a.overs?`${a.overs} OVERS · HOME`:"HOME TEAM",et=b?a.oppOvers||a.overs?`${a.oppOvers||a.overs} OVERS`:"OFFICIAL INNINGS":a.overs?`${a.overs} OVERS · AWAY`:"VISITING TEAM",dt=(W,j)=>{const at=String(W||"").trim();if(at.startsWith("rgba("))return at;if(at.startsWith("rgb("))return at.replace(/^rgb\((.+)\)$/i,(At,Lt)=>`rgba(${Lt}, ${j})`);const ut=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(at);if(ut){const At=ut[1].length===3?ut[1].split("").map(ft=>ft+ft).join(""):ut[1],Lt=parseInt(At.slice(0,2),16),Xt=parseInt(At.slice(2,4),16),It=parseInt(At.slice(4,6),16);return`rgba(${Lt}, ${Xt}, ${It}, ${j})`}return`rgba(255, 255, 255, ${j})`},G=(W,j,at,ut,At,Lt,Xt)=>{o.save();const It=o.createRadialGradient(W,j,at*.45,W,j,at*1.58);It.addColorStop(0,Xt?"rgba(245, 200, 105, 0.42)":dt(Lt,.34)),It.addColorStop(.45,Xt?"rgba(245, 200, 105, 0.22)":dt(Lt,.14)),It.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=It,o.beginPath(),o.arc(W,j,at*1.58,0,Math.PI*2),o.fill(),o.save(),o.strokeStyle=Xt?"rgba(245, 200, 105, 0.55)":"rgba(255, 255, 255, 0.22)",o.lineWidth=1.6,o.setLineDash([5,6]),o.beginPath(),o.arc(W,j,at+11,0,Math.PI*2),o.stroke(),o.restore();const ft=at-4;o.save(),o.beginPath(),o.arc(W,j,ft,0,Math.PI*2);const Wt=o.createRadialGradient(W-ft*.28,j-ft*.28,6,W,j,ft);ut?(Wt.addColorStop(0,"#141E35"),Wt.addColorStop(1,"#070C18")):(Wt.addColorStop(0,Lt),Wt.addColorStop(1,"#0B1222")),o.fillStyle=Wt,o.fill(),o.clip();let Kt=!1;if(ut)try{Kt=Js(o,ut,W,j,ft)}catch{Kt=!1}Kt||(o.textAlign="center",o.fillStyle="#FFFFFF",o.shadowColor="rgba(0,0,0,0.45)",o.shadowBlur=10,wt(o,1.5),o.font=`800 46px ${l}`,o.fillText(At,W,j+16),wt(o,0)),o.restore();const de=o.createLinearGradient(W-at,j-at,W+at,j+at);Xt||Kt?(de.addColorStop(0,s.goldLight),de.addColorStop(.5,s.gold),de.addColorStop(1,s.goldDeep)):(de.addColorStop(0,"rgba(255,255,255,0.88)"),de.addColorStop(.5,Lt),de.addColorStop(1,"rgba(255,255,255,0.34)")),o.beginPath(),o.arc(W,j,at-2,0,Math.PI*2),o.strokeStyle=de,o.lineWidth=Xt?5.5:4.5,o.stroke(),o.beginPath(),o.arc(W,j,ft-1,0,Math.PI*2),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=1.2,o.stroke(),o.restore()},B=(W,j,at,ut,At,Lt,Xt,It,ft,Wt,Kt,de=null)=>{const _t=W+at/2;o.save(),o.shadowColor="rgba(0, 0, 0, 0.45)",o.shadowBlur=28,o.shadowOffsetY=14,Tt(o,W,j,at,ut,36);const ke=o.createLinearGradient(W,j,W,j+ut);ke.addColorStop(0,"rgba(18, 26, 48, 0.80)"),ke.addColorStop(.5,"rgba(10, 16, 32, 0.84)"),ke.addColorStop(1,"rgba(6, 10, 22, 0.90)"),o.fillStyle=ke,o.fill(),o.shadowColor="transparent",o.save(),Tt(o,W,j,at,ut,36),o.clip();const Cn=o.createRadialGradient(_t,j+ut-20,10,_t,j+ut-20,220);if(Cn.addColorStop(0,Wt?"rgba(245, 200, 105, 0.24)":"rgba(255, 255, 255, 0.08)"),Cn.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=Cn,o.fillRect(W,j+ut-240,at,240),o.restore(),Tt(o,W,j,at,ut,36),o.strokeStyle=Wt?s.gold:Kt?"rgba(245, 200, 105, 0.44)":"rgba(255, 255, 255, 0.20)",o.lineWidth=Wt?3.5:2,o.stroke(),Tt(o,W+94,j+0,at-188,7,3.5),o.fillStyle=Wt?s.gold:ft,o.fill(),Wt){Tt(o,_t-76,j+20,152,30,15);const ee=o.createLinearGradient(_t-76,j+20,_t+76,j+50);ee.addColorStop(0,s.gold),ee.addColorStop(.5,s.goldLight),ee.addColorStop(1,s.goldDeep),o.fillStyle=ee,o.fill(),o.textAlign="center",o.fillStyle="#110C04",wt(o,2),o.font=`800 12.5px ${c}`,o.fillText("★  WINNER",_t,j+40),wt(o,0)}else o.textAlign="center",o.fillStyle=Kt?"rgba(245, 200, 105, 0.86)":"rgba(255, 255, 255, 0.56)",wt(o,2.2),o.font=`700 12.5px ${c}`,o.fillText(Kt?"HOME TEAM":"OPPONENT",_t,j+39),wt(o,0);G(_t,j+124,58,de,Lt,ft,Wt);const Mn=String(At).toUpperCase();o.textAlign="center",o.fillStyle="#FFFFFF",wt(o,1),o.font=`800 34px ${l}`;const $e=Zu(o,Mn,at-44,2);$e.length===1?(ne(o,$e[0],at-40,38,22,800,l),o.fillText($e[0],_t,j+232)):(ne(o,$e[0],at-40,31,19,800,l),o.fillText($e[0],_t,j+219),ne(o,$e[1],at-40,29,18,800,l),o.fillText($e[1],_t,j+249)),wt(o,0);const an=o.createLinearGradient(W+48,j+266,W+at-48,j+266);if(an.addColorStop(0,"rgba(255,255,255,0)"),an.addColorStop(.5,Wt?"rgba(245,200,105,0.45)":"rgba(255,255,255,0.20)"),an.addColorStop(1,"rgba(255,255,255,0)"),o.strokeStyle=an,o.lineWidth=1.5,o.beginPath(),o.moveTo(W+48,j+266),o.lineTo(W+at-48,j+266),o.stroke(),Xt){o.save(),o.shadowColor=Wt?"rgba(245, 200, 105, 0.36)":"rgba(0,0,0,0.45)",o.shadowBlur=18,o.fillStyle=Wt?s.gold:"#FFFFFF";const ee=Xt.toUpperCase();wt(o,1.5),ne(o,ee,at-38,96,52,800,l),o.fillText(ee,_t,j+352),wt(o,0),o.restore()}else o.fillStyle="rgba(255,255,255,0.34)",o.font=`700 58px ${l}`,o.fillText("—",_t,j+344);Tt(o,_t-108,j+378,216,38,19),o.fillStyle="rgba(255,255,255,0.09)",o.fill(),o.strokeStyle="rgba(255,255,255,0.12)",o.lineWidth=1,o.stroke(),o.fillStyle="rgba(255,255,255,0.88)",wt(o,1.4),ne(o,It,192,14,11,700,c),o.fillText(It,_t,j+402),wt(o,0),o.restore()};B(66,514,434,448,"Rehan Dominators Mahuawan","RDM",m,Z,s.cardA,$,!0,r),B(580,514,434,448,X,rt,b,et,s.cardB,A,!1,i),o.save();const O=o.createLinearGradient(540,498,540,976);O.addColorStop(0,"rgba(245,200,105,0)"),O.addColorStop(.5,s.gold),O.addColorStop(1,"rgba(245,200,105,0)"),o.strokeStyle=O,o.lineWidth=3.5,o.beginPath(),o.moveTo(540,498),o.lineTo(540,976),o.stroke();const Y=o.createRadialGradient(540,738,12,540,738,86);Y.addColorStop(0,"rgba(245, 200, 105, 0.56)"),Y.addColorStop(1,"rgba(245, 200, 105, 0)"),o.fillStyle=Y,o.beginPath(),o.arc(540,738,86,0,Math.PI*2),o.fill(),o.beginPath(),o.arc(540,738,52,0,Math.PI*2),o.strokeStyle="rgba(245, 200, 105, 0.34)",o.lineWidth=2,o.stroke(),o.beginPath(),o.arc(540,738,43,0,Math.PI*2);const nt=o.createRadialGradient(540,728,6,540,738,44);nt.addColorStop(0,"#1B2542"),nt.addColorStop(1,s.bg0),o.fillStyle=nt,o.fill(),o.strokeStyle=s.gold,o.lineWidth=4.5,o.stroke(),o.textAlign="center",o.fillStyle=s.goldLight,wt(o,1.5),o.font=`800 38px ${l}`,o.fillText("VS",540,751),wt(o,0),o.restore();const ct=String(a.potm||a.mom||a.playerOfMatch||"").trim(),pt=String(S||"One Team · One Dream · One Domination").trim(),K=ct?992:1018;o.save(),Tt(o,84,K,912,76,38);const st=o.createLinearGradient(84,K,996,K+76);st.addColorStop(0,"rgba(245, 200, 105, 0.28)"),st.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),st.addColorStop(1,"rgba(245, 200, 105, 0.28)"),o.fillStyle=st,o.fill(),o.strokeStyle=s.gold,o.lineWidth=2.5,o.stroke(),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=1.2,o.beginPath(),o.moveTo(148,K+3),o.lineTo(932,K+3),o.stroke(),o.textAlign="center",o.fillStyle="#FFF5CC",wt(o,1.4),ne(o,pt.toUpperCase(),856,36,20,800,l),o.fillText(pt.toUpperCase(),540,K+50),wt(o,0),o.restore(),ct&&(o.save(),Tt(o,202,1084,676,56,28),o.fillStyle="rgba(10, 15, 30, 0.62)",o.fill(),o.strokeStyle="rgba(245, 200, 105, 0.50)",o.lineWidth=1.6,o.stroke(),o.textAlign="center",o.fillStyle=s.goldLight,wt(o,1.2),ne(o,`★  PLAYER OF THE MATCH:  ${ct.toUpperCase()}`,628,19,13,700,c),o.fillText(`★  PLAYER OF THE MATCH:  ${ct.toUpperCase()}`,540,1118),wt(o,0),o.restore());const gt=1158;Tt(o,68,gt,944,92,24),o.fillStyle="rgba(8, 12, 24, 0.78)",o.fill(),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=1.5,o.stroke(),[["DATE",u(a.date)],["VENUE",String(a.venue||"Mahuawan Ground").toUpperCase().slice(0,24)],["FORMAT",a.overs?`${a.overs} OVERS`:String(a.format||"MATCHDAY").toUpperCase()]].forEach(([W,j],at)=>{const ut=68+314.6666666666667*(at+.5);at>0&&(o.strokeStyle="rgba(255,255,255,0.16)",o.beginPath(),o.moveTo(68+944/3*at,gt+20),o.lineTo(68+944/3*at,gt+72),o.stroke()),o.textAlign="center",o.fillStyle=s.gold,wt(o,2.4),o.font=`700 13px ${c}`,o.fillText(W,ut,gt+33),o.fillStyle="#FFFFFF",wt(o,.8),ne(o,j,278,28,17,700,l),o.fillText(j,ut,gt+70),wt(o,0)}),o.save(),o.textAlign="center",o.fillStyle="rgba(255, 255, 255, 0.72)";const St="rehandominatorsmahuawan.github.io  ·  @itsrehandominatorsmahuawan";wt(o,.6),ne(o,St,920,17,13,600,d),o.fillText(St,540,1283),wt(o,0),o.restore()}function Za(t,e="royal",n=""){const r=document.createElement("canvas"),i=n||(t==null?void 0:t.oppLogo)||(t==null?void 0:t.opponentLogo)||"";yl(()=>{gl(a=>{bl(i,s=>{vl(r,t,e,a,s),fl(r.toDataURL("image/png"),`RDM-Match-Poster-${e}.png`),U("Match Poster PNG downloaded!")})})})}function tp({navigateTo:t,openPlayerDetail:e}){Dt();const n=r=>{const i=String(r||"").trim().toLowerCase(),a=[];return[["home","Home","Team overview & captaincy",()=>t({screen:"public",publicTab:"home"})],["squad","Squad","17 registered players",()=>t({screen:"public",publicTab:"squad"})],["matches","Matches","Fixtures, live scores & results",()=>t({screen:"public",publicTab:"matches"})],["gallery","Gallery","Photos & album highlights",()=>t({screen:"public",publicTab:"gallery"})],["xi","Playing XI","Matchday XI & availability",()=>t({screen:"public",publicTab:"xi"})],["records","Records","Leaderboards & MVP rankings",()=>t({screen:"subpage",morePage:"records"})],["tournaments","Tournaments","Campaigns & head-to-head",()=>t({screen:"subpage",morePage:"tournaments"})],["honours","Honours","2× MPL trophy cabinet",()=>t({screen:"subpage",morePage:"honours"})],["news","News","Team desk & announcements",()=>t({screen:"subpage",morePage:"news"})],["updates","Updates","Releases & changelog",()=>t({screen:"subpage",morePage:"updates"})],["socials","Socials","Channels & Captain desk",()=>t({screen:"subpage",morePage:"socials"})],["download","Get App","Android APK & updates",()=>t({screen:"subpage",morePage:"download"})]].forEach(([l,c,d,p])=>{(!i||c.toLowerCase().includes(i)||d.toLowerCase().includes(i)||l.includes(i))&&a.push({kind:"Page",title:c,sub:d,run:p})}),[["calc","RRR & Chase Calculator","Match Centre tool · required run rate"],["poster","Match Result Poster PNG","Apple Sports 1080×1350 card"],["challenge","Challenge RDM","Book a friendly match with Captain"]].forEach(([l,c,d])=>{(!i||c.toLowerCase().includes(i)||d.toLowerCase().includes(i))&&a.push({kind:"Tool",title:c,sub:d,run:()=>Ie(l)})}),(y.players||[]).forEach(l=>{const c=`${l.id} ${l.name} ${l.role||""} ${l.nick||""} ${l.jersey||""}`.toLowerCase();(!i&&a.length<18||i&&c.includes(i))&&a.push({kind:"Player",title:l.name,sub:`${l.id}${l.jersey?" · #"+l.jersey:""} · ${l.role||""}`,run:()=>e(l.id)})}),(y.matches||[]).forEach(l=>{const c=`${l.opponent||""} ${l.venue||""} ${l.date||""} ${l.result||""}`.toLowerCase();i&&c.includes(i)&&a.push({kind:"Match",title:`RDM vs ${l.opponent||"Opponent"}`,sub:`${l.date||""} · ${l.result||l.venue||""}`,run:()=>t({screen:"public",publicTab:"matches"})})}),(y.honours||[]).forEach(l=>{i&&`${l.year} ${l.title} ${l.sub}`.toLowerCase().includes(i)&&a.push({kind:"Trophy",title:`${l.year} · ${l.title}`,sub:l.sub||"",run:()=>t({screen:"subpage",morePage:"honours"})})}),(y.news||[]).forEach(l=>{i&&`${l.title||""} ${l.text||""}`.toLowerCase().includes(i)&&a.push({kind:"News",title:l.title||"Announcement",sub:(l.text||"").slice(0,48),run:()=>t({screen:"subpage",morePage:"news"})})}),a.slice(0,22)};Jt({title:"Spotlight Search",subtitle:"Search players, matches, records, trophies & tools",bodyHtml:`
      <div class="rdmApkSpotWrap">
        <input type="search" id="rdmApkSpotInput" class="rdmApkInput" placeholder="Search RDM app..." autocomplete="off">
        <div id="rdmApkSpotList" class="rdmApkSpotList"></div>
      </div>
    `,onReady:(r,i)=>{const a=r.querySelector("#rdmApkSpotInput"),s=r.querySelector("#rdmApkSpotList"),o=l=>{const c=n(l);s.innerHTML=c.map((d,p)=>`
          <button type="button" class="rdmApkSpotRow" data-spot-i="${p}">
            <span class="rdmApkSpotTag">${f(d.kind)}</span>
            <div class="rdmApkSpotCopy"><strong>${f(d.title)}</strong><small>${f(d.sub)}</small></div>
            <span class="rdmApkSpotChev">›</span>
          </button>
        `).join("")||'<div class="emptyState" style="margin:8px 0;">Nothing matched your search.</div>',s.querySelectorAll("[data-spot-i]").forEach(d=>{d.onclick=()=>{var u;const p=c[Number(d.dataset.spotI)];i(),(u=p==null?void 0:p.run)==null||u.call(p)}})};o(""),a.addEventListener("input",l=>o(l.target.value)),setTimeout(()=>a.focus(),60)}})}function Ie(t){if(Ju.has(t)&&!Dt()){U("Admin login required for this tool");return}const e=Ho(),n={calc:"D/L & Run Rate Calculator",poster:"Match Result Poster",challenge:"Challenge RDM",ledger:"Match Fee & Expense Tracker",attendance:"Practice & Match Attendance",kits:"Jersey & Kit Size Sheet",scouting:"Opponent Scouting Notes",reminder:"WhatsApp Match Reminder"};if(t==="calc"){const r=()=>{const i=ue.calc,a=Math.max(6,Math.round(i.overs*6)),s=Math.max(0,Math.min(a,i.bowled)),o=Math.max(0,a-s),l=Math.max(0,i.target-i.runs),c=s?(i.runs/s*6).toFixed(2):"0.00",d=o?(l/o*6).toFixed(2):"—",p=s?Math.round(i.runs/s*a):i.target;return`
        <div class="rdmApkGrid2">
          <label class="rdmApkField">Target Runs<input type="number" class="rdmApkInput" data-tc="target" value="${i.target}"></label>
          <label class="rdmApkField">Total Overs<input type="number" class="rdmApkInput" data-tc="overs" value="${i.overs}"></label>
          <label class="rdmApkField">Current Runs<input type="number" class="rdmApkInput" data-tc="runs" value="${i.runs}"></label>
          <label class="rdmApkField">Balls Bowled<input type="number" class="rdmApkInput" data-tc="bowled" value="${s}"></label>
        </div>
        <div class="rdmApkStat4">
          <div><span>Runs Needed</span><strong>${l}</strong></div>
          <div><span>Balls Left</span><strong>${o}</strong></div>
          <div><span>Current RR</span><strong>${c}</strong></div>
          <div><span>Required RR</span><strong>${d}</strong></div>
        </div>
        <div class="rdmApkFootNote">Projected Score at Current Pace: <b>${p}</b></div>
      `};Jt({title:n[t],bodyHtml:`<div id="rdmApkCalcWrap" class="rdmApkStack">${r()}</div>`,onReady:i=>{const a=i.querySelector("#rdmApkCalcWrap"),s=()=>a.querySelectorAll("[data-tc]").forEach(o=>{o.oninput=()=>{ue.calc[o.dataset.tc]=Number(o.value)||0,a.innerHTML=r(),s()}});s()}});return}if(t==="poster"){const r=y.matches||[],i=u=>!u||/^(tbd|tba)$/i.test(String(u).trim())?"":String(u),a={opponent:"Opponent XI",ourScore:"",oppScore:"",ourOvers:"",oppOvers:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),overs:"10",result:"One Team · One Dream · One Domination",potm:"",oppLogo:""},s=r.length?r:[a];let o=0,l="royal",c={...a,...s[0],ourScore:i(s[0].ourScore),oppScore:i(s[0].oppScore),oppLogo:s[0].oppLogo||s[0].opponentLogo||""};const d=u=>String(u||"Opponent XI").trim().split(/\s+/).slice(0,2).map(h=>h[0]||"").join("").toUpperCase()||"OP",p=()=>{const u=!!(c.ourScore||c.oppScore),h=d(c.opponent);return`
      <div class="rdmApkStack rdmApkCenter rdmPosterStudio">
        ${s.length>1?`<label class="rdmApkField rdmPosterMatchPick">Select Match
          <select id="rdmApkPosterMatchSel" class="rdmApkInput rdmPosterSelect">
            ${s.map((m,b)=>`<option value="${b}" ${b===o?"selected":""}>vs ${f(m.opponent||"Opponent XI")} · ${f(m.date||"TBA")}</option>`).join("")}
          </select>
        </label>`:""}
        <div class="rdmPosterThemes" role="tablist" aria-label="Poster Theme">
          ${Object.entries(Qa).map(([m,b])=>`<button type="button" class="rdmPosterThemeBtn ${l===m?"is-on":""}" data-apk-ptheme="${m}"><i style="background:${b.swatch}"></i>${b.label}</button>`).join("")}
        </div>
        <div class="rdmPosterCanvasWrap">
          <canvas id="rdmApkPosterPreviewCanvas" width="1080" height="1350"></canvas>
        </div>
        <details class="rdmPosterEditBox" ${u?"":"open"}>
          <summary>Edit Details (Opponent, Logo, Score, Result)</summary>
          <div class="rdmPosterLogoRow">
            <div class="rdmPosterLogoThumb" id="rdmApkPosterOppThumb">
              ${c.oppLogo?`<img src="${f(c.oppLogo)}" alt="Opponent logo">`:`<span>${f(h)}</span>`}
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
            <label class="rdmApkField">Opponent<input type="text" class="rdmApkInput" data-apk-pf="opponent" value="${f(c.opponent||"")}" placeholder="Opponent XI"></label>
            <label class="rdmApkField">Overs / Format<input type="text" class="rdmApkInput" data-apk-pf="overs" value="${f(c.overs||"")}" placeholder="10"></label>
            <label class="rdmApkField">RDM Score<input type="text" class="rdmApkInput" data-apk-pf="ourScore" value="${f(c.ourScore||"")}" placeholder="e.g. 142/4"></label>
            <label class="rdmApkField">Opponent Score<input type="text" class="rdmApkInput" data-apk-pf="oppScore" value="${f(c.oppScore||"")}" placeholder="e.g. 128/8"></label>
            <label class="rdmApkField">Venue<input type="text" class="rdmApkInput" data-apk-pf="venue" value="${f(c.venue||"")}" placeholder="Mahuawan Ground"></label>
            <div class="rdmApkField">
              <span>Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkPosterDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkPosterDateText">${f(c.date||"Select Date")}</span>
                </span>
                <svg class="rdmDateChev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="rdmIosCalPop" id="rdmApkPosterCalPop" hidden></div>
            <label class="rdmApkField">Result / Headline<input type="text" class="rdmApkInput" data-apk-pf="result" value="${f(c.result||"")}" placeholder="RDM Won by 14 Runs"></label>
            <label class="rdmApkField">Player of the Match<input type="text" class="rdmApkInput" data-apk-pf="potm" value="${f(c.potm||c.mom||"")}" placeholder="Optional"></label>
          </div>
        </details>
        <div class="rdmPosterBtnRow">
          <button type="button" class="btnPrimary btnSm" id="rdmApkDlPosterBtn">Download PNG</button>
          <button type="button" class="btnSecondary btnSm" id="rdmApkSharePosterBtn">Share Poster</button>
        </div>
        <small class="rdmApkMuted">1080×1350 HD Broadcast Poster · Ready for WhatsApp Status &amp; Stories.</small>
      </div>
    `};Jt({title:n[t],bodyHtml:`<div id="rdmApkPosterHost">${p()}</div>`,onReady:u=>{const h=u.querySelector("#rdmApkPosterHost"),m=()=>{const b=h.querySelector("#rdmApkPosterPreviewCanvas"),g=()=>yl(()=>{gl(v=>{bl(c.oppLogo||"",H=>vl(b,c,l,v,H))})});g();const S=h.querySelector("#rdmApkPosterOppLogoInput");S&&(S.onchange=()=>{const v=S.files&&S.files[0];if(!v)return;const H=new FileReader;H.onload=()=>{typeof H.result=="string"&&(c.oppLogo=H.result,h.innerHTML=p(),m())},H.readAsDataURL(v)});const w=h.querySelector("#rdmApkPosterOppLogoClear");w&&(w.onclick=()=>{c.oppLogo="",h.innerHTML=p(),m()});const k=["January","February","March","April","May","June","July","August","September","October","November","December"],$=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],A=new Date;A.setHours(0,0,0,0);const _=v=>{const H=String(v||"").match(/^(\d{4})-(\d{2})-(\d{2})/);if(H)return new Date(Number(H[1]),Number(H[2])-1,Number(H[3]));const R=new Date(v);return Number.isNaN(R.getTime())?new Date(A):R},q=v=>`${v.getFullYear()}-${String(v.getMonth()+1).padStart(2,"0")}-${String(v.getDate()).padStart(2,"0")}`,C=v=>`${v.getDate()} ${$[v.getMonth()]} ${v.getFullYear()}`,T=(v,H)=>v.getFullYear()===H.getFullYear()&&v.getMonth()===H.getMonth()&&v.getDate()===H.getDate();let D=_(c.date),z=D.getFullYear(),M=D.getMonth(),I=!1;const Q=h.querySelector("#rdmApkPosterDateBtn"),L=h.querySelector("#rdmApkPosterDateText"),F=h.querySelector("#rdmApkPosterCalPop");L&&(L.textContent=C(D));const V=v=>{D=v,z=v.getFullYear(),M=v.getMonth(),c.date=q(v),L&&(L.textContent=C(v)),I=!1,F&&(F.hidden=!0),Q&&(Q.setAttribute("aria-expanded","false"),Q.classList.remove("is-open")),g()},ot=()=>{if(!F)return;const v=new Date(z,M,1).getDay(),H=new Date(z,M+1,0).getDate(),R=[];for(let N=0;N<v;N++)R.push('<span class="rdmCalEmpty"></span>');for(let N=1;N<=H;N++){const X=new Date(z,M,N);R.push(`<button type="button" class="rdmCalDay${T(X,D)?" is-sel":""}${T(X,A)?" is-today":""}" data-apkpday="${N}">${N}</button>`)}F.innerHTML=`
              <div class="rdmCalHead">
                <button type="button" class="rdmCalNav" data-apkpmov="-1" aria-label="Previous month">‹</button>
                <strong>${k[M]} ${z}</strong>
                <button type="button" class="rdmCalNav" data-apkpmov="1" aria-label="Next month">›</button>
              </div>
              <div class="rdmCalQuick">
                <button type="button" data-apkpq="yesterday">Yesterday</button>
                <button type="button" data-apkpq="today">Today</button>
                <button type="button" data-apkpq="tomorrow">Tomorrow</button>
              </div>
              <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
              <div class="rdmCalGrid">${R.join("")}</div>
            `,F.querySelectorAll("[data-apkpmov]").forEach(N=>N.onclick=()=>{M+=Number(N.dataset.apkpmov),M<0&&(M=11,z--),M>11&&(M=0,z++),ot()}),F.querySelectorAll("[data-apkpq]").forEach(N=>N.onclick=()=>{const X=new Date(A);N.dataset.apkpq==="yesterday"?X.setDate(A.getDate()-1):N.dataset.apkpq==="tomorrow"&&X.setDate(A.getDate()+1),V(X)}),F.querySelectorAll("[data-apkpday]").forEach(N=>N.onclick=()=>{V(new Date(z,M,Number(N.dataset.apkpday)))})};Q&&F&&(Q.onclick=()=>{I=!I,F.hidden=!I,Q.setAttribute("aria-expanded",I?"true":"false"),Q.classList.toggle("is-open",I),I&&ot()});const P=h.querySelector("#rdmApkPosterMatchSel");P&&(P.onchange=()=>{o=Number(P.value)||0;const v=s[o]||a;c={...a,...v,ourScore:i(v.ourScore),oppScore:i(v.oppScore),oppLogo:v.oppLogo||v.opponentLogo||""},h.innerHTML=p(),m()}),h.querySelectorAll("[data-apk-pf]").forEach(v=>{v.oninput=()=>{if(c[v.dataset.apkPf]=v.value,v.dataset.apkPf==="opponent"&&!c.oppLogo){const H=h.querySelector("#rdmApkPosterOppThumb span");H&&(H.textContent=d(c.opponent))}g()}}),h.querySelectorAll("[data-apk-ptheme]").forEach(v=>{v.onclick=()=>{l=v.dataset.apkPtheme,h.innerHTML=p(),m()}}),h.querySelector("#rdmApkDlPosterBtn").onclick=()=>Za(c,l,c.oppLogo),h.querySelector("#rdmApkSharePosterBtn").onclick=async()=>{try{const v=await new Promise(R=>b.toBlob(R,"image/png")),H=new File([v],`RDM-Match-Poster-${l}.png`,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[H]})){await navigator.share({files:[H],title:"RDM Match Poster",text:`RDM vs ${c.opponent||"Opponent XI"}`});return}}catch(v){if(v&&v.name==="AbortError")return}Za(c,l,c.oppLogo)}};m()}});return}if(t==="challenge"){const r=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],i=["January","February","March","April","May","June","July","August","September","October","November","December"],a=h=>`${r[h.getDay()]}, ${h.getDate()} ${i[h.getMonth()]} ${h.getFullYear()}`,s=(h,m)=>h.getFullYear()===m.getFullYear()&&h.getMonth()===m.getMonth()&&h.getDate()===m.getDate(),o=new Date;o.setHours(0,0,0,0);const l=new Date(o);l.setDate(o.getDate()+((7-o.getDay())%7||7));let c=new Date(l),d=c.getFullYear(),p=c.getMonth(),u=!1;Jt({title:n[t],subtitle:"Send a friendly match challenge to Captain Rehan Akhtar",bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkGrid2">
            <label class="rdmApkField">Team Name<input id="rdmApkChTeam" class="rdmApkInput" placeholder="e.g. Royal Strikers XI"></label>
            <div class="rdmApkField">
              <span>Preferred Date</span>
              <button type="button" class="rdmDateTrigger" id="rdmApkChDateBtn" aria-expanded="false">
                <span class="rdmDateTrigLeft">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span id="rdmApkChDateText">${f(a(c))}</span>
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
      `,onReady:h=>{const m=h.querySelector("#rdmApkChDateBtn"),b=h.querySelector("#rdmApkChDateText"),g=h.querySelector("#rdmApkChCalPop"),S=()=>{u=!1,g.hidden=!0,m.setAttribute("aria-expanded","false"),m.classList.remove("is-open")},w=()=>{const k=new Date(d,p,1).getDay(),$=new Date(d,p+1,0).getDate(),A=[];for(let _=0;_<k;_++)A.push('<span class="rdmCalEmpty"></span>');for(let _=1;_<=$;_++){const q=new Date(d,p,_),C=q<o,T=s(q,c),D=s(q,o);A.push(`<button type="button" class="rdmCalDay${T?" is-sel":""}${D?" is-today":""}${C?" is-past":""}" data-cday="${_}" ${C?"disabled":""}>${_}</button>`)}g.innerHTML=`
            <div class="rdmCalHead">
              <button type="button" class="rdmCalNav" data-cmov="-1" aria-label="Previous month">‹</button>
              <strong>${i[p]} ${d}</strong>
              <button type="button" class="rdmCalNav" data-cmov="1" aria-label="Next month">›</button>
            </div>
            <div class="rdmCalQuick">
              <button type="button" data-cq="tomorrow">Tomorrow</button>
              <button type="button" data-cq="sun">This Sunday</button>
              <button type="button" data-cq="nextsun">Next Sunday</button>
            </div>
            <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
            <div class="rdmCalGrid">${A.join("")}</div>
          `,g.querySelectorAll("[data-cmov]").forEach(_=>{_.onclick=()=>{p+=Number(_.dataset.cmov),p<0&&(p=11,d--),p>11&&(p=0,d++),w()}}),g.querySelectorAll("[data-cq]").forEach(_=>{_.onclick=()=>{const q=new Date(o);_.dataset.cq==="tomorrow"?q.setDate(o.getDate()+1):_.dataset.cq==="sun"?q.setDate(o.getDate()+((7-o.getDay())%7||7)):_.dataset.cq==="nextsun"&&q.setDate(o.getDate()+((7-o.getDay())%7||7)+7),c=q,d=q.getFullYear(),p=q.getMonth(),b.textContent=a(c),S()}}),g.querySelectorAll("[data-cday]").forEach(_=>{_.onclick=()=>{c=new Date(d,p,Number(_.dataset.cday)),b.textContent=a(c),S()}})};m.onclick=()=>{u=!u,g.hidden=!u,m.setAttribute("aria-expanded",String(u)),m.classList.toggle("is-open",u),u&&w()},h.querySelector("#rdmApkChSendBtn").onclick=()=>{const k=(h.querySelector("#rdmApkChTeam").value||"").trim()||"Royal Strikers XI",$=a(c),A=(h.querySelector("#rdmApkChOv").value||"").trim()||"T-10 Match",_=(h.querySelector("#rdmApkChVen").value||"").trim()||"Mahuawan Cricket Ground",q=["━━━━━━━━━━━━━━━━━━━━","🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏","━━━━━━━━━━━━━━━━━━━━","","🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑","🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!","","┌─── 🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔 ───",`│ 🔹 𝑻𝒆𝒂𝒎   : ${fr(k)}`,`│ 📅 𝑫𝒂𝒕𝒆   : ${fr($)}`,`│ 🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${fr(A)}`,`│ 📍 𝑽𝒆𝒏𝒖𝒆  : ${fr(_)}`,"└────────────────────","","📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!","✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:","🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥","","━━━━━━━━━━━━━━━━━━━━","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.","","🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!","🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑","━━━━━━━━━━━━━━━━━━━━"].join(`
`);bn(`https://wa.me/918521254605?text=${encodeURIComponent(q)}`)}}});return}if(t==="ledger"){const r=e.ledger.filter(a=>a.type==="IN").reduce((a,s)=>a+(+s.amt||0),0),i=e.ledger.filter(a=>a.type==="OUT").reduce((a,s)=>a+(+s.amt||0),0);Jt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Collected</span><strong>₹${r}</strong></div>
            <div><span>Spent</span><strong>₹${i}</strong></div>
            <div><span>Balance</span><strong>₹${r-i}</strong></div>
          </div>
          <div class="rdmApkList">
            ${e.ledger.map((a,s)=>`<div class="rdmApkRow"><div><strong>${f(a.item)}</strong><small>${f(a.date)}</small></div><span class="${a.type==="IN"?"is-pos":"is-neg"}">${a.type==="IN"?"+":"-"}₹${a.amt}</span><button type="button" class="btnGhost btnSm" data-ldel="${s}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddLedgerBtn">+ Add Entry</button>
        </div>
      `,onReady:(a,s)=>{a.querySelectorAll("[data-ldel]").forEach(o=>o.onclick=()=>{e.ledger.splice(+o.dataset.ldel,1),He(e),s(),Ie("ledger")}),a.querySelector("#rdmApkAddLedgerBtn").onclick=()=>{s(),ye({title:"Add Fund / Expense",fields:[{name:"item",label:"Description",type:"text",required:!0},{name:"amt",label:"Amount (₹)",type:"number",value:"500",required:!0},{name:"type",label:"Type (IN or OUT)",type:"text",value:"IN",required:!0}],onSubmit:async o=>{e.ledger.unshift({date:new Date().toISOString().slice(0,10),item:o.item||"Team Fund",type:String(o.type).toUpperCase()==="OUT"?"OUT":"IN",amt:+o.amt||0}),He(e),Ie("ledger")}})}}});return}if(t==="attendance"){Jt({title:n[t],subtitle:"Tap any player to record +1 session",bodyHtml:`
        <div class="rdmApkGrid2">
          ${(y.players||[]).map(r=>`<button type="button" class="rdmApkTile" data-att="${f(r.id)}"><strong>${f(r.name)}</strong><span>${+e.attendance[r.id]||0} sessions · +1</span></button>`).join("")}
        </div>
      `,onReady:(r,i)=>{r.querySelectorAll("[data-att]").forEach(a=>a.onclick=()=>{e.attendance[a.dataset.att]=(+e.attendance[a.dataset.att]||0)+1,He(e),i(),Ie("attendance")})}});return}if(t==="kits"){Jt({title:n[t],bodyHtml:`
        <div class="rdmApkList">
          ${(y.players||[]).map(r=>{const i=e.kits[r.id]||{size:"M / L",status:"Issued"};return`<div class="rdmApkRow"><div><strong>${f(r.name)} ${r.jersey?"#"+f(r.jersey):""}</strong><small>Size: ${f(i.size)} · ${f(i.status)}</small></div><button type="button" class="btnSecondary btnSm" data-kedit="${f(r.id)}">Edit</button></div>`}).join("")}
        </div>
      `,onReady:(r,i)=>{r.querySelectorAll("[data-kedit]").forEach(a=>a.onclick=()=>{const s=a.dataset.kedit,o=e.kits[s]||{size:"M",status:"Issued"};i(),ye({title:`Kit · ${s}`,fields:[{name:"size",label:"Jersey Size (S/M/L/XL)",type:"text",value:o.size},{name:"status",label:"Status (Issued / Pending)",type:"text",value:o.status}],onSubmit:async l=>{e.kits[s]={size:l.size||"M",status:l.status||"Issued"},He(e),Ie("kits")}})})}});return}if(t==="scouting"){Jt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${e.scouting.map((r,i)=>`<div class="rdmApkRow"><div><strong>${f(r.team)}</strong><small>Danger: ${f(r.danger)} · Plan: ${f(r.plan)}</small></div><button type="button" class="btnGhost btnSm" data-sdel="${i}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddScoutBtn">+ Add Scouting Note</button>
        </div>
      `,onReady:(r,i)=>{r.querySelectorAll("[data-sdel]").forEach(a=>a.onclick=()=>{e.scouting.splice(+a.dataset.sdel,1),He(e),i(),Ie("scouting")}),r.querySelector("#rdmApkAddScoutBtn").onclick=()=>{i(),ye({title:"Opponent Scouting Note",fields:[{name:"team",label:"Opponent Team",type:"text",required:!0},{name:"danger",label:"Key Danger Player",type:"text"},{name:"plan",label:"Winning Plan",type:"text"}],onSubmit:async a=>{e.scouting.unshift({team:a.team||"Opponent",danger:a.danger||"—",plan:a.plan||"—"}),He(e),Ie("scouting")}})}}});return}if(t==="reminder"){const r=c=>String(c||"").replace(/[A-Za-z]/g,d=>{const p=d.charCodeAt(0);return String.fromCodePoint(p>=97?119938+(p-97):119912+(p-65))}),i=(y.matches||[])[0]||{opponent:"Opponent XI",date:"Sunday Morning",venue:"Mahuawan Ground"},a=i.opponent||"Opponent XI",s=i.date||"Sunday Morning",o=i.venue||"Mahuawan Ground",l=()=>ue.remLang==="HN"?["🏏✨ 𝑹𝑫𝑴 *मैच दिवस सूचना* ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 *मैच की जानकारी*",`🆚 *विपक्षी टीम :* ${a}`,`📅 *तारीख :* ${s}`,`📍 *मैदान :* ${o}`,"","⏰ *ज़रूरी सूचना*","📢 *_सभी खिलाड़ी टॉस से 30 मिनट पहले मैदान पर पहुँचें।_*","","🤲 _इंशाअल्लाह, मुलाकात मैदान पर होगी!_","","🔥 *एक टीम · एक सपना · एक दबदबा* 👑🏏"].join(`
`):ue.remLang==="EN"?["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉𝒅𝒂𝒚 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${r(a)}`,`📅 𝑫𝒂𝒕𝒆 : ${r(s)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${r(o)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","📢 𝑷𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒐𝒓𝒕 30 𝒎𝒊𝒏𝒖𝒕𝒆𝒔 𝒃𝒆𝒇𝒐𝒓𝒆 𝒕𝒐𝒔𝒔.","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒔𝒆𝒆 𝒚𝒐𝒖 𝒂𝒍𝒍 𝒐𝒏 𝒎𝒂𝒕𝒄𝒉𝒅𝒂𝒚!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`):["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${r(a)}`,`📅 𝑫𝒂𝒕𝒆 : ${r(s)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${r(o)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","⚡ 𝑻𝒐𝒔𝒔 𝒔𝒆 30 𝒎𝒊𝒏𝒖𝒕𝒆 𝒑𝒆𝒉𝒍𝒆 𝒈𝒓𝒐𝒖𝒏𝒅 𝒑𝒂𝒓 𝒛𝒂𝒓𝒐𝒐𝒓 𝒑𝒂𝒉𝒖𝒏𝒄𝒉𝒆𝒏!","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒍𝒆𝒕'𝒔 𝒎𝒂𝒌𝒆 𝒊𝒕 𝒂 𝒈𝒓𝒆𝒂𝒕 𝒎𝒂𝒕𝒄𝒉!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`);Jt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkSeg">
            <button type="button" class="${ue.remLang==="HI"?"is-on":""}" data-rl="HI">Hinglish</button>
            <button type="button" class="${ue.remLang==="EN"?"is-on":""}" data-rl="EN">English</button>
            <button type="button" class="${ue.remLang==="HN"?"is-on":""}" data-rl="HN">Hindi</button>
          </div>
          <pre class="rdmApkPre${ue.remLang==="HN"?" is-hindi":""}" id="rdmApkRemPre">${f(l())}</pre>
          <div class="rdmApkBtnRow">
            <button type="button" class="btnPrimary btnSm" id="rdmApkRemWaBtn">Share on WhatsApp</button>
            <button type="button" class="btnSecondary btnSm" id="rdmApkRemCopyBtn">Copy Text</button>
          </div>
        </div>
      `,onReady:c=>{c.querySelectorAll("[data-rl]").forEach(d=>d.onclick=()=>{ue.remLang=d.dataset.rl,c.querySelectorAll("[data-rl]").forEach(u=>u.classList.toggle("is-on",u.dataset.rl===ue.remLang));const p=c.querySelector("#rdmApkRemPre");p.textContent=l(),p.classList.toggle("is-hindi",ue.remLang==="HN")}),c.querySelector("#rdmApkRemWaBtn").onclick=()=>bn(`https://wa.me/?text=${encodeURIComponent(l())}`),c.querySelector("#rdmApkRemCopyBtn").onclick=()=>{var d;(d=navigator.clipboard)==null||d.writeText(l()),U("Copied for WhatsApp!")}}})}}function ep(){const t={calc:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="16" y2="16"/></svg>',poster:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',challenge:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'},e=(n,r)=>`<button type="button" class="drawerNavBtn" data-apk-tool="${n}"><span class="drawerNavLeft"><span class="drawerNavIcon" aria-hidden="true">${t[n]||""}</span><span>${f(r)}</span></span><span aria-hidden="true">›</span></button>`;return`
    <div class="drawerGroupLabel" style="margin-top:12px;">Quick Tools</div>
    ${e("calc","RRR Calculator")}
    ${e("poster","Match Poster PNG")}
    ${e("challenge","Challenge RDM")}
  `}function np(){return`
    <div class="rdmApkToolsBar">
      <span class="rdmApkToolsLbl">Match Utilities</span>
      <div class="rdmApkToolsBtns">
        <button type="button" class="btnSecondary btnSm" data-apk-tool="calc">RRR Calculator</button>
        <button type="button" class="btnSecondary btnSm" data-apk-tool="poster">Match Poster PNG</button>
      </div>
    </div>
  `}function rp(){return Dt()?`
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
  `:""}function ap(){return`
    <div class="surfaceCard" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="sectionKicker">Friendly Fixtures</span>
        <strong style="display:block;font-size:0.96rem;">Challenge Rehan Dominators</strong>
        <span style="font-size:0.78rem;color:var(--ink-muted);">Send a styled WhatsApp match challenge straight to Captain Rehan.</span>
      </div>
      <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge RDM</button>
    </div>
  `}function op({player:t,stat:e}){if(!t)return"";const n=hl(t.id),r=n.last5?n.last5.split(/[\s,|/]+/).map(l=>parseInt(l,10)||0).slice(-5):[],i=r.length?Math.max(...r,10):10,a=[];/captain/i.test(t.role||"")&&!/vice/i.test(t.role||"")&&a.push("Skipper"),((e==null?void 0:e.runs)||n.runs)>=50&&a.push("50+ Runs Club"),((e==null?void 0:e.wickets)||n.wkts)>=5&&a.push("5+ Wkts Haul"),((e==null?void 0:e.economy)||n.econ)>0&&((e==null?void 0:e.economy)||n.econ)<6&&a.push("Economy < 6");const s=String(t.name||"").toLowerCase(),o=(y.gallery||[]).filter(l=>String(l.caption||"").toLowerCase().includes(s));return`
    ${a.length?`<div class="rdmMilestonesStrip" style="margin-top:8px;">${a.map(l=>`<span class="rdmMilestoneTag is-gold">${f(l)}</span>`).join("")}</div>`:""}
    ${r.length?`
      <section class="surfaceCard rdmApkMiniChartCard">
        <span class="sectionKicker">Form Trend</span>
        <div class="rdmApkMiniBars">${r.map(l=>`<div class="rdmApkMiniCol"><div class="rdmApkMiniFill" style="height:${Math.max(12,Math.round(l/i*100))}%"></div><small>${l}</small></div>`).join("")}</div>
      </section>
    `:""}
    ${o.length?`
      <section class="surfaceCard">
        <span class="sectionKicker">Gallery</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:8px;">Match Photos (${o.length})</h2>
        <div class="rdmApkPhotoStrip">${o.slice(0,6).map(l=>`<img src="${f(l.image)}" alt="${f(l.caption||t.name)}" data-apk-zoom="${f(l.image)}">`).join("")}</div>
      </section>
    `:""}
  `}function sp(t){if(!t)return"";const e=t.toss?`Toss: ${t.toss}`:t.venue||"Official Match",n=t.fow?` · FoW: ${t.fow}`:"",r=["━━━━━━━━━━━━━━━━━━━━","🏏✨ *𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑼𝒑𝒅𝒂𝒕𝒆* ✨🏏","━━━━━━━━━━━━━━━━━━━━","",`👑 *RDM* : ${t.ourScore||"—"}`,`🆚 *${t.opponent||"Opponent"}* : ${t.oppScore||"—"}`,"",`🏆 *${t.result||t.date||"Official Match"}*`,t.venue?`📍 ${t.venue}`:"","","🌐 rehandominatorsmahuawan.github.io","━━━━━━━━━━━━━━━━━━━━"].filter(Boolean).join(`
`),i=f(t._docId||t.id||"");return`
    <div class="rdmApkSubtleMatch">
      <span>${f(e+n)}</span>
      <div class="rdmApkSubtleBtns">
        <button type="button" class="btnGhost btnSm" data-apk-share-match="${encodeURIComponent(r)}">Share</button>
        <button type="button" class="btnGhost btnSm" data-apk-poster-match="${i}">Poster</button>
      </div>
    </div>
  `}function ip(t,e){var i;if(!(t!=null&&t.id))return;const n=Ho(),r=((i=n.kits)==null?void 0:i[t.id])||{size:"M / L",status:"Issued"};ye({title:"My Jersey Size",subtitle:"Attendance and Kit Status are managed by Admin only.",fields:[{name:"size",label:"Jersey Size (S / M / L / XL / XXL)",type:"text",value:r.size||"M / L",required:!0}],onSubmit:async a=>{n.kits=n.kits||{},n.kits[t.id]={size:(a.size||r.size||"M / L").trim(),status:r.status||"Issued"},He(n),U("Jersey size updated"),e==null||e()}})}function lp(t){var i,a;if(!t)return"";const e=Ho(),n=Number(((i=e.attendance)==null?void 0:i[t.id])||0),r=((a=e.kits)==null?void 0:a[t.id])||{size:"M / L",status:"Issued"};return`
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
        <div class="rdmApkSelfItem"><span>Jersey Size</span><strong>${f(r.size||"M / L")}</strong></div>
        <div class="rdmApkSelfItem"><span>Kit Status</span><strong>${f(r.status||"Issued")}</strong></div>
      </div>
      <p class="rdmApkSelfNote">Attendance and Kit Status are view-only and updated by Admin in the Admin Portal.</p>
      <button type="button" class="btnSecondary btnSm btnFull" style="margin-top:10px;" data-apk-wallet-pass="${f(t.id)}">Download Wallet ID Pass PNG</button>
    </section>
  `}function cp({root:t,navigateTo:e,openPlayerDetail:n,closeDrawer:r}){var i;t&&((i=t.querySelector("#btnOpenSpotlight"))==null||i.addEventListener("click",()=>tp({navigateTo:e,openPlayerDetail:n})),t.querySelectorAll("[data-apk-tool]").forEach(a=>{a.addEventListener("click",()=>{r==null||r(),Ie(a.dataset.apkTool)})}),t.querySelectorAll("[data-apk-wallet-pass]").forEach(a=>{a.addEventListener("click",()=>ml(a.dataset.apkWalletPass))}),t.querySelectorAll("[data-apk-share-match]").forEach(a=>{a.addEventListener("click",s=>{s.stopPropagation(),bn(`https://wa.me/?text=${a.dataset.apkShareMatch}`)})}),t.querySelectorAll("[data-apk-poster-match]").forEach(a=>{a.addEventListener("click",s=>{s.stopPropagation();const o=a.dataset.apkPosterMatch,l=(y.matches||[]).find(c=>String(c._docId||c.id||"")===o)||(y.matches||[])[0];Za(l)})}),t.querySelectorAll("[data-apk-zoom]").forEach(a=>{a.addEventListener("click",()=>Ya(a.dataset.apkZoom,a.alt||"Photo"))}))}const Pa="rdm-notify-baseline-v1",ea="rdm-alerts-history-v1",Sl="rdm-perm-prompted-v1",dp=40;function wl(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function Yn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function up(){try{return localStorage.getItem(Sl)!=="1"}catch{return!1}}function to(){try{localStorage.setItem(Sl,"1")}catch{}}function na(){const t=wl(ea,[]);return Array.isArray(t)?t:[]}function kl(){return na().filter(t=>!t.read).length}function pp(){const t=na().map(e=>({...e,read:!0}));Yn(ea,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function hp(){Yn(ea,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function fp(t){if(!t.length)return;const e=na(),n=[...t,...e].slice(0,dp);Yn(ea,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function mp(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const i=String(n.matchStatus||n.status||n.result||"").trim(),a=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${i}|${a}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||a||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official team notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"public",publicTab:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function mr(t){var o,l,c;if(!t||!((o=t.players)!=null&&o.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=mp(t),n=wl(Pa,null);if(!n||!n.initialized){const d={};Object.keys(e).forEach(p=>{d[p]=e[p].sig}),Yn(Pa,{initialized:!0,signatures:d,updatedAt:Date.now()});return}const r=n.signatures||{},i=[],a=Date.now();Object.entries(e).forEach(([d,p])=>{const u=r[d];u!==p.sig&&(u===void 0||!d.startsWith("player:"))&&i.push({id:`${d}:${a}`,title:p.title,body:p.body,tag:p.tag,target:p.target,timeMs:a,read:!1})});const s={};if(Object.keys(e).forEach(d=>{s[d]=e[d].sig}),Yn(Pa,{initialized:!0,signatures:s,updatedAt:a}),i.length){fp(i);const d=i.slice(0,3);for(let p=0;p<d.length;p++){const u=d[p];await Yd({title:u.title,body:u.body,tag:u.tag,id:Math.floor(a%1e5+p)})}}}function qn(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function $l(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Vo(t){let e,n,r;t.length!==2?(e=qn,n=(o,l)=>qn(t(o),l),r=(o,l)=>t(o)-l):(e=t===qn||t===$l?t:gp,n=t,r=t);function i(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<0?c=p+1:d=p}while(c<d)}return c}function a(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<=0?c=p+1:d=p}while(c<d)}return c}function s(o,l,c=0,d=o.length){const p=i(o,l,c,d-1);return p>c&&r(o[p-1],l)>-r(o[p],l)?p-1:p}return{left:i,center:s,right:a}}function gp(){return 0}function bp(t){return t===null?NaN:+t}const yp=Vo(qn),eo=yp.right;Vo(bp).center;class no extends Map{constructor(e,n=wp){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,i]of e)this.set(r,i)}get(e){return super.get(Qs(this,e))}has(e){return super.has(Qs(this,e))}set(e,n){return super.set(vp(this,e),n)}delete(e){return super.delete(Sp(this,e))}}function Qs({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function vp({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function Sp({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function wp(t){return t!==null&&typeof t=="object"?t.valueOf():t}const kp=Math.sqrt(50),$p=Math.sqrt(10),Ap=Math.sqrt(2);function Tr(t,e,n){const r=(e-t)/Math.max(0,n),i=Math.floor(Math.log10(r)),a=r/Math.pow(10,i),s=a>=kp?10:a>=$p?5:a>=Ap?2:1;let o,l,c;return i<0?(c=Math.pow(10,-i)/s,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,i)*s,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?Tr(t,e,n*2):[o,l,c]}function Al(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[i,a,s]=r?Tr(e,t,n):Tr(t,e,n);if(!(a>=i))return[];const o=a-i+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(a-c)/-s;else for(let c=0;c<o;++c)l[c]=(a-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(i+c)/-s;else for(let c=0;c<o;++c)l[c]=(i+c)*s;return l}function Rr(t,e,n){return e=+e,t=+t,n=+n,Tr(t,e,n)[2]}function Pl(t,e,n){e=+e,t=+t,n=+n;const r=e<t,i=r?Rr(e,t,n):Rr(t,e,n);return(r?-1:1)*(i<0?1/-i:i)}function xl(t,e,n){t=+t,e=+e,n=(i=arguments.length)<2?(e=t,t=0,1):i<3?1:+n;for(var r=-1,i=Math.max(0,Math.ceil((e-t)/n))|0,a=new Array(i);++r<i;)a[r]=t+r*n;return a}function Pp(t){return t}var xp=4,Zs=1e-6;function Cp(t){return"translate(0,"+t+")"}function Mp(t){return e=>+t(e)}function Ep(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function _p(){return!this.__axis}function Tp(t,e){var n=[],r=null,i=null,a=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",p=Cp;function u(h){var m=r??(e.ticks?e.ticks.apply(e,n):e.domain()),b=i??(e.tickFormat?e.tickFormat.apply(e,n):Pp),g=Math.max(a,0)+o,S=e.range(),w=+S[0]+l,k=+S[S.length-1]+l,$=(e.bandwidth?Ep:Mp)(e.copy(),l),A=h.selection?h.selection():h,_=A.selectAll(".domain").data([null]),q=A.selectAll(".tick").data(m,e).order(),C=q.exit(),T=q.enter().append("g").attr("class","tick"),D=q.select("line"),z=q.select("text");_=_.merge(_.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),q=q.merge(T),D=D.merge(T.append("line").attr("stroke","currentColor").attr(d+"2",c*a)),z=z.merge(T.append("text").attr("fill","currentColor").attr(d,c*g).attr("dy","0.32em")),h!==A&&(_=_.transition(h),q=q.transition(h),D=D.transition(h),z=z.transition(h),C=C.transition(h).attr("opacity",Zs).attr("transform",function(M){return isFinite(M=$(M))?p(M+l):this.getAttribute("transform")}),T.attr("opacity",Zs).attr("transform",function(M){var I=this.parentNode.__axis;return p((I&&isFinite(I=I(M))?I:$(M))+l)})),C.remove(),_.attr("d",s?"M"+c*s+","+w+"H"+l+"V"+k+"H"+c*s:"M"+l+","+w+"V"+k),q.attr("opacity",1).attr("transform",function(M){return p($(M)+l)}),D.attr(d+"2",c*a),z.attr(d,c*g).text(b),A.filter(_p).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),A.each(function(){this.__axis=$})}return u.scale=function(h){return arguments.length?(e=h,u):e},u.ticks=function(){return n=Array.from(arguments),u},u.tickArguments=function(h){return arguments.length?(n=h==null?[]:Array.from(h),u):n.slice()},u.tickValues=function(h){return arguments.length?(r=h==null?null:Array.from(h),u):r&&r.slice()},u.tickFormat=function(h){return arguments.length?(i=h,u):i},u.tickSize=function(h){return arguments.length?(a=s=+h,u):a},u.tickSizeInner=function(h){return arguments.length?(a=+h,u):a},u.tickSizeOuter=function(h){return arguments.length?(s=+h,u):s},u.tickPadding=function(h){return arguments.length?(o=+h,u):o},u.offset=function(h){return arguments.length?(l=+h,u):l},u}function Cl(t){return Tp(xp,t)}var Rp={value:()=>{}};function Go(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new kr(n)}function kr(t){this._=t}function Lp(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",i=n.indexOf(".");if(i>=0&&(r=n.slice(i+1),n=n.slice(0,i)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}kr.prototype=Go.prototype={constructor:kr,on:function(t,e){var n=this._,r=Lp(t+"",n),i,a=-1,s=r.length;if(arguments.length<2){for(;++a<s;)if((i=(t=r[a]).type)&&(i=Np(n[i],t.name)))return i;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++a<s;)if(i=(t=r[a]).type)n[i]=ti(n[i],t.name,e);else if(e==null)for(i in n)n[i]=ti(n[i],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new kr(t)},call:function(t,e){if((i=arguments.length-2)>0)for(var n=new Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(a=this._[t],r=0,i=a.length;r<i;++r)a[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],i=0,a=r.length;i<a;++i)r[i].value.apply(e,n)}};function Np(t,e){for(var n=0,r=t.length,i;n<r;++n)if((i=t[n]).name===e)return i.value}function ti(t,e,n){for(var r=0,i=t.length;r<i;++r)if(t[r].name===e){t[r]=Rp,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var ro="http://www.w3.org/1999/xhtml",ao={svg:"http://www.w3.org/2000/svg",xhtml:ro,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function lr(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),ao.hasOwnProperty(e)?{space:ao[e],local:t}:t}function Bp(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===ro&&e.documentElement.namespaceURI===ro?e.createElement(t):e.createElementNS(n,t)}}function Dp(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function jo(t){var e=lr(t);return(e.local?Dp:Bp)(e)}function Ip(){}function ra(t){return t==null?Ip:function(){return this.querySelector(t)}}function Op(t){typeof t!="function"&&(t=ra(t));for(var e=this._groups,n=e.length,r=new Array(n),i=0;i<n;++i)for(var a=e[i],s=a.length,o=r[i]=new Array(s),l,c,d=0;d<s;++d)(l=a[d])&&(c=t.call(l,l.__data__,d,a))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new te(r,this._parents)}function Fp(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Up(){return[]}function zo(t){return t==null?Up:function(){return this.querySelectorAll(t)}}function qp(t){return function(){return Fp(t.apply(this,arguments))}}function Wp(t){typeof t=="function"?t=qp(t):t=zo(t);for(var e=this._groups,n=e.length,r=[],i=[],a=0;a<n;++a)for(var s=e[a],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(t.call(l,l.__data__,c,s)),i.push(l));return new te(r,i)}function Ko(t){return function(){return this.matches(t)}}function Ml(t){return function(e){return e.matches(t)}}var Hp=Array.prototype.find;function Vp(t){return function(){return Hp.call(this.children,t)}}function Gp(){return this.firstElementChild}function jp(t){return this.select(t==null?Gp:Vp(typeof t=="function"?t:Ml(t)))}var zp=Array.prototype.filter;function Kp(){return Array.from(this.children)}function Yp(t){return function(){return zp.call(this.children,t)}}function Xp(t){return this.selectAll(t==null?Kp:Yp(typeof t=="function"?t:Ml(t)))}function Jp(t){typeof t!="function"&&(t=Ko(t));for(var e=this._groups,n=e.length,r=new Array(n),i=0;i<n;++i)for(var a=e[i],s=a.length,o=r[i]=[],l,c=0;c<s;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&o.push(l);return new te(r,this._parents)}function El(t){return new Array(t.length)}function Qp(){return new te(this._enter||this._groups.map(El),this._parents)}function Lr(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Lr.prototype={constructor:Lr,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function Zp(t){return function(){return t}}function th(t,e,n,r,i,a){for(var s=0,o,l=e.length,c=a.length;s<c;++s)(o=e[s])?(o.__data__=a[s],r[s]=o):n[s]=new Lr(t,a[s]);for(;s<l;++s)(o=e[s])&&(i[s]=o)}function eh(t,e,n,r,i,a,s){var o,l,c=new Map,d=e.length,p=a.length,u=new Array(d),h;for(o=0;o<d;++o)(l=e[o])&&(u[o]=h=s.call(l,l.__data__,o,e)+"",c.has(h)?i[o]=l:c.set(h,l));for(o=0;o<p;++o)h=s.call(t,a[o],o,a)+"",(l=c.get(h))?(r[o]=l,l.__data__=a[o],c.delete(h)):n[o]=new Lr(t,a[o]);for(o=0;o<d;++o)(l=e[o])&&c.get(u[o])===l&&(i[o]=l)}function nh(t){return t.__data__}function rh(t,e){if(!arguments.length)return Array.from(this,nh);var n=e?eh:th,r=this._parents,i=this._groups;typeof t!="function"&&(t=Zp(t));for(var a=i.length,s=new Array(a),o=new Array(a),l=new Array(a),c=0;c<a;++c){var d=r[c],p=i[c],u=p.length,h=ah(t.call(d,d&&d.__data__,c,r)),m=h.length,b=o[c]=new Array(m),g=s[c]=new Array(m),S=l[c]=new Array(u);n(d,p,b,g,S,h,e);for(var w=0,k=0,$,A;w<m;++w)if($=b[w]){for(w>=k&&(k=w+1);!(A=g[k])&&++k<m;);$._next=A||null}}return s=new te(s,r),s._enter=o,s._exit=l,s}function ah(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function oh(){return new te(this._exit||this._groups.map(El),this._parents)}function sh(t,e,n){var r=this.enter(),i=this,a=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(i=e(i),i&&(i=i.selection())),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function ih(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,i=n.length,a=r.length,s=Math.min(i,a),o=new Array(i),l=0;l<s;++l)for(var c=n[l],d=r[l],p=c.length,u=o[l]=new Array(p),h,m=0;m<p;++m)(h=c[m]||d[m])&&(u[m]=h);for(;l<i;++l)o[l]=n[l];return new te(o,this._parents)}function lh(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],i=r.length-1,a=r[i],s;--i>=0;)(s=r[i])&&(a&&s.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(s,a),a=s);return this}function ch(t){t||(t=dh);function e(p,u){return p&&u?t(p.__data__,u.__data__):!p-!u}for(var n=this._groups,r=n.length,i=new Array(r),a=0;a<r;++a){for(var s=n[a],o=s.length,l=i[a]=new Array(o),c,d=0;d<o;++d)(c=s[d])&&(l[d]=c);l.sort(e)}return new te(i,this._parents).order()}function dh(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function uh(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function ph(){return Array.from(this)}function hh(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],i=0,a=r.length;i<a;++i){var s=r[i];if(s)return s}return null}function fh(){let t=0;for(const e of this)++t;return t}function mh(){return!this.node()}function gh(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var i=e[n],a=0,s=i.length,o;a<s;++a)(o=i[a])&&t.call(o,o.__data__,a,i);return this}function bh(t){return function(){this.removeAttribute(t)}}function yh(t){return function(){this.removeAttributeNS(t.space,t.local)}}function vh(t,e){return function(){this.setAttribute(t,e)}}function Sh(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function wh(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function kh(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function $h(t,e){var n=lr(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?yh:bh:typeof e=="function"?n.local?kh:wh:n.local?Sh:vh)(n,e))}function Yo(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Ah(t){return function(){this.style.removeProperty(t)}}function Ph(t,e,n){return function(){this.style.setProperty(t,e,n)}}function xh(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function Ch(t,e,n){return arguments.length>1?this.each((e==null?Ah:typeof e=="function"?xh:Ph)(t,e,n??"")):Qe(this.node(),t)}function Qe(t,e){return t.style.getPropertyValue(e)||Yo(t).getComputedStyle(t,null).getPropertyValue(e)}function Mh(t){return function(){delete this[t]}}function Eh(t,e){return function(){this[t]=e}}function _h(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function Th(t,e){return arguments.length>1?this.each((e==null?Mh:typeof e=="function"?_h:Eh)(t,e)):this.node()[t]}function _l(t){return t.trim().split(/^|\s+/)}function Xo(t){return t.classList||new Tl(t)}function Tl(t){this._node=t,this._names=_l(t.getAttribute("class")||"")}Tl.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function Rl(t,e){for(var n=Xo(t),r=-1,i=e.length;++r<i;)n.add(e[r])}function Ll(t,e){for(var n=Xo(t),r=-1,i=e.length;++r<i;)n.remove(e[r])}function Rh(t){return function(){Rl(this,t)}}function Lh(t){return function(){Ll(this,t)}}function Nh(t,e){return function(){(e.apply(this,arguments)?Rl:Ll)(this,t)}}function Bh(t,e){var n=_l(t+"");if(arguments.length<2){for(var r=Xo(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof e=="function"?Nh:e?Rh:Lh)(n,e))}function Dh(){this.textContent=""}function Ih(t){return function(){this.textContent=t}}function Oh(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function Fh(t){return arguments.length?this.each(t==null?Dh:(typeof t=="function"?Oh:Ih)(t)):this.node().textContent}function Uh(){this.innerHTML=""}function qh(t){return function(){this.innerHTML=t}}function Wh(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function Hh(t){return arguments.length?this.each(t==null?Uh:(typeof t=="function"?Wh:qh)(t)):this.node().innerHTML}function Vh(){this.nextSibling&&this.parentNode.appendChild(this)}function Gh(){return this.each(Vh)}function jh(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function zh(){return this.each(jh)}function Kh(t){var e=typeof t=="function"?t:jo(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function Yh(){return null}function Xh(t,e){var n=typeof t=="function"?t:jo(t),r=e==null?Yh:typeof e=="function"?e:ra(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Jh(){var t=this.parentNode;t&&t.removeChild(this)}function Qh(){return this.each(Jh)}function Zh(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function tf(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function ef(t){return this.select(t?tf:Zh)}function nf(t){return arguments.length?this.property("__data__",t):this.node().__data__}function rf(t){return function(e){t.call(this,e,this.__data__)}}function af(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function of(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,i=e.length,a;n<i;++n)a=e[n],(!t.type||a.type===t.type)&&a.name===t.name?this.removeEventListener(a.type,a.listener,a.options):e[++r]=a;++r?e.length=r:delete this.__on}}}function sf(t,e,n){return function(){var r=this.__on,i,a=rf(e);if(r){for(var s=0,o=r.length;s<o;++s)if((i=r[s]).type===t.type&&i.name===t.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=e;return}}this.addEventListener(t.type,a,n),i={type:t.type,name:t.name,value:e,listener:a,options:n},r?r.push(i):this.__on=[i]}}function lf(t,e,n){var r=af(t+""),i,a=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(i=0,d=o[l];i<a;++i)if((s=r[i]).type===d.type&&s.name===d.name)return d.value}return}for(o=e?sf:of,i=0;i<a;++i)this.each(o(r[i],e,n));return this}function Nl(t,e,n){var r=Yo(t),i=r.CustomEvent;typeof i=="function"?i=new i(e,n):(i=r.document.createEvent("Event"),n?(i.initEvent(e,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(e,!1,!1)),t.dispatchEvent(i)}function cf(t,e){return function(){return Nl(this,t,e)}}function df(t,e){return function(){return Nl(this,t,e.apply(this,arguments))}}function uf(t,e){return this.each((typeof e=="function"?df:cf)(t,e))}function*pf(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],i=0,a=r.length,s;i<a;++i)(s=r[i])&&(yield s)}var Bl=[null];function te(t,e){this._groups=t,this._parents=e}function An(){return new te([[document.documentElement]],Bl)}function hf(){return this}te.prototype=An.prototype={constructor:te,select:Op,selectAll:Wp,selectChild:jp,selectChildren:Xp,filter:Jp,data:rh,enter:Qp,exit:oh,join:sh,merge:ih,selection:hf,order:lh,sort:ch,call:uh,nodes:ph,node:hh,size:fh,empty:mh,each:gh,attr:$h,style:Ch,property:Th,classed:Bh,text:Fh,html:Hh,raise:Gh,lower:zh,append:Kh,insert:Xh,remove:Qh,clone:ef,datum:nf,on:lf,dispatch:uf,[Symbol.iterator]:pf};function Dl(t){return typeof t=="string"?new te([[document.querySelector(t)]],[document.documentElement]):new te([[t]],Bl)}var ff=0;function ei(){this._="@"+(++ff).toString(36)}ei.prototype={constructor:ei,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function Pn(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function cr(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function qe(){}var Ze=.7,vn=1/Ze,hn="\\s*([+-]?\\d+)\\s*",Xn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",ve="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",mf=/^#([0-9a-f]{3,8})$/,gf=new RegExp(`^rgb\\(${hn},${hn},${hn}\\)$`),bf=new RegExp(`^rgb\\(${ve},${ve},${ve}\\)$`),yf=new RegExp(`^rgba\\(${hn},${hn},${hn},${Xn}\\)$`),vf=new RegExp(`^rgba\\(${ve},${ve},${ve},${Xn}\\)$`),Sf=new RegExp(`^hsl\\(${Xn},${ve},${ve}\\)$`),wf=new RegExp(`^hsla\\(${Xn},${ve},${ve},${Xn}\\)$`),ni={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Pn(qe,Ue,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:ri,formatHex:ri,formatHex8:kf,formatHsl:$f,formatRgb:ai,toString:ai});function ri(){return this.rgb().formatHex()}function kf(){return this.rgb().formatHex8()}function $f(){return Il(this).formatHsl()}function ai(){return this.rgb().formatRgb()}function Ue(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=mf.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?oi(e):n===3?new qt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?gr(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?gr(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=gf.exec(t))?new qt(e[1],e[2],e[3],1):(e=bf.exec(t))?new qt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=yf.exec(t))?gr(e[1],e[2],e[3],e[4]):(e=vf.exec(t))?gr(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Sf.exec(t))?li(e[1],e[2]/100,e[3]/100,1):(e=wf.exec(t))?li(e[1],e[2]/100,e[3]/100,e[4]):ni.hasOwnProperty(t)?oi(ni[t]):t==="transparent"?new qt(NaN,NaN,NaN,0):null}function oi(t){return new qt(t>>16&255,t>>8&255,t&255,1)}function gr(t,e,n,r){return r<=0&&(t=e=n=NaN),new qt(t,e,n,r)}function Jo(t){return t instanceof qe||(t=Ue(t)),t?(t=t.rgb(),new qt(t.r,t.g,t.b,t.opacity)):new qt}function Nr(t,e,n,r){return arguments.length===1?Jo(t):new qt(t,e,n,r??1)}function qt(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}Pn(qt,Nr,cr(qe,{brighter(t){return t=t==null?vn:Math.pow(vn,t),new qt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?Ze:Math.pow(Ze,t),new qt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new qt(Ke(this.r),Ke(this.g),Ke(this.b),Br(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:si,formatHex:si,formatHex8:Af,formatRgb:ii,toString:ii}));function si(){return`#${ze(this.r)}${ze(this.g)}${ze(this.b)}`}function Af(){return`#${ze(this.r)}${ze(this.g)}${ze(this.b)}${ze((isNaN(this.opacity)?1:this.opacity)*255)}`}function ii(){const t=Br(this.opacity);return`${t===1?"rgb(":"rgba("}${Ke(this.r)}, ${Ke(this.g)}, ${Ke(this.b)}${t===1?")":`, ${t})`}`}function Br(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Ke(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function ze(t){return t=Ke(t),(t<16?"0":"")+t.toString(16)}function li(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new pe(t,e,n,r)}function Il(t){if(t instanceof pe)return new pe(t.h,t.s,t.l,t.opacity);if(t instanceof qe||(t=Ue(t)),!t)return new pe;if(t instanceof pe)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,i=Math.min(e,n,r),a=Math.max(e,n,r),s=NaN,o=a-i,l=(a+i)/2;return o?(e===a?s=(n-r)/o+(n<r)*6:n===a?s=(r-e)/o+2:s=(e-n)/o+4,o/=l<.5?a+i:2-a-i,s*=60):o=l>0&&l<1?0:s,new pe(s,o,l,t.opacity)}function Ol(t,e,n,r){return arguments.length===1?Il(t):new pe(t,e,n,r??1)}function pe(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Pn(pe,Ol,cr(qe,{brighter(t){return t=t==null?vn:Math.pow(vn,t),new pe(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Ze:Math.pow(Ze,t),new pe(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,i=2*n-r;return new qt(xa(t>=240?t-240:t+120,i,r),xa(t,i,r),xa(t<120?t+240:t-120,i,r),this.opacity)},clamp(){return new pe(ci(this.h),br(this.s),br(this.l),Br(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=Br(this.opacity);return`${t===1?"hsl(":"hsla("}${ci(this.h)}, ${br(this.s)*100}%, ${br(this.l)*100}%${t===1?")":`, ${t})`}`}}));function ci(t){return t=(t||0)%360,t<0?t+360:t}function br(t){return Math.max(0,Math.min(1,t||0))}function xa(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const Fl=Math.PI/180,Ul=180/Math.PI,Dr=18,ql=.96422,Wl=1,Hl=.82521,Vl=4/29,fn=6/29,Gl=3*fn*fn,Pf=fn*fn*fn;function jl(t){if(t instanceof Se)return new Se(t.l,t.a,t.b,t.opacity);if(t instanceof xe)return Yl(t);t instanceof qt||(t=Jo(t));var e=_a(t.r),n=_a(t.g),r=_a(t.b),i=Ca((.2225045*e+.7168786*n+.0606169*r)/Wl),a,s;return e===n&&n===r?a=s=i:(a=Ca((.4360747*e+.3850649*n+.1430804*r)/ql),s=Ca((.0139322*e+.0971045*n+.7141733*r)/Hl)),new Se(116*i-16,500*(a-i),200*(i-s),t.opacity)}function zl(t,e,n,r){return arguments.length===1?jl(t):new Se(t,e,n,r??1)}function Se(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}Pn(Se,zl,cr(qe,{brighter(t){return new Se(this.l+Dr*(t??1),this.a,this.b,this.opacity)},darker(t){return new Se(this.l-Dr*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=ql*Ma(e),t=Wl*Ma(t),n=Hl*Ma(n),new qt(Ea(3.1338561*e-1.6168667*t-.4906146*n),Ea(-.9787684*e+1.9161415*t+.033454*n),Ea(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function Ca(t){return t>Pf?Math.pow(t,1/3):t/Gl+Vl}function Ma(t){return t>fn?t*t*t:Gl*(t-Vl)}function Ea(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function _a(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function xf(t){if(t instanceof xe)return new xe(t.h,t.c,t.l,t.opacity);if(t instanceof Se||(t=jl(t)),t.a===0&&t.b===0)return new xe(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Ul;return new xe(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Kl(t,e,n,r){return arguments.length===1?xf(t):new xe(t,e,n,r??1)}function xe(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function Yl(t){if(isNaN(t.h))return new Se(t.l,0,0,t.opacity);var e=t.h*Fl;return new Se(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}Pn(xe,Kl,cr(qe,{brighter(t){return new xe(this.h,this.c,this.l+Dr*(t??1),this.opacity)},darker(t){return new xe(this.h,this.c,this.l-Dr*(t??1),this.opacity)},rgb(){return Yl(this).rgb()}}));var Xl=-.14861,Qo=1.78277,Zo=-.29227,aa=-.90649,Jn=1.97294,di=Jn*aa,ui=Jn*Qo,pi=Qo*Zo-aa*Xl;function Cf(t){if(t instanceof Ye)return new Ye(t.h,t.s,t.l,t.opacity);t instanceof qt||(t=Jo(t));var e=t.r/255,n=t.g/255,r=t.b/255,i=(pi*r+di*e-ui*n)/(pi+di-ui),a=r-i,s=(Jn*(n-i)-Zo*a)/aa,o=Math.sqrt(s*s+a*a)/(Jn*i*(1-i)),l=o?Math.atan2(s,a)*Ul-120:NaN;return new Ye(l<0?l+360:l,o,i,t.opacity)}function Ir(t,e,n,r){return arguments.length===1?Cf(t):new Ye(t,e,n,r??1)}function Ye(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Pn(Ye,Ir,cr(qe,{brighter(t){return t=t==null?vn:Math.pow(vn,t),new Ye(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Ze:Math.pow(Ze,t),new Ye(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*Fl,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),i=Math.sin(t);return new qt(255*(e+n*(Xl*r+Qo*i)),255*(e+n*(Zo*r+aa*i)),255*(e+n*(Jn*r)),this.opacity)}}));var oa=t=>()=>t;function Jl(t,e){return function(n){return t+n*e}}function Mf(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Ef(t,e){var n=e-t;return n?Jl(t,n>180||n<-180?n-360*Math.round(n/360):n):oa(isNaN(t)?e:t)}function _f(t){return(t=+t)==1?mn:function(e,n){return n-e?Mf(e,n,t):oa(isNaN(e)?n:e)}}function mn(t,e){var n=e-t;return n?Jl(t,n):oa(isNaN(t)?e:t)}var Qn=(function t(e){var n=_f(e);function r(i,a){var s=n((i=Nr(i)).r,(a=Nr(a)).r),o=n(i.g,a.g),l=n(i.b,a.b),c=mn(i.opacity,a.opacity);return function(d){return i.r=s(d),i.g=o(d),i.b=l(d),i.opacity=c(d),i+""}}return r.gamma=t,r})(1);function Ql(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),i;return function(a){for(i=0;i<n;++i)r[i]=t[i]*(1-a)+e[i]*a;return r}}function Tf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Rf(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,i=new Array(r),a=new Array(n),s;for(s=0;s<r;++s)i[s]=sa(t[s],e[s]);for(;s<n;++s)a[s]=e[s];return function(o){for(s=0;s<r;++s)a[s]=i[s](o);return a}}function Zl(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function ae(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function tc(t,e){var n={},r={},i;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(i in e)i in t?n[i]=sa(t[i],e[i]):r[i]=e[i];return function(a){for(i in n)r[i]=n[i](a);return r}}var oo=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ta=new RegExp(oo.source,"g");function Lf(t){return function(){return t}}function Nf(t){return function(e){return t(e)+""}}function ts(t,e){var n=oo.lastIndex=Ta.lastIndex=0,r,i,a,s=-1,o=[],l=[];for(t=t+"",e=e+"";(r=oo.exec(t))&&(i=Ta.exec(e));)(a=i.index)>n&&(a=e.slice(n,a),o[s]?o[s]+=a:o[++s]=a),(r=r[0])===(i=i[0])?o[s]?o[s]+=i:o[++s]=i:(o[++s]=null,l.push({i:s,x:ae(r,i)})),n=Ta.lastIndex;return n<e.length&&(a=e.slice(n),o[s]?o[s]+=a:o[++s]=a),o.length<2?l[0]?Nf(l[0].x):Lf(e):(e=l.length,function(c){for(var d=0,p;d<e;++d)o[(p=l[d]).i]=p.x(c);return o.join("")})}function sa(t,e){var n=typeof e,r;return e==null||n==="boolean"?oa(e):(n==="number"?ae:n==="string"?(r=Ue(e))?(e=r,Qn):ts:e instanceof Ue?Qn:e instanceof Date?Zl:Tf(e)?Ql:Array.isArray(e)?Rf:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?tc:ae)(t,e)}function ec(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var hi=180/Math.PI,so={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function nc(t,e,n,r,i,a){var s,o,l;return(s=Math.sqrt(t*t+e*e))&&(t/=s,e/=s),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,s=-s),{translateX:i,translateY:a,rotate:Math.atan2(e,t)*hi,skewX:Math.atan(l)*hi,scaleX:s,scaleY:o}}var yr;function Bf(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?so:nc(e.a,e.b,e.c,e.d,e.e,e.f)}function Df(t){return t==null||(yr||(yr=document.createElementNS("http://www.w3.org/2000/svg","g")),yr.setAttribute("transform",t),!(t=yr.transform.baseVal.consolidate()))?so:(t=t.matrix,nc(t.a,t.b,t.c,t.d,t.e,t.f))}function rc(t,e,n,r){function i(c){return c.length?c.pop()+" ":""}function a(c,d,p,u,h,m){if(c!==p||d!==u){var b=h.push("translate(",null,e,null,n);m.push({i:b-4,x:ae(c,p)},{i:b-2,x:ae(d,u)})}else(p||u)&&h.push("translate("+p+e+u+n)}function s(c,d,p,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:p.push(i(p)+"rotate(",null,r)-2,x:ae(c,d)})):d&&p.push(i(p)+"rotate("+d+r)}function o(c,d,p,u){c!==d?u.push({i:p.push(i(p)+"skewX(",null,r)-2,x:ae(c,d)}):d&&p.push(i(p)+"skewX("+d+r)}function l(c,d,p,u,h,m){if(c!==p||d!==u){var b=h.push(i(h)+"scale(",null,",",null,")");m.push({i:b-4,x:ae(c,p)},{i:b-2,x:ae(d,u)})}else(p!==1||u!==1)&&h.push(i(h)+"scale("+p+","+u+")")}return function(c,d){var p=[],u=[];return c=t(c),d=t(d),a(c.translateX,c.translateY,d.translateX,d.translateY,p,u),s(c.rotate,d.rotate,p,u),o(c.skewX,d.skewX,p,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,p,u),c=d=null,function(h){for(var m=-1,b=u.length,g;++m<b;)p[(g=u[m]).i]=g.x(h);return p.join("")}}}var ac=rc(Bf,"px, ","px)","deg)"),oc=rc(Df,", ",")",")"),If=1e-12;function fi(t){return((t=Math.exp(t))+1/t)/2}function Of(t){return((t=Math.exp(t))-1/t)/2}function Ff(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function i(a,s){var o=a[0],l=a[1],c=a[2],d=s[0],p=s[1],u=s[2],h=d-o,m=p-l,b=h*h+m*m,g,S;if(b<If)S=Math.log(u/c)/e,g=function(q){return[o+q*h,l+q*m,c*Math.exp(e*q*S)]};else{var w=Math.sqrt(b),k=(u*u-c*c+r*b)/(2*c*n*w),$=(u*u-c*c-r*b)/(2*u*n*w),A=Math.log(Math.sqrt(k*k+1)-k),_=Math.log(Math.sqrt($*$+1)-$);S=(_-A)/e,g=function(q){var C=q*S,T=fi(A),D=c/(n*w)*(T*Ff(e*C+A)-Of(A));return[o+D*h,l+D*m,c*T/fi(e*C+A)]}}return g.duration=Math.abs(S)*1e3*e/Math.SQRT2,g}return i.rho=function(a){var s=Math.max(.001,+a),o=s*s,l=o*o;return t(s,o,l)},i})(Math.SQRT2,2,4);function sc(t){return(function e(n){n=+n;function r(i,a){var s=t((i=Ir(i)).h,(a=Ir(a)).h),o=mn(i.s,a.s),l=mn(i.l,a.l),c=mn(i.opacity,a.opacity);return function(d){return i.h=s(d),i.s=o(d),i.l=l(Math.pow(d,n)),i.opacity=c(d),i+""}}return r.gamma=e,r})(1)}sc(Ef);sc(mn);var Sn=0,Ln=0,Rn=0,ic=1e3,Or,Nn,Fr=0,tn=0,ia=0,Zn=typeof performance=="object"&&performance.now?performance:Date,lc=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function la(){return tn||(lc(Uf),tn=Zn.now()+ia)}function Uf(){tn=0}function Ur(){this._call=this._time=this._next=null}Ur.prototype=es.prototype={constructor:Ur,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?la():+n)+(e==null?0:+e),!this._next&&Nn!==this&&(Nn?Nn._next=this:Or=this,Nn=this),this._call=t,this._time=n,io()},stop:function(){this._call&&(this._call=null,this._time=1/0,io())}};function es(t,e,n){var r=new Ur;return r.restart(t,e,n),r}function cc(){la(),++Sn;for(var t=Or,e;t;)(e=tn-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Sn}function mi(){tn=(Fr=Zn.now())+ia,Sn=Ln=0;try{cc()}finally{Sn=0,Wf(),tn=0}}function qf(){var t=Zn.now(),e=t-Fr;e>ic&&(ia-=e,Fr=t)}function Wf(){for(var t,e=Or,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:Or=n);Nn=t,io(r)}function io(t){if(!Sn){Ln&&(Ln=clearTimeout(Ln));var e=t-tn;e>24?(t<1/0&&(Ln=setTimeout(mi,Math.ceil(t-Zn.now()-ia)+1)),Rn&&(Rn=clearInterval(Rn))):(Rn||(Fr=Zn.now(),Rn=setInterval(qf,ic)),Sn=1,lc(mi))}}function lo(t,e,n){var r=new Ur;return e=e==null?0:+e,r.restart(i=>{r.stop(),t(i+e)},e,n),r}function co(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var ns=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(ns);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(ns);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(ns);function qr(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var rs=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(rs);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(rs);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(rs);var wn=2*Math.PI,as=1,os=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=wn);function i(a){return e*qr(- --a)*Math.sin((r-a)/n)}return i.amplitude=function(a){return t(a,n*wn)},i.period=function(a){return t(e,a)},i})(as,os);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=wn);function i(a){return 1-e*qr(a=+a)*Math.sin((a+r)/n)}return i.amplitude=function(a){return t(a,n*wn)},i.period=function(a){return t(e,a)},i})(as,os);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=wn);function i(a){return((a=a*2-1)<0?e*qr(-a)*Math.sin((r-a)/n):2-e*qr(a)*Math.sin((r+a)/n))/2}return i.amplitude=function(a){return t(a,n*wn)},i.period=function(a){return t(e,a)},i})(as,os);var Hf=Go("start","end","cancel","interrupt"),Vf=[],dc=0,gi=1,uo=2,$r=3,bi=4,po=5,Ar=6;function ca(t,e,n,r,i,a){var s=t.__transition;if(!s)t.__transition={};else if(n in s)return;Gf(t,n,{name:e,index:r,group:i,on:Hf,tween:Vf,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:dc})}function ss(t,e){var n=me(t,e);if(n.state>dc)throw new Error("too late; already scheduled");return n}function we(t,e){var n=me(t,e);if(n.state>$r)throw new Error("too late; already running");return n}function me(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function Gf(t,e,n){var r=t.__transition,i;r[e]=n,n.timer=es(a,0,n.time);function a(c){n.state=gi,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,p,u,h;if(n.state!==gi)return l();for(d in r)if(h=r[d],h.name===n.name){if(h.state===$r)return lo(s);h.state===bi?(h.state=Ar,h.timer.stop(),h.on.call("interrupt",t,t.__data__,h.index,h.group),delete r[d]):+d<e&&(h.state=Ar,h.timer.stop(),h.on.call("cancel",t,t.__data__,h.index,h.group),delete r[d])}if(lo(function(){n.state===$r&&(n.state=bi,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=uo,n.on.call("start",t,t.__data__,n.index,n.group),n.state===uo){for(n.state=$r,i=new Array(u=n.tween.length),d=0,p=-1;d<u;++d)(h=n.tween[d].value.call(t,t.__data__,n.index,n.group))&&(i[++p]=h);i.length=p+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=po,1),p=-1,u=i.length;++p<u;)i[p].call(t,d);n.state===po&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Ar,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function uc(t,e){var n=t.__transition,r,i,a=!0,s;if(n){e=e==null?null:e+"";for(s in n){if((r=n[s]).name!==e){a=!1;continue}i=r.state>uo&&r.state<po,r.state=Ar,r.timer.stop(),r.on.call(i?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[s]}a&&delete t.__transition}}function jf(t){return this.each(function(){uc(this,t)})}function zf(t,e){var n,r;return function(){var i=we(this,t),a=i.tween;if(a!==n){r=n=a;for(var s=0,o=r.length;s<o;++s)if(r[s].name===e){r=r.slice(),r.splice(s,1);break}}i.tween=r}}function Kf(t,e,n){var r,i;if(typeof n!="function")throw new Error;return function(){var a=we(this,t),s=a.tween;if(s!==r){i=(r=s).slice();for(var o={name:e,value:n},l=0,c=i.length;l<c;++l)if(i[l].name===e){i[l]=o;break}l===c&&i.push(o)}a.tween=i}}function Yf(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=me(this.node(),n).tween,i=0,a=r.length,s;i<a;++i)if((s=r[i]).name===t)return s.value;return null}return this.each((e==null?zf:Kf)(n,t,e))}function is(t,e,n){var r=t._id;return t.each(function(){var i=we(this,r);(i.value||(i.value={}))[e]=n.apply(this,arguments)}),function(i){return me(i,r).value[e]}}function pc(t,e){var n;return(typeof e=="number"?ae:e instanceof Ue?Qn:(n=Ue(e))?(e=n,Qn):ts)(t,e)}function Xf(t){return function(){this.removeAttribute(t)}}function Jf(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Qf(t,e,n){var r,i=n+"",a;return function(){var s=this.getAttribute(t);return s===i?null:s===r?a:a=e(r=s,n)}}function Zf(t,e,n){var r,i=n+"",a;return function(){var s=this.getAttributeNS(t.space,t.local);return s===i?null:s===r?a:a=e(r=s,n)}}function tm(t,e,n){var r,i,a;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(t):(s=this.getAttribute(t),l=o+"",s===l?null:s===r&&l===i?a:(i=l,a=e(r=s,o)))}}function em(t,e,n){var r,i,a;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(s=this.getAttributeNS(t.space,t.local),l=o+"",s===l?null:s===r&&l===i?a:(i=l,a=e(r=s,o)))}}function nm(t,e){var n=lr(t),r=n==="transform"?oc:pc;return this.attrTween(t,typeof e=="function"?(n.local?em:tm)(n,r,is(this,"attr."+t,e)):e==null?(n.local?Jf:Xf)(n):(n.local?Zf:Qf)(n,r,e))}function rm(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function am(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function om(t,e){var n,r;function i(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&am(t,a)),n}return i._value=e,i}function sm(t,e){var n,r;function i(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&rm(t,a)),n}return i._value=e,i}function im(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=lr(t);return this.tween(n,(r.local?om:sm)(r,e))}function lm(t,e){return function(){ss(this,t).delay=+e.apply(this,arguments)}}function cm(t,e){return e=+e,function(){ss(this,t).delay=e}}function dm(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?lm:cm)(e,t)):me(this.node(),e).delay}function um(t,e){return function(){we(this,t).duration=+e.apply(this,arguments)}}function pm(t,e){return e=+e,function(){we(this,t).duration=e}}function hm(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?um:pm)(e,t)):me(this.node(),e).duration}function fm(t,e){if(typeof e!="function")throw new Error;return function(){we(this,t).ease=e}}function mm(t){var e=this._id;return arguments.length?this.each(fm(e,t)):me(this.node(),e).ease}function gm(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;we(this,t).ease=n}}function bm(t){if(typeof t!="function")throw new Error;return this.each(gm(this._id,t))}function ym(t){typeof t!="function"&&(t=Ko(t));for(var e=this._groups,n=e.length,r=new Array(n),i=0;i<n;++i)for(var a=e[i],s=a.length,o=r[i]=[],l,c=0;c<s;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&o.push(l);return new Ee(r,this._parents,this._name,this._id)}function vm(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,i=n.length,a=Math.min(r,i),s=new Array(r),o=0;o<a;++o)for(var l=e[o],c=n[o],d=l.length,p=s[o]=new Array(d),u,h=0;h<d;++h)(u=l[h]||c[h])&&(p[h]=u);for(;o<r;++o)s[o]=e[o];return new Ee(s,this._parents,this._name,this._id)}function Sm(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function wm(t,e,n){var r,i,a=Sm(e)?ss:we;return function(){var s=a(this,t),o=s.on;o!==r&&(i=(r=o).copy()).on(e,n),s.on=i}}function km(t,e){var n=this._id;return arguments.length<2?me(this.node(),n).on.on(t):this.each(wm(n,t,e))}function $m(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function Am(){return this.on("end.remove",$m(this._id))}function Pm(t){var e=this._name,n=this._id;typeof t!="function"&&(t=ra(t));for(var r=this._groups,i=r.length,a=new Array(i),s=0;s<i;++s)for(var o=r[s],l=o.length,c=a[s]=new Array(l),d,p,u=0;u<l;++u)(d=o[u])&&(p=t.call(d,d.__data__,u,o))&&("__data__"in d&&(p.__data__=d.__data__),c[u]=p,ca(c[u],e,n,u,c,me(d,n)));return new Ee(a,this._parents,e,n)}function xm(t){var e=this._name,n=this._id;typeof t!="function"&&(t=zo(t));for(var r=this._groups,i=r.length,a=[],s=[],o=0;o<i;++o)for(var l=r[o],c=l.length,d,p=0;p<c;++p)if(d=l[p]){for(var u=t.call(d,d.__data__,p,l),h,m=me(d,n),b=0,g=u.length;b<g;++b)(h=u[b])&&ca(h,e,n,b,u,m);a.push(u),s.push(d)}return new Ee(a,s,e,n)}var Cm=An.prototype.constructor;function Mm(){return new Cm(this._groups,this._parents)}function Em(t,e){var n,r,i;return function(){var a=Qe(this,t),s=(this.style.removeProperty(t),Qe(this,t));return a===s?null:a===n&&s===r?i:i=e(n=a,r=s)}}function hc(t){return function(){this.style.removeProperty(t)}}function _m(t,e,n){var r,i=n+"",a;return function(){var s=Qe(this,t);return s===i?null:s===r?a:a=e(r=s,n)}}function Tm(t,e,n){var r,i,a;return function(){var s=Qe(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),Qe(this,t))),s===l?null:s===r&&l===i?a:(i=l,a=e(r=s,o))}}function Rm(t,e){var n,r,i,a="style."+e,s="end."+a,o;return function(){var l=we(this,t),c=l.on,d=l.value[a]==null?o||(o=hc(e)):void 0;(c!==n||i!==d)&&(r=(n=c).copy()).on(s,i=d),l.on=r}}function Lm(t,e,n){var r=(t+="")=="transform"?ac:pc;return e==null?this.styleTween(t,Em(t,r)).on("end.style."+t,hc(t)):typeof e=="function"?this.styleTween(t,Tm(t,r,is(this,"style."+t,e))).each(Rm(this._id,t)):this.styleTween(t,_m(t,r,e),n).on("end.style."+t,null)}function Nm(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function Bm(t,e,n){var r,i;function a(){var s=e.apply(this,arguments);return s!==i&&(r=(i=s)&&Nm(t,s,n)),r}return a._value=e,a}function Dm(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,Bm(t,e,n??""))}function Im(t){return function(){this.textContent=t}}function Om(t){return function(){var e=t(this);this.textContent=e??""}}function Fm(t){return this.tween("text",typeof t=="function"?Om(is(this,"text",t)):Im(t==null?"":t+""))}function Um(t){return function(e){this.textContent=t.call(this,e)}}function qm(t){var e,n;function r(){var i=t.apply(this,arguments);return i!==n&&(e=(n=i)&&Um(i)),e}return r._value=t,r}function Wm(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,qm(t))}function Hm(){for(var t=this._name,e=this._id,n=fc(),r=this._groups,i=r.length,a=0;a<i;++a)for(var s=r[a],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var d=me(l,e);ca(l,t,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Ee(r,this._parents,t,n)}function Vm(){var t,e,n=this,r=n._id,i=n.size();return new Promise(function(a,s){var o={value:s},l={value:function(){--i===0&&a()}};n.each(function(){var c=we(this,r),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),i===0&&a()})}var Gm=0;function Ee(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function fc(){return++Gm}var Ae=An.prototype;Ee.prototype={constructor:Ee,select:Pm,selectAll:xm,selectChild:Ae.selectChild,selectChildren:Ae.selectChildren,filter:ym,merge:vm,selection:Mm,transition:Hm,call:Ae.call,nodes:Ae.nodes,node:Ae.node,size:Ae.size,empty:Ae.empty,each:Ae.each,on:km,attr:nm,attrTween:im,style:Lm,styleTween:Dm,text:Fm,textTween:Wm,remove:Am,tween:Yf,delay:dm,duration:hm,ease:mm,easeVarying:bm,end:Vm,[Symbol.iterator]:Ae[Symbol.iterator]};var jm={time:null,delay:0,duration:250,ease:co};function zm(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function Km(t){var e,n;t instanceof Ee?(e=t._id,t=t._name):(e=fc(),(n=jm).time=la(),t=t==null?null:t+"");for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var s=r[a],o=s.length,l,c=0;c<o;++c)(l=s[c])&&ca(l,t,e,c,s,n||zm(l,e));return new Ee(r,this._parents,t,e)}An.prototype.interrupt=jf;An.prototype.transition=Km;const Bn=Math.PI,ho=2*Bn,Ve=1e-6,Ym=ho-Ve;function mc(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function Xm(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return mc;const n=10**e;return function(r){this._+=r[0];for(let i=1,a=r.length;i<a;++i)this._+=Math.round(arguments[i]*n)/n+r[i]}}function gc(t,e,n,r){return t===n&&e===r}function Jm(t){const e=Math.floor(t);if(!(e<=15))return gc;const n=10**e,r=function(i){return Math.round(i*n)};return function(i,a,s,o){return r(i)===r(s)&&r(a)===r(o)}}class bc{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?mc:Xm(e),this._equal=e==null?gc:Jm(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,i){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+i}`}bezierCurveTo(e,n,r,i,a,s){this._append`C${+e},${+n},${+r},${+i},${this._x1=+a},${this._y1=+s}`}arcTo(e,n,r,i,a){if(e=+e,n=+n,r=+r,i=+i,a=+a,a<0)throw new Error(`negative radius: ${a}`);let s=this._x1,o=this._y1,l=r-e,c=i-n,d=s-e,p=o-n,u=d*d+p*p;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(u>Ve)if(!(Math.abs(p*l-c*d)>Ve)||!a)this._append`L${this._x1=e},${this._y1=n}`;else{let h=r-s,m=i-o,b=l*l+c*c,g=h*h+m*m,S=Math.sqrt(b),w=Math.sqrt(u),k=a*Math.tan((Bn-Math.acos((b+u-g)/(2*S*w)))/2),$=k/w,A=k/S;Math.abs($-1)>Ve&&this._append`L${e+$*d},${n+$*p}`,this._append`A${a},${a},0,0,${+(p*h>d*m)},${this._x1=e+A*l},${this._y1=n+A*c}`}}arc(e,n,r,i,a,s){if(e=+e,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(i),l=r*Math.sin(i),c=e+o,d=n+l,p=1^s,u=s?i-a:a-i;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>Ve||Math.abs(this._y1-d)>Ve)&&this._append`L${c},${d}`,!!r){if(u<0&&(u=u%ho+ho),u>Ym)this._append`A${r},${r},0,1,${p},${e-o},${n-l}A${r},${r},0,1,${p},${this._x1=c},${this._y1=d}`;else if(u>Ve){const h=e+r*Math.cos(a),m=n+r*Math.sin(a);if(u>=Bn&&this._equal(c,d,h,m)){u/=2;let b=i+u;this._append`A${r},${r},0,${+(u>=Bn)},${p},${e+r*Math.cos(b)},${n+r*Math.sin(b)}`}this._append`A${r},${r},0,${+(u>=Bn)},${p},${this._x1=h},${this._y1=m}`}}}rect(e,n,r,i){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+i}h${-r}Z`}toString(){return this._}}function Qm(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Wr(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function kn(t){return t=Wr(Math.abs(t)),t?t[1]:NaN}function Zm(t,e){return function(n,r){for(var i=n.length,a=[],s=0,o=t[0],l=0;i>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),a.push(n.substring(i-=o,i+o)),!((l+=o+1)>r));)o=t[s=(s+1)%t.length];return a.reverse().join(e)}}function t0(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var e0=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function tr(t){if(!(e=e0.exec(t)))throw new Error("invalid format: "+t);var e;return new da({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}tr.prototype=da.prototype;function da(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}da.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function n0(t){t:for(var e=t.length,n=1,r=-1,i;n<e;++n)switch(t[n]){case".":r=i=n;break;case"0":r===0&&(r=n),i=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(i+1):t}var Hr;function r0(t,e){var n=Wr(t,e);if(!n)return Hr=void 0,t.toPrecision(e);var r=n[0],i=n[1],a=i-(Hr=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,s=r.length;return a===s?r:a>s?r+new Array(a-s+1).join("0"):a>0?r.slice(0,a)+"."+r.slice(a):"0."+new Array(1-a).join("0")+Wr(t,Math.max(0,e+a-1))[0]}function yi(t,e){var n=Wr(t,e);if(!n)return t+"";var r=n[0],i=n[1];return i<0?"0."+new Array(-i).join("0")+r:r.length>i+1?r.slice(0,i+1)+"."+r.slice(i+1):r+new Array(i-r.length+2).join("0")}var vi={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:Qm,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>yi(t*100,e),r:yi,s:r0,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function Si(t){return t}var wi=Array.prototype.map,ki=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function yc(t){var e=t.grouping===void 0||t.thousands===void 0?Si:Zm(wi.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",i=t.decimal===void 0?".":t.decimal+"",a=t.numerals===void 0?Si:t0(wi.call(t.numerals,String)),s=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(p,u){p=tr(p);var h=p.fill,m=p.align,b=p.sign,g=p.symbol,S=p.zero,w=p.width,k=p.comma,$=p.precision,A=p.trim,_=p.type;_==="n"?(k=!0,_="g"):vi[_]||($===void 0&&($=12),A=!0,_="g"),(S||h==="0"&&m==="=")&&(S=!0,h="0",m="=");var q=(u&&u.prefix!==void 0?u.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(_)?"0"+_.toLowerCase():""),C=(g==="$"?r:/[%p]/.test(_)?s:"")+(u&&u.suffix!==void 0?u.suffix:""),T=vi[_],D=/[defgprs%]/.test(_);$=$===void 0?6:/[gprs]/.test(_)?Math.max(1,Math.min(21,$)):Math.max(0,Math.min(20,$));function z(M){var I=q,Q=C,L,F,V;if(_==="c")Q=T(M)+Q,M="";else{M=+M;var ot=M<0||1/M<0;if(M=isNaN(M)?l:T(Math.abs(M),$),A&&(M=n0(M)),ot&&+M==0&&b!=="+"&&(ot=!1),I=(ot?b==="("?b:o:b==="-"||b==="("?"":b)+I,Q=(_==="s"&&!isNaN(M)&&Hr!==void 0?ki[8+Hr/3]:"")+Q+(ot&&b==="("?")":""),D){for(L=-1,F=M.length;++L<F;)if(V=M.charCodeAt(L),48>V||V>57){Q=(V===46?i+M.slice(L+1):M.slice(L))+Q,M=M.slice(0,L);break}}}k&&!S&&(M=e(M,1/0));var P=I.length+M.length+Q.length,v=P<w?new Array(w-P+1).join(h):"";switch(k&&S&&(M=e(v+M,v.length?w-Q.length:1/0),v=""),m){case"<":M=I+M+Q+v;break;case"=":M=I+v+M+Q;break;case"^":M=v.slice(0,P=v.length>>1)+I+M+Q+v.slice(P);break;default:M=v+I+M+Q;break}return a(M)}return z.toString=function(){return p+""},z}function d(p,u){var h=Math.max(-8,Math.min(8,Math.floor(kn(u)/3)))*3,m=Math.pow(10,-h),b=c((p=tr(p),p.type="f",p),{suffix:ki[8+h/3]});return function(g){return b(m*g)}}return{format:c,formatPrefix:d}}var vr,ls,cs;vc({thousands:",",grouping:[3],currency:["$",""]});function vc(t){return vr=yc(t),ls=vr.format,cs=vr.formatPrefix,vr}function Sc(t){return Math.max(0,-kn(Math.abs(t)))}function wc(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(kn(e)/3)))*3-kn(Math.abs(t)))}function kc(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,kn(e)-kn(t))+1}function ds(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const fo=Symbol("implicit");function us(){var t=new no,e=[],n=[],r=fo;function i(a){let s=t.get(a);if(s===void 0){if(r!==fo)return r;t.set(a,s=e.push(a)-1)}return n[s%n.length]}return i.domain=function(a){if(!arguments.length)return e.slice();e=[],t=new no;for(const s of a)t.has(s)||t.set(s,e.push(s)-1);return i},i.range=function(a){return arguments.length?(n=Array.from(a),i):n.slice()},i.unknown=function(a){return arguments.length?(r=a,i):r},i.copy=function(){return us(e,n).unknown(r)},ds.apply(i,arguments),i}function ps(){var t=us().unknown(void 0),e=t.domain,n=t.range,r=0,i=1,a,s,o=!1,l=0,c=0,d=.5;delete t.unknown;function p(){var u=e().length,h=i<r,m=h?i:r,b=h?r:i;a=(b-m)/Math.max(1,u-l+c*2),o&&(a=Math.floor(a)),m+=(b-m-a*(u-l))*d,s=a*(1-l),o&&(m=Math.round(m),s=Math.round(s));var g=xl(u).map(function(S){return m+a*S});return n(h?g.reverse():g)}return t.domain=function(u){return arguments.length?(e(u),p()):e()},t.range=function(u){return arguments.length?([r,i]=u,r=+r,i=+i,p()):[r,i]},t.rangeRound=function(u){return[r,i]=u,r=+r,i=+i,o=!0,p()},t.bandwidth=function(){return s},t.step=function(){return a},t.round=function(u){return arguments.length?(o=!!u,p()):o},t.padding=function(u){return arguments.length?(l=Math.min(1,c=+u),p()):l},t.paddingInner=function(u){return arguments.length?(l=Math.min(1,u),p()):l},t.paddingOuter=function(u){return arguments.length?(c=+u,p()):c},t.align=function(u){return arguments.length?(d=Math.max(0,Math.min(1,u)),p()):d},t.copy=function(){return ps(e(),[r,i]).round(o).paddingInner(l).paddingOuter(c).align(d)},ds.apply(p(),arguments)}function $c(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return $c(e())},t}function mo(){return $c(ps.apply(null,arguments).paddingInner(1))}function a0(t){return function(){return t}}function o0(t){return+t}var $i=[0,1];function cn(t){return t}function go(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:a0(isNaN(e)?NaN:.5)}function s0(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function i0(t,e,n){var r=t[0],i=t[1],a=e[0],s=e[1];return i<r?(r=go(i,r),a=n(s,a)):(r=go(r,i),a=n(a,s)),function(o){return a(r(o))}}function l0(t,e,n){var r=Math.min(t.length,e.length)-1,i=new Array(r),a=new Array(r),s=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++s<r;)i[s]=go(t[s],t[s+1]),a[s]=n(e[s],e[s+1]);return function(o){var l=eo(t,o,1,r)-1;return a[l](i[l](o))}}function c0(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function d0(){var t=$i,e=$i,n=sa,r,i,a,s=cn,o,l,c;function d(){var u=Math.min(t.length,e.length);return s!==cn&&(s=s0(t[0],t[u-1])),o=u>2?l0:i0,l=c=null,p}function p(u){return u==null||isNaN(u=+u)?a:(l||(l=o(t.map(r),e,n)))(r(s(u)))}return p.invert=function(u){return s(i((c||(c=o(e,t.map(r),ae)))(u)))},p.domain=function(u){return arguments.length?(t=Array.from(u,o0),d()):t.slice()},p.range=function(u){return arguments.length?(e=Array.from(u),d()):e.slice()},p.rangeRound=function(u){return e=Array.from(u),n=ec,d()},p.clamp=function(u){return arguments.length?(s=u?!0:cn,d()):s!==cn},p.interpolate=function(u){return arguments.length?(n=u,d()):n},p.unknown=function(u){return arguments.length?(a=u,p):a},function(u,h){return r=u,i=h,d()}}function u0(){return d0()(cn,cn)}function Ac(t,e,n,r){var i=Pl(t,e,n),a;switch(r=tr(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(a=wc(i,s))&&(r.precision=a),cs(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(a=kc(i,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=a-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(a=Sc(i))&&(r.precision=a-(r.type==="%")*2);break}}return ls(r)}function p0(t){var e=t.domain;return t.ticks=function(n){var r=e();return Al(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var i=e();return Ac(i[0],i[i.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),i=0,a=r.length-1,s=r[i],o=r[a],l,c,d=10;for(o<s&&(c=s,s=o,o=c,c=i,i=a,a=c);d-- >0;){if(c=Rr(s,o,n),c===l)return r[i]=s,r[a]=o,e(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function hs(){var t=u0();return t.copy=function(){return c0(t,hs())},ds.apply(t,arguments),p0(t)}function Ut(t){return function(){return t}}const Ai=1e-12;function Pc(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new bc(e)}function xc(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Cc(t){this._context=t}Cc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function fs(t){return new Cc(t)}function Mc(t){return t[0]}function Ec(t){return t[1]}function ms(t,e){var n=Ut(!0),r=null,i=fs,a=null,s=Pc(o);t=typeof t=="function"?t:t===void 0?Mc:Ut(t),e=typeof e=="function"?e:e===void 0?Ec:Ut(e);function o(l){var c,d=(l=xc(l)).length,p,u=!1,h;for(r==null&&(a=i(h=s())),c=0;c<=d;++c)!(c<d&&n(p=l[c],c,l))===u&&((u=!u)?a.lineStart():a.lineEnd()),u&&a.point(+t(p,c,l),+e(p,c,l));if(h)return a=null,h+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:Ut(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:Ut(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Ut(!!l),o):n},o.curve=function(l){return arguments.length?(i=l,r!=null&&(a=i(r)),o):i},o.context=function(l){return arguments.length?(l==null?r=a=null:a=i(r=l),o):r},o}function _c(t,e,n){var r=null,i=Ut(!0),a=null,s=fs,o=null,l=Pc(c);t=typeof t=="function"?t:t===void 0?Mc:Ut(+t),e=typeof e=="function"?e:Ut(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?Ec:Ut(+n);function c(p){var u,h,m,b=(p=xc(p)).length,g,S=!1,w,k=new Array(b),$=new Array(b);for(a==null&&(o=s(w=l())),u=0;u<=b;++u){if(!(u<b&&i(g=p[u],u,p))===S)if(S=!S)h=u,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),m=u-1;m>=h;--m)o.point(k[m],$[m]);o.lineEnd(),o.areaEnd()}S&&(k[u]=+t(g,u,p),$[u]=+e(g,u,p),o.point(r?+r(g,u,p):k[u],n?+n(g,u,p):$[u]))}if(w)return o=null,w+""||null}function d(){return ms().defined(i).curve(s).context(a)}return c.x=function(p){return arguments.length?(t=typeof p=="function"?p:Ut(+p),r=null,c):t},c.x0=function(p){return arguments.length?(t=typeof p=="function"?p:Ut(+p),c):t},c.x1=function(p){return arguments.length?(r=p==null?null:typeof p=="function"?p:Ut(+p),c):r},c.y=function(p){return arguments.length?(e=typeof p=="function"?p:Ut(+p),n=null,c):e},c.y0=function(p){return arguments.length?(e=typeof p=="function"?p:Ut(+p),c):e},c.y1=function(p){return arguments.length?(n=p==null?null:typeof p=="function"?p:Ut(+p),c):n},c.lineX0=c.lineY0=function(){return d().x(t).y(e)},c.lineY1=function(){return d().x(t).y(n)},c.lineX1=function(){return d().x(r).y(e)},c.defined=function(p){return arguments.length?(i=typeof p=="function"?p:Ut(!!p),c):i},c.curve=function(p){return arguments.length?(s=p,a!=null&&(o=s(a)),c):s},c.context=function(p){return arguments.length?(p==null?a=o=null:o=s(a=p),c):a},c}function Vr(){}function Pi(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function gs(t){this._context=t}gs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Pi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Pi(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Tc(t,e){this._basis=new gs(t),this._beta=e}Tc.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],i=e[0],a=t[n]-r,s=e[n]-i,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*a),this._beta*e[o]+(1-this._beta)*(i+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new gs(r):new Tc(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function Gr(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function bs(t,e){this._context=t,this._k=(1-e)/6}bs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Gr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:Gr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new bs(r,e)}return n.tension=function(r){return t(+r)},n})(0);function ys(t,e){this._context=t,this._k=(1-e)/6}ys.prototype={areaStart:Vr,areaEnd:Vr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Gr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new ys(r,e)}return n.tension=function(r){return t(+r)},n})(0);function vs(t,e){this._context=t,this._k=(1-e)/6}vs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Gr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new vs(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Ss(t,e,n){var r=t._x1,i=t._y1,a=t._x2,s=t._y2;if(t._l01_a>Ai){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,i=(i*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Ai){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,d=3*t._l23_a*(t._l23_a+t._l12_a);a=(a*c+t._x1*t._l23_2a-e*t._l12_2a)/d,s=(s*c+t._y1*t._l23_2a-n*t._l12_2a)/d}t._context.bezierCurveTo(r,i,a,s,t._x2,t._y2)}function Rc(t,e){this._context=t,this._alpha=e}Rc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:Ss(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Rc(r,e):new bs(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Lc(t,e){this._context=t,this._alpha=e}Lc.prototype={areaStart:Vr,areaEnd:Vr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Ss(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Lc(r,e):new ys(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Nc(t,e){this._context=t,this._alpha=e}Nc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Ss(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Nc(r,e):new vs(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function xi(t){return t<0?-1:1}function Ci(t,e,n){var r=t._x1-t._x0,i=e-t._x1,a=(t._y1-t._y0)/(r||i<0&&-0),s=(n-t._y1)/(i||r<0&&-0),o=(a*i+s*r)/(r+i);return(xi(a)+xi(s))*Math.min(Math.abs(a),Math.abs(s),.5*Math.abs(o))||0}function Mi(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function Ra(t,e,n){var r=t._x0,i=t._y0,a=t._x1,s=t._y1,o=(a-r)/3;t._context.bezierCurveTo(r+o,i+o*e,a-o,s-o*n,a,s)}function jr(t){this._context=t}jr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Ra(this,this._t0,Mi(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,Ra(this,Mi(this,n=Ci(this,t,e)),n);break;default:Ra(this,this._t0,n=Ci(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(jr.prototype).point=function(t,e){jr.prototype.point.call(this,e,t)};function bo(t){return new jr(t)}function dn(t,e,n){this.k=t,this.x=e,this.y=n}dn.prototype={constructor:dn,scale:function(t){return t===1?this:new dn(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new dn(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};dn.prototype;const h0=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:da,InternMap:no,Path:bc,ZoomTransform:dn,area:_c,ascending:qn,axisLeft:Cl,bisect:eo,bisectRight:eo,bisector:Vo,color:Ue,creator:jo,cubehelix:Ir,curveLinear:fs,curveMonotoneX:bo,descending:$l,dispatch:Go,easeCubic:co,easeCubicInOut:co,get format(){return ls},formatDefaultLocale:vc,formatLocale:yc,get formatPrefix(){return cs},formatSpecifier:tr,hcl:Kl,hsl:Ol,interpolate:sa,interpolateDate:Zl,interpolateNumber:ae,interpolateNumberArray:Ql,interpolateObject:tc,interpolateRgb:Qn,interpolateRound:ec,interpolateString:ts,interpolateTransformCss:ac,interpolateTransformSvg:oc,interrupt:uc,lab:zl,line:ms,matcher:Ko,namespace:lr,namespaces:ao,now:la,precisionFixed:Sc,precisionPrefix:wc,precisionRound:kc,range:xl,rgb:Nr,scaleBand:ps,scaleImplicit:fo,scaleLinear:hs,scaleOrdinal:us,scalePoint:mo,select:Dl,selection:An,selector:ra,selectorAll:zo,style:Qe,tickFormat:Ac,tickIncrement:Rr,tickStep:Pl,ticks:Al,timeout:lo,timer:es,timerFlush:cc,window:Yo},Symbol.toStringTag,{value:"Module"}));function bt(t){const e=Number(t);return Number.isFinite(e)?e:0}function Ei(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),i=Number(e[3]||0),a=(e[4]||"").toUpperCase();return a==="PM"&&n<12&&(n+=12),a==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:i}}function f0(t){var p;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const u=e.toDate();return isNaN((p=u==null?void 0:u.getTime)==null?void 0:p.call(u))?null:u}if(typeof e.seconds=="number"){const u=new Date(e.seconds*1e3);return isNaN(u.getTime())?null:u}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),i=Ei(r),a=Ei(n),s=i||a||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!i){const u=new Date(n);if(!isNaN(u.getTime()))return u}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(i&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(i.hh,i.mm,i.ss,0):!i&&!a&&d.setHours(9,0,0,0),d)}function Qt(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function en(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function ws(t){if(!t)return null;const e=Qt(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=d=>{const p=String(d||"").trim().toUpperCase();if(!p)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(p))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(p))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(p)||n&&p.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(p)&&!/\bRDM\b/.test(p))return"LOSS";const u=p.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(u){const h=u[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!h||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(h)?"WIN":"LOSS"}return null},i=r(t.result);if(i)return i;const a=r(t.status||t.matchStatus);if(a)return a;const s=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=en(t.ourScore),c=en(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function ks(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,i=0,a=0,s=0,o=null;const l=[];e.forEach((k,$)=>{var q;const A=Qt(k);A==="LIVE"?n.LIVE++:A==="COMPLETED"?n.COMPLETED++:A==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const _=ws(k);if(_==="WIN"?r++:_==="LOSS"?i++:_==="TIE"?a++:_==="NO_RESULT"&&s++,_==="WIN"||_==="LOSS"||_==="TIE"||_==="NO_RESULT"){const C=f0(k),T=(C==null?void 0:C.getTime())||Number(k.createdMs||0)||e.length-$,D=String(k.date||k.matchDate||"").trim();let z="";if(C&&!isNaN(C.getTime()))z=C.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(D)z=D;else if(k.updatedAt&&typeof k.updatedAt.toDate=="function"){const I=k.updatedAt.toDate();isNaN((q=I==null?void 0:I.getTime)==null?void 0:q.call(I))||(z=I.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(k.createdMs||0)>0&&(z=new Date(Number(k.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const M=_==="WIN"?"W":_==="LOSS"?"L":_==="TIE"?"T":"NR";l.push({code:M,outcome:_,ts:T,date:D,dateLabel:z||"Result logged",opponent:String(k.opponent||"Opponent").trim()||"Opponent",venue:String(k.venueName||k.venue||"").trim(),potm:String(k.potm||"").trim(),ourScore:String(k.ourScore||"").trim(),oppScore:String(k.oppScore||"").trim(),result:String(k.result||k.margin||k.note||"").trim()})}if(A==="COMPLETED"||A==="LIVE"){const C=en(k.ourScore);C&&C.runs>=0&&String(k.ourScore||"").trim()&&(!o||C.runs>o.runs||C.runs===o.runs&&(C.wickets??99)<(o.wickets??99))&&(o={runs:C.runs,wickets:C.wickets,display:String(k.ourScore).trim(),opponent:k.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+i+a,p=d>0?d:c>s?c-s:0,u=p>0?Math.round(r/p*1e3)/10:null,h=u===null?"—":Number.isInteger(u)?`${u}%`:`${u.toFixed(1)}%`;l.sort((k,$)=>$.ts-k.ts);let m=0;for(const k of l)if(k.outcome!=="NO_RESULT")if(k.outcome==="WIN")m++;else break;const b=l.slice(0,5);let g=0,S=0;const w=[...l.slice(0,8)].reverse().map((k,$)=>{k.outcome==="WIN"?(g++,S++):(k.outcome==="LOSS"||k.outcome==="TIE")&&S++;const A=S>0?Math.round(g/S*1e3)/10:g>0?100:50;return{...k,index:$+1,runningWinPct:A}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:i,ties:a,noResult:s,decided:d,winStreak:m,winPctNum:u,winPctText:h,highestScore:o,recentForm:b,recentTrend:w}}function Bc(t){const e=(t||[]).filter(a=>{const s=Qt(a);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(a.result||a.ourScore||a.oppScore||a.potm)});if(!e.length)return null;const n=e.find(a=>a.isBestMatch===!0||a.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(a.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const i=e.map((a,s)=>{const o=en(a.ourScore),l=en(a.oppScore),d=ws(a)==="WIN",p=(o==null?void 0:o.runs)||0,u=(l==null?void 0:l.runs)||0,h=p+u,m=o&&l?Math.abs(p-u):null,b=m!==null&&m<=15,g=d&&m!==null&&m>=40;let S=0;d&&(S+=1e3),S+=h,b&&(S+=120),g&&(S+=80),a.potm&&(S+=60),a.batting&&(S+=40),a.bowling&&(S+=40);let w="Top Logged Match Result";return d&&b?w="Thriller Victory · Narrow Margin Contest":d&&g?w="Commanding RDM Victory":d&&p>0?w=`RDM Victory · ${p} Runs Scored`:a.potm?w=`Standout Performance · POTM ${E(a.potm)}`:h>0&&(w=`High-Scoring Match · ${h} Combined Runs`),{match:a,pts:S,reason:w,idx:s}}).sort((a,s)=>s.pts-a.pts||a.idx-s.idx)[0];return{match:i.match,reason:i.reason,completedCount:e.length}}function ua(t,e,n,r){var o;const i=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(t||[]).map(l=>{const c=(e||[]).filter(S=>S.playerId===l.id).reduce((S,w)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach($=>{S[$]=bt(S[$])+bt(w[$])}),S.highScore=Math.max(bt(S.highScore),bt(w.highScore)),S.strikeRate=Math.max(bt(S.strikeRate),bt(w.strikeRate));const k=bt(w.economy);return k>0&&(S.economy=S.economy>0?Math.min(S.economy,k):k),w.bestBowling&&(S.bestBowling=w.bestBowling),S},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=i(l.name),p=i(l.id),u=(n||[]).filter(S=>{const w=i(S.potm);return w&&(d&&w.includes(d)||p&&w.includes(p))}).length,h=(r||[]).filter(S=>{if(!/player of the match|potm/i.test(`${S.title||""} ${S.detail||""}`))return!1;const w=i(S.playerName);return w&&(d&&w.includes(d)||p&&w.includes(p))}).length,m=Math.max(u,h),b=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+m*30,g=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||m>0;return{p:l,s:c,potmCount:m,mvpPoints:b,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Dc(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=r(n);if(!i)return null;const a=e.find(o=>r(o.id)===i||r(o.name)===i);if(a)return a;const s=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(i.includes(l)||l.includes(i))||c&&i.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function er(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${f(e)}" aria-label="${f(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${f(String(t))}×</span>`:""}</span>`}function $s(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${f(t)}</span>`}function nr(t,e=""){const n=sr(t,e),r=n===e||n===J.logoPath;return{src:n,isCrest:r}}function m0(t,e){if(!t||!h0)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=Dl(t);r.selectAll("svg.matchTrendSvg").remove();const i=680,a=168,s={top:20,right:24,bottom:32,left:42},o=i-s.left-s.right,l=a-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${i} ${a}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),p="rdmTrendAreaGrad",u=d.append("linearGradient").attr("id",p).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");u.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),u.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),u.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const h=c.append("g").attr("transform",`translate(${s.left},${s.top})`),m=hs().domain([0,100]).range([l,0]);h.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",L=>L===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",L=>m(L)).attr("y2",L=>m(L));const b=Cl(m).tickValues([0,50,100]).tickFormat(L=>`${L}%`).tickSize(0).tickPadding(8);if(h.append("g").attr("class","rdmD3Axis").call(b).select(".domain").remove(),!n.length){const L=["M1","M2","M3","M4","M5"],F=mo().domain(L).range([28,o-28]);h.selectAll("text.rdmD3XLabel").data(L).join("text").attr("class","rdmD3XLabel").attr("x",V=>F(V)).attr("y",l+20).attr("text-anchor","middle").text(V=>V),h.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",m(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const S=n.map((L,F)=>F),w=mo().domain(S).range(n.length===1?[o/2,o/2]:[30,o-30]),k=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),$=L=>L.code==="W"?l*.86:L.code==="T"?l*.52:L.code==="NR"?l*.36:l*.24,A=L=>L.code==="W"?"is-win":L.code==="L"?"is-loss":L.code==="T"?"is-tie":"is-nr";if(h.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",L=>`rdmD3Stem ${A(L)}`).attr("x",(L,F)=>w(F)-k/2).attr("y",L=>l-$(L)).attr("width",k).attr("height",L=>$(L)).attr("rx",5),n.length>1){const L=_c().x((V,ot)=>w(ot)).y0(l).y1(V=>m(V.runningWinPct)).curve(bo);h.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${p})`).attr("d",L);const F=ms().x((V,ot)=>w(ot)).y(V=>m(V.runningWinPct)).curve(bo);h.append("path").datum(n).attr("class","rdmD3Line").attr("d",F)}const _=L=>{const F=E(L||"Opp");return F.length>10?F.slice(0,9)+"…":F};h.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(L,F)=>`rdmD3XLabel${F===n.length-1?" is-latest":""}`).attr("x",(L,F)=>w(F)).attr("y",l+20).attr("text-anchor","middle").text((L,F)=>`M${F+1} · ${_(L.opponent)}`);const q=h.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),C=t.querySelector(".matchTrendTooltip"),T=L=>{if(h.selectAll("rect.rdmD3Stem").classed("is-hovered",(F,V)=>V===L),h.selectAll("g.rdmD3Node").classed("is-hovered",(F,V)=>V===L),L>=0&&L<n.length){const F=w(L);q.attr("x1",F).attr("x2",F).style("opacity",1)}else q.style("opacity",0)},D=(L,F)=>{if(!C)return;T(F);const V=E(L.opponent||"Opponent"),ot=L.dateLabel||L.date||"Result logged",P=L.venue?E(L.venue):"",v=L.ourScore||L.oppScore?`RDM ${L.ourScore||"—"} vs ${L.oppScore||"—"}`:"",H=L.code==="W"?"WIN":L.code==="L"?"LOSS":L.code==="T"?"TIE":"NR",R=L.result?E(L.result):L.code==="W"?"RDM Won":L.code==="L"?"RDM Lost":L.code==="T"?"Match Tied":"No Result",N=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${f(V)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${f(ot)}</strong></div>`];P&&N.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${f(P)}</strong></div>`),v&&N.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${f(v)}</strong></div>`);const X=L.potm?`<span>POTM: <b>${f(E(L.potm))}</b></span>`:"";C.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${A(L)}">${f(H)}</b><span class="matchTrendTipMatchNum">Match ${F+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${N.join("")}</div><div class="matchTrendTipMeta">${f(R)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${f(String(L.runningWinPct))}%</b></span>${X}</div>`,C.hidden=!1;const rt=(s.left+w(F))/i*100,Z=(s.top+m(L.runningWinPct))/a*100,et=Z<50;C.classList.toggle("is-below",et),C.style.left=`${Math.min(78,Math.max(22,rt))}%`,C.style.top=et?`${Math.min(84,Z+11)}%`:`${Math.max(14,Z-9)}%`},z=()=>{T(-1),C&&(C.hidden=!0,C.classList.remove("is-below"))},M=n.length>1?(o-60)/(n.length-1):o,I=n.length>1?Math.max(44,M):o;h.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(L,F)=>w(F)-I/2).attr("y",0).attr("width",I).attr("height",l).on("mouseenter",function(L,F){D(F,n.indexOf(F))}).on("click",function(L,F){const V=n.indexOf(F);C&&!C.hidden&&C.dataset.activeIdx===String(V)?(z(),delete C.dataset.activeIdx):(C&&(C.dataset.activeIdx=String(V)),D(F,V))});const Q=h.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(L,F)=>`rdmD3Node ${A(L)}${F===n.length-1?" is-latest":""}`).attr("transform",(L,F)=>`translate(${w(F)},${m(L.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(L,F)=>`Match ${F+1}, Opponent ${E(L.opponent)}, Date ${L.dateLabel||"logged date"}, Result ${L.code}, running win rate ${L.runningWinPct}%`);Q.append("circle").attr("class","rdmD3Hit").attr("r",16),Q.append("circle").attr("class","rdmD3Dot").attr("r",(L,F)=>F===n.length-1?7:5.5),Q.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(L=>L.code),Q.on("mouseenter focus",function(L,F){D(F,n.indexOf(F))}).on("click",function(L,F){const V=n.indexOf(F);C&&!C.hidden&&C.dataset.activeIdx===String(V)?(z(),delete C.dataset.activeIdx):(C&&(C.dataset.activeIdx=String(V)),D(F,V))}).on("blur",()=>{C&&delete C.dataset.activeIdx,z()}),c.on("mouseleave",()=>{C&&delete C.dataset.activeIdx,z()})}function As(t){return String(t||"").split(/[\s,|/]+/).map(e=>e.trim()).filter(Boolean).slice(-5)}function Ic({stat:t,potmCount:e=0}={}){const n=t||{},r=[],i=bt(n.runs),a=bt(n.highScore),s=bt(n.ballsFaced),o=bt(n.fours),l=bt(n.sixes),c=bt(n.fifties),d=bt(n.hundreds),p=bt(n.wickets),u=bt(n.economy),h=bt(n.strikeRate)||(s>0?Math.round(i/s*1e3)/10:0),m=bt(e);return d>0||a>=100?r.push({label:"100+ Club",tone:"gold"}):(c>0||a>=50)&&r.push({label:`${Math.max(c,1)}× 50+ Knock`,tone:"gold"}),p>=5?r.push({label:`${p} Wicket Haul`,tone:"gold"}):p>=3&&r.push({label:`${p} Wickets`,tone:"accent"}),m>0&&r.push({label:`${m}× POTM Winner`,tone:"gold"}),h>=150&&(i>=20||s>=10)&&r.push({label:`SR ${h} Blaster`,tone:"accent"}),o+l>=8&&r.push({label:`Boundary Blitz (${o}×4 / ${l}×6)`,tone:"neutral"}),u>0&&u<=6.5&&p>=1&&r.push({label:`Economical (${u})`,tone:"accent"}),bt(n.runOuts)>=2&&r.push({label:`${bt(n.runOuts)} Run Outs`,tone:"neutral"}),r}function Oc(t,e){const n=new Map;return(Array.isArray(t)?t:[]).forEach(r=>{const i=String(e(r)||"").trim();if(!i)return;const a=i.toLowerCase(),s=Qt(r);if(s==="CANCELLED")return;const o=ws(r),l=n.get(a)||{name:i,played:0,won:0,lost:0,tied:0,nr:0,runsFor:0,runsAgainst:0};i.length>l.name.length&&(l.name=i),(s==="COMPLETED"||o)&&(l.played++,o==="WIN"?l.won++:o==="LOSS"?l.lost++:o==="TIE"?l.tied++:o==="NO_RESULT"&&l.nr++);const c=en(r.ourScore),d=en(r.oppScore);c&&(l.runsFor+=c.runs),d&&(l.runsAgainst+=d.runs),n.set(a,l)}),Array.from(n.values()).filter(r=>r.played>0).map(r=>{const i=r.won+r.lost+r.tied,a=i>0?Math.round(r.won/i*1e3)/10:0;return{...r,winPct:a}}).sort((r,i)=>i.played-r.played||i.won-r.won||r.name.localeCompare(i.name))}function g0(t){return Oc(t,e=>e.opponent||"")}function b0(t){return Oc(t,e=>e.venueName||e.venue||"")}function y0({match:t={},liveState:e=null,stats:n=[],players:r=[]}={}){var h,m;const i=b=>String(b||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=b=>{const g=i(b);return g&&((r||[]).find(S=>i(S.id)===g||i(S.name)===g)||(r||[]).find(S=>g.includes(i(S.name))||i(S.name).includes(g)))||null},s=b=>(n||[]).find(g=>g.playerId===b)||{},o=new Map,l=b=>{if(!b)return null;if(!o.has(b.id)){const g=s(b.id);o.set(b.id,{player:b,prev:g,matchRuns:0,matchBalls:0,matchFours:0,matchSixes:0,matchWkts:0,matchBowlBalls:0,matchBowlRuns:0,batted:!1,bowled:!1})}return o.get(b.id)};(Array.isArray((h=e==null?void 0:e.bt)==null?void 0:h.R)?e.bt.R:[]).forEach(b=>{const g=a(b==null?void 0:b.n),S=l(g);S&&(S.batted=!0,S.matchRuns+=bt(b.r),S.matchBalls+=bt(b.b),S.matchFours+=bt(b.f4),S.matchSixes+=bt(b.f6))}),(Array.isArray((m=e==null?void 0:e.bw)==null?void 0:m.R)?e.bw.R:[]).forEach(b=>{const g=a(b==null?void 0:b.n),S=l(g);S&&(S.bowled=!0,S.matchWkts+=bt(b.w),S.matchBowlBalls+=bt(b.b),S.matchBowlRuns+=bt(b.r))});const p=b=>{const g=String(b||"").match(/(\d+)\s*[\/\-]\s*(\d+)/);return g?{w:Number(g[1])||0,r:Number(g[2])||0}:null},u=[];return o.forEach(b=>{if(!b.batted&&!b.bowled)return;const g=b.prev||{},S=bt(g.matches)+1,w=bt(g.runs)+b.matchRuns,k=bt(g.ballsFaced)+b.matchBalls,$=bt(g.fours)+b.matchFours,A=bt(g.sixes)+b.matchSixes,_=bt(g.wickets)+b.matchWkts,q=bt(g.fifties)+(b.matchRuns>=50&&b.matchRuns<100?1:0),C=bt(g.hundreds)+(b.matchRuns>=100?1:0),T=Math.max(bt(g.highScore),b.matchRuns),D=k>0?Math.round(w/k*1e3)/10:bt(g.strikeRate);let z=String(g.bestBowling||"").trim();if(b.bowled){const F=p(z);(!F||b.matchWkts>F.w||b.matchWkts===F.w&&b.matchBowlRuns<F.r)&&(z=`${b.matchWkts}/${b.matchBowlRuns}`)}let M=bt(g.economy);if(b.bowled&&b.matchBowlBalls>0){const F=Math.round(b.matchBowlRuns/(b.matchBowlBalls/6)*100)/100;M=M>0?Math.round((M+F)/2*100)/100:F}const I=As(g.last5),Q=b.batted?b.matchWkts>0?`${b.matchRuns}r/${b.matchWkts}w`:String(b.matchRuns):`${b.matchWkts}/${b.matchBowlRuns}`,L=[...I,Q].slice(-5).join(", ");u.push({playerId:b.player.id,playerName:b.player.name,summary:`${b.batted?`${b.matchRuns}(${b.matchBalls})`:""}${b.batted&&b.bowled?" · ":""}${b.bowled?`${b.matchWkts}/${b.matchBowlRuns}`:""}`,payload:{playerId:b.player.id,matches:S,runs:w,ballsFaced:k,highScore:T,fours:$,sixes:A,fifties:q,hundreds:C,wickets:_,runOuts:bt(g.runOuts),strikeRate:D,economy:M,bestBowling:z,last5:L,season:String(g.season||t.season||new Date().getFullYear()),updatedMs:Date.now()}})}),u}const Fc=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function vt(t,e=""){return String(t??e).trim()}function it(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function v0(t=""){return String(t||"").replace(Fc,"").trim()}function se(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function yo(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,i=Math.min(5,Number(n[2])||0);return r*6+i}function vo(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function he(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function dr(t){return t==="R"?"O":"R"}function nn(t){return JSON.parse(JSON.stringify(t))}function _i(t="",e="",n=0,r=0){const i=vo(t,n),a=Math.max(0,Math.floor(Number(r)||0));return{r:i.runs,w:i.wickets,b:yo(e),x:{wd:a,nb:0,b:0,lb:0,p:0}}}function Ti(t){return!t||!t.n?null:{n:vt(t.n),r:it(t.r),b:it(t.b),f4:it(t.f4),f6:it(t.f6),out:vt(t.out,"not out")}}function Ri(t){return!t||!t.n?null:{n:vt(t.n),b:it(t.b),m:it(t.m),r:it(t.r),w:it(t.w)}}function S0(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:he(t.k||"R"),w:Math.max(1,it(t.w,1)),b1:vt(t.b1,"Batter 1"),b2:vt(t.b2,"Batter 2"),r:Math.max(0,it(t.r)),b:Math.max(0,it(t.b))}}function w0(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:he(t.k||"R"),o:Math.max(1,it(t.o,1)),b:vt(t.b,"Bowler"),r:Math.max(0,it(t.r)),w:Math.max(0,it(t.w)),m:t.m?1:0,t:Math.max(0,it(t.t)),wt:Math.max(0,it(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function So(t={},e={}){const n=Math.max(1,Math.min(50,it(e.oversLimit??t.overs,20)||20)),r=vt(t.opponent,"Opponent");let i=vt(e.battingSide);const a=vt(e.tossWinner??t.tossWinner).toUpperCase(),s=vt(e.tossDecision??t.tossDecision).toUpperCase();i||(a==="RDM"&&(s==="BOWL"||s==="BOWLING")||(a==="OPPONENT"||a==="OPP")&&(s==="BAT"||s==="BATTING")?i="OPP":i="RDM");const o=he(i),l=_i(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=_i(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),d=it(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,p=it(e.target,d===2?o==="R"?c.r+1:l.r+1:0),u=vt(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),h=vt(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),m=vt(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),b={R:[],O:[]},g={R:[],O:[]};u&&b[o].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"}),h&&h.toLowerCase()!==u.toLowerCase()&&b[o].push({n:h,r:0,b:0,f4:0,f6:0,out:"not out"});const S=dr(o);return m&&g[S].push({n:m,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:p,tw:a==="OPPONENT"?"OPP":a==="RDM"||a==="OPP"?a:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:u,nstr:h,bwl:m,s:{R:l,O:c},pt:{r:0,b:0,b1:u,b2:h},co:[],cor:0,cow:0,rb:[],bt:b,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:vt(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function ur(t={}){var r,i,a,s,o,l,c,d,p,u,h,m,b,g,S,w,k,$,A,_,q,C;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(Fc);if(!n)return null;try{const T=JSON.parse(n[1]);if(!T||typeof T!="object")return null;const D=So(t,{innings:T.inn,battingSide:T.bat,oversLimit:T.ov??t.overs,target:T.tgt,tossWinner:T.tw,tossDecision:T.td,striker:T.str,nonStriker:T.nstr,bowler:T.bwl,lastEvent:T.ev}),z=((r=T.s)==null?void 0:r.R)||{},M=((i=T.s)==null?void 0:i.O)||{};return D.s={R:{r:it(z.r,D.s.R.r),w:it(z.w,D.s.R.w),b:it(z.b,D.s.R.b),x:{wd:it((a=z.x)==null?void 0:a.wd),nb:it((s=z.x)==null?void 0:s.nb),b:it((o=z.x)==null?void 0:o.b),lb:it((l=z.x)==null?void 0:l.lb),p:it((c=z.x)==null?void 0:c.p)}},O:{r:it(M.r,D.s.O.r),w:it(M.w,D.s.O.w),b:it(M.b,D.s.O.b),x:{wd:it((d=M.x)==null?void 0:d.wd),nb:it((p=M.x)==null?void 0:p.nb),b:it((u=M.x)==null?void 0:u.b),lb:it((h=M.x)==null?void 0:h.lb),p:it((m=M.x)==null?void 0:m.p)}}},D.pt={r:it((b=T.pt)==null?void 0:b.r),b:it((g=T.pt)==null?void 0:g.b),b1:vt((S=T.pt)==null?void 0:S.b1,D.str),b2:vt((w=T.pt)==null?void 0:w.b2,D.nstr)},D.co=Array.isArray(T.co)?T.co.map(String).slice(-14):[],D.cor=it(T.cor),D.cow=it(T.cow),D.rb=Array.isArray(T.rb)?T.rb.map(String).slice(-30):[],D.bt={R:Array.isArray((k=T.bt)==null?void 0:k.R)?T.bt.R.map(Ti).filter(Boolean).slice(0,12):D.bt.R,O:Array.isArray(($=T.bt)==null?void 0:$.O)?T.bt.O.map(Ti).filter(Boolean).slice(0,12):D.bt.O},D.bw={R:Array.isArray((A=T.bw)==null?void 0:A.R)?T.bw.R.map(Ri).filter(Boolean).slice(0,10):D.bw.R,O:Array.isArray((_=T.bw)==null?void 0:_.O)?T.bw.O.map(Ri).filter(Boolean).slice(0,10):D.bw.O},D.fw={R:Array.isArray((q=T.fw)==null?void 0:q.R)?T.fw.R.map(String).slice(0,10):[],O:Array.isArray((C=T.fw)==null?void 0:C.O)?T.fw.O.map(String).slice(0,10):[]},D.ph=Array.isArray(T.ph)?T.ph.map(S0).filter(Boolean).slice(0,20):[],D.oh=Array.isArray(T.oh)?T.oh.map(w0).filter(Boolean).slice(0,100):[],D.oc=T.oc?1:0,D.ts=it(T.ts,Date.now()),D}catch{return null}}function Oe(t,e,n){const r=vt(n);if(!r)return null;const i=t.bt[e];let a=i.find(s=>s.n.toLowerCase()===r.toLowerCase());return a?a.out==="retired hurt"&&(a.out="not out"):(a={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},i.length<12&&i.push(a)),a}function Ps(t,e,n){const r=vt(n);if(!r)return null;const i=t.bw[e];let a=i.find(s=>s.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,b:0,m:0,r:0,w:0},i.length<10&&i.push(a)),a}function k0(t){const e=nn(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function La(t,e,n,r="RENAME"){var c,d;const i=vt(n);if(!i)return nn(t);const a=nn(t),s=he(a.bat),o=dr(s),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const p=l==="STR"?a.str:a.nstr;if(r==="RENAME"&&p){const u=a.bt[s].find(h=>h.n.toLowerCase()===p.toLowerCase());u&&(u.n=i),(c=a.pt)!=null&&c.b1&&a.pt.b1.toLowerCase()===p.toLowerCase()&&(a.pt.b1=i),(d=a.pt)!=null&&d.b2&&a.pt.b2.toLowerCase()===p.toLowerCase()&&(a.pt.b2=i),(a.ph||[]).forEach(h=>{h.k===s&&h.b1.toLowerCase()===p.toLowerCase()&&(h.b1=i),h.k===s&&h.b2.toLowerCase()===p.toLowerCase()&&(h.b2=i)})}l==="STR"?a.str=i:a.nstr=i,Oe(a,s,i),r!=="RENAME"&&(l==="STR"?a.pt.b1=i:a.pt.b2=i)}else if(l==="BWL"){const p=a.bwl;if(r==="RENAME"&&p){const u=a.bw[o].find(h=>h.n.toLowerCase()===p.toLowerCase());u&&(u.n=i),(a.oh||[]).forEach(h=>{h.k===s&&h.b.toLowerCase()===p.toLowerCase()&&(h.b=i)})}a.bwl=i,Ps(a,o,i),a.oc=0}return a.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${i}`,a.ts=Date.now(),a}function $0(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const i=nn(t),a=he(i.bat),s=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?i.str:i.nstr;if(o){const c=i.bt[a].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=vt(r,"retired hurt"))}const l=vt(n);return l&&Oe(i,a,l),s==="STR"?(i.str=l,i.pt.b1=l||i.pt.b1):(i.nstr=l,i.pt.b2=l||i.pt.b2),i.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,i.ts=Date.now(),i}function A0(t,e,n){const r=Math.max(0,it(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Sr(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:i=!1,dismissal:a="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:p="",commentary:u=""}={}){const h=nn(t),m=he(h.bat),b=dr(m);d&&(h.str=vt(d)),p&&(h.nstr=vt(p)),c&&(h.bwl=vt(c));const g=h.s[m],S=Oe(h,m,h.str),w=Oe(h,m,h.nstr),k=Ps(h,b,h.bwl),$=String(n||"NONE").toUpperCase(),A=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),_=$==="WD",q=$==="NB",C=$==="B",T=$==="LB",D=$==="PEN",z=!_&&!q&&!D;let M=A,I=0,Q=0,L=0,F=0;if(D){const Z=Math.max(1,A||5);M=Z,g.x.p=it(g.x.p)+Z}else if(_)F=1+A,M=F,L=F,g.x.wd+=F;else if(q)F=1,M=1+A,I=r?0:A,Q=1,L=1+(r?0:A),g.x.nb+=1,r&&A>0&&(g.x.b+=A);else if(C){const Z=Math.max(1,A);M=Z,Q=1,g.x.b+=Z}else if(T){const Z=Math.max(1,A);M=Z,Q=1,g.x.lb+=Z}else M=A,I=A,Q=1,L=A;g.r+=M,z&&(g.b+=1),h.pt.r+=M,z&&(h.pt.b+=1),h.pt.b1||(h.pt.b1=h.str),h.pt.b2||(h.pt.b2=h.nstr),S&&(S.r+=I,S.b+=Q,I===4&&(S.f4+=1),I===6&&(S.f6+=1)),k&&(k.r+=L,z&&(k.b+=1));const V=C||T?Math.max(1,A):D?Math.max(1,A||5):A,ot=A0(V,$,i);h.co.push(ot),h.cor=it(h.cor)+M,i&&(h.cow=it(h.cow)+1),h.oc=0;const P=se(g.b),v=h.str||"Batter",H=h.nstr||"Batter 2",R=h.bwl||"Bowler",N=vt(s);let X=v;if(i){g.w=Math.min(10,g.w+1);const Z=vt(a,"b").toLowerCase(),et=/run\s*out/i.test(Z),dt=/retire/i.test(Z),G=et&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";X=G==="NSTR"?H:v;const B=G==="NSTR"?w:S;k&&!et&&!dt&&(k.w+=1),B&&(dt?B.out="retired out":et?B.out=N?`run out (${N})`:"run out":Z==="c&b"||/c\s*&\s*b/i.test(Z)?B.out=`c & b ${R}`:/caught|^c$/i.test(Z)?B.out=N?`c ${N} b ${R}`:`c sub b ${R}`:/lbw/i.test(Z)?B.out=`lbw b ${R}`:/stump|^st$/i.test(Z)?B.out=N?`st ${N} b ${R}`:`st b ${R}`:/hit/i.test(Z)?B.out=`hit wicket b ${R}`:B.out=`b ${R}`),h.fw[m].push(`${g.r}-${g.w} (${X}, ${P} ov)`),h.ph=h.ph||[],h.ph.push({i:h.inn,k:m,w:g.w,b1:h.pt.b1||v,b2:h.pt.b2||H,r:h.pt.r,b:h.pt.b});const O=vt(l);if(G==="NSTR"?(h.nstr=O,O&&Oe(h,m,O)):(h.str=O,O&&Oe(h,m,O)),A%2===1&&h.str&&h.nstr){const Y=h.str;h.str=h.nstr,h.nstr=Y}h.pt={r:0,b:0,b1:h.str||"Batter 1",b2:h.nstr||"Batter 2"}}else if(A%2===1&&h.str&&h.nstr){const Z=h.str;h.str=h.nstr,h.nstr=Z}const rt=u?vt(u):i?`WICKET! ${X} out (${P} ov)`:D?`Penalty +${M} runs`:_?`Wide ball${A>0?` + ${A}`:""} (${F} extra${F>1?"s":""})`:q?`No ball + ${A} run${A===1?"":"s"}`:C?`${V} Bye${V>1?"s":""}`:T?`${V} Leg Bye${V>1?"s":""}`:A===6?`SIX! ${v} hits 6 off ${R}`:A===4?`FOUR! ${v} hits 4 off ${R}`:A===0?`Dot ball · ${R} to ${v}`:`${A} run${A===1?"":"s"} · ${v}`;if(h.rb.push(`${P}|${ot}|${v}|${R}|${rt.slice(0,60)}`),h.rb.length>30&&(h.rb=h.rb.slice(-30)),h.ev=`${P} · ${rt}`,z&&g.b>0&&g.b%6===0){const Z=Math.floor(g.b/6),et=h.co.slice(),dt=et.length>=6&&it(h.cor)===0;if(dt&&k&&(k.m+=1),h.oh=h.oh||[],h.oh.push({i:h.inn,k:m,o:Z,b:R,r:it(h.cor),w:it(h.cow),m:dt?1:0,t:g.r,wt:g.w,c:et.slice(0,14)}),h.str&&h.nstr){const G=h.str;h.str=h.nstr,h.nstr=G}h.co=[],h.cor=0,h.cow=0,h.oc=1}return h.ts=Date.now(),h}function P0(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const i=nn(t),a=he(i.bat),s=i.s[a];(i.pt.r>0||i.pt.b>0)&&(i.str||i.nstr)&&(i.ph=i.ph||[],i.ph.push({i:i.inn,k:a,w:s.w+1,b1:i.pt.b1||i.str||"Batter 1",b2:i.pt.b2||i.nstr||"Batter 2",r:i.pt.r,b:i.pt.b})),i.co.length>0&&(i.oh=i.oh||[],i.oh.push({i:i.inn,k:a,o:Math.floor(s.b/6)+1,b:i.bwl||"Bowler",r:it(i.cor),w:it(i.cow),m:0,t:s.r,wt:s.w,c:i.co.slice(0,14)}));const o=dr(a),l=s.r;return i.inn=2,i.bat=o==="R"?"RDM":"OPP",i.tgt=l+1,i.co=[],i.cor=0,i.cow=0,i.oc=0,i.str=vt(e),i.nstr=vt(n),i.bwl=vt(r),i.pt={r:0,b:0,b1:i.str,b2:i.nstr},i.str&&Oe(i,o,i.str),i.nstr&&Oe(i,o,i.nstr),i.bwl&&Ps(i,a,i.bwl),i.ev=`2nd Innings started · Target ${i.tgt}`,i.ts=Date.now(),i}function wo(t){return it(t==null?void 0:t.wd)+it(t==null?void 0:t.nb)+it(t==null?void 0:t.b)+it(t==null?void 0:t.lb)+it(t==null?void 0:t.p)}function x0(t,e="Opponent"){const n=[],r=(i,a)=>{const s=t.bt[i]||[],o=t.s[i];if(!(s.length>0||o.r>0||o.b>0))return;const c=he(t.bat),d=s.map(h=>{const m=h.b>0?(h.r/h.b*100).toFixed(1):"0.0",b=c===i&&t.str&&h.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${h.n}${b} — ${h.r} (${h.b}b, ${h.f4}×4, ${h.f6}×6, SR ${m}) [${h.out}]`}),p=wo(o.x),u=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${p} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${u})`),n.push(`[${a} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function C0(t,e="Opponent"){const n=[],r=(i,a)=>{const s=t.bw[i]||[];if(!s.length)return;const o=s.map(l=>{const c=se(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${a} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function M0(t,e="Opponent"){var r,i;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(i=t.fw.O)!=null&&i.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function E0(t){var a,s,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=nn(t);let i=JSON.stringify(r);for(;n.length+i.length+18>3820&&r.rb.length>6;)r.rb.shift(),i=JSON.stringify(r);if(n.length+i.length+18>3820&&((a=r.oh)==null?void 0:a.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);i=JSON.stringify(r)}return n.length+i.length+18>3850&&(r.rb=r.rb.slice(-4),i=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${i}]]`.slice(0,3980)}function Na(t={},e,{complete:n=!1,result:r="",margin:i="",potm:a=""}={}){const s=vt(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=wo(o.x),d=wo(l.x),p={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:se(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:se(l.b),oppWickets:l.w,oppExtras:d,batting:x0(e,s),bowling:C0(e,s),fow:M0(e,s),partnerships:E0(e),updatedMs:Date.now()};if(e.tw&&(p.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(p.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let u=vt(r),h=vt(i);u||(o.r>l.r?(u="RDM WON",h||(h=he(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(u="RDM LOST",h||(h=he(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):u="TIE"),p.result=u,h&&(p.margin=h),a!==void 0&&(p.potm=vt(a))}return p}function $n(t={}){var Z,et,dt,G,B,O;const e=vt(t.opponent,"Opponent"),n=ur(t),r=Math.max(1,it((n==null?void 0:n.ov)??t.overs,20)||20),i=r*6,a=vo(t.ourScore,t.ourWickets),s=vo(t.oppScore,t.oppWickets),o=n?n.s.R:{r:a.runs,w:a.wickets,b:yo(t.ourOvers),x:{wd:it(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:yo(t.oppOvers),x:{wd:it(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?he(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,p=c==="R"?l:o,u=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),h=(n==null?void 0:n.tgt)||(u===2&&p.r>0?p.r+1:0),m=c==="R"?"RDM":e,b=c==="R"?e:"RDM",g=d.b>0?d.r/(d.b/6):0,S=Math.max(0,i-d.b),w=Math.max(0,10-d.w);let k=0,$=0,A="",_="",q="neutral",C=50,T=d.b>0?Math.round(g*r):r*8;T=Math.max(d.r,T);const D=i>0?d.b/i:0,z=D<=.3?"Powerplay":D<=.75?"Middle Overs":"Death Overs";if(u===2&&h>0)if(k=Math.max(0,h-d.r),$=S>0?k/(S/6):k>0?99.99:0,k===0)A=`${m} reached the target of ${h}!`,_=`${m} Winning Target Achieved`,q=c==="R"?"win":"loss",C=c==="R"?98:2;else if(S===0||w===0)A=`${b} defend ${h-1} · Short by ${k} run${k===1?"":"s"}`,_=`${b} Ahead at Close`,q=c==="R"?"loss":"win",C=c==="R"?5:95;else{A=`${m} need ${k} run${k===1?"":"s"} from ${S} ball${S===1?"":"s"} · RRR ${$.toFixed(2)}`;const Y=(g||$)-$,nt=(w-5)*4.5,ct=Math.max(6,Math.min(94,Math.round(50+Y*9+nt)));C=c==="R"?ct:100-ct,$<=6.5&&w>=5?(_=`${m} in Control · Easy Chase`,q=c==="R"?"win":"loss"):Y>=.75&&w>=4?(_=`${m} Ahead of Required Rate`,q=c==="R"?"win":"loss"):$>12||w<=2?(_=`${b} on Top · Steep Ask (${$.toFixed(2)} RPO)`,q=c==="R"?"loss":"win"):(_=`Tight Finish · ${$.toFixed(2)} RPO Required`,q="neutral")}else{A=`${m} ${d.r}/${d.w} (${se(d.b)} / ${r} ov) · Proj ${T}`;const nt=(g||0)-7.5,ct=Math.max(15,Math.min(85,Math.round(50+nt*5+(w-6)*3)));C=c==="R"?ct:100-ct,g>=9&&w>=5?(_=`${z} Acceleration · Projected ${T}`,q=c==="R"?"win":"loss"):d.w>=5&&D<.6?(_=`Rebuilding Under Pressure · ${w} wkts left`,q=c==="R"?"loss":"win"):(_=`${z} · Current Rate ${g.toFixed(2)} RPO`,q="neutral")}const M=((n==null?void 0:n.rb)||[]).map(Y=>{const nt=String(Y).split("|");return{over:nt[0]||"",code:nt[1]||"",batter:nt[2]||"",bowler:nt[3]||"",text:nt[4]||""}}),I=Y=>{const ct=String(Y||"").toLowerCase().match(/(\d+)/);return ct?Number(ct[1]):0},Q=M.slice(-6),L=M.slice(-12),F=Q.reduce((Y,nt)=>Y+I(nt.code),0),V=L.reduce((Y,nt)=>Y+I(nt.code),0),ot=Q.filter(Y=>Y.code.startsWith("W")).length,P=((et=(Z=n==null?void 0:n.bt)==null?void 0:Z[c])==null?void 0:et.find(Y=>Y.n.toLowerCase()===(n.str||"").toLowerCase()))||null,v=((G=(dt=n==null?void 0:n.bt)==null?void 0:dt[c])==null?void 0:G.find(Y=>Y.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,H=dr(c),R=((O=(B=n==null?void 0:n.bw)==null?void 0:B[H])==null?void 0:O.find(Y=>Y.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,N=(n==null?void 0:n.oh)||[],X=N.length?N[N.length-1]:null,rt=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:i,innings:u,batKey:c,battingTeam:m,bowlingTeam:b,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${se(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${se(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:$,rrrText:$>0?$.toFixed(2):"—",target:h,runsNeeded:k,ballsRemaining:S,wicketsInHand:w,projectedScore:T,phase:z,equation:A,verdict:_,tone:q,rdmMomentumPct:C,oppMomentumPct:100-C,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:rt,lastCompletedOver:X,overHistory:N,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:M,last6Runs:F,last6Wkts:ot,last12Runs:V,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:P,nonStrikerRow:v,bowlerRow:R,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function _0(t,e="Opponent"){var F;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,i=(t==null?void 0:t.batKey)||"R",a=i==="R"?t.rSide:t.oSide,s=n.map(V=>({...V}));r&&((F=r.co)!=null&&F.length)&&s.push({i:r.inn,k:i,o:Math.floor(a.b/6)+1,b:r.bwl||"Bowler",r:it(r.cor),w:it(r.cow),m:0,t:a.r,wt:a.w,c:r.co});const o=s.filter(V=>V.k==="R").sort((V,ot)=>V.o-ot.o),l=s.filter(V=>V.k==="O").sort((V,ot)=>V.o-ot.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?i==="O"?l:o:o.length?o:l,d=c===o?"RDM":e,p=Math.max(12,...c.map(V=>V.r)),u=520,h=158,m=28,b=24,g=16,S=u-m-12,w=h-b-g,k=Math.max(12,Math.min(34,S/Math.max(1,c.length))),$=Math.max(3,Math.min(8,k*.22)),A=Math.max(8,k-$),_=c.map((V,ot)=>{const P=m+ot*k+$*.5,v=Math.max(2,V.r/p*w),H=g+w-v,R=V.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",N=V.w>0?`<circle cx="${(P+A/2).toFixed(1)}" cy="${Math.max(7,H-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(P+A/2).toFixed(1)}" y="${Math.max(10,H-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${V.w}</text>`:"";return`
      <rect x="${P.toFixed(1)}" y="${H.toFixed(1)}" width="${A.toFixed(1)}" height="${v.toFixed(1)}" rx="3" fill="${R}" opacity="0.9"></rect>
      <text x="${(P+A/2).toFixed(1)}" y="${(g+w+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${V.o}</text>
      ${N}
    `}).join(""),q=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${u} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${m}" y1="${g}" x2="${m}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${g+w}" x2="${u-8}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${p}</text>
        <text x="${m-4}" y="${g+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(p/2)}</text>
        <text x="${m-4}" y="${g+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${_}
      </svg>
    </div>
  `,C=Math.max(1,...o.map(V=>V.o),...l.map(V=>V.o)),T=Math.max(20,...o.map(V=>V.t),...l.map(V=>V.t)),D=V=>{if(!V.length)return"";const ot=[[m,g+w]];return V.forEach(P=>{const v=m+P.o/C*(S-8),H=g+w-P.t/T*w;ot.push([v,H])}),ot.map(P=>`${P[0].toFixed(1)},${P[1].toFixed(1)}`).join(" ")},z=D(o),M=D(l),I=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${u} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${m}" y1="${g}" x2="${m}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${m}" y1="${g+w}" x2="${u-8}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${m-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${T}</text>
        <text x="${m-4}" y="${g+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(T/2)}</text>
        <text x="${m-4}" y="${g+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${z?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${z}"/>`:""}
        ${M?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${z?"5 3":""}" points="${M}"/>`:""}
      </svg>
    </div>
  `,L=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...s].reverse().map(V=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${V.k==="R"?"RDM":e} · Ov ${V.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${V.b||"Bowler"} · ${V.r}r, ${V.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(V.c||[]).map(ot=>`<span class="ballChip ${ot.startsWith("W")?"is-wicket":ot==="4"?"is-four":ot==="6"?"is-six":/wd|nb|b|lb|pen/i.test(ot)?"is-extra":""}">${ot}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${V.t}/${V.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${q}${I}${L}`}function T0(t={},e=null){const n=e||$n(t),r=vt(t.opponent,"Opponent"),i=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],a=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.r-d.r).slice(0,3);i.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.w-d.w||d.r-p.r).slice(0,3);i.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${se(d.b)})`).join(" · "))};return a(n.batters.R,"RDM"),s(n.bowlers.O,r),a(n.batters.O,r),s(n.bowlers.R,"RDM"),i.filter(Boolean).join(`
`)}const x={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:L0(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,biometricAvailable:!1,lastBackPressAt:0},ht=[];function xs(){return{screen:x.screen,publicTab:x.publicTab,matchesSubTab:x.matchesSubTab,detailPlayerId:x.detailPlayerId,morePage:x.morePage,adminTab:x.adminTab,playerAuthSelectedId:x.playerAuthSelectedId}}function R0(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function re(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&x.portalPlayerId?`#portal-${x.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function zr(t){let e=t.screen,n=t.publicTab||"home",r=t.morePage||"news";e==="public"&&n==="more"&&(n="xi"),e==="subpage"&&r==="xi"&&(e="public",n="xi"),x.screen=e,x.publicTab=n,x.matchesSubTab=t.matchesSubTab||"fixtures",x.detailPlayerId=t.detailPlayerId||null,x.morePage=r,x.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(x.playerAuthSelectedId=t.playerAuthSelectedId),x.drawerOpen=!1,tt(),window.scrollTo({top:0,behavior:"auto"})}function $t(t,{push:e=!0,replace:n=!1}={}){var s,o,l;if(t.publicTab==="more"&&(t={...t,publicTab:"xi"}),t.screen==="subpage"&&t.morePage==="xi"&&(t={screen:"public",publicTab:"xi"}),t.screen==="admin"&&(Dt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const c=t.portalPlayerId||x.portalPlayerId||Me();!c||!Je(c)?t={screen:"playerAuth",playerAuthSelectedId:c||x.playerAuthSelectedId||"RDM001"}:(x.portalMode="player",x.portalPlayerId=c)}t.screen,t.screen;const r={...xs(),...t},i=ht[ht.length-1],a=()=>({...r,screen:"public",publicTab:"home",detailPlayerId:null});if(!R0(i,r)){if(r.screen==="public")if((r.publicTab||"home")==="home"){const d=!!((s=window.history.state)!=null&&s.rdmPushed&&((o=window.history.state)==null?void 0:o.rdmIdx)===1);ht.length=0,ht.push(r);try{d?window.history.back():window.history.replaceState({rdmIdx:0,rdmPushed:!1},"",re(r))}catch{}}else{const d=ht.length===1&&(i==null?void 0:i.screen)==="public"&&((i==null?void 0:i.publicTab)||"home")==="home";ht.length=0,ht.push(a(),r);try{d&&!n&&e?window.history.pushState({rdmIdx:1,rdmPushed:!0},"",re(r)):window.history.replaceState({rdmIdx:1,rdmPushed:!!((l=window.history.state)!=null&&l.rdmPushed)},"",re(r))}catch{}}else if(r.screen==="admin"&&(i==null?void 0:i.screen)==="admin"){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",re(r))}catch{}}else if(n&&ht.length>0){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",re(r))}catch{}}else if(r.screen==="subpage"&&(i==null?void 0:i.screen)==="subpage"){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",re(r))}catch{}}else if(e||ht.length===0){ht.push(r),ht.length>4&&ht.splice(1,ht.length-4);try{window.history.pushState({rdmIdx:ht.length-1},"",re(r))}catch{}}}zr(r)}function be(t){x.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",x.drawerOpen),e.setAttribute("aria-hidden",x.drawerOpen?"false":"true")}else tt()}function Uc(){if(De())return cl(),!0;if(x.drawerOpen)return be(!1),!0;if(ht.length>1){ht.pop();const e=ht[ht.length-1];try{window.history.replaceState({rdmIdx:ht.length-1},"",re(e))}catch{}return zr(e),!0}const t=ht[0]||xs();if(t.screen!=="public"||(t.publicTab||"home")!=="home"){const e={...t,screen:"public",publicTab:"home",detailPlayerId:null};ht.length=0,ht.push(e);try{window.history.replaceState({rdmIdx:0},"",re(e))}catch{}return zr(e),!0}return!1}function L0(){try{const t=localStorage.getItem("rdm-app-theme")||"royal",e=Ao(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"royal"}}function N0(t){return Po(t).label}function Dn(t){var n;const e=Ao(t);x.theme=e,document.documentElement.setAttribute("data-theme",e),document.documentElement.classList.toggle("dark",!!((n=Po(e))!=null&&n.dark));try{localStorage.setItem("rdm-app-theme",e)}catch{}Wi(e),tt()}function Et(){return y.brandLogo||J.logoPath}function Kr(){return Zt(y.apkDownloadUrl)||J.apkDownloadUrl}function B0(){return Zt(y.apkReleasesUrl)||J.apkReleasesUrl}function Pr(){return String(y.nativeVersionName||y.appVersion||Mt.versionName||J.appVersion||"1.3.1").replace(/^v/i,"")}function rn(t){const e=sr(t,Et()),n=e===Et()||e===J.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function oe(t){return{home:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M3 10.6 12 3l9 7.6v8.9a2 2 0 0 1-2 2h-4.5v-6.2a1.5 1.5 0 0 0-1.5-1.5h-2a1.5 1.5 0 0 0-1.5 1.5v6.2H5a2 2 0 0 1-2-2v-8.9Z" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',squad:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0 1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z" fill="currentColor"/><circle cx="16.6" cy="9" r="2.6" fill="currentColor" fill-opacity="0.72"/><path d="M15.6 13.7a4.6 4.6 0 0 1 5.9 4.4v.9a1 1 0 0 1-1 1h-4.8a6.8 6.8 0 0 0-.1-6.3Z" fill="currentColor" fill-opacity="0.72"/></svg>',matches:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M3 9.5h18" stroke="currentColor" stroke-width="1.9"/><rect x="7" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><rect x="14.8" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><circle cx="9" cy="14" r="1.4" fill="currentColor"/><circle cx="15" cy="14" r="1.4" fill="currentColor"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><circle cx="8.5" cy="9.2" r="1.8" fill="currentColor"/><path d="M4.5 18.5 9.8 13a1.2 1.2 0 0 1 1.7 0l2.2 2.2 1.9-1.9a1.2 1.2 0 0 1 1.7 0l2.8 3.2v1.3a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2v-.3Z" fill="currentColor"/></svg>',xi:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="4" width="16" height="17" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><rect x="8.5" y="2.2" width="7" height="3.6" rx="1.2" fill="currentColor"/><path d="m8.2 13 2.6 2.6 5.2-5.4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'}[t]||""}function rr(t){return{home:oe("home"),squad:oe("squad"),matches:oe("matches"),gallery:oe("gallery"),xi:oe("xi"),records:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3.5" y="12" width="4.2" height="8.5" rx="1.4" fill="currentColor" fill-opacity="0.78"/><rect x="9.9" y="5" width="4.2" height="15.5" rx="1.4" fill="currentColor"/><rect x="16.3" y="9" width="4.2" height="11.5" rx="1.4" fill="currentColor" fill-opacity="0.88"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M8.4 13.7 7 21.2a.8.8 0 0 0 1.2.8L12 19.7l3.8 2.3a.8.8 0 0 0 1.2-.8l-1.4-7.5a7.2 7.2 0 0 1-7.2 0Z" fill="currentColor" fill-opacity="0.72"/><circle cx="12" cy="9" r="2.3" fill="rgba(255,255,255,0.42)"/></svg>',honours:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M7 3h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-3.3 3.94A5.5 5.5 0 0 1 13 15.9V18h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a5.5 5.5 0 0 1-4.7-3.96A4 4 0 0 1 3 8V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1a2 2 0 0 0 1.4 1.9A5.6 5.6 0 0 1 7 7Zm10 0a5.6 5.6 0 0 1 .6 2.9A2 2 0 0 0 19 8V7h-2Z" fill="currentColor"/></svg>',news:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M4 21h15a2.5 2.5 0 0 0 2.5-2.5V5.5A2 2 0 0 0 19.5 3.5H8A2 2 0 0 0 6 5.5v13a2.5 2.5 0 0 1-2.5 2.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8"/><rect x="9.5" y="7" width="8.5" height="3.2" rx="1" fill="currentColor"/><path d="M9.5 13h8.5M9.5 16.5h5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',updates:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 2.4 14.3 8.2 20 10.5l-5.7 2.3L12 18.6l-2.3-5.8L4 10.5l5.7-2.3L12 2.4Z" fill="currentColor"/><path d="M18.6 15.2 19.5 17.6 22 18.5l-2.5.9-.9 2.4-.9-2.4-2.5-.9 2.5-.9.9-2.4Z" fill="currentColor" fill-opacity="0.72"/></svg>',socials:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="8.8" cy="11.5" r="1.2" fill="currentColor"/><circle cx="12.2" cy="11.5" r="1.2" fill="currentColor"/><circle cx="15.6" cy="11.5" r="1.2" fill="currentColor"/></svg>',about:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.3" fill="currentColor"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 3a6 6 0 0 0-6 6v4l-2 2.5h16L18 13V9a6 6 0 0 0-6-6Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.6 18.8a2.5 2.5 0 0 0 4.8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',download:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="6" y="2.5" width="12" height="19" rx="2.8" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M12 7v6.5m0 0-2.6-2.5m2.6 2.5 2.6-2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="17.8" r="1.2" fill="currentColor"/></svg>',calc:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="2.5" width="16" height="19" rx="3" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><rect x="7.5" y="5.8" width="9" height="3.2" rx="1" fill="currentColor"/><circle cx="9" cy="13" r="1.15" fill="currentColor"/><circle cx="12" cy="13" r="1.15" fill="currentColor"/><circle cx="15" cy="13" r="1.15" fill="currentColor"/><circle cx="9" cy="17" r="1.15" fill="currentColor"/><circle cx="12" cy="17" r="1.15" fill="currentColor"/><circle cx="15" cy="17" r="1.15" fill="currentColor"/></svg>',poster:oe("gallery"),challenge:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M13 2 3.5 13.5h7L9.8 22l10.7-12h-7L13 2Z" fill="currentColor"/></svg>'}[t]||""}function _e({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const i=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing XI"]],a=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${kl()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,l='<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>',c='<button type="button" class="topThemeBtn" id="btnOpenSpotlight" aria-label="Search RDM"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>',d=r?`${o}${c}${r}`:`${o}${l}${c}`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${a}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${f(Et())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <span class="topBrandText">${f(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${i.map(([p,u])=>`
              <button type="button" class="topNavLink ${x.screen==="public"&&x.publicTab===p?"active":""}" data-public-tab="${p}">${u}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${d?`<div class="topBarActions">${d}</div>`:""}
      </div>
    </header>
  `}function D0(){const t=[["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],e=nl(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${f(E(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Dt()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${x.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${x.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${f(Et())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${t.map(([i,a])=>`
            <button type="button" class="drawerNavBtn ${x.screen==="subpage"&&x.morePage===i?"active":""}" data-open-subpage="${i}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${rr(i)}</span>
                <span>${a}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
          ${ep()}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${f(N0(x.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Yr(){const t=nl();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${f(Et())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
          <div>
            <strong>${f(E(J.orgName))}</strong>
            <span>${f(J.location)} · Est. ${f(J.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${f(J.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function qc(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${f(Et())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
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
  `}function I0(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing XI"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${x.screen==="public"&&x.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${x.screen==="public"&&x.publicTab===e?"page":"false"}">
            <span class="navIconPill">${oe(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function Wc(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(E).join(" · "),i=[n.result,n.margin].filter(Boolean).map(E).join(" · ")||E(n.note||"Completed Match"),a=n.potm?Dc(n.potm,y.players):null,s=E(a?a.name:n.potm||""),o=nr((a==null?void 0:a.image)||"",Et()),l=n.potm?`
    <div class="spotlightPotmRow${a?" is-clickable":""}"${a?` role="button" tabindex="0" data-open-player="${f(a.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        ${er(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${$s("Player of the Match")}
        <strong>${f(s)}</strong>
        ${a!=null&&a.role?`<small>${f(E(a.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${f(t.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${f(E(n.opponent||"Opponent"))}</h3>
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
            <span>${f(E(n.opponent||"Opponent"))}</span>
            <strong class="num">${f(n.oppScore||"—")}${n.oppOvers?` (${f(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${f(i)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function O0(){const t=Bc(y.matches),n=ua(y.players,y.stats,y.matches,y.achievements).bestPlayer;let r="";if(n){const i=nr(n.p.image,Et()),a=n.potmCount>0?er(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?$s(`${n.potmCount}× Player of the Match`):"",o=ie[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${f(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${i.isCrest?"is-crest":"is-photo"}" src="${f(i.src)}" alt="${f(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${a}
          </div>
          <div class="mvpIdentity">
            <small class="num">${f(n.p.id)} · ${f(o)} · ${f(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${f(E(n.p.name))}</h3>
            <b>${f(E(n.p.role))}</b>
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
      </div>
      <div id="homePerformanceHighlights" class="homeHighlightsGrid">
        ${Wc(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function F0(){const t=y.matches.find(u=>Qt(u)==="LIVE"),e=t||y.matches.find(u=>Qt(u)==="UPCOMING"),n=y.matches.find(u=>Qt(u)==="COMPLETED"),r=t||e||n,i=y.updates.find(u=>u.pinned)||y.updates[0],a=y.news.find(u=>u.pinned)||y.news[0],s=i||a,o=y.players.find(u=>u.id==="RDM001")||y.players[0],l=y.players.find(u=>u.id==="RDM003"),c=y.players.find(u=>u.id==="RDM006"),d=[o,l,c].filter(Boolean),p=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${f(r.date||"Scheduled")}${r.time?" · "+f(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${f(E(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${f(E(r.venueName||r.venue||J.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${y.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${f(E(J.motto))}</div>
      <div class="heroTicketBottom">
        <span>${f(J.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${y.loadError?`<div class="infoBanner"><span>${f(y.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${f(J.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${f(Et())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${f(J.founded)}</span>
              <h1 class="heroDisplayTitle">${f(E(J.orgName))}</h1>
              <p>${f(J.locationLabel)} · Limited Overs &amp; T20</p>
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
          <span class="kpiIconBox" aria-hidden="true">${oe("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${rr("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${oe("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${y.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${oe("gallery")}</span>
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
          ${e||n?Hc(e||n):'<p class="sectionSub" style="margin-top:4px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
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
              <h2 class="sectionTitle">${s?f(E(s.title||"Team Update")):"Team Announcements"}</h2>
            </div>
          </div>
          ${s?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(E(s.text||""))}</p>
            ${s.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${f(s.date)}</p>`:""}
          `:'<p class="sectionSub" style="margin-top:4px;">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        <div class="apkCardBottomAction">
          ${i!=null&&i.url&&Zt(i.url)?`<button type="button" class="btnSecondary btnSm" data-ext-url="${f(Zt(i.url))}">Open Link</button>`:""}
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
        ${d.map(u=>{const h=rn(u.image),m=ie[u.id]||u.id;return`
            <button type="button" class="leaderCard" data-open-player="${f(u.id)}">
              <div class="leaderCardTop">
                <img class="${h.cls}" src="${f(h.src)}" alt="${f(u.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
                <span class="metaCode">${f(u.jersey?"#"+u.jersey:m)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${f(E(u.role))}</div>
                <div class="leaderCardTitle">${f(E(u.name))}</div>
                ${u.detail?`<div class="leaderCardSub">${f(E(u.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
      <div class="apkCardBottomAction">
        <button type="button" class="btnGhost btnSm" data-public-tab="squad">Full Squad ›</button>
      </div>
    </section>

    ${O0()}
    ${U0()}
  `}function U0(){var t,e,n,r;try{const i=Array.isArray(y.players)?y.players:[],a=Array.isArray(y.matches)?y.matches:[],s=Array.isArray(y.honours)?y.honours:[],o=ua(i,y.stats||[],a,y.achievements||[]),l=Array.isArray(o==null?void 0:o.ranked)?o.ranked:[],c=ks(a)||{},d={BATSMAN:0,ALLROUNDER:0,BOWLER:0,LEADERS:0};i.forEach(R=>{const N=String((R==null?void 0:R.role)||"").toUpperCase();(N.includes("CAPTAIN")||N.includes("KEEPER")||N.includes("WK"))&&d.LEADERS++,N.includes("ALL-ROUNDER")||N.includes("ALL ROUNDER")?d.ALLROUNDER++:N.includes("BOWLER")?d.BOWLER++:(N.includes("BATSMAN")||N.includes("BATTER"))&&d.BATSMAN++});const p=Math.max(1,i.length||17),u=Number(c.played||0),h=Number(c.wins||0),m=Number(c.losses||0),b=typeof c.winPctNum=="number"&&Number.isFinite(c.winPctNum)?c.winPctNum:0,g=u>0&&typeof c.winPctText=="string"&&c.winPctText!=="—"?c.winPctText:"—",S=Array.isArray(c.recentForm)?c.recentForm.slice(0,5):[],w=2*Math.PI*30,k=u>0?Math.max(0,Math.min(1,b/100)):.72,$=w*(1-k),A=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.runs)||0)},_=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.highScore)||0)},q=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.wickets)||0)},C=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.matches)||0)},T=R=>Number((R==null?void 0:R.mvpPoints)||0),D=[...l].sort((R,N)=>A(N)-A(R)||_(N)-_(R)||T(N)-T(R)),z=[...l].sort((R,N)=>q(N)-q(R)||C(N)-C(R)||T(N)-T(R)),M=D[0]||null,I=z.find(R=>{var N,X;return((N=R==null?void 0:R.p)==null?void 0:N.id)!==((X=M==null?void 0:M.p)==null?void 0:X.id)&&q(R)>0})||z[0]||null,Q=(o==null?void 0:o.bestPlayer)||l[0]||null,L=l.reduce((R,N)=>R+A(N),0),F=l.reduce((R,N)=>R+q(N),0),V=[{year:"2024",title:"MPL Champions",img:"assets/trophy-2024.png"},{year:"2025",title:"Defending Winners",img:"assets/trophy-2025.png"},{year:"2026",title:"Season Honours",img:"assets/trophy-2026.png"}];s.slice(0,3).forEach((R,N)=>{!V[N]||!R||(R.year&&(V[N].year=String(R.year)),R.title&&(V[N].title=String(R.title)))});const ot=(R,N,X,rt,Z,et)=>{if(!(Z!=null&&Z.p))return"";const dt=rn(Z.p.image);return`
        <button type="button" class="apkSpotCard ${et}" data-open-player="${f(Z.p.id)}">
          <div class="apkSpotTop">
            <span class="apkSpotLabel">${f(R)}</span>
            <span class="apkSpotCode num">${f(Z.p.id||"")}</span>
          </div>
          <div class="apkSpotRow">
            <img class="apkSpotAvatar ${dt.cls}" src="${f(dt.src)}" alt="${f(Z.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <div class="apkSpotMeta">
              <strong>${f(E(Z.p.name))}</strong>
              <span>${f(rt)}</span>
            </div>
            <div class="apkSpotStat">
              <b class="num">${f(N)}</b>
              <small>${f(X)}</small>
            </div>
          </div>
        </button>
      `},P=M?`${E(((t=M.p)==null?void 0:t.role)||"Batter")}${_(M)>0?` · HS ${_(M)}`:""}`:"Batter",v=I?`${E(((e=I.p)==null?void 0:e.role)||"Bowler")}${(n=I.s)!=null&&n.bestBowling?` · Best ${I.s.bestBowling}`:""}`:"Bowler",H=Q?`${E(((r=Q.p)==null?void 0:r.role)||"All-Rounder")}${Q.potmCount>0?` · ${Q.potmCount}× POTM`:""}`:"Core Impact";return`
      <section class="apkProSection" aria-label="Quick Matchday Access">
        <div class="apkQuickGrid">
          <button type="button" class="apkQuickTile" data-public-tab="matches">
            <span class="apkQuickIcon" aria-hidden="true">${oe("matches")}</span>
            <span class="apkQuickKicker">Center</span>
            <strong>Matches</strong>
            <small class="num">${a.length} Logged</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="xi">
            <span class="apkQuickIcon" aria-hidden="true">${oe("xi")}</span>
            <span class="apkQuickKicker">Lineup</span>
            <strong>Playing XI</strong>
            <small>Matchday Squad</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="records">
            <span class="apkQuickIcon" aria-hidden="true">${rr("records")}</span>
            <span class="apkQuickKicker">Archive</span>
            <strong>Records</strong>
            <small>Career Stats</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="honours">
            <span class="apkQuickIcon" aria-hidden="true">${rr("honours")}</span>
            <span class="apkQuickKicker">Legacy</span>
            <strong>Honours</strong>
            <small class="num">${Math.max(3,s.length)} Trophies</small>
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
                  stroke-dasharray="${w.toFixed(1)}" stroke-dashoffset="${$.toFixed(1)}" transform="rotate(-90 37 37)"/>
              </svg>
              <div class="apkRingCenter">
                <strong class="num">${f(g)}</strong>
                <span>Win Rate</span>
              </div>
            </div>
            <div class="apkIntelNums">
              <div><span>Runs</span><strong class="num">${L>0?L:"—"}</strong></div>
              <div><span>Wickets</span><strong class="num">${F>0?F:"—"}</strong></div>
              <div><span>Played</span><strong class="num">${u>0?u:a.length}</strong></div>
              <div><span>Record</span><strong class="num">${u>0?`${h}W-${m}L`:"Ready"}</strong></div>
            </div>
          </div>
          <div class="apkFormStrip">
            <span class="apkFormLbl">Recent Form</span>
            <div class="apkFormChips">
              ${S.length?S.map(R=>`<span class="apkFormChip is-${f(R.code)}" title="${f(R.opponent||"Match")}">${f(R.code)}</span>`).join(""):'<span class="apkFormMuted">Updates after match results</span>'}
            </div>
          </div>
        </article>

        <article class="apkRolesCard">
          <div class="apkRoleHead">
            <strong>Squad Composition</strong>
            <span class="num">${i.length} Players</span>
          </div>
          <div class="apkRoleBar" aria-hidden="true">
            <span class="is-bat" style="width:${Math.max(10,d.BATSMAN/p*100).toFixed(1)}%"></span>
            <span class="is-all" style="width:${Math.max(10,d.ALLROUNDER/p*100).toFixed(1)}%"></span>
            <span class="is-lead" style="width:${Math.max(10,d.LEADERS/p*100).toFixed(1)}%"></span>
          </div>
          <div class="apkRoleBtns">
            <button type="button" class="apkRoleBtn" data-apk-role="BATSMAN"><i class="is-bat"></i><span>Batters</span><strong class="num">${d.BATSMAN}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="ALLROUNDER"><i class="is-all"></i><span>All-Round</span><strong class="num">${d.ALLROUNDER}</strong></button>
            <button type="button" class="apkRoleBtn" data-apk-role="LEADERS"><i class="is-lead"></i><span>Leaders</span><strong class="num">${d.LEADERS}</strong></button>
          </div>
        </article>

        <div class="apkSpotStack">
          ${(()=>{var Z,et,dt,G,B,O;const R=A(M)>0,N=q(I)>0,X=T(Q)>0;if(!R&&!N&&!X)return ot("Team Captain · Lead",`${i.length}`,"Squad",P,M,"is-bat");const rt=[];return rt.push(ot("Batting Leader",R?String(A(M)):"—","Runs",P,M,"is-bat")),(N||((Z=I==null?void 0:I.p)==null?void 0:Z.id)!==((et=M==null?void 0:M.p)==null?void 0:et.id))&&rt.push(ot("Bowling Leader",N?String(q(I)):"—","Wkts",v,I,"is-bowl")),Q&&((dt=Q.p)==null?void 0:dt.id)!==((G=M==null?void 0:M.p)==null?void 0:G.id)&&((B=Q.p)==null?void 0:B.id)!==((O=I==null?void 0:I.p)==null?void 0:O.id)&&X&&rt.push(ot("Core Impact",String(T(Q)),"MVP",H,Q,"is-mvp")),rt.join("")})()}
        </div>
        <div class="apkCardBottomAction">
          <button type="button" class="btnGhost btnSm" data-open-subpage="records">Records ›</button>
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
              ${V.map((R,N)=>`
                <button type="button" class="apkTrophyCard ${N===1?"is-featured":""}" data-open-subpage="honours">
                  <span class="apkTrophyYear num">${f(R.year)}</span>
                  <div class="apkTrophyStage">
                    <img src="${f(R.img)}" alt="${f(R.year+" "+R.title)}" loading="lazy" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
                  </div>
                  <strong class="apkTrophyLabel">${f(E(R.title))}</strong>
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
    `}catch(i){return console.warn("renderApkProShowcaseSections skipped:",i),""}}function Xr(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${f(e)}</span>`}function Hc(t){var h,m,b,g,S,w;const e=Qt(t),n=e==="LIVE",r=E(t.matchStatus||t.status||"Match"),i=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(E).join(" · "),a=t.potm?Dc(t.potm,y.players):null,s=E(a?a.name:t.potm||""),o=a?nr(a.image,Et()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?$n(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),d=!!(Dt()&&t._docId&&(n||e==="UPCOMING")),p=!!(t._docId&&(e==="COMPLETED"||!n&&(t.ourScore||t.oppScore))),u=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${f(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${f(l.crrText)}${l.target>0?` · RRR ${f(l.rrrText)}`:` · ${f(l.phase)}`} · ${f(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${f(((h=l.live)==null?void 0:h.str)||((m=l.strikerRow)==null?void 0:m.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${f(((b=l.live)==null?void 0:b.nstr)||((g=l.nonStrikerRow)==null?void 0:g.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${f(((S=l.live)==null?void 0:S.bwl)||((w=l.bowlerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${se(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(Xr).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${f(E(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${f(r)}</span>`}
      </div>
      ${i?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${f(i)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${f(t.ourScore||"0/0")}${t.ourOvers?` (${f(t.ourOvers)})`:""}</span>
          <span>${f(E(t.opponent||"Opp"))}: ${f(t.oppScore||"0/0")}${t.oppOvers?` (${f(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${u}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${f(E(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?a?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${f(a.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${er(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${$s("Player of the Match")}
            <strong>${f(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${f(s)}</p>`:""}
      ${c||d||p?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${f(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${p?`<button type="button" class="btnSecondary btnSm" data-match-poster="${f(t._docId)}">Result Poster</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${f(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function xn({kicker:t,title:e,sub:n="",img:r,actionHtml:i="",tone:a="default",titleTag:s="h2"}){const o=s==="h1"?"h1":"h2";return`
    <div class="apkPageBanner ${a!=="default"?`is-${f(a)}`:""}">
      <img class="apkPageBannerImg" src="${f(r)}" alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
      <span class="apkPageBannerScrim" aria-hidden="true"></span>
      <div class="apkPageBannerBody">
        <div class="apkPageBannerCopy">
          <span class="sectionKicker">${f(t)}</span>
          <${o} class="sectionTitle">${f(e)}</${o}>
          ${n?`<p class="sectionSub">${n}</p>`:""}
        </div>
        ${i?`<div class="apkPageBannerAction">${i}</div>`:""}
      </div>
    </div>
  `}function q0(){const t=x.squadQuery.trim().toLowerCase(),e=y.players.filter(n=>{const r=String(n.role||"").toUpperCase();return x.squadFilter==="ALL"||x.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||x.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||x.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${ie[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
    ${xn({kicker:"Official Roster",title:"RDM Squad",sub:`<span class="num">${y.players.length}</span> registered players`,img:"src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg",actionHtml:'<button type="button" class="btnSecondary btnSm" data-compare-players="">Compare</button>',tone:"crimson"})}

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${f(x.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All"],["LEADERS","Leaders"],["ALLROUNDER","All-Round"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${x.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=ie[n.id]||n.id,i=rn(n.image);return`
            <button type="button" class="playerCard" data-open-player="${f(n.id)}">
              <img class="playerCardAvatar ${i.cls}" src="${f(i.src)}" alt="${f(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${f(r)}${n.jersey?" · #"+f(n.jersey):""}</span>
                <h3>${f(E(n.name))}</h3>
                <div class="playerCardRole">${f(E(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${f(E(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function W0(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",i=[`${t.losses} Lost`];t.ties>0&&i.push(`${t.ties} Tied`),t.noResult>0&&i.push(`${t.noResult} NR`);const a=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",s=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",d=t.highestScore?t.highestScore.display:"—",p=t.highestScore?`vs ${E(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",u=t.recentTrend,h=u.filter($=>$.code==="W").length,m=u.filter($=>$.code==="L").length,b=u.filter($=>$.code==="T").length,g=u.length?`Win / Loss Trend · Last ${u.length} Match${u.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",S=u.length?`${h}W · ${m}L${b?` · ${b}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",w=t.winStreak>0?"is-hot":"is-neutral",k=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${f(r)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${f(i.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${f(t.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${s}%"></i></div>
        <small class="matchSummarySub">${f(a)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${f(o)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${f(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${f(d)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${f(p)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${f(g)}</span>
            <small class="matchSummarySub">${f(S)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${w}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${f(k)}</strong>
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
  `}function H0(){let t="";if(x.matchesSubTab==="fixtures"){const e=ks(y.matches),n=Bc(y.matches),r=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],i=y.matches.filter(a=>{const s=Qt(a);return x.matchesStatusFilter==="ALL"||s===x.matchesStatusFilter});t=`
      ${W0(e)}
      ${np()}
      ${n?`<div style="margin-bottom:4px;">${Wc(n,{compact:!1})}</div>`:""}
      ${y.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([a,s,o])=>`<button type="button" class="segTab ${x.matchesStatusFilter===a?"active":""}" data-matches-status-filter="${a}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${i.length?`<div class="stackList">${i.map(a=>`<article class="surfaceCard">${Hc(a)}${sp(a)}</article>`).join("")}</div>`:`<div class="emptyState">${y.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
      ${wd({state:y,parseLiveMatchState:ur})}
    `}else x.matchesSubTab==="xi"?t=Cs():t=Vc();return`
    ${xn({kicker:"Schedule & Results",title:"Matches Centre",sub:`${y.matches.length} official fixtures &amp; results`,img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"})}
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([e,n])=>`<button type="button" class="segTab ${x.matchesSubTab===e?"active":""}" data-matches-sub="${e}">${n}</button>`).join("")}
    </div>
    ${t}
  `}function Cs(){return y.lineups.length?`<div class="stackList">${y.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${f(E(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${f(E(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const r=y.players.find(a=>a.id===e),i=`${n+1}. ${E((r==null?void 0:r.name)||e)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${f(e)}">${f(i)}</button>`:`<div style="padding:6px 8px;">${f(i)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return f(E(((n=y.players.find(r=>r.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function Vc(){return y.tournaments.length>0||y.records.length>0||y.opponents.length>0?`
    <div class="stackList">
      ${y.tournaments.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(E(e.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(E(e.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[e.season,e.position,e.venueName||e.venue].filter(Boolean).map(E).join(" · ")}</p>
          ${e.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${f(e.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${y.records.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(E(e.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(E(e.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(E(e.value||""))}${e.player?" · "+f(E(e.player)):""}</p>
        </article>
      `).join("")}
      ${y.opponents.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${f(E(e.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(e.played||0)} Played · ${Number(e.won||0)} Won · ${Number(e.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
    ${kd({state:y})}
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function V0(t){const e=String((t==null?void 0:t.year)||"").trim(),n=String((t==null?void 0:t.title)||""),r=/win|champ/i.test(n),i=String((t==null?void 0:t.story)||(t==null?void 0:t.detail)||(t==null?void 0:t.note)||"").trim();return e==="2024"&&r?{status:"Champion",story:i||"Inaugural MPL title triumph in Gopalganj that launched Rehan Dominators Mahuawan’s winning legacy.",chips:["MPL Season 1","First Title"]}:e==="2025"&&r?{status:"2× Champion",story:i||"Back-to-back championship defence powered by RDM’s united 17-player squad in Mahuawan Premier League.",chips:["MPL Season 2","Title Defended"]}:e==="2026"&&!r?{status:"Finalist",story:i||"Reached the championship final and secured Runner-Up honours to extend RDM’s silverware streak.",chips:["2026 Campaign","Silver Medal"]}:{status:r?"Champion":"Honour",story:i||"Official team silverware earned by Rehan Dominators Mahuawan in competitive tournament play.",chips:[e||"Official",r?"Title Winner":"Podium Finish"]}}function G0(){return`
    <div class="honoursGrid">
      ${y.honours.map((t,e)=>{const n=t.image||Et(),r=!t.image||n===Et()||n===J.logoPath||/rdm-logo/i.test(n),i=/win|champ/i.test(String(t.title||"")),a=V0(t);return`
        <article class="honourCard ${i?"is-winner":"is-runner"} ${e===1?"is-featured":""}">
          <button type="button" class="honourMediaBtn" data-zoom-src="${f(n)}" data-zoom-cap="${f(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${r?"is-crest":""}" src="${f(n)}" alt="${f(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourBadgeRow">
              <span class="honourYearBadge num">${f(t.year)}</span>
              <span class="honourStatusTag">${f(a.status)}</span>
            </div>
            <h3 class="honourCardTitle">${f(E(t.title))}</h3>
            <p class="honourCardSub">${f(E(t.sub))}</p>
            <p class="honourCardStory">${f(a.story)}</p>
            <div class="honourChipRow">${a.chips.map(s=>`<span class="honourMetaChip">${f(s)}</span>`).join("")}</div>
          </div>
        </article>`}).join("")}
    </div>
  `}function j0(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=y.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return x.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===x.galleryAlbum});return`
    ${xn({kicker:"Team Memories",title:"Team Gallery",sub:`${y.gallery.length} team photos &amp; moments`,img:"src/assets/images/club_victory_gallery_scene_1796305990889.jpg",tone:"gold"})}

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${x.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${f(n==="ALL"?"All Photos":E(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${f(n.image)}" alt="${f(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${f(E(n.album||"Memories"))}</strong>
              <span>${f(E(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${rr("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${y.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function z0(){const t=i=>{const a=String(i||"").toLowerCase();return a.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':a.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':a.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':a.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':a.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=Zt(J.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${J.captainPhoneDisplay}`,actionLabel:"Message",url:e})),y.socials.forEach(i=>{const a=Zt(i.url);if(!a||n.has(a.toLowerCase()))return;n.add(a.toLowerCase());const s=E(i.displayName||i.name||"Official Channel"),o=E(i.name||""),l=o&&o.toLowerCase()!==s.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${i.name||""} ${s}`,label:s,sub:l,actionLabel:"Open",url:a})}),`
    <div class="socialChannelList">
      ${r.map(i=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(i.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${f(i.label)}</strong>
              ${i.sub?`<span>${f(i.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${f(i.url)}"><span>${f(i.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function K0(){return`
    ${xn({kicker:"Matchday Selection",title:"Playing XI",sub:"Official matchday squad &amp; starting eleven lineups.",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",actionHtml:'<button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>',tone:"pitch"})}
    ${Cs()}
  `}function Y0(){const t=y.players.find(u=>u.id===x.detailPlayerId);if(!t)return`
      ${_e({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Yr()}
    `;const e=rn(t.image),n=y.stats.find(u=>u.playerId===t.id),r=y.availability.find(u=>u.playerId===t.id),i=ie[t.id]||t.id,a=(Array.isArray(t.socials)?t.socials:[]).filter(u=>Zt((u==null?void 0:u.url)||u)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0),o=String(t.name||"").trim().toUpperCase(),l=y.matches.filter(u=>{const h=String((u==null?void 0:u.potm)||"").trim().toUpperCase();return h&&(h===t.id.toUpperCase()||o&&h===o)}).length,c=Ic({stat:n,potmCount:l}),d=As(n==null?void 0:n.last5),p=`${J.websiteUrl}#player=${encodeURIComponent(t.id||"")}`;return`
    ${_e({title:E(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true">
          <img class="profileBackdropImg" src="src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg" alt="" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
        </div>
        <img class="fullProfileAvatar ${e.cls}" src="${f(e.src)}" alt="${f(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(i)} · ${f(t.id)}${t.jersey?" · #"+f(t.jersey):""}</span>
          <h1 class="fullProfileName">${f(E(t.name))}</h1>
          <div class="fullProfileRole">${f(E(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(E(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(E(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${f(E(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download ID Card PNG</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${f(t.id)}">${Je(t.id)?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${f(E(t.bio))}</p>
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
        ${c.length?`
          <div class="rdmMilestonesStrip">
            ${c.map(u=>`<span class="rdmMilestoneTag${u.tone==="gold"?" is-gold":u.tone==="accent"?" is-brand":""}">${f(u.label)}</span>`).join("")}
          </div>
        `:""}
        ${d.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${d.map(u=>`<span class="rdmFormBadge">${f(u)}</span>`).join("")}
          </div>
        `:""}
      </section>

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${Ui(p,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${f(E(t.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${f(i)} · ${f(t.id)})</span>
          </div>
        </div>
      </section>

      ${a.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${a.map((u,h)=>{const m=Zt(typeof u=="string"?u:u.url),b=typeof u=="string"?`Social ${h+1}`:u.name||`Social ${h+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${f(m)}">${f(E(b))}</button>`}).join("")}
          </div>
        </section>
      `:""}
      ${op({player:t,stat:n})}
    </div>
    ${Yr()}
  `}function X0(){var i;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[x.morePage]||"Team Info";let n="";if(x.morePage==="news")n=y.news.length?`<div class="stackList">${y.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${f(E(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(E(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(x.morePage==="updates")n=y.updates.length?`<div class="stackList">${y.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${f(E(a.category||"Official Update"))}${a.date?" · "+f(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${f(E(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(E(a.text||""))}</p>
            ${a.url&&Zt(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${f(Zt(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(x.morePage==="xi")n=Cs();else if(x.morePage==="records"){const s=ua(y.players,y.stats,y.matches,y.achievements).bestPlayer,o=g0(y.matches),l=b0(y.matches),c=(u,h,m)=>`
      <div class="surfaceCard">
        <span class="sectionKicker">${f(h)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${f(u)}</h3>
        ${m.length?`
          <div class="rdmBreakdownTableWrap">
            <table class="rdmBreakdownTable num">
              <thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead>
              <tbody>
                ${m.map(b=>`<tr><td><strong>${f(E(b.name))}</strong></td><td class="num">${b.played}</td><td class="num">${b.won}</td><td class="num">${b.lost}</td><td class="num"><strong>${b.winPct}%</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        `:'<p class="sectionSub" style="margin:0;">No completed matches recorded yet.</p>'}
      </div>
    `,d=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
        </div>
        ${s?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${f(E(s.p.name))}</strong> · ${s.mvpPoints} MVP Pts (${s.s.runs} Runs, ${s.s.wickets} Wkts, ${s.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-compare-players="${f(((i=s==null?void 0:s.p)==null?void 0:i.id)||"")}">Compare Players</button>
        </div>
      </div>
    `,p=o.length||l.length?`
      <div class="rdmBreakdownGrid" style="margin-top:12px;">
        ${c("Opponent Breakdown","Head-to-Head Summary",o)}
        ${c("Ground Breakdown","Venue Form Summary",l)}
      </div>
    `:"";n=d+(y.records.length?`<div class="stackList">${y.records.map(u=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${f(E(u.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${f(E(u.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(E(u.value||""))}${u.player?" · "+f(E(u.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')+p}else if(x.morePage==="tournaments")n=Vc();else if(x.morePage==="honours")n=G0();else if(x.morePage==="socials")n=z0()+ap();else if(x.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${f(Et())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:76px;height:76px;aspect-ratio:1/1;border-radius:0;background:transparent;border:0;object-fit:contain;padding:0;overflow:visible;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${f(J.founded)} · ${f(J.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${f(E(J.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${f(J.motto)}</p>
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
    `;else{const a=Id(),s=zn(),o=s.otaBuild?` · OTA #${s.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${f(s.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${Xe()?`You are running the native RDM Official Android App (v${f(s.currentVersion)}${f(o)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${s.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${f(s.latestVersion)} ready — ${f(s.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${Xe()?`Installed: v${f(s.currentVersion)} (Code ${Number(s.currentCode)||Mt.versionCode})${f(o)}`:`Web Version: v${f(s.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${f(s.latestVersion)} (Code ${Number(s.latestCode)||Mt.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${Rt()?s.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${f(s.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${f(s.latestVersion)})</button>`}
          <button type="button" class="${Rt()&&!s.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}const r={news:{kicker:"Team Desk",sub:"Announcements, fixtures &amp; match notices",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"crimson"},updates:{kicker:"Official Dispatch",sub:"Latest website &amp; APK releases",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"default"},records:{kicker:"Team Almanac",sub:"Career leaders, venues &amp; milestones",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},tournaments:{kicker:"Competitions",sub:"Season campaigns &amp; head-to-head stats",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"default"},xi:{kicker:"Matchday Selection",sub:"Starting eleven &amp; substitutes",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},honours:{kicker:"Silverware Archive",sub:"Trophy cabinet &amp; titles won",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},socials:{kicker:"Connect",sub:"Captain desk &amp; official channels",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"crimson"},about:{kicker:`Est. ${J.founded}`,sub:"Our journey, home turf &amp; leadership",img:"src/assets/images/portals_club_pavilion_1796305991604.jpg",tone:"default"},download:{kicker:"Android APK &amp; PWA",sub:"In-app OTA updates &amp; offline access",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"gold"}}[x.morePage]||{kicker:"Rehan Dominators Mahuawan",sub:"",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"default"};return`
    ${_e({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      ${xn({kicker:r.kicker,title:e,sub:r.sub,img:r.img,tone:r.tone,titleTag:"h1"})}
      ${n}
    </div>
    ${Yr()}
  `}function Gc(){return`
    ${_e({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${f(Et())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${x.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${f(x.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${x.loginBusy?"disabled":""}>
            ${x.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function jc(){const t=y.players.length?y.players:[],e=t.find(s=>s.id===x.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||x.playerAuthSelectedId||"RDM001",r=rn(e==null?void 0:e.image),i=ie[n]||n,a=x.playerAuthTab!=="firebase";return`
    ${_e({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${f(r.src)}" alt="${f((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${f(i)} · ${f(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?f(E(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?f(E(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${a?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${a?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${a?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${a?"false":"true"}">Firebase Account</button>
        </div>

        ${x.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${f(x.playerLoginError)}</div>`:""}

        ${a?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(s=>{const o=ie[s.id]||s.id;return`<option value="${f(s.id)}" ${s.id===n?"selected":""}>${f(E(s.name))} · ${f(s.id)} (${f(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${x.playerLoginBusy?"disabled":""}>
              ${x.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${x.playerLoginBusy?"disabled":""}>
              ${x.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function J0(){var b;const t=x.portalPlayerId||Me();if(!t||!Je(t))return jc();const e=y.players.find(g=>g.id===t);if(!e)return`
      ${_e({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=rn(e.image),r=y.stats.find(g=>g.playerId===e.id),i=((b=y.availability.find(g=>g.playerId===e.id))==null?void 0:b.status)||"NOT SET",a=ie[e.id]||e.id,s=(Array.isArray(e.socials)?e.socials:[]).map((g,S)=>typeof g=="string"?{name:`Social ${S+1}`,url:g}:{name:(g==null?void 0:g.name)||`Social ${S+1}`,url:(g==null?void 0:g.url)||""}).filter(g=>Zt(g.url));ta(e.id)||jn();const o=_o(e.id),l=To(e.id),c=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.ballsFaced)>0||Number(r.wickets)>0||Number(r.highScore)>0),d=String(e.name||"").trim().toUpperCase(),p=y.matches.filter(g=>{const S=String((g==null?void 0:g.potm)||"").trim().toUpperCase();return S&&(S===e.id.toUpperCase()||d&&S===d)}).length,u=Ic({stat:r,potmCount:p}),h=As(r==null?void 0:r.last5),m=`${J.websiteUrl}#player=${encodeURIComponent(e.id||"")}`;return`
    ${_e({title:`${E(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${f(n.src)}" alt="${f(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(a)} · ${f(e.id)}${e.jersey?" · #"+f(e.jersey):""}</span>
          <h1 class="fullProfileName">${f(E(e.name))}</h1>
          <div class="fullProfileRole">${f(E(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(E(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(E(e.nick))}</p>`:""}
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${f(E(i))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+f(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?f(E(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?f(E(e.bio)):"No bio added yet."}</p>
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
        ${s.length?s.map((g,S)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${f(E(g.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(g.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${f(Zt(g.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${S}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
        ${s.length<3?'<div class="apkCardBottomAction"><button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button></div>':""}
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
        ${u.length?`
          <div class="rdmMilestonesStrip">
            ${u.map(g=>`<span class="rdmMilestoneTag${g.tone==="gold"?" is-gold":g.tone==="accent"?" is-brand":""}">${f(g.label)}</span>`).join("")}
          </div>
        `:""}
        ${h.length?`
          <div class="rdmFormRow num">
            <span class="rdmFormLabel" style="font-size:0.75rem;color:var(--ink-muted);font-weight:700;">Recent Form</span>
            ${h.map(g=>`<span class="rdmFormBadge">${f(g)}</span>`).join("")}
          </div>
        `:""}
      </section>

      ${lp(e)}

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${Ui(m,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${f(E(e.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${f(a)} · ${f(e.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${qc("player")}
  `}function Q0(){if(!Dt())return Gc();let t="";return x.adminTab==="overview"?t=`
      ${xn({kicker:"Command Centre",title:"Admin Console",sub:`Live sync · v${f(Pr())}`,img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"gold"})}
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${y.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${y.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${y.news.length+y.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${y.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      ${rp()}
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
            <span class="sectionKicker">APK Admin v${f(Pr())} · ${jn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${jn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>

      ${(()=>{const e=[],n=(a,s,o,l)=>{s&&e.push({tag:a,title:String(s),detail:String(o||""),ts:Number(l||0)})};(y.matches||[]).forEach(a=>n("Match",`vs ${a.opponent||"Opponent"}`,a.result||a.date||a.status||"",a.updatedMs||a.createdMs||0)),(y.news||[]).forEach(a=>n("News",a.title||"Team News",a.date||"",a.updatedMs||a.createdMs||0)),(y.updates||[]).forEach(a=>n("Update",a.title||String(a.text||"").slice(0,48)||"Official Update",a.date||"",a.updatedMs||a.createdMs||0)),(y.gallery||[]).forEach(a=>n("Gallery",a.title||a.caption||"Gallery Photo",a.date||"",a.updatedMs||a.createdMs||0)),(y.players||[]).forEach(a=>{a.updatedMs&&n("Squad",a.name||"Player",a.role||"",a.updatedMs)}),e.sort((a,s)=>s.ts-a.ts);const r=e.slice(0,6),i=a=>{if(!a)return"Recent";const s=Math.floor((Date.now()-a)/6e4);if(s<1)return"Just now";if(s<60)return`${s}m ago`;const o=Math.floor(s/60);if(o<24)return`${o}h ago`;const l=Math.floor(o/24);if(l<30)return`${l}d ago`;try{return new Date(a).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}catch{return"Recent"}};return`
          <div class="surfaceCard">
            <span class="sectionKicker">Audit Trail</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">Recent Team Activity</h3>
            ${r.length?r.map(a=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f(a.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--muted);">${f(a.detail?a.detail+" · ":"")}${f(i(a.ts))}</span>
                </div>
                <span class="tagChip">${f(a.tag)}</span>
              </div>
            `).join(""):'<p class="sectionSub">No recent activity yet.</p>'}
          </div>
        `})()}
    `:x.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
        </div>
        <div>
          ${y.players.map(e=>{var r;const n=((r=y.availability.find(i=>i.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${f(E(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(e.id)} · ${f(E(n))}</span>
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
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
      </div>
    `:x.adminTab==="matches"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${y.matches.length})</h3>
        </div>
        ${y.matches.length?y.matches.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${f(E(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(E(e.matchStatus||e.status||"Match"))} · ${f(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${f(e.ourScore||"0/0")} vs ${f(e.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${f(e._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${f(e._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.9rem;">${f(E(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${f(E(e.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${f(e._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.9rem;">${f(E(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(e._col)}${e.sub?" · "+f(E(e.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${f(e._col)}:${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${f(e._col)}:${f(e._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${f(E(e.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(e._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${f(e._col)}:${f(e._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${f(e._col)}:${f(e._docId)}:${e.pinned?"0":"1"}">${e.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${f(e._col)}:${f(e._docId)}">Delete</button>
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
        ${y.honours.length?y.honours.map(e=>{const n=e.image||Et(),r=!e.image||n===Et()||n===J.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${f(n)}" alt="${f(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:${r?"0":"50%"};object-fit:${r?"contain":"cover"};background:${r?"transparent":"var(--bg-subtle)"};border:${r?"0":"1.5px solid var(--border-strong)"};padding:0;overflow:${r?"visible":"hidden"};flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${f(e.year||"")} · ${f(E(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(E(e.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${f(e._docId)}">Delete</button>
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
              <img src="${f(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${f(E(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(E(e.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${f(e._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.88rem;">${f(E(e.displayName||e.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(e.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${f(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${f(e._docId)}">Delete</button>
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
            <p class="sectionSub">Latest APK: v${f(Pr())} (Code ${f(String(y.appVersionCode||Mt.versionCode))})</p>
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
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${x.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${qc("admin")}
  `}function Z0(){let t="";return x.publicTab==="home"?t=F0():x.publicTab==="squad"?t=q0():x.publicTab==="matches"?t=H0():x.publicTab==="gallery"?t=j0():t=K0(),`
    ${_e({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Yr()}
    ${I0()}
  `}function tg(){const t=typeof navigator<"u"&&navigator.onLine===!1,e=Ga();if(!t&&e<=0)return null;const n=document.createElement("div");n.className=`offlineSyncBar${t?" is-offline":""}`;const r=t?e>0?`Offline Mode · ${e} pending change${e===1?"":"s"} queued`:"Offline Mode · Using cached team records":`Pending Cloud Sync (${e})`,i=t?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineRetry">Retry</button>':e>0?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>':"";n.innerHTML=`<span>${f(r)}</span>${i}`;const a=n.querySelector("#btnApkOfflineRetry");a==null||a.addEventListener("click",async()=>{if(typeof navigator<"u"&&navigator.onLine===!1){U("Still offline — check internet and retry");return}a.disabled=!0,a.textContent="Checking…";const o=await _r();U(o.remaining===0?"Back online — data synced":`${o.remaining} update${o.remaining===1?"":"s"} still queued`),tt()});const s=n.querySelector("#btnApkOfflineSyncNow");return s==null||s.addEventListener("click",async()=>{s.disabled=!0,s.textContent="Syncing…";const o=await _r();o.remaining===0?U(o.synced>0?`Synced ${o.synced} queued update${o.synced===1?"":"s"}`:"All data up to date"):U(`${o.remaining} update${o.remaining===1?"":"s"} still waiting`),tt()}),n}function tt(){const t=document.getElementById("appViewport");if(!t)return;let e="";x.screen==="playerDetail"?e=Y0():x.screen==="subpage"?e=X0():x.screen==="playerPortal"?e=J0():x.screen==="playerAuth"?e=jc():x.screen==="portalAuth"?e=Gc():x.screen==="admin"?e=Q0():e=Z0(),t.innerHTML=e+D0();const n=t.querySelector(".tabContent");if(n){const r=tg();r&&n.prepend(r)}if(eg(),cp({root:t,navigateTo:$t,openPlayerDetail:r=>$t({screen:"playerDetail",detailPlayerId:r}),closeDrawer:()=>be(!1)}),Kn(t),x.screen==="public"&&x.publicTab==="matches"&&x.matchesSubTab==="fixtures"){const r=document.getElementById("androidMatchTrendWrap");r&&m0(r,ks(y.matches))}}function eg(){var l,c,d,p,u,h,m,b,g,S,w,k,$,A,_,q,C,T,D,z,M,I,Q,L,F,V,ot;const t=P=>document.getElementById(P);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{Uc()||$t({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{be(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",P=>{P.target.id==="drawerOverlay"&&be(!1)}),e&&n){let P=0,v=0,H=!1;n.addEventListener("touchstart",N=>{!x.drawerOpen||N.touches.length!==1||(P=N.touches[0].clientX,v=0,H=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",N=>{if(!H||N.touches.length!==1)return;const X=N.touches[0].clientX-P;v=Math.min(0,X),n.style.transform=`translateX(${v}px)`},{passive:!0});const R=()=>{H&&(H=!1,e.classList.remove("dragging"),n.style.transform="",v<=-68&&be(!1))};n.addEventListener("touchend",R,{passive:!0}),n.addEventListener("touchcancel",R,{passive:!0})}const r=async()=>{const P=await Cr();zu({perms:P,alerts:na(),isNative:Rt(),onAllowAll:async()=>{to();const v=await zi();return await Ki(),v},onOpenAppSettings:()=>Kd(),onOpenInstallSettings:()=>Vi(),onMarkAllRead:()=>{pp(),refreshAlertButtonDot()},onClearAlerts:()=>{hp(),refreshAlertButtonDot()},onOpenAlertTarget:v=>$t(v)})};(d=t("btnOpenAlerts"))==null||d.addEventListener("click",()=>{r()}),(p=t("btnPickTheme"))==null||p.addEventListener("click",()=>{$a({currentTheme:x.theme,onSelectTheme:Dn})}),document.querySelectorAll("[data-pick-theme]").forEach(P=>{P.addEventListener("click",()=>{$a({currentTheme:x.theme,onSelectTheme:Dn})})}),(u=t("btnDrawerTheme"))==null||u.addEventListener("click",()=>{be(!1),$a({currentTheme:x.theme,onSelectTheme:Dn})}),document.querySelectorAll("[data-quick-theme]").forEach(P=>{P.addEventListener("click",()=>Dn(P.dataset.quickTheme))}),(h=t("btnBrandHome"))==null||h.addEventListener("click",()=>{$t({screen:"public",publicTab:"home"})}),(m=t("btnPortalPublicView"))==null||m.addEventListener("click",()=>{$t({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(P=>{P.addEventListener("click",()=>{$t({screen:"public",publicTab:"home"})})});const i=(P=null)=>{var H;be(!1);const v=Me();if(P){if(Je(P)){x.portalMode="player",x.portalPlayerId=P,$t({screen:"playerPortal"});return}x.playerLoginError="",x.playerAuthSelectedId=P,$t({screen:"playerAuth",playerAuthSelectedId:P});return}if(v&&Je(v)){x.portalMode="player",x.portalPlayerId=v,$t({screen:"playerPortal"});return}x.playerLoginError="",x.playerAuthSelectedId=x.playerAuthSelectedId||((H=y.players[0])==null?void 0:H.id)||"RDM001",$t({screen:"playerAuth",playerAuthSelectedId:x.playerAuthSelectedId})};(b=t("btnOpenPlayerPortal"))==null||b.addEventListener("click",()=>i()),(g=t("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>i()),(S=t("btnDetailPlayerPortal"))==null||S.addEventListener("click",()=>{var v;const P=((v=t("btnDetailPlayerPortal"))==null?void 0:v.dataset.detailLoginPlayer)||x.detailPlayerId;i(P)});const a=()=>{be(!1),$t({screen:Dt()?"admin":"portalAuth",adminTab:"overview"})};(w=t("btnOpenAdminPortal"))==null||w.addEventListener("click",a),(k=t("btnFooterAdminPortal"))==null||k.addEventListener("click",a),($=t("btnDownloadLatestApk"))==null||$.addEventListener("click",()=>{const P=zn();if(Rt()){Jc(P);return}Gi(P.apkUrl||Kr()),U(`Downloading RDM Official APK v${P.latestVersion}...`)}),(A=t("btnCheckAppUpdate"))==null||A.addEventListener("click",async()=>{var v;U("Checking for latest update...");const P=await ja();if(tt(),(v=P==null?void 0:P.otaResult)!=null&&v.updated){U(`App updated silently to OTA v${P.otaResult.otaVersion||""}`);return}await In(!0)}),(_=t("btnRetrySync"))==null||_.addEventListener("click",async()=>{await Ht(),tt()}),(q=t("btnInstallWebApp"))==null||q.addEventListener("click",async()=>{await Od()&&(tt(),U("App installed"))});const s=()=>{yn({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await rl(),x.drawerOpen=!1,x.portalMode="public",x.portalPlayerId=null,x.screen==="playerPortal"?$t({screen:"playerAuth"},{replace:!0}):tt(),U("Player profile locked")}})};(C=t("btnPlayerLogout"))==null||C.addEventListener("click",s),(T=t("btnLogout"))==null||T.addEventListener("click",()=>{yn({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const P=x.portalMode==="admin";await al(),x.drawerOpen=!1,x.portalMode="public",x.portalPlayerId=null,P?$t({screen:"portalAuth"},{replace:!0}):x.screen==="admin"?$t({screen:"public",publicTab:"home"},{replace:!0}):tt(),U("Signed out")}})}),(D=t("btnTogglePw"))==null||D.addEventListener("click",()=>{const P=t("loginPassword"),v=t("btnTogglePw");if(!P||!v)return;const H=P.type==="password";P.type=H?"text":"password",v.textContent=H?"Hide":"Show"}),(z=t("rdmPortalAuthForm"))==null||z.addEventListener("submit",async P=>{var H;P.preventDefault();const v=((H=t("loginPassword"))==null?void 0:H.value)||"";x.loginBusy=!0,x.loginError="",tt();try{const R=await Pu(v);x.loginBusy=!1,U(R.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),$t({screen:"admin",adminTab:"overview"},{replace:!0})}catch(R){x.loginBusy=!1;const N=String((R==null?void 0:R.code)||(R==null?void 0:R.message)||"");N==="INVALID_ADMIN_PASSWORD"||N==="PASSWORD_REQUIRED"?x.loginError="Incorrect Admin password. Please enter the correct password.":x.loginError="Unable to unlock Admin Panel. Please try again.",tt()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(P=>{P.addEventListener("click",()=>{x.playerAuthTab=P.dataset.playerAuthTab==="firebase"?"firebase":"password",x.playerLoginError="",tt()})}),(M=t("playerLoginSelect"))==null||M.addEventListener("change",P=>{const v=String(P.target.value||"RDM001").toUpperCase();x.playerAuthSelectedId=v,x.playerLoginError="";const H=y.players.find(R=>R.id===v);if(H){const R=rn(H.image),N=t("playerLoginAvatar");N&&(N.src=R.src,N.className=R.cls,N.alt=H.name);const X=t("playerLoginMeta");X&&(X.textContent=`${ie[H.id]||H.id} · ${H.id}`);const rt=t("playerLoginTitle");rt&&(rt.textContent=E(H.name));const Z=t("playerLoginRole");Z&&(Z.textContent=E(H.role))}}),(I=t("btnTogglePlayerPw"))==null||I.addEventListener("click",()=>{const P=t("playerLoginPassword"),v=t("btnTogglePlayerPw");if(!P||!v)return;const H=P.type==="password";P.type=H?"text":"password",v.textContent=H?"Hide":"Show"}),(Q=t("btnTogglePlayerFbPw"))==null||Q.addEventListener("click",()=>{const P=t("playerFbPassword"),v=t("btnTogglePlayerFbPw");if(!P||!v)return;const H=P.type==="password";P.type=H?"text":"password",v.textContent=H?"Hide":"Show"}),(L=t("btnPlayerForgotPw"))==null||L.addEventListener("click",()=>{var v,H;const P=((H=(v=t("playerFbEmail"))==null?void 0:v.value)==null?void 0:H.trim())||"";ye({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:P,required:!0}],submitLabel:"Send Reset Link",onSubmit:async R=>{await _u(R.email),U("Password reset email sent")}})}),(F=t("rdmPlayerPasswordForm"))==null||F.addEventListener("submit",async P=>{var R,N;P.preventDefault();const v=((R=t("playerLoginSelect"))==null?void 0:R.value)||x.playerAuthSelectedId||"RDM001",H=((N=t("playerLoginPassword"))==null?void 0:N.value)||"";x.playerAuthSelectedId=v,x.playerLoginBusy=!0,x.playerLoginError="",tt();try{const X=await xu(v,H);x.playerLoginBusy=!1,x.portalMode="player",x.portalPlayerId=X.playerId;const rt=y.players.find(Z=>Z.id===X.playerId);U(`${E((rt==null?void 0:rt.name)||X.playerId)} profile unlocked`),$t({screen:"playerPortal"},{replace:!0})}catch(X){x.playerLoginBusy=!1;const rt=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");if(rt==="INVALID_PLAYER_PASSWORD"||rt==="PASSWORD_REQUIRED"){const Z=y.players.find(et=>et.id===v);x.playerLoginError=`Incorrect password for ${E((Z==null?void 0:Z.name)||v)}. Please try again.`}else x.playerLoginError="Unable to unlock player profile. Please try again.";tt()}}),(V=t("rdmPlayerFirebaseForm"))==null||V.addEventListener("submit",async P=>{var R,N,X;P.preventDefault();const v=((N=(R=t("playerFbEmail"))==null?void 0:R.value)==null?void 0:N.trim())||"",H=((X=t("playerFbPassword"))==null?void 0:X.value)||"";x.playerLoginBusy=!0,x.playerLoginError="",tt();try{const rt=await Mu(v,H);x.playerLoginBusy=!1,x.portalMode="player",x.portalPlayerId=rt.playerId;const Z=y.players.find(et=>et.id===rt.playerId);U(`Signed in as ${E((Z==null?void 0:Z.name)||rt.playerId)}`),$t({screen:"playerPortal"},{replace:!0})}catch(rt){x.playerLoginBusy=!1;const Z=String((rt==null?void 0:rt.message)||(rt==null?void 0:rt.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(Z)?x.playerLoginError="Invalid email or password. Please check your credentials.":x.playerLoginError=Z||"Unable to sign in with Firebase account.",tt()}}),ng(),document.querySelectorAll("[data-public-tab]").forEach(P=>{P.addEventListener("click",()=>{$t({screen:"public",publicTab:P.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(P=>{P.addEventListener("click",()=>{if(P.dataset.openSubpage==="alerts"){be(!1),r();return}$t({screen:"subpage",morePage:P.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(P=>{P.addEventListener("click",()=>{P.dataset.openPlayer&&$t({screen:"playerDetail",detailPlayerId:P.dataset.openPlayer})}),P.tagName!=="BUTTON"&&P.addEventListener("keydown",v=>{(v.key==="Enter"||v.key===" ")&&P.dataset.openPlayer&&(v.preventDefault(),$t({screen:"playerDetail",detailPlayerId:P.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(P=>{P.addEventListener("click",()=>{og(P.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(P=>{P.addEventListener("click",()=>{Xc(P.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(P=>{P.addEventListener("click",()=>{Ms(P.dataset.openLiveScorer||"")})}),document.querySelectorAll("[data-match-poster]").forEach(P=>{P.addEventListener("click",async()=>{const v=y.matches.find(H=>H._docId===P.dataset.matchPoster);if(v)try{await Wo({match:v,liveState:ur(v),brandLogo:Et()})}catch{U("Unable to export match poster")}})}),$d({state:y,logoPath:Et(),showToast:U,rerender:tt}),(ot=t("btnDownloadDetailCard"))==null||ot.addEventListener("click",()=>{const P=y.players.find(v=>v.id===x.detailPlayerId);if(P)try{ml(P.id)}catch{U("Unable to export profile card")}});const o=t("squadSearchInput");o&&o.addEventListener("input",P=>{const v=P.target.selectionStart;x.squadQuery=P.target.value,tt();const H=document.getElementById("squadSearchInput");if(H){H.focus();try{H.setSelectionRange(v,v)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(P=>{P.addEventListener("click",()=>{x.squadFilter=P.dataset.squadFilter,tt()})}),document.querySelectorAll("[data-apk-role]").forEach(P=>{P.addEventListener("click",()=>{x.squadFilter=P.dataset.apkRole||"ALL",x.publicTab="squad",tt(),window.scrollTo({top:0,behavior:"smooth"})})}),document.querySelectorAll("[data-matches-sub]").forEach(P=>{P.addEventListener("click",()=>{x.matchesSubTab=P.dataset.matchesSub,tt()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(P=>{P.addEventListener("click",()=>{x.matchesStatusFilter=P.dataset.matchesStatusFilter||"ALL",tt()})}),document.querySelectorAll("[data-gallery-album]").forEach(P=>{P.addEventListener("click",()=>{x.galleryAlbum=P.dataset.galleryAlbum,tt()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(P=>{P.addEventListener("click",()=>{const H=y.gallery.filter(R=>{const N=String(R.album||"MEMORIES").toUpperCase();return x.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(N):N===x.galleryAlbum})[Number(P.dataset.zoomGallery)];H!=null&&H.image&&Ya(H.image,E(H.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(P=>{P.addEventListener("click",()=>Ya(P.dataset.zoomSrc,P.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(P=>{P.addEventListener("click",()=>bn(P.dataset.extUrl))}),rg()}function Be(t){ye({title:`Connect Sync · ${E(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await Fo(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await rl(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);tt(),U("Cloud sync connected")}})}function ng(){var o,l,c,d,p,u,h,m,b,g,S,w,k;const t=x.portalPlayerId||Me();if(x.screen!=="playerPortal"||!t||!Je(t))return;const e=y.players.find($=>$.id===t);if(!e)return;const n=$=>document.getElementById($),r=()=>Uo(e.id)?!0:(Be(e),!1),i=$=>{Xu({player:e,mode:$,cloudSyncDefault:uu(e.id),verifyPassword:Cu,onSavePinCloud:Ru,onChanged:()=>tt()})},a=$=>{if(!iu(e.id))return $();Yu({player:e,biometricAvailable:x.biometricAvailable,onBiometricUnlock:async()=>(await Jd({title:"Unlock Profile Editing",subtitle:`${E(e.name)} · Verify Biometrics`}),hu(e.id),tt(),!0),onUnlocked:()=>{tt(),$()},onOpenPasswordReset:()=>i("reset")})};(o=n("btnPlayerPortalVerify"))==null||o.addEventListener("click",()=>Be(e)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>i("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>i("change")),(d=n("btnPortalRemovePin"))==null||d.addEventListener("click",()=>i("remove")),(p=n("btnPortalTogglePinLock"))==null||p.addEventListener("click",()=>{To(e.id)?(lu(e.id),tt(),U("Profile editing locked with 4-digit PIN")):a(()=>{})}),(u=n("btnDownloadPortalCard"))==null||u.addEventListener("click",async()=>{var $;try{const A=y.stats.find(T=>T.playerId===e.id)||null,_=(($=y.availability.find(T=>T.playerId===e.id))==null?void 0:$.status)||"",q=String(e.name||"").trim().toUpperCase(),C=y.matches.filter(T=>{const D=String((T==null?void 0:T.potm)||"").trim().toUpperCase();return D&&(D===e.id.toUpperCase()||q&&D===q)}).length;await ju({player:e,stat:A,availability:_,potmCount:C,brandLogo:Et()})}catch{U("Unable to export profile card")}}),(h=n("btnPortalPhoto"))==null||h.addEventListener("click",()=>{r()&&a(()=>{Gu({onSaveDataUrl:async $=>{try{await _n(e.id,{image:$}),tt(),U("Profile photo updated live")}catch(A){if(zt(A)){Be(e);return}throw A}}})})}),(m=n("btnPortalResetPhoto"))==null||m.addEventListener("click",()=>{r()&&a(()=>{yn({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await _n(e.id,{image:""}),tt(),U("Photo reset to RDM logo")},onPermissionDenied:()=>Be(e)})})}),(b=n("btnPortalEditProfile"))==null||b.addEventListener("click",()=>{r()&&a(()=>{let $=null;ye({title:`Edit ${E(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async A=>{$={jersey:A.jersey,nick:A.nick,bio:A.bio},await _n(e.id,$),tt(),U("Profile updated live")},onPermissionDenied:()=>Be(e)})})}),(g=n("btnPortalEditKitSize"))==null||g.addEventListener("click",()=>{a(()=>{ip(e,()=>tt())})});const s=$=>{r()&&a(async()=>{try{await sl(e.id,$),tt(),U(`Availability: ${$}`)}catch(A){if(zt(A)){Be(e);return}U((A==null?void 0:A.message)||"Failed to save availability")}})};(S=n("btnPortalAvailYes"))==null||S.addEventListener("click",()=>s("AVAILABLE")),(w=n("btnPortalAvailNo"))==null||w.addEventListener("click",()=>s("UNAVAILABLE")),(k=n("btnPortalAddSocial"))==null||k.addEventListener("click",()=>{r()&&a(()=>{const $=Array.isArray(e.socials)?e.socials:[];if($.length>=3)return U("Maximum 3 social links allowed");ye({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async A=>{const _=Zt(A.url);if(!_)throw new Error("Valid https:// link required");const q=[...$,{name:A.name,url:_}].slice(0,3);await _n(e.id,{socials:q}),tt(),U("Social link added live")},onPermissionDenied:()=>Be(e)})})}),document.querySelectorAll("[data-portal-ext]").forEach($=>{$.addEventListener("click",()=>bn($.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach($=>{$.addEventListener("click",()=>{r()&&a(()=>{const A=Number($.dataset.portalDelSocial),_=Array.isArray(e.socials)?[...e.socials]:[];_.splice(A,1),yn({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await _n(e.id,{socials:_}),tt(),U("Social link removed")},onPermissionDenied:()=>Be(e)})})})})}function rg(){var t;Dt()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{$t({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>ag(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=y.players.find(r=>r.id===e.dataset.adminEditPlayer);n&&Nt({title:`Edit ${E(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const i={...r};r.photo&&(i.image=await je(r.photo,700,.74)),await Lu(n.id,i),tt(),U("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,r=y.players.find(a=>a.id===n),i=async()=>{await Ou(n),tt(),U("Player removed")};yn({title:"Remove Player",message:`Remove ${E((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:i,onPermissionDenied:()=>Ce(i)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{Ce()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,r=y.players.find(a=>a.id===n),i=y.stats.find(a=>a.playerId===n)||{};Nt({title:`Stats · ${E((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:i.matches||0},{name:"runs",label:"Runs",type:"number",value:i.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:i.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:i.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:i.wickets||0},{name:"fours",label:"Fours",type:"number",value:i.fours||0},{name:"sixes",label:"Sixes",type:"number",value:i.sixes||0},{name:"fifties",label:"50s",type:"number",value:i.fifties||0},{name:"hundreds",label:"100s",type:"number",value:i.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:i.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:i.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:i.economy||0},{name:"bestBowling",label:"Best Bowling",value:i.bestBowling||""},{name:"season",label:"Season",value:i.season||"2027"}],onSubmit:async a=>{const s=o=>Number(o||0)||0;await Bt("PlayerStats",n,{playerId:n,matches:s(a.matches),runs:s(a.runs),ballsFaced:s(a.ballsFaced),highScore:s(a.highScore),wickets:s(a.wickets),fours:s(a.fours),sixes:s(a.sixes),fifties:s(a.fifties),hundreds:s(a.hundreds),runOuts:s(a.runOuts),strikeRate:s(a.strikeRate),economy:s(a.economy),bestBowling:String(a.bestBowling||"").trim(),season:String(a.season||"2027").trim()}),tt(),U("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var i;const n=e.dataset.adminAvail,r=((i=y.availability.find(a=>a.playerId===n))==null?void 0:i.status)||"AVAILABLE";Nt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async a=>{await sl(n,a.status),tt(),U("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=y.matches.find(r=>r._docId===e.dataset.adminEditMatch);n&&Kc(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=y.lineups.find(r=>r._docId===e.dataset.adminEditLineup);n&&zc(n)})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),r=n.indexOf(":"),i=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(i==="Tournaments"){const s=y.tournaments.find(o=>o._docId===a);if(!s)return;Nt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:s.name||"",required:!0},{name:"season",label:"Season / Year",value:s.season||""},{name:"status",label:"Status",type:"select",value:s.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:s.position||""},{name:"venueName",label:"Venue",value:s.venueName||s.venue||""}],onSubmit:async o=>{await Bt("Tournaments",s._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:s.createdMs||Date.now()}),tt(),U("Tournament updated")}})}else if(i==="TeamRecords"){const s=y.records.find(o=>o._docId===a);if(!s)return;Nt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:s.title||"",required:!0},{name:"value",label:"Record Value",value:s.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:s.player||""},{name:"season",label:"Season / Year",value:s.season||""}],onSubmit:async o=>{await Bt("TeamRecords",s._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:s.createdMs||Date.now()}),tt(),U("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),r=n.indexOf(":"),i=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(i==="News"){const s=y.news.find(o=>o._docId===a);if(!s)return;Nt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await Bt("News",s._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:s.createdMs||Date.now()}),tt(),U("News updated")}})}else if(i==="Updates"){const s=y.updates.find(o=>o._docId===a);if(!s)return;Nt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:s.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:s.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await Bt("Updates",s._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:s.date||new Date().toISOString().slice(0,10),createdMs:s.createdMs||Date.now()}),tt(),U("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=y.honours.find(r=>r._docId===e.dataset.adminEditHonour);n&&Nt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const i=r.photo?await je(r.photo,900,.78):n.image||J.logoPath;await Bt("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:i,order:n.order||99}),tt(),U("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=y.gallery.find(r=>r._docId===e.dataset.adminEditGallery);n&&Nt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const i=r.photo?await je(r.photo,960,.72):n.image;await Bt("Gallery",n._docId,{image:i,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),tt(),U("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=y.socials.find(r=>r._docId===e.dataset.adminEditSocial);n&&Nt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await Bt("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),tt(),U("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),r=n[0]||"",i=n[1]||"",a=n[2]||"0";if(!r||!i)return;const s=async()=>{await Fu(r,i,a==="1"),tt(),U(a==="1"?"Pinned to Home":"Unpinned")};try{await s()}catch(o){if(zt(o)){Ce(s);return}U((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),r=n.indexOf(":"),i=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(!i||!a){U("Invalid record identifier");return}const s=async()=>{await Iu(i,a),tt(),U("Deleted")};yn({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:s,onPermissionDenied:()=>Ce(s)})})}))}function Ce(t){ye({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await Eu(e.email,e.password),typeof t=="function"?await t():(tt(),U("Firebase Cloud Sync connected"))}})}function Nt(t){let e=null;ye({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>Ce(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function zc(t=null){const e=new Map((y.availability||[]).map(d=>[d.playerId,String(d.status||"").toUpperCase()])),n=d=>{const p=e.get(d)||"";return p==="AVAILABLE"?0:p==="UNAVAILABLE"?2:1},r=[...y.players].sort((d,p)=>{const u=n(d.id)-n(p.id);return u!==0?u:Number(d.order||999)-Number(p.order||999)}),i=new Set(Array.isArray(t==null?void 0:t.players)?t.players:[]),a=new Set(Array.isArray(t==null?void 0:t.subs)?t.subs.filter(d=>!i.has(d)):[]);!t&&!i.size&&(r.filter(d=>e.get(d.id)!=="UNAVAILABLE").slice(0,11).forEach(d=>i.add(d.id)),r.filter(d=>!i.has(d.id)&&e.get(d.id)!=="UNAVAILABLE").slice(0,4).forEach(d=>a.add(d.id)));let s=(t==null?void 0:t.title)||"Playing XI",o=(t==null?void 0:t.match)||"",l=!1;const c=()=>`
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${f(s)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${f(o)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${i.size}/11 · Subs: ${a.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${r.map(d=>{const p=e.get(d.id)||"NOT SET",u=i.has(d.id),h=a.has(d.id),m=p==="AVAILABLE"?"Available":p==="UNAVAILABLE"?"Unavailable":"Not Set";return`
            <div class="rdmSmartXiRow${u?" is-xi":h?" is-sub":""}">
              <div class="rdmSmartXiInfo">
                <strong>${f(E(d.name))} <span style="font-weight:500;color:var(--ink-muted);">(${f(d.id)})</span></strong>
                <small>${f(E(d.role))} · ${f(m)}</small>
              </div>
              <div class="rdmSmartXiPicks">
                <button type="button" class="rdmXiToggleBtn${u?" is-active":""}" data-smart-xi="${f(d.id)}">XI</button>
                <button type="button" class="rdmXiToggleBtn${h?" is-sub-active":""}" data-smart-sub="${f(d.id)}">Sub</button>
              </div>
            </div>
          `}).join("")}
      </div>
      <div class="equalBtnGrid" style="margin-top:8px;">
        <button type="button" class="btnPrimary btnSm" id="btnSmartXiSave">${t?"Update Playing XI":"Publish Playing XI"}</button>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiCancel">Cancel</button>
      </div>
    </div>
  `;Jt({title:t?"Smart Playing XI · Edit":"Smart Playing XI Selector",subtitle:"Players sorted by Match Availability — pick 11 XI + up to 4 Subs",wide:!0,bodyHtml:c(),onReady:(d,p)=>{const u=d.querySelector(".customSheetBody"),h=()=>{var b,g;s=((b=u.querySelector("#smartXiTitle"))==null?void 0:b.value)??s,o=((g=u.querySelector("#smartXiMatch"))==null?void 0:g.value)??o,u.innerHTML=c(),m()},m=()=>{var b,g,S;(b=u.querySelector("#btnSmartXiAutoFill"))==null||b.addEventListener("click",()=>{i.clear(),a.clear(),r.filter(w=>e.get(w.id)!=="UNAVAILABLE").slice(0,11).forEach(w=>i.add(w.id)),r.filter(w=>!i.has(w.id)&&e.get(w.id)!=="UNAVAILABLE").slice(0,4).forEach(w=>a.add(w.id)),h()}),u.querySelectorAll("[data-smart-xi]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartXi;if(i.has(k))i.delete(k);else{if(i.size>=11){U("Playing XI already has 11 players");return}a.delete(k),i.add(k)}h()})}),u.querySelectorAll("[data-smart-sub]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartSub;if(a.has(k))a.delete(k);else{if(a.size>=4){U("Maximum 4 substitutes allowed");return}i.delete(k),a.add(k)}h()})}),(g=u.querySelector("#btnSmartXiCancel"))==null||g.addEventListener("click",p),(S=u.querySelector("#btnSmartXiSave"))==null||S.addEventListener("click",async()=>{var _,q;if(l)return;const w=String(((_=u.querySelector("#smartXiTitle"))==null?void 0:_.value)||"Playing XI").trim()||"Playing XI",k=String(((q=u.querySelector("#smartXiMatch"))==null?void 0:q.value)||"").trim(),$=r.map(C=>C.id).filter(C=>i.has(C)).slice(0,11),A=r.map(C=>C.id).filter(C=>a.has(C)&&!$.includes(C)).slice(0,4);if($.length!==11){U(`Select 11 players for Playing XI (${$.length}/11 selected)`);return}l=!0;try{await Bt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:$,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),p(),tt(),U(t?"Playing XI updated":"Playing XI published")}catch(C){zt(C)?Ce(async()=>{await Bt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:$,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),p(),tt(),U(t?"Playing XI updated":"Playing XI published")}):U((C==null?void 0:C.message)||"Unable to save Playing XI")}finally{l=!1}})};m()}})}function Kc(t=null){Nt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await Bt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),tt(),U("Match saved")}})}function ag(t){if(t==="liveScorer")return Ms("");if(t==="addMatch")return Kc(null);if(t==="addNews")return Nt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await Bt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),tt(),U("News added")}});if(t==="addUpdate")return Nt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await Bt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),tt(),U("Update saved")}});if(t==="addGallery")return Nt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await je(e.photo,960,.72);await Bt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),tt(),U("Photo uploaded")}});if(t==="addPlayer"){const e=y.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return Nt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const i=r.photo?await je(r.photo,700,.74):"",a=Date.now();await Bt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:i,socials:[],order:y.players.length+1,active:!0,createdMs:a,updatedMs:a}),tt(),U("Player added")}})}if(t==="addLineup")return zc(null);if(t==="addHonour")return Nt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await je(e.photo,900,.78):J.logoPath;await Bt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:y.honours.length+1}),tt(),U("Honour saved")}});if(t==="addTournament")return Nt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await Bt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),tt(),U("Tournament added")}});if(t==="addRecord")return Nt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await Bt("TeamRecords",null,{...e,createdMs:Date.now()}),tt(),U("Record saved")}});if(t==="editAppConfig")return Nt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:Pr(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(y.appVersionCode||Mt.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:y.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Kr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:B0()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!y.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await je(e.logoPhoto,600,.8):"";await Nu({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),tt(),U("APK update settings synced to all devices")}});if(t==="addSocial")return Nt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await Bt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:y.socials.length+1}),tt(),U("Social channel added")}})}function og(t=""){const n=ua(y.players,y.stats,y.matches,y.achievements).ranked;if(!n.length){U("No squad players available to compare");return}let r=t&&n.some(s=>s.p.id===t)?t:n[0].p.id,i=(n.find(s=>s.p.id!==r)||n[0]).p.id;const a=()=>{const s=n.find(h=>h.p.id===r)||n[0],o=n.find(h=>h.p.id===i)||n[Math.min(1,n.length-1)]||s,l=nr(s.p.image,Et()),c=nr(o.p.image,Et()),d=h=>n.map(m=>`
      <option value="${f(m.p.id)}" ${m.p.id===h?"selected":""}>${f(E(m.p.name))} (${f(ie[m.p.id]||m.p.id)})</option>
    `).join(""),u=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["Balls Faced",s.s.ballsFaced||0,o.s.ballsFaced||0,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([h,m,b,g,S,w])=>{const k=Number(S!==void 0?S:m),$=Number(w!==void 0?w:b);let A=!1,_=!1;return g==="high"||g==="none"&&S!==void 0?k>$?A=!0:$>k&&(_=!0):g==="low"&&k>0&&$>0&&(k<$?A=!0:$<k&&(_=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${A?" is-leader":""}">${f(String(m))}</div>
          <div class="compareMetricLabel">${f(h)}</div>
          <div class="compareVal num${_?" is-leader":""}">${f(String(b))}</div>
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
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${f(l.src)}" alt="${f(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${s.potmCount>0?er(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(E(s.p.name))}</strong>
            <span>${f(E(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${f(c.src)}" alt="${f(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${o.potmCount>0?er(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(E(o.p.name))}</strong>
            <span>${f(E(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${u}</div>
    `};Jt({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:a(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",p=>{r=p.target.value,o.innerHTML=a(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",p=>{i=p.target.value,o.innerHTML=a(),l()})};l()}})}const ko="RDM_SCORER_UNDO_";function Ba(t){if(!t)return[];try{const e=localStorage.getItem(`${ko}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Li(t,e){if(t)try{localStorage.setItem(`${ko}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${ko}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function Ni(t){var n,r,i,a;const e=new Set;return y.players.forEach(s=>{s!=null&&s.name&&e.add(E(s.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((i=t==null?void 0:t.bw)==null?void 0:i.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),[...e].map(s=>`<option value="${f(s)}">`).join("")}function sg(t,e=new Set){var a,s,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),i=c=>{const d=String(c||"").trim();if(!d)return;const p=d.toLowerCase();r.has(p)||(r.add(p),n.push(d))};return y.players.forEach(c=>i(E((c==null?void 0:c.name)||""))),(((a=t==null?void 0:t.bt)==null?void 0:a.R)||[]).forEach(c=>i(c==null?void 0:c.n)),(((s=t==null?void 0:t.bt)==null?void 0:s.O)||[]).forEach(c=>i(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>i(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>i(c==null?void 0:c.n)),n.slice(0,14)}async function Yc(t,e){const n=T0(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${E(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),U("Scorecard summary copied to share!")}catch{U("Unable to copy scorecard")}}function Xc(t){const e=()=>y.matches.find(s=>s._docId===t),n=e();if(!n){U("Match not found");return}let r="strategy",i="ALL";const a=s=>{const l=Qt(s)==="LIVE",c=E(s.opponent||"Opponent"),d=$n(s),p=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),u=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),h=v0(s.partnerships||""),m=(S,w,k,$)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${f(w)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${S.map(A=>{var C;const _=A.b>0?(A.r/A.b*100).toFixed(1):"0.0",q=l&&((C=d.live)==null?void 0:C.str)&&A.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${f(A.n)}${q?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${f(A.out||"not out")}</div></td><td><strong>${A.r}</strong></td><td>${A.b}</td><td>${A.f4}</td><td>${A.f6}</td><td>${_}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${$} (Wd ${k.wd}, Nb ${k.nb}, B ${k.b}, Lb ${k.lb}${k.p?`, Pen ${k.p}`:""})</div>
        </div>
      `,b=(S,w)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${f(w)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${S.map(k=>{const $=k.b>0?(k.r/(k.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${f(k.n)}</strong></td><td>${se(k.b)}</td><td>${k.m}</td><td>${k.r}</td><td><strong>${k.w}</strong></td><td>${$}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const S=d.lastCompletedOver;g=`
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
              <small>${d.bowlerRow?`${se(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(Xr).join("")}
            </div>
          `:""}
          ${S?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${S.o} · ${f(S.b)}): <strong>${S.r} run${S.r===1?"":"s"}</strong>, ${S.w} wkt · Score: <strong>${S.t}/${S.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${d.last6Runs} runs</strong> (${d.last6Wkts} wkt${d.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${d.last12Runs} runs</strong> · Wickets in hand: <strong>${d.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${s.date?`<div><strong>Schedule:</strong> ${f([s.date,s.time,s.venueName||s.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${s.tossWinner&&s.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${f(s.tossWinner)} opted to ${f(s.tossDecision||"bat")}</div>`:""}
          ${s.result?`<div><strong>Result:</strong> ${f(E(`${s.result}${s.margin?" · "+s.margin:""}`))}</div>`:""}
          ${s.potm?`<div><strong>Player of the Match:</strong> ${f(E(s.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const S=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,w=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&w.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const k=w.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${w.map(_=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${_.w}${_.w===1?"st":_.w===2?"nd":_.w===3?"rd":"th"} wkt</strong> · ${f(_.b1)} &amp; ${f(_.b2)}${_.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${_.r} (${_.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",$=d.fow.R.length||d.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${d.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${f(d.fow.R.join(" · "))}</div>`:""}
          ${d.fow.O.length?`<div><strong>${f(c)}:</strong> ${f(d.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",A=S?"":`
        ${s.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.batting)}</pre></div>`:""}
        ${s.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.bowling)}</pre></div>`:""}
        ${h?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(h)}</pre></div>`:""}
        ${s.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.fow)}</pre></div>`:""}
      `;g=S?`${m(d.batters.R,"RDM",d.rSide.x,p)}${b(d.bowlers.O,c)}${m(d.batters.O,c,d.oSide.x,u)}${b(d.bowlers.R,"RDM")}${k}${$}`:A||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=_0(d,c);else{const S=[...d.recentBalls].reverse().filter(k=>i==="BOUNDARY"?k.code==="4"||k.code==="6":i==="WICKET"?k.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${i==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${i==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${i==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${S.length?`<div class="stackList">${S.map(k=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${Xr(k.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${f(k.over)} · ${f(k.text||k.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${f(k.bowler||"")} to ${f(k.batter||"")}</span>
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
      <div class="liveActionBar" style="margin-top:12px;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${Qt(s)==="COMPLETED"||s.ourScore||s.oppScore?'<button type="button" class="btnSecondary btnSm" data-sheet-match-poster>Result Poster</button>':""}
        ${Dt()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};Jt({title:`RDM vs ${E(n.opponent||"Opponent")}`,subtitle:`${Qt(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:a(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var u,h,m;l.querySelectorAll("[data-live-sc-tab]").forEach(b=>{b.addEventListener("click",()=>{r=b.dataset.liveScTab||"strategy";const g=e();g&&(l.innerHTML=a(g),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(b=>{b.addEventListener("click",()=>{i=b.dataset.ballFilter||"ALL";const g=e();g&&(l.innerHTML=a(g),c())})}),(u=l.querySelector("[data-sheet-share-scorecard]"))==null||u.addEventListener("click",()=>{const b=e();b&&Yc(b,$n(b))}),(h=l.querySelector("[data-sheet-match-poster]"))==null||h.addEventListener("click",async()=>{const b=e();if(b)try{await Wo({match:b,liveState:ur(b),brandLogo:Et()})}catch{U("Unable to export match poster")}}),(m=l.querySelector("[data-sheet-open-scorer]"))==null||m.addEventListener("click",()=>{o(),Ms(t)})};c();const d=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const u=e();u&&(l.innerHTML=a(u),c())};window.addEventListener("rdm-matches-updated",d);const p=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",d),p.disconnect())});p.observe(document.body,{childList:!0})}})}function Ms(t=""){if(!Dt()){U("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,i="",a="",s=!1;const o=()=>y.matches.find(u=>u._docId===e)||null,l=u=>ur(u)||So(u),c=(u,h)=>{if(!u||!h)return;const m=Ba(u);m.push(JSON.stringify(h)),Li(u,m)},d=()=>{var b,g;const u=y.matches.filter(S=>Qt(S)!=="CANCELLED"),h=(b=y.players[0])!=null&&b.name?E(y.players[0].name):"Rehan Akhtar",m=(g=y.players[2])!=null&&g.name?E(y.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${f(h)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${f(m)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${Ni(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${u.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${u.slice(0,10).map(S=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${f(E(S.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${f(E(S.matchStatus||S.status||"Match"))} · ${f(S.ourScore||"0/0")} vs ${f(S.oppScore||"0/0")} · ${f(S.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${f(S._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},p=u=>{const h=l(u),m=$n(u),b=E(u.opponent||"Opponent"),g=Ba(e).length,S=Ni(h),w=m.batKey,k=w==="R"?"O":"R",$=(h.bt[w]||[]).filter(M=>M.out==="retired hurt"||M.out==="not out"&&M.n!==h.str&&M.n!==h.nstr),A=(h.bw[k]||[]).map(M=>M.n).filter(M=>M&&M.toLowerCase()!==(h.bwl||"").toLowerCase()),_=new Set((h.bt[w]||[]).filter(M=>M.out&&M.out!=="not out"&&M.out!=="retired hurt").map(M=>M.n)),q=sg(h,_),C=n!=="NONE"?`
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
    `:"",T=m.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${A.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${A.slice(0,6).map(M=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${f(M)}">${f(M)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",D=i==="STR"?`Edit / Change Striker (${h.str||"TBA"})`:i==="NSTR"?`Edit / Change Non-Striker (${h.nstr||"TBA"})`:i==="BWL"?`Edit / Change Bowler (${h.bwl||"TBA"})`:"",z=i?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${f(D)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${f(i==="STR"?h.str:i==="NSTR"?h.nstr:h.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${q.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${q.slice(0,8).map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${f(M)}">${f(M)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${h.inn} · ${h.bat==="RDM"?"RDM Batting":`${f(b)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${h.ov} Ov${h.tgt>0?` · Target ${h.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${f(m.ourDisplay)}</span>
          <span>${f(b)}: ${f(m.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${m.tone==="win"?"is-win":m.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${f(m.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${f(m.crrText)}${m.target>0?` · RRR ${f(m.rrrText)}`:""} · P'ship ${h.pt.r} (${h.pt.b}b)</div>
        </div>
        ${h.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${h.cor||0}r)</span>${h.co.map(Xr).join("")}</div>`:""}
      </div>

      ${T}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${i==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${f(h.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${m.strikerRow?`${m.strikerRow.r} (${m.strikerRow.b}) · ${m.strikerRow.f4}×4 ${m.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${i==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${f(h.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${m.nonStrikerRow?`${m.nonStrikerRow.r} (${m.nonStrikerRow.b}) · ${m.nonStrikerRow.f4}×4 ${m.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${i==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${f(h.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${m.bowlerRow?`${se(m.bowlerRow.b)}-${m.bowlerRow.m}-${m.bowlerRow.r}-${m.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${z}
      ${C}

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
            ${$.length?`<div class="kdmChipRow" style="margin-top:4px;">${$.map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${f(M.n)}">${f(M.n)} (resume)</button>`).join("")}</div>`:""}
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${f(u.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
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
          ${h.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `};Jt({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?p(o()):d(),onReady:(u,h)=>{const m=u.querySelector(".customSheetBody"),b=()=>{const w=e?o():null;m.innerHTML=w?p(w):d(),S()},g=async(w,k={})=>{if(s||!e)return;const $=o();if($){s=!0;try{const A=Na($,w,k);await ya(e,A),tt(),b(),k.complete&&U("Match completed & synced live!")}catch(A){zt(A)?Ce(()=>b()):U((A==null?void 0:A.message)||"Unable to sync ball")}finally{s=!1}}},S=()=>{var A,_,q,C,T,D,z,M,I,Q,L,F,V,ot,P,v,H,R,N,X,rt,Z,et,dt,G;const w=m.querySelector("#liveQuickStartForm");if(w){m.querySelectorAll("[data-qs-overs]").forEach(O=>{O.addEventListener("click",()=>{const Y=m.querySelector("#qsOversInput");Y&&(Y.value=O.dataset.qsOvers)})});const B=()=>{var ct,pt;const O=(ct=m.querySelector("#qsTossWinner"))==null?void 0:ct.value,Y=(pt=m.querySelector("#qsTossDecision"))==null?void 0:pt.value,nt=m.querySelector("#qsBattingSide");nt&&O&&Y&&(nt.value=O==="RDM"&&Y==="BAT"||O==="OPP"&&Y==="BOWL"?"RDM":"OPP")};(A=m.querySelector("#qsTossWinner"))==null||A.addEventListener("change",B),(_=m.querySelector("#qsTossDecision"))==null||_.addEventListener("change",B),w.addEventListener("submit",async O=>{if(O.preventDefault(),!s){s=!0;try{const Y=new FormData(w),nt=String(Y.get("opponent")||"").trim(),ct=Math.max(1,Math.min(50,Number(Y.get("overs"))||20)),pt=String(Y.get("tossWinner")||"RDM"),K=String(Y.get("tossDecision")||"BAT"),st=String(Y.get("battingSide")||"RDM"),gt=String(Y.get("venueName")||"Mahuawan Ground").trim(),yt=String(Y.get("striker")||"").trim(),St=String(Y.get("nonStriker")||"").trim(),W=String(Y.get("bowler")||"").trim(),j={opponent:nt,overs:ct,tossWinner:pt==="OPP"?"OPPONENT":"RDM",tossDecision:K==="BOWL"?"BOWLING":"BATTING",venueName:gt,venue:gt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},at=So(j,{battingSide:st,oversLimit:ct,tossWinner:pt,tossDecision:K,striker:yt,nonStriker:St,bowler:W}),ut={...j,...Na(j,at)};e=await ya(null,ut),tt(),b(),U("Live match started!")}catch(Y){zt(Y)?Ce(()=>b()):U((Y==null?void 0:Y.message)||"Unable to start live match")}finally{s=!1}}})}m.querySelectorAll("[data-pick-live-match]").forEach(B=>{B.addEventListener("click",()=>{e=B.dataset.pickLiveMatch,b()})});const k=o();if(!k)return;m.querySelectorAll("[data-tap-edit-slot]").forEach(B=>{B.addEventListener("click",()=>{const O=B.dataset.tapEditSlot;i=i===O?"":O,b()})}),(q=m.querySelector("#btnCloseEditSlot"))==null||q.addEventListener("click",()=>{i="",b()}),m.querySelectorAll("[data-fill-edit-name]").forEach(B=>{B.addEventListener("click",()=>{const O=m.querySelector("#inpEditSlotName");O&&(O.value=B.dataset.fillEditName)})});const $=async B=>{var ct,pt;const O=(pt=(ct=m.querySelector("#inpEditSlotName"))==null?void 0:ct.value)==null?void 0:pt.trim();if(!O){U("Enter a player name");return}const Y=l(k);c(e,Y);const nt=La(Y,i,O,B);i="",await g(nt),U(B==="RENAME"?"Player renamed":"Player switched")};(C=m.querySelector("#btnEditSlotRename"))==null||C.addEventListener("click",()=>$("RENAME")),(T=m.querySelector("#btnEditSlotReplace"))==null||T.addEventListener("click",()=>$("REPLACE")),m.querySelectorAll("[data-quick-next-bowler]").forEach(B=>{B.addEventListener("click",async()=>{const O=l(k);c(e,O),await g(La(O,"BWL",B.dataset.quickNextBowler,"REPLACE")),U(`Bowler: ${B.dataset.quickNextBowler}`)})}),(D=m.querySelector("#btnConfirmNextBowler"))==null||D.addEventListener("click",async()=>{var Y,nt;const B=(nt=(Y=m.querySelector("#inpNextBowlerPrompt"))==null?void 0:Y.value)==null?void 0:nt.trim();if(!B){U("Select next bowler");return}const O=l(k);c(e,O),await g(La(O,"BWL",B,"REPLACE"))}),m.querySelectorAll("[data-toggle-extra]").forEach(B=>{B.addEventListener("click",()=>{const O=B.dataset.toggleExtra;n=n===O?"NONE":O,n!=="NB"&&(r=!1),b()})}),(z=m.querySelector("#btnClearExtraMod"))==null||z.addEventListener("click",()=>{n="NONE",r=!1,b()}),(M=m.querySelector("#btnToggleNbBye"))==null||M.addEventListener("click",()=>{r=!r,b()}),m.querySelectorAll("[data-score-runs]").forEach(B=>{B.addEventListener("click",async()=>{const O=Number(B.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&O===0){U("Bye/Leg Bye needs at least 1 run");return}const Y=l(k);c(e,Y);const nt=Sr(Y,{runs:O,extraType:n,nbBye:r});n="NONE",r=!1,await g(nt)})}),(I=m.querySelector("[data-score-custom-5]"))==null||I.addEventListener("click",async()=>{const B=l(k);c(e,B);const O=Sr(B,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(O)}),(Q=m.querySelector("#btnScrSwapStrike"))==null||Q.addEventListener("click",async()=>{const B=l(k);c(e,B),await g(k0(B))}),(L=m.querySelector("#btnScrUndo"))==null||L.addEventListener("click",async()=>{const B=Ba(e),O=B.pop();O&&(Li(e,B),await g(JSON.parse(O)),U("Undid last action"))}),m.querySelectorAll("[data-close-subpanel]").forEach(B=>{B.addEventListener("click",()=>{a="",b()})}),(F=m.querySelector("#btnScrToggleWicket"))==null||F.addEventListener("click",()=>{a=a==="WICKET"?"":"WICKET",b()}),(V=m.querySelector("#scrDismissal"))==null||V.addEventListener("change",B=>{const O=m.querySelector("#scrOutBatterWrap");O&&(O.style.display=B.target.value==="run out"?"block":"none")}),m.querySelectorAll("[data-fill-next-batter]").forEach(B=>{B.addEventListener("click",()=>{const O=m.querySelector("#scrNextBatter");O&&(O.value=B.dataset.fillNextBatter)})}),(ot=m.querySelector("#btnScrConfirmWicket"))==null||ot.addEventListener("click",async()=>{var gt,yt,St,W,j,at,ut;const B=l(k),O=((gt=m.querySelector("#scrDismissal"))==null?void 0:gt.value)||"b",Y=((yt=m.querySelector("#scrOutSide"))==null?void 0:yt.value)||"STR",nt=((W=(St=m.querySelector("#scrFielder"))==null?void 0:St.value)==null?void 0:W.trim())||"",ct=Number((j=m.querySelector("#scrWicketRuns"))==null?void 0:j.value)||0,pt=((ut=(at=m.querySelector("#scrNextBatter"))==null?void 0:at.value)==null?void 0:ut.trim())||"";c(e,B),a="";const K=n;n="NONE",r=!1;const st=Sr(B,{runs:ct,extraType:K,isWicket:!0,dismissal:O,fielder:nt,outSide:Y,nextBatter:pt});await g(st)}),(P=m.querySelector("#btnScrRetireToggle"))==null||P.addEventListener("click",()=>{a=a==="RETIRE"?"":"RETIRE",b()}),(v=m.querySelector("#btnScrConfirmRetire"))==null||v.addEventListener("click",async()=>{var nt,ct,pt;const B=l(k),O=((nt=m.querySelector("#scrRetireWho"))==null?void 0:nt.value)||"STR",Y=((pt=(ct=m.querySelector("#scrRetireNext"))==null?void 0:ct.value)==null?void 0:pt.trim())||"";c(e,B),a="",await g($0(B,{who:O,nextBatter:Y}))}),(H=m.querySelector("#btnScrPenaltyToggle"))==null||H.addEventListener("click",()=>{a=a==="PENALTY"?"":"PENALTY",b()}),(R=m.querySelector("#btnScrConfirmPenalty"))==null||R.addEventListener("click",async()=>{var nt,ct,pt;const B=l(k),O=Math.max(1,Number((nt=m.querySelector("#scrPenaltyRuns"))==null?void 0:nt.value)||5),Y=((pt=(ct=m.querySelector("#scrPenaltyNote"))==null?void 0:ct.value)==null?void 0:pt.trim())||"";c(e,B),a="",await g(Sr(B,{runs:O,extraType:"PEN",commentary:Y?`Penalty +${O} (${Y})`:""}))}),(N=m.querySelector("#btnScrSwitchInnings"))==null||N.addEventListener("click",()=>{a=a==="INNINGS"?"":"INNINGS",b()}),(X=m.querySelector("#btnScrConfirmInnings"))==null||X.addEventListener("click",async()=>{var Y,nt,ct,pt,K,st;const B=l(k);c(e,B),a="";const O=P0(B,{striker:((nt=(Y=m.querySelector("#scrInnStriker"))==null?void 0:Y.value)==null?void 0:nt.trim())||"",nonStriker:((pt=(ct=m.querySelector("#scrInnNonStriker"))==null?void 0:ct.value)==null?void 0:pt.trim())||"",bowler:((st=(K=m.querySelector("#scrInnBowler"))==null?void 0:K.value)==null?void 0:st.trim())||""});await g(O),U("2nd Innings started")}),(rt=m.querySelector("#btnScrFinishToggle"))==null||rt.addEventListener("click",()=>{a=a==="FINISH"?"":"FINISH",b()}),(Z=m.querySelector("#btnScrFinishPoster"))==null||Z.addEventListener("click",async()=>{try{await Wo({match:k,liveState:l(k),brandLogo:Et()})}catch{U("Unable to export match poster")}}),(et=m.querySelector("#btnScrConfirmFinish"))==null||et.addEventListener("click",async()=>{var K,st,gt,yt;const B=l(k),O=((K=m.querySelector("#scrFinishResult"))==null?void 0:K.value)||"",Y=((gt=(st=m.querySelector("#scrFinishPotm"))==null?void 0:st.value)==null?void 0:gt.trim())||"",nt=!!((yt=m.querySelector("#scrFinishAutoSync"))!=null&&yt.checked);let ct=!!k.statsSynced;try{!ct&&localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"&&(ct=!0)}catch{}a="";const pt=Na(k,B,{complete:!0,result:O,potm:Y});nt&&!ct&&(pt.statsSynced=!0,pt.note=k.note||"");try{if(await ya(e,pt),nt&&!ct){const St=y0({match:k,liveState:B,players:y.players,stats:y.stats});for(const W of St)await Bt("PlayerStats",W.playerId,W.payload);try{localStorage.setItem(`rdm_apk_stats_synced_${e}`,"1")}catch{}St.length?U(`Match finished · ${St.length} player stats synced!`):U("Match completed & synced live!")}else U("Match completed & synced live!");tt(),h()}catch(St){zt(St)?Ce(()=>b()):U((St==null?void 0:St.message)||"Unable to finish match")}}),(dt=m.querySelector("#btnScrShare"))==null||dt.addEventListener("click",()=>{Yc(k,$n(k))}),(G=m.querySelector("#btnScrViewPublic"))==null||G.addEventListener("click",()=>{h(),Xc(e)})};S()}})}async function Jc(t){const e=Rt(),n=e?await qd():!0;Ku({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>Vi(),onSubscribeProgress:r=>Vd(r),onDownload:async()=>e?await Hd(t.apkUrl||Kr()):(Gi(t.apkUrl||Kr()),U(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function In(t=!1){const e=zn();if(!e.hasUpdate)return t&&U(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await ru({checkResult:e,forcePrompt:t,onPrompt:r=>Jc(r)});return!!(n!=null&&n.prompted)}function ig(){if(Uc())return;const t=Date.now();if(t-x.lastBackPressAt<2e3){Ud();return}x.lastBackPressAt=t,U("Press back again to exit RDM Official")}function lg(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:650)}async function cg(){Dn(x.theme),Uu(a=>{const s=(y.players||[]).find(o=>String((o==null?void 0:o.id)||"")===String(a||"").trim());return s!=null&&s.image?sr(s.image):""}),Vu(),lg(),requestAnimationFrame(()=>hr());try{const a=new URLSearchParams(window.location.search).get("key")||"";if(a.trim()){const s=await dd(a);(s==null?void 0:s.role)==="admin"?(x.portalMode="admin",x.screen="portalAuth"):(s==null?void 0:s.role)==="player"&&s.playerId&&(x.portalMode="player",x.portalPlayerId=s.playerId,x.screen="playerPortal")}}catch{}const t=xs();ht.length=0,t.screen==="public"&&(t.publicTab||"home")!=="home"?ht.push({...t,screen:"public",publicTab:"home",detailPlayerId:null},t):ht.push(t);try{window.history.replaceState({rdmIdx:ht.length-1},"",re(t))}catch{}window.addEventListener("popstate",()=>{if(De()){cl();try{window.history.pushState({rdmIdx:ht.length-1},"",re(ht[ht.length-1]))}catch{}return}if(x.drawerOpen){be(!1);try{window.history.pushState({rdmIdx:ht.length-1},"",re(ht[ht.length-1]))}catch{}return}ht.length>1&&(ht.pop(),zr(ht[ht.length-1]))}),await Fd(ig),Xd().then(a=>{x.biometricAvailable=!!a}).catch(()=>{}),window.addEventListener("rdm-pwa-ready",()=>{x.screen==="subpage"&&x.morePage==="download"&&tt()}),await Ht();const e=async()=>{try{if(await Ki(),!up())return;if((await Cr()).allRuntimeGranted){to();return}Rt()&&(to(),await zi());return}catch{}};function n(){const a=document.getElementById("btnOpenAlerts");if(!a)return;const s=kl();let o=a.querySelector(".topAlertDot");s>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),a.appendChild(o)):s===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),i=!1;mr(y).catch(()=>{}),e(),ja().then(a=>{var s;(s=a==null?void 0:a.otaResult)!=null&&s.updated&&U(`Updated silently to v${a.otaResult.otaVersion||""}`),In(!1)}).catch(()=>{}),Gd(()=>{Ht().then(()=>{mr(y).catch(()=>{}),De()?i=!0:tt()}).catch(()=>{});const a=Date.now();a-r<3e4||(r=a,ja().then(()=>{In(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{_r().catch(()=>{}),Ht().then(()=>{mr(y).catch(()=>{}),De()?i=!0:tt()}).catch(()=>{})}),window.addEventListener("offline",()=>{De()||tt()}),window.addEventListener("rdm-sync-queue-changed",()=>{De()||tt()}),window.addEventListener("rdm-overlay-closed",()=>{i&&!De()&&(i=!1,tt(),In(!1))}),Au(()=>{mr(y).catch(()=>{});const a=document.activeElement,s=a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT");!De()&&!s?(i=!1,tt(),In(!1)):i=!0}),Tu(({role:a,playerId:s,verified:o})=>{if(o&&a==="player"&&s&&(x.portalPlayerId=s,x.screen==="playerAuth")){x.portalMode="player",$t({screen:"playerPortal"},{replace:!0}),hr();return}x.portalMode==="admin"?o&&a==="admin"?$t({screen:"admin",adminTab:"overview"},{replace:!0}):$t({screen:"portalAuth"},{replace:!0}):x.screen==="portalAuth"&&o&&a==="admin"?$t({screen:"admin",adminTab:"overview"},{replace:!0}):x.screen==="admin"&&!(o&&a==="admin")?$t({screen:"portalAuth"},{replace:!0}):x.screen==="playerPortal"&&!Je(x.portalPlayerId||Me())?$t({screen:"playerAuth",playerAuthSelectedId:x.portalPlayerId||Me()||"RDM001"},{replace:!0}):tt(),hr()}),setTimeout(()=>hr(),1200)}cg();ad();export{xo as W};
