(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const Qc=[{top:"7%",left:"10%",size:13,color:"#F59E0B",delay:"0s"},{top:"14%",right:"9%",size:12,color:"#7C3AED",delay:"0.8s"},{top:"26%",left:"5%",size:10,color:"#E11D48",delay:"1.6s"},{top:"35%",right:"5%",size:11,color:"#0D9488",delay:"1.1s"},{top:"46%",left:"6%",size:12,color:"#2563EB",delay:"0.4s"},{top:"57%",right:"7%",size:13,color:"#E11D48",delay:"0.5s"},{top:"69%",left:"9%",size:11,color:"#F59E0B",delay:"1.9s"},{top:"81%",right:"11%",size:12,color:"#0D9488",delay:"1.3s"},{top:"90%",left:"16%",size:10,color:"#7C3AED",delay:"0.9s"}],Zc=[{top:"5%",left:"34%",size:5,color:"#2563EB"},{top:"11%",left:"72%",size:5,color:"#F59E0B"},{top:"22%",right:"16%",size:4,color:"#0D9488"},{top:"31%",right:"8%",size:5,color:"#E11D48"},{top:"42%",left:"4%",size:5,color:"#0D9488"},{top:"52%",left:"18%",size:4,color:"#7C3AED"},{top:"63%",right:"5%",size:5,color:"#2563EB"},{top:"74%",left:"5%",size:5,color:"#D97706"},{top:"84%",right:"22%",size:4,color:"#E11D48"},{top:"93%",right:"34%",size:5,color:"#0284C7"}],td=[{top:"20%",left:"2.5%",color:"#7C3AED",svg:'<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="1.6"/>',cls:"rdmFloatMid"},{top:"49%",right:"2.5%",color:"#0D9488",svg:'<polygon points="12,3 22,20 2,20" fill="none" stroke="currentColor" stroke-width="1.6"/>',cls:"rdmFloatSlow"},{top:"76%",left:"3%",color:"#F59E0B",svg:'<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/>',cls:"rdmFloatMid"}];function ha(t){return`top:${t.top};${t.left?`left:${t.left};`:""}${t.right?`right:${t.right};`:""}`}function ed(){let t=document.getElementById("rdmApkDeskDecor");if(t&&t.dataset.v==="5")return;t&&t.remove(),t=document.createElement("div"),t.id="rdmApkDeskDecor",t.dataset.v="5",t.className="rdmApkDeskDecor",t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;";const e=Qc.map(s=>`<svg viewBox="0 0 24 24" class="rdmApkSparkle rdmTwinkle" style="position:absolute;${ha(s)}width:${s.size}px;height:${s.size}px;color:${s.color};animation-delay:${s.delay};pointer-events:none;"><path fill="currentColor" d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6L12 1z"/></svg>`).join(""),n=Zc.map(s=>`<span class="rdmApkDot" style="position:absolute;${ha(s)}width:${s.size}px;height:${s.size}px;border-radius:9999px;background:${s.color};pointer-events:none;"></span>`).join(""),r=td.map(s=>`<svg viewBox="0 0 24 24" class="rdmApkShape ${s.cls}" style="position:absolute;${ha(s)}width:17px;height:17px;color:${s.color};pointer-events:none;">${s.svg}</svg>`).join("");t.innerHTML=`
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
  `,document.body.insertBefore(t,document.body.firstChild)}const Rs=["#2563EB","#0D9488","#D97706","#7C3AED"];function nd(){return`<svg aria-hidden="true" class="rdmApkBannerCollage" viewBox="0 0 480 160" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:0.24;">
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
  </svg>`}function Ls(){document.querySelectorAll(".heroBannerCard, .apkPosterBanner").forEach(t=>{t.dataset.rdmBannerDecor!=="3"&&(t.querySelectorAll(".rdmApkBannerHairline,.rdmApkBannerCollage").forEach(e=>e.remove()),t.dataset.rdmBannerDecor="3",t.insertAdjacentHTML("afterbegin",`<span class="rdmApkBannerHairline" aria-hidden="true" style="position:absolute;top:0;left:20px;right:20px;height:1.5px;pointer-events:none;z-index:2;"></span>${nd()}`))}),document.querySelectorAll(".kpiStripGrid > .kpiCardBtn").forEach((t,e)=>{if(t.dataset.rdmKpiDecor==="3")return;t.querySelectorAll(".rdmApkKpiHairline,.rdmApkKpiRingBg,.rdmApkMiniRing").forEach(r=>r.remove()),t.dataset.rdmKpiDecor="3";const n=Rs[e%Rs.length];t.style.setProperty("--kpi-hex",n),t.insertAdjacentHTML("beforeend",`
      <span class="rdmApkKpiHairline" aria-hidden="true" style="position:absolute;top:0;left:12px;right:12px;height:2.5px;pointer-events:none;"></span>
      <svg viewBox="0 0 90 90" class="rdmApkKpiRingBg" aria-hidden="true" style="position:absolute;right:-16px;bottom:-16px;width:74px;height:74px;opacity:0.13;pointer-events:none;">
        <circle cx="58" cy="58" r="28" fill="none" stroke="${n}" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="58" cy="58" r="16" fill="none" stroke="${n}" stroke-width="1.4"/>
        <circle cx="58" cy="58" r="4.5" fill="${n}"/>
      </svg>
    `)}),document.querySelectorAll(".rdmApkSparkDivider").forEach(t=>t.remove())}function rd(){ed(),Ls();const t=document.getElementById("appViewport")||document.getElementById("rdmAppRoot");if(t&&typeof MutationObserver=="function"){let e=0;new MutationObserver(()=>{clearTimeout(e),e=setTimeout(Ls,50)}).observe(t,{childList:!0,subtree:!0})}}const Ct={versionName:"1.3.1",versionCode:6},Bi="https://rehandominatorsmahuawan.github.io/metadata.json",ad="https://rehandominatorsmahuawan.github.io/version.json",od="https://rehandominatorsmahuawan.github.io/ota/manifest.json",sd=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],Ns={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Di(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(Ns,n)?Ns[n]:e}function Da(t="0.0.0",e="0.0.0"){const n=i=>String(i||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),s=n(e),a=Math.max(r.length,s.length,3);for(let i=0;i<a;i++){const o=r[i]||0,l=s[i]||0;if(o<l)return-1;if(o>l)return 1}return 0}const J={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:Ct.versionName,metadataUrl:Bi,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png?v=38000",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},ie={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Ia={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},Pe=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=Ia[t[0]])==null?void 0:n.nick)||"",bio:((r=Ia[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),ar=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],or=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function E(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,s=>n[s]||s);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(a,i,o,l)=>{var u;const c=((u=l.slice(o).match(/^[a-z]+/i))==null?void 0:u[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):i.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,a=>a.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function m(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function te(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function un(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/^data:image\//i.test(e)&&e.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function sr(t,e=""){const n=String(t||"").trim();return un(n)?e&&!un(e)?e:J.logoPath:n}const Ao=[{id:"royal",label:"Daylight Sapphire",desc:"Light · Crisp Porcelain & Sapphire",dark:!1,statusBg:"#F4F7FC",swatches:["#F4F7FC","#FFFFFF","#2563EB"]},{id:"emerald",label:"Heritage Emerald",desc:"Light · Ivory Canvas, Emerald & Gold",dark:!1,statusBg:"#F6FAF7",swatches:["#F6FAF7","#FFFFFF","#047857"]},{id:"midnight",label:"Midnight Slate",desc:"Dark · Deep Navy & Floodlight Blue",dark:!0,statusBg:"#080D19",swatches:["#080D19","#111A2E","#60A5FA"]},{id:"crimson",label:"Crimson Pitch",desc:"Dark · Team Obsidian, Crimson & Gold",dark:!0,statusBg:"#0F0A0E",swatches:["#0F0A0E","#1B1218","#F43F5E"]}],id=new Set(["dark","floodlight","obsidian","midnight","turf-night","amethyst","arctic-dark","graphite","carbon","night"]),ld=new Map(Ao.map(t=>[t.id,t]));function Po(t){const e=String(t||"").trim().toLowerCase();return e==="emerald"||e==="gold"||e==="jade"?"emerald":e==="crimson"||e==="crimson-night"||e==="rose"||e==="ember"?"crimson":id.has(e)?"midnight":"royal"}function xo(t){return ld.get(Po(t))||Ao[0]}async function cd(){return null}const On=new Uint8Array(512),Oa=new Uint8Array(256);(()=>{let t=1;for(let e=0;e<255;e++)On[e]=t,Oa[t]=e,t<<=1,t&256&&(t^=285);for(let e=255;e<512;e++)On[e]=On[e-255]})();function Ii(t,e){return t===0||e===0?0:On[Oa[t]+Oa[e]]}function dd(t){let e=[1];for(let n=0;n<t;n++){const r=new Array(e.length+1).fill(0),s=On[n];for(let a=0;a<e.length;a++)r[a]^=e[a],r[a+1]^=Ii(e[a],s);e=r}return e}function ud(t,e){const n=dd(e),r=new Uint8Array(t.length+e);r.set(t,0);for(let s=0;s<t.length;s++){const a=r[s];if(a!==0)for(let i=0;i<n.length;i++)r[s+i]^=Ii(n[i],a)}return r.slice(t.length)}const Oi={1:{size:21,cap:17,total:26,ec:7,blocks:1,align:[]},2:{size:25,cap:32,total:44,ec:10,blocks:1,align:[6,18]},3:{size:29,cap:53,total:70,ec:15,blocks:1,align:[6,22]},4:{size:33,cap:78,total:100,ec:20,blocks:1,align:[6,26]},5:{size:37,cap:106,total:134,ec:26,blocks:1,align:[6,30]},6:{size:41,cap:134,total:172,ec:18,blocks:2,align:[6,34]}};function pd(t){if(typeof TextEncoder<"u")return Array.from(new TextEncoder().encode(t));const e=[];for(let n=0;n<t.length;n++)e.push(t.charCodeAt(n)&255);return e}function hd(t){for(let e=1;e<=6;e++)if(t<=Oi[e].cap)return e;return 6}function md(t,e){const n=e.total-e.ec*e.blocks,r=Math.min(t.length,e.cap),s=[],a=(h,f)=>{for(let v=f-1;v>=0;v--)s.push(h>>v&1)};a(4,4),a(r,8);for(let h=0;h<r;h++)a(t[h],8);const i=n*8-s.length;for(let h=0;h<Math.min(4,Math.max(0,i));h++)s.push(0);for(;s.length%8!==0;)s.push(0);const o=[];for(let h=0;h<s.length;h+=8){let f=0;for(let v=0;v<8;v++)f=f<<1|s[h+v];o.push(f)}let l=0;for(;o.length<n;)o.push(l%2===0?236:17),l++;const c=Math.floor(n/e.blocks),u=[],p=[];for(let h=0;h<e.blocks;h++){const f=new Uint8Array(o.slice(h*c,(h+1)*c));u.push(f),p.push(ud(f,e.ec))}const d=[];for(let h=0;h<c;h++)for(let f=0;f<e.blocks;f++)d.push(u[f][h]);for(let h=0;h<e.ec;h++)for(let f=0;f<e.blocks;f++)d.push(p[f][h]);return d}function fd(t){const e=8|t&7;let n=e<<10;const r=1335;for(let s=14;s>=10;s--)n>>s&1&&(n^=r<<s-10);return(e<<10|n)^21522}function gd(t){const e=t.size,n=Array.from({length:e},()=>new Int8Array(e).fill(-1)),r=Array.from({length:e},()=>new Uint8Array(e)),s=(o,l,c)=>{o<0||o>=e||l<0||l>=e||(n[o][l]=c?1:0,r[o][l]=1)},a=(o,l)=>{for(let c=-1;c<=7;c++)for(let u=-1;u<=7;u++){const p=o+c,d=l+u;if(p<0||p>=e||d<0||d>=e)continue;const h=c===0||c===6||u===0||u===6,f=c>=2&&c<=4&&u>=2&&u<=4,v=c>=0&&c<=6&&u>=0&&u<=6;s(p,d,v&&(h||f)?1:0)}};a(0,0),a(0,e-7),a(e-7,0);for(let o=8;o<e-8;o++){const l=o%2===0?1:0;r[6][o]||s(6,o,l),r[o][6]||s(o,6,l)}const i=t.align;for(const o of i)for(const l of i)if(!(o===6&&l===6||o===6&&l===e-7||o===e-7&&l===6))for(let c=-2;c<=2;c++)for(let u=-2;u<=2;u++){const p=Math.max(Math.abs(c),Math.abs(u))===2||c===0&&u===0;s(o+c,l+u,p?1:0)}s(e-8,8,1);for(let o=0;o<9;o++)r[8][o]||(r[8][o]=1),r[o][8]||(r[o][8]=1);for(let o=0;o<8;o++)r[8][e-1-o]=1,o<7&&(r[e-1-o][8]=1);return{n:e,grid:n,reserved:r}}function bd(t,e,n){const r=t.n,s=t.grid.map(d=>Int8Array.from(d)),a=t.reserved;let i=0;const o=e.length*8,l=(d,h)=>{switch(n){case 0:return(d+h)%2===0;case 1:return d%2===0;case 2:return h%3===0;case 3:return(d+h)%3===0;case 4:return(Math.floor(d/2)+Math.floor(h/3))%2===0;case 5:return d*h%2+d*h%3===0;case 6:return(d*h%2+d*h%3)%2===0;default:return((d+h)%2+d*h%3)%2===0}};let c=!0;for(let d=r-1;d>0;d-=2){d===6&&d--;for(let h=0;h<r;h++){const f=c?r-1-h:h;for(let v=0;v<2;v++){const g=d-v;if(a[f][g])continue;let S=0;i<o&&(S=e[i>>3]>>7-(i&7)&1,i++),s[f][g]=l(f,g)?S^1:S}}c=!c}const u=fd(n),p=d=>u>>d&1;for(let d=0;d<=5;d++)s[8][d]=p(14-d);s[8][7]=p(8),s[8][8]=p(7),s[7][8]=p(6);for(let d=0;d<=5;d++)s[5-d][8]=p(d);for(let d=0;d<=7;d++)s[8][r-1-d]=p(d);for(let d=0;d<=6;d++)s[r-1-d][8]=p(14-d);return s}function yd(t){const e=t.length;let n=0;for(let r=0;r<e;r++){let s=1;for(let a=1;a<e;a++)t[r][a]===t[r][a-1]?s++:(s>=5&&(n+=3+(s-5)),s=1);s>=5&&(n+=3+(s-5))}for(let r=0;r<e;r++){let s=1;for(let a=1;a<e;a++)t[a][r]===t[a-1][r]?s++:(s>=5&&(n+=3+(s-5)),s=1);s>=5&&(n+=3+(s-5))}for(let r=0;r<e-1;r++)for(let s=0;s<e-1;s++){const a=t[r][s];a===t[r][s+1]&&a===t[r+1][s]&&a===t[r+1][s+1]&&(n+=3)}return n}function Fi(t){const e=pd(String(t||"https://rehandominatorsmahuawan.github.io/")),n=hd(e.length),r=Oi[n],s=md(e,r),a=gd(r);let i=null,o=1/0;for(let l=0;l<8;l++){const c=bd(a,s,l),u=yd(c);u<o&&(o=u,i=c)}return i}function Qr(t,e,n,r,s,a={}){const i=Fi(e),o=i.length,l=a.quietModules??2,c=o+l*2,u=s/c,p=a.fg||"#0F172A",d=a.bg||"#FFFFFF";t.save(),t.fillStyle=d,t.fillRect(n,r,s,s),t.fillStyle=p;for(let h=0;h<o;h++)for(let f=0;f<o;f++)if(i[h][f]===1){const v=n+(f+l)*u,g=r+(h+l)*u;t.fillRect(v,g,Math.ceil(u*1.02),Math.ceil(u*1.02))}t.restore()}function Ui(t,e=112,n={}){const r=Fi(t),s=r.length,a=n.quietModules??2,i=s+a*2,o=n.fg||"#0F172A",l=n.bg||"#FFFFFF";let c="";for(let u=0;u<s;u++)for(let p=0;p<s;p++)r[u][p]===1&&(c+=`M${p+a},${u+a}h1v1h-1z`);return`<svg viewBox="0 0 ${i} ${i}" width="${e}" height="${e}" shape-rendering="crispEdges" role="img" aria-label="Profile QR Code"><rect width="${i}" height="${i}" fill="${l}"/><path d="${c}" fill="${o}"/></svg>`}const Lt={matchTab:"commentary",commFilter:"ALL",recordsTab:"leaderboards",calYear:new Date().getFullYear(),calMonth:new Date().getMonth(),calSelected:""};function Bs(t){const e=String(t||"").trim().match(/(\d+)(?:\s*\/\s*(\d+))?/);return e?{runs:Number(e[1])||0,wkts:e[2]!==void 0?Number(e[2]):null}:null}function xr(t){const e=String((t==null?void 0:t.result)||(t==null?void 0:t.matchResult)||"").toLowerCase(),n=Bs(t==null?void 0:t.ourScore),r=Bs(t==null?void 0:t.oppScore);return/\b(won|win|beat|victory|champion)\b/.test(e)&&!/\b(lost|loss)\b/.test(e)?"W":/\b(lost|loss|defeat)\b/.test(e)?"L":/\b(tie|tied|draw|nr|no result|abandoned)\b/.test(e)?"T":n&&r&&String((t==null?void 0:t.ourScore)||"").trim()&&String((t==null?void 0:t.oppScore)||"").trim()?n.runs>r.runs?"W":n.runs<r.runs?"L":"T":""}function vd(t){const e=String((t==null?void 0:t.date)||(t==null?void 0:t.matchDate)||"").trim();if(!e)return"";if(/^\d{4}-\d{2}-\d{2}/.test(e))return e.slice(0,10);const n=Date.parse(e);if(!Number.isFinite(n))return"";const r=new Date(n);return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function Ds(t){const e=String(t||"").trim().toUpperCase();return e==="4"?"is-four":e==="6"?"is-six":e.includes("W")&&!e.startsWith("WD")?"is-wicket":e.startsWith("WD")||e.startsWith("NB")||e.startsWith("LB")||e.startsWith("B")?"is-extra":""}function ma(t,e){const n=String(t||"").trim().toUpperCase(),r=e?` by ${e}`:"";return n==="6"?["SIX! Over the boundary!",`Massive hit${r}`]:n==="4"?["FOUR! Crisp boundary!",`Raced to the rope${r}`]:n.includes("W")&&!n.startsWith("WD")?["WICKET! Breakthrough!",`Batter departs${r}`]:n.startsWith("WD")?["Wide ball",`Extra run${r}`]:n.startsWith("NB")?["No ball",`Extra run & free hit${r}`]:n==="0"||n==="•"||n==="."?["Dot ball",`Tight delivery${r}`]:/^[123]$/.test(n)?[`${n} run${n==="1"?"":"s"}`,`Rotating strike${r}`]:[`Ball: ${t||"0"}`,`Match update${r}`]}function Sd({state:t}){const e=t.matches||[],n=t.players||[],r=t.availability||[],s=e.find(d=>/live|progress|innings/i.test(String(d.status||d.matchStatus||"")))||e[0]||null,a={in:[],out:[],pending:[]};n.forEach(d=>{const h=r.find(v=>String(v.playerId||"").toUpperCase()===String(d.id||"").toUpperCase()),f=String((h==null?void 0:h.status)||"").toUpperCase();f==="AVAILABLE"||f==="IN"||f==="YES"?a.in.push(d):f==="UNAVAILABLE"||f==="OUT"||f==="NO"?a.out.push(d):a.pending.push(d)});const i=Math.max(1,n.length),o=e.find(d=>!xr(d))||s,l=(o==null?void 0:o.opponent)||"Next Match",c=(o==null?void 0:o.date)||"Date TBA",u=a.pending.map(d=>d.name).join(", "),p=encodeURIComponent(`Assalamu Alaikum Team RDM! Confirm availability for vs ${l} (${c}).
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
  `}function wd({state:t,parseLiveMatchState:e}){var a,i;const n=t.matches||[],r=n.find(o=>/live|progress|innings/i.test(String(o.status||o.matchStatus||"")))||n.find(o=>e==null?void 0:e(o))||n[0]||null;let s="";if(!r)s='<p class="sectionSub">No matches added yet.</p>';else{const o=e==null?void 0:e(r),l=[];if(o){(o.oh||[]).forEach((d,h)=>{const f=d.o??d.over??h+1;(Array.isArray(d.bl||d.balls)?d.bl||d.balls:[]).forEach((g,S)=>{const[w,k]=ma(g,d.b||d.bowler||"");l.push({over:`${Math.max(0,Number(f)-1)}.${S+1}`,tok:String(g),t:w,s:k})})});const p=Math.floor((((i=(a=o.s)==null?void 0:a[o.bat])==null?void 0:i.b)||0)/6);(o.co||[]).forEach((d,h)=>{const[f,v]=ma(d,o.bwl||"");l.push({over:`${p}.${h+1}`,tok:String(d),t:f,s:v})}),!l.length&&Array.isArray(o.rb)&&o.rb.forEach((d,h)=>{const[f,v]=ma(d,o.bwl||"");l.push({over:`#${h+1}`,tok:String(d),t:f,s:v})})}const c=l.reverse().filter(p=>{const d=p.tok.toUpperCase();return Lt.commFilter==="BOUNDARY"?d==="4"||d==="6":Lt.commFilter==="WICKET"?d.includes("W")&&!d.startsWith("WD"):!0}),u=o?((o.rb&&o.rb.length?o.rb:o.co)||[]).slice(-10):[];s=`
      <div class="suiteSubHead">
        <div>
          <strong>RDM vs ${m(r.opponent||"Opponent")}</strong>
          <span>${m(r.ourScore||"0/0")} vs ${m(r.oppScore||"0/0")}</span>
        </div>
        <div class="filterRow filterRowAuto" style="margin:0;">
          ${[["ALL","All"],["BOUNDARY","4s/6s"],["WICKET","Wkts"]].map(([p,d])=>`<button type="button" class="segTab ${Lt.commFilter===p?"active":""}" data-suite-comm="${p}">${d}</button>`).join("")}
        </div>
      </div>
      ${u.length?`<div class="suiteBalls">${u.map(p=>`<span class="suiteBallPill ${Ds(p)}">${m(p)}</span>`).join("")}</div>`:""}
      <div class="suiteCommList">
        ${c.length?c.slice(0,32).map(p=>`
          <div class="suiteCommRow">
            <span class="suiteCommOver num">${m(p.over)}</span>
            <span class="suiteBallPill ${Ds(p.tok)}">${m(p.tok)}</span>
            <div class="suiteCommCopy"><strong>${m(p.t)}</strong><span>${m(p.s)}</span></div>
          </div>
        `).join(""):'<p class="sectionSub">Use Live Match Scorer to stream ball-by-ball commentary here.</p>'}
      </div>
    `}return`
    <article class="rdmSeparateCard" data-suite-tone="blue">
      <span class="sectionKicker">Live Feed</span>
      <h3 class="sectionTitle is-sub">Ball-by-Ball Commentary</h3>
      <p class="rdmSuiteDesc">Real-time over feed synced directly from live match scoring.</p>
      ${s}
    </article>
  `}function kd({state:t}){const e=t.matches||[],n=Lt.calYear,r=Lt.calMonth,s=new Date(n,r,1).toLocaleDateString("en-IN",{month:"long",year:"numeric"}),a=new Date(n,r,1).getDay(),i=new Date(n,r+1,0).getDate(),o=new Map;e.forEach(u=>{const p=vd(u);p&&(o.has(p)||o.set(p,[]),o.get(p).push(u))});let l=["S","M","T","W","T","F","S"].map(u=>`<div class="suiteCalHead">${u}</div>`).join("");for(let u=0;u<a;u++)l+='<div class="suiteCalCell empty"></div>';for(let u=1;u<=i;u++){const p=`${n}-${String(r+1).padStart(2,"0")}-${String(u).padStart(2,"0")}`,h=(o.get(p)||[]).length>0;l+=`<button type="button" class="suiteCalCell ${h?"has-match":""} ${Lt.calSelected===p?"selected":""}" data-suite-day="${p}"><span>${u}</span>${h?'<i class="suiteCalDot"></i>':""}</button>`}const c=Lt.calSelected?o.get(Lt.calSelected)||[]:e.filter(u=>!xr(u)).slice(0,3);return`
    <article class="rdmSeparateCard" data-suite-tone="teal">
      <span class="sectionKicker">Fixture Calendar</span>
      <h3 class="sectionTitle is-sub">Schedule Calendar</h3>
      <p class="rdmSuiteDesc">Tap highlighted dates to inspect scheduled and completed matches.</p>
      <div class="suiteCalNav">
        <button type="button" class="btnSecondary btnSm" data-suite-cal="-1">‹</button>
        <strong>${m(s)}</strong>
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
  `}function $d({state:t}){const e=t.matches||[],n=t.honours||[],r=e.filter(a=>String(a.potm||"").trim()).slice(0,4),s=n.slice(0,4);return`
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
        ${s.length?s.map((a,i)=>`<div class="listRowItem"><div><strong style="font-size:0.86rem;">${m(a.title||a.tournament||"Champion")}</strong><span style="display:block;font-size:0.74rem;color:var(--ink-muted);">${m(a.year||"")}</span></div><button type="button" class="btnSecondary btnSm" data-suite-champ="${i}">Share</button></div>`).join(""):'<p class="sectionSub">Add team honours to unlock posters.</p>'}
      </div>
    </article>
  `}function Ad({state:t}){const e=t.players||[],n=t.stats||[],r=t.matches||[],s=e.map(i=>{const o=n.find(f=>String(f.playerId||"").toUpperCase()===String(i.id||"").toUpperCase())||{},l=Number(o.runs||0),c=Number(o.balls||o.ballsFaced||0),u=Number(o.wickets||0),p=Number(o.sixes||0),d=String(i.name||"").trim().toUpperCase(),h=r.filter(f=>String(f.potm||"").trim().toUpperCase()===d||String(f.potm||"").trim().toUpperCase()===String(i.id||"").toUpperCase()).length;return{name:i.name,runs:l,wkts:u,sixes:p,sr:c>0?l*100/c:0,motm:h}}),a=(i,o,l)=>`
    <div class="suiteBoardCard" style="margin-bottom:8px;">
      <h4>${m(i)}</h4>
      ${o.length?o.map((c,u)=>`<div class="suiteLeaderRow"><span>${u+1}. ${m(c.name)}</span><strong class="num">${m(l(c))}</strong></div>`).join(""):'<p class="sectionSub">No data yet</p>'}
    </div>
  `;return`
    <article class="rdmSeparateCard" data-suite-tone="amber">
      <span class="sectionKicker">Caps &amp; Leaders</span>
      <h3 class="sectionTitle is-sub">Season Leaderboards</h3>
      <p class="rdmSuiteDesc">Auto-updated Orange Cap, Purple Cap, sixes &amp; MOTM rankings.</p>
      ${a("Orange Cap · Top Runs",s.filter(i=>i.runs>0).sort((i,o)=>o.runs-i.runs).slice(0,5),i=>`${i.runs} R`)}
      ${a("Purple Cap · Top Wickets",s.filter(i=>i.wkts>0).sort((i,o)=>o.wkts-i.wkts).slice(0,5),i=>`${i.wkts} W`)}
      ${a("Most Sixes",s.filter(i=>i.sixes>0).sort((i,o)=>o.sixes-i.sixes).slice(0,5),i=>`${i.sixes} × 6`)}
      ${a("MOTM Leaders",s.filter(i=>i.motm>0).sort((i,o)=>o.motm-i.motm).slice(0,5),i=>`${i.motm} ★`)}
    </article>
  `}function Pd({state:t}){const e=t.matches||[],n=new Map,r=i=>{const o=i.toUpperCase();return n.has(o)||n.set(o,{name:i,p:0,w:0,l:0,t:0,pts:0}),n.get(o)};e.forEach(i=>{const o=xr(i);if(!o)return;const l=r("Rehan Dominators"),c=r(String(i.opponent||"Opponent").trim());l.p++,c.p++,o==="W"?(l.w++,l.pts+=2,c.l++):o==="L"?(l.l++,c.w++,c.pts+=2):(l.t++,c.t++,l.pts++,c.pts++)});const s=Array.from(n.values()).sort((i,o)=>o.pts-i.pts||o.w-i.w);return`
    <article class="rdmSeparateCard" data-suite-tone="emerald">
      <span class="sectionKicker">Standings</span>
      <h3 class="sectionTitle is-sub">Points Table</h3>
      <p class="rdmSuiteDesc">Auto-calculated team standings from completed results.</p>
      ${s.length?s.map((i,o)=>`<div class="listRowItem"><div><strong style="font-size:0.88rem;">${o+1}. ${m(i.name)}</strong><span style="display:block;font-size:0.75rem;color:var(--ink-muted);" class="num">${i.p}P · ${i.w}W · ${i.l}L · ${i.t}T</span></div><span class="tagChip num">${i.pts} pts</span></div>`).join(""):'<p class="sectionSub">Completed matches build the points table automatically.</p>'}
    </article>
  `}async function Is({kicker:t,title:e,subtitle:n,highlight:r,logoPath:s,fileName:a,showToast:i}){const o=document.createElement("canvas");o.width=1080,o.height=1350;const l=o.getContext("2d"),c=l.createLinearGradient(0,0,1080,1350);c.addColorStop(0,"#090D16"),c.addColorStop(.55,"#1B0E17"),c.addColorStop(1,"#4A0D18"),l.fillStyle=c,l.fillRect(0,0,1080,1350),l.strokeStyle="rgba(251, 191, 36, 0.55)",l.lineWidth=6,l.strokeRect(44,44,992,1262),await new Promise(h=>{const f=new Image;f.crossOrigin="anonymous",f.onload=()=>{l.drawImage(f,390,104,300,300),h()},f.onerror=h,f.src=s||"assets/rdm-logo.png"}),l.textAlign="center",l.fillStyle="#FBBF24",l.font='700 30px "Outfit", sans-serif',l.fillText(String(t).toUpperCase(),540,470),l.fillStyle="#FFFFFF",l.font='800 66px "Outfit", sans-serif',l.fillText(String(e).slice(0,26),540,580),l.fillStyle="#FCA5A5",l.font='700 34px "Plus Jakarta Sans", sans-serif',l.fillText(String(n).slice(0,40),540,650),l.fillStyle="rgba(255,255,255,0.1)",l.fillRect(140,720,800,150),l.fillStyle="#FFFFFF",l.font='700 36px "Plus Jakarta Sans", sans-serif',l.fillText(String(r).slice(0,38),540,806);try{l.fillStyle="#FFFFFF",l.fillRect(468,1020,144,144),Qr(l,"https://rehandominatorsmahuawan.github.io/",478,1030,124,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}l.fillStyle="#E2E8F0",l.font='700 24px "Plus Jakarta Sans", sans-serif',l.fillText("REHAN DOMINATORS MAHUAWAN",540,1218);const u=await new Promise(h=>{try{o.toBlob(h,"image/png")}catch{h(null)}});if(u&&typeof File=="function"&&navigator.share&&navigator.canShare)try{const h=new File([u],a,{type:"image/png"});if(navigator.canShare({files:[h]})){await navigator.share({files:[h],title:e}),i==null||i("Poster shared!");return}}catch(h){if((h==null?void 0:h.name)==="AbortError")return}const p=u?URL.createObjectURL(u):o.toDataURL("image/png"),d=document.createElement("a");d.href=p,d.download=a,document.body.appendChild(d),d.click(),d.remove(),u&&setTimeout(()=>URL.revokeObjectURL(p),5e3),i==null||i("Poster saved!")}function xd({state:t,logoPath:e,showToast:n,rerender:r}){document.querySelectorAll("[data-suite-mtab]").forEach(s=>s.addEventListener("click",()=>{Lt.matchTab=s.dataset.suiteMtab,r()})),document.querySelectorAll("[data-suite-comm]").forEach(s=>s.addEventListener("click",()=>{Lt.commFilter=s.dataset.suiteComm,r()})),document.querySelectorAll("[data-suite-rtab]").forEach(s=>s.addEventListener("click",()=>{Lt.recordsTab=s.dataset.suiteRtab,r()})),document.querySelectorAll("[data-suite-cal]").forEach(s=>s.addEventListener("click",()=>{Lt.calMonth+=Number(s.dataset.suiteCal||0),Lt.calMonth<0&&(Lt.calMonth=11,Lt.calYear--),Lt.calMonth>11&&(Lt.calMonth=0,Lt.calYear++),r()})),document.querySelectorAll("[data-suite-day]").forEach(s=>s.addEventListener("click",()=>{const a=s.dataset.suiteDay;Lt.calSelected=Lt.calSelected===a?"":a,r()})),document.querySelectorAll("[data-suite-motm]").forEach(s=>s.addEventListener("click",()=>{const a=(t.matches||[]).filter(i=>String(i.potm||"").trim())[Number(s.dataset.suiteMotm)];a&&Is({kicker:"Player of the Match",title:a.potm,subtitle:`RDM vs ${a.opponent||"Opponent"}`,highlight:a.result||`${a.ourScore||"—"} vs ${a.oppScore||"—"}`,logoPath:e,fileName:`RDM-MOTM-${String(a.potm).replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})})),document.querySelectorAll("[data-suite-champ]").forEach(s=>s.addEventListener("click",()=>{const a=(t.honours||[])[Number(s.dataset.suiteChamp)];a&&Is({kicker:"Champions · Official Honour",title:a.title||a.tournament||"Champions",subtitle:`Season ${a.year||""}`,highlight:a.detail||"Trophy Winners",logoPath:e,fileName:`RDM-Champion-${String(a.year||"Poster").replace(/[^a-zA-Z0-9]+/g,"-")}.png`,showToast:n})}))}/*! Capacitor: https://capacitorjs.com/ - MIT License */var gn;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(gn||(gn={}));class fa extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const Cd=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Md=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},s=()=>e!==null?e.name:Cd(t),a=()=>s()!=="web",i=p=>{const d=c.get(p);return!!(d!=null&&d.platforms.has(s())||o(p))},o=p=>{var d;return(d=n.PluginHeaders)===null||d===void 0?void 0:d.find(h=>h.name===p)},l=p=>t.console.error(p),c=new Map,u=(p,d={})=>{const h=c.get(p);if(h)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),h.proxy;const f=s(),v=o(p);let g;const S=async()=>(!g&&f in d?g=typeof d[f]=="function"?g=await d[f]():g=d[f]:e!==null&&!g&&"web"in d&&(g=typeof d.web=="function"?g=await d.web():g=d.web),g),w=(C,T)=>{var D,z;if(v){const M=v==null?void 0:v.methods.find(I=>T===I.name);if(M)return M.rtype==="promise"?I=>n.nativePromise(p,T.toString(),I):(I,Q)=>n.nativeCallback(p,T.toString(),I,Q);if(C)return(D=C[T])===null||D===void 0?void 0:D.bind(C)}else{if(C)return(z=C[T])===null||z===void 0?void 0:z.bind(C);throw new fa(`"${p}" plugin is not implemented on ${f}`,gn.Unimplemented)}},k=C=>{let T;const D=(...z)=>{const M=S().then(I=>{const Q=w(I,C);if(Q){const L=Q(...z);return T=L==null?void 0:L.remove,L}else throw new fa(`"${p}.${C}()" is not implemented on ${f}`,gn.Unimplemented)});return C==="addListener"&&(M.remove=async()=>T()),M};return D.toString=()=>`${C.toString()}() { [capacitor code] }`,Object.defineProperty(D,"name",{value:C,writable:!1,configurable:!1}),D},$=k("addListener"),A=k("removeListener"),_=(C,T)=>{const D=$({eventName:C},T).then(I=>I),z=async()=>{const I=await D;await A({eventName:C,callbackId:I})},M=new Promise(I=>D.then(()=>I({remove:z})));return M.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await z()},M},q=new Proxy({},{get(C,T){switch(T){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return v?_:$;case"removeListener":return A;default:return k(T)}}});return r[p]=q,c.set(p,{name:p,proxy:q,platforms:new Set([...Object.keys(d),...v?[f]:[]])}),q};return n.convertFileSrc||(n.convertFileSrc=p=>p),n.getPlatform=s,n.handleError=l,n.isNativePlatform=a,n.isPluginAvailable=i,n.registerPlugin=u,n.Exception=fa,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Ed=t=>t.Capacitor=Md(t),Vt=Ed(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Te=Vt.registerPlugin;class Co{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const a=this.windowListeners[e];a&&!a.registered&&this.addWindowListener(a),r&&this.sendRetainedArgumentsForEvent(e);const i=async()=>this.removeListener(e,n);return Promise.resolve({remove:i})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const s=this.listeners[e];if(!s){if(r){let a=this.retainedEventArguments[e];a||(a=[]),a.push(n),this.retainedEventArguments[e]=a}return}s.forEach(a=>a(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new Vt.Exception(e,gn.Unimplemented)}unavailable(e="not available"){return new Vt.Exception(e,gn.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const s=r.indexOf(n);s!==-1&&this.listeners[e].splice(s,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const Os=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Fs=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class _d extends Co{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[s,a]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Fs(s).trim(),a=Fs(a).trim(),n[s]=a}),n}async setCookie(e){try{const n=Os(e.key),r=Os(e.value),s=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",a=(e.path||"/").replace("path=",""),i=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${s}; path=${a}; ${i};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Te("CapacitorCookies",{web:()=>new _d});const Td=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const s=r.result;e(s.indexOf(",")>=0?s.split(",")[1]:s)},r.onerror=s=>n(s),r.readAsDataURL(t)}),Rd=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(s=>s.toLocaleLowerCase()).reduce((s,a,i)=>(s[a]=t[e[i]],s),{})},Ld=(t,e=!0)=>t?Object.entries(t).reduce((r,s)=>{const[a,i]=s;let o,l;return Array.isArray(i)?(l="",i.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${a}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(i):i,l=`${a}=${o}`),`${r}&${l}`},"").substr(1):null,Nd=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),s=Rd(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(s.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[i,o]of Object.entries(t.data||{}))a.set(i,o);n.body=a.toString()}else if(s.includes("multipart/form-data")||t.data instanceof FormData){const a=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{a.append(l,o)});else for(const o of Object.keys(t.data))a.append(o,t.data[o]);n.body=a;const i=new Headers(n.headers);i.delete("content-type"),n.headers=i}else(s.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class Bd extends Co{async request(e){const n=Nd(e,e.webFetchExtra),r=Ld(e.params,e.shouldEncodeUrlParams),s=r?`${e.url}?${r}`:e.url,a=await fetch(s,n),i=a.headers.get("content-type")||"";let{responseType:o="text"}=a.ok?e:{};i.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await a.blob(),l=await Td(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const u={};return a.headers.forEach((p,d)=>{u[d]=p}),{data:l,headers:u,status:a.status,url:a.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Te("CapacitorHttp",{web:()=>new Bd});var Us;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Us||(Us={}));var qs;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(qs||(qs={}));class Dd extends Co{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Te("SystemBars",{web:()=>new Dd});const Id="modulepreload",Od=function(t,e){return new URL(t,e).href},Hs={},Mo=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){let i=function(u){return Promise.all(u.map(p=>Promise.resolve(p).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=i(n.map(u=>{if(u=Od(u,r),u in Hs)return;Hs[u]=!0;const p=u.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(!!r)for(let v=o.length-1;v>=0;v--){const g=o[v];if(g.href===u&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const f=document.createElement("link");if(f.rel=p?"stylesheet":Id,p||(f.as="script"),f.crossOrigin="",f.href=u,c&&f.setAttribute("nonce",c),document.head.appendChild(f),p)return new Promise((v,g)=>{f.addEventListener("load",v),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return s.then(i=>{for(const o of i||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},Eo=Te("App",{web:()=>Mo(()=>import("./web-Bu4hn5uu.js"),[],import.meta.url).then(t=>new t.AppWeb)});var Cr;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Cr||(Cr={}));var Ws;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(Ws||(Ws={}));const ga=Te("StatusBar"),Fd=Te("SplashScreen",{web:()=>Mo(()=>import("./web-DpEtVT-W.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var js;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(js||(js={}));var Gs;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(Gs||(Gs={}));const Vs=Te("Keyboard"),qi=Te("Browser",{web:()=>Mo(()=>import("./web-DFrGT7vV.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),kt=Vt.isNativePlatform()?Te("RdmUpdater"):null;let zs=!1,ln=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),ln=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function Tt(){return Vt.isNativePlatform()&&Vt.getPlatform()==="android"}function Xe(){return Vt.isNativePlatform()}function Ud(){return!Vt.isNativePlatform()&&!!ln}async function qd(){if(!ln)return!1;try{await ln.prompt();const t=await ln.userChoice;if((t==null?void 0:t.outcome)==="accepted")return ln=null,!0}catch{}return!1}async function Hi(t="crimson"){const e=xo(t),n=e.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Vt.isNativePlatform())try{await ga.setOverlaysWebView({overlay:!1}),await ga.setBackgroundColor({color:n}),await ga.setStyle({style:e.dark?Cr.Dark:Cr.Light})}catch{}}async function Hd(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await Hi(e),Vt.isNativePlatform()){try{Vs.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),Vs.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!zs&&typeof t=="function"){zs=!0;try{Eo.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function hr(){if(Vt.isNativePlatform())try{await Fd.hide({fadeOutDuration:220})}catch{}}async function Wd(){if(Vt.isNativePlatform())try{await Eo.exitApp()}catch{}}async function bn(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Vt.isNativePlatform())try{return await qi.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Wi(){if(!Tt()||!kt)return null;try{return await kt.getVersionInfo()}catch{return null}}async function jd(){if(!Tt()||!kt)return!1;try{const t=await kt.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function ji(){if(!Tt()||!kt)return!1;try{const t=await kt.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function Gd(t){if(!Tt()||!kt)return{updated:!1};try{return await kt.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function Vd(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!Tt()||!kt)throw new Error("Native APK updater is only available inside the Android app.");return await kt.downloadAndInstallApk({url:e})}function zd(t){if(!Tt()||!kt||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=kt.addListener("apkDownloadProgress",s=>{n||t(s||{})});Promise.resolve(r).then(s=>{var a;if(n)try{(a=s==null?void 0:s.remove)==null||a.call(s)}catch{}else e=s}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function Kd(t){if(!Vt.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=Eo.addListener("appStateChange",({isActive:s})=>{s&&!n&&t()});Promise.resolve(r).then(s=>{var a;if(n)try{(a=s==null?void 0:s.remove)==null||a.call(s)}catch{}else e=s}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function Gi(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(Tt()&&kt)return await kt.downloadAndInstallApk({url:e});if(Vt.isNativePlatform())try{return await qi.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Yd(t){return new Promise(e=>{if(!t||typeof FileReader>"u")return e("");try{const n=new FileReader;n.onload=()=>e(String(n.result||"")),n.onerror=()=>e(""),n.readAsDataURL(t)}catch{e("")}})}function Xd(t,e="image/png"){try{const n=String(t||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),s=r?r[1]:e,a=atob(n[1]),i=new Uint8Array(a.length);for(let o=0;o<a.length;o++)i[o]=a.charCodeAt(o);return new Blob([i],{type:s})}catch{return null}}async function Vi({dataUrl:t,blob:e=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var u;const s=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),a=t||(e?await Yd(e):""),i=e||(a?Xd(a):null);if(Tt()&&kt&&a)try{const p=await kt.saveImageToGallery({dataUrl:a,fileName:s});if(p!=null&&p.saved)return{ok:!0,method:p.shared?"share":"gallery",fileName:p.fileName||s}}catch{}if(typeof window<"u"&&((u=window.RdmAndroidBridge)!=null&&u.saveImageToGallery)&&a)try{if(window.RdmAndroidBridge.saveImageToGallery(a,s))return{ok:!0,method:"gallery",fileName:s}}catch{}if(i&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const p=new File([i],s,{type:i.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[p]}))return await navigator.share({files:[p],title:s,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:s}}catch(p){if(p&&p.name==="AbortError")return{ok:!1,method:"cancelled",fileName:s}}if(Vt.isNativePlatform())return{ok:!1,method:"preview",dataUrl:a,blob:i,fileName:s,playerId:String(r||"").trim()};let o=a||"",l=!1;if(i&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(o=URL.createObjectURL(i),l=!0),!o)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=o,c.download=s,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},1e4),{ok:!0,method:"downloads",fileName:s}}async function Mr(){if(Tt()&&kt)try{const e=await kt.getPermissionStates();return{notifications:!!(e!=null&&e.notifications),media:!!(e!=null&&e.media),camera:!!(e!=null&&e.camera),installUpdates:!!(e!=null&&e.installUpdates),allRuntimeGranted:!!(e!=null&&e.allRuntimeGranted),native:!0}}catch{}const t=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:t==="granted",notificationState:t,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:t==="granted",native:!1}}async function zi(){if(Tt()&&kt)try{return await kt.requestRdmPermissions(),await new Promise(t=>setTimeout(t,350)),await Mr()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await Mr()}async function Jd(){if(Tt()&&kt)try{const t=await kt.openAppSettings();return!!(t!=null&&t.opened)}catch{}return!1}async function Qd({title:t,body:e,tag:n="updates",id:r}){var i;const s=String(t||"Rehan Dominators Mahuawan"),a=String(e||"New update available in RDM Official.");if(Tt()&&kt)try{const o=await kt.showNotification({title:s,body:a,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((i=navigator.serviceWorker)!=null&&i.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(s,{body:a,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(s,{body:a,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function Ki(){if(!Tt()||!kt)return!1;try{const t=await kt.syncNotificationBaseline();return!!(t!=null&&t.scheduled)}catch{return!1}}async function Zd(){if(!Tt()||!kt)return!1;try{const t=await kt.getBiometricStatus();return!!(t!=null&&t.available)}catch{return!1}}async function tu({title:t="Unlock RDM Profile Editing",subtitle:e="Verify with fingerprint, face, or device lock"}={}){if(!Tt()||!kt)throw new Error("Biometric unlock requires the native Android APK.");const n=await kt.authenticateBiometric({title:t,subtitle:e});return!!(n!=null&&n.verified)}const qn=Bi;function Fa(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function Hn(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function eu(t,e){const n=String(t||"").trim()||"0.0.0",r=Hn(e);return`rdm-dismiss-update-${n}-${r}`}function nu(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=Hn(n),s=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),a=String(s||"").trim();if(!r&&!a)return null;const i=String(e.versionName||Ct.versionName).trim(),o=Hn(e.versionCode)||Ct.versionCode;return{versionCode:r||o,versionName:a||i,apkDownloadUrl:Fa(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||J.apkDownloadUrl),apkReleasesUrl:Fa(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||J.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function ru({metadataUrl:t=qn,isNative:e=Xe(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:s=Date.now()}={}){const a=Fa(t,qn),i=c=>`${c}${c.includes("?")?"&":"?"}t=${s}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(i("./metadata.json")),o.push(i(a)),[...new Set(o)]}async function Yi({metadataUrl:t=qn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=Xe(),fallback:s=Ct}={}){if(typeof e!="function")return null;const a=ru({metadataUrl:t,isNative:r}),i=typeof AbortController<"u"?new AbortController:null,o=i?setTimeout(()=>i.abort(),n):null;try{for(const l of a)try{const c=await e(l,{cache:"no-store",signal:i==null?void 0:i.signal});if(!c||!c.ok)continue;const u=await c.json(),p=nu(u,s);if(p)return{...p,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Xi({installedVersionCode:t=Ct.versionCode,installedVersionName:e=Ct.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const s=Number(t)||0,a=Number(n)||0;if(a>0&&s>0){if(a>s)return!0;if(a<s)return!1}return r&&e?Da(e,r)<0:!1}async function au({metadataUrl:t=qn,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=Wi,installedFallback:s=Ct,isNative:a=Xe()}={}){const i=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=Hn(i==null?void 0:i.versionCode)||Hn(s==null?void 0:s.versionCode)||Ct.versionCode,l=String((i==null?void 0:i.versionName)||(s==null?void 0:s.versionName)||Ct.versionName).trim(),c=await Yi({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:a,fallback:{versionCode:o,versionName:l,apkDownloadUrl:J.apkDownloadUrl,apkReleasesUrl:J.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Xi({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||qn}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:J.apkDownloadUrl,releasesUrl:J.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(i==null?void 0:i.otaBuild)||0,otaVersion:String((i==null?void 0:i.otaVersion)||""),canInstallPackages:!!(i!=null&&i.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function ou(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=eu(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function su({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...s}={}){const a=t||await au(s);return!a||!a.hasUpdate?{prompted:!1,result:a}:!e&&!a.forceUpdate&&ou(a,r)?{prompted:!1,dismissed:!0,result:a}:typeof n=="function"?(await n(a),{prompted:!0,result:a}):{prompted:!1,result:a}}const Zr="rdm_apk_player_edit_pin_v1_",Er="rdm_apk_player_pin_attempts_v1_",_o=900*1e3,Ks=5,Ys=60*1e3,Fe=new Map;function ce(t){return String(t||"").trim().toUpperCase()}function _r(t){return String(t??"").replace(/\D+/g,"").slice(0,4)}function ta(t){return/^\d{4}$/.test(String(t??""))}function iu(t){function e(p,d){return p>>>d|p<<32-d}const n=Math.pow,r=n(2,32);let s="";const a=[],i=t.length*8,o=[],l=[];let c=0;const u={};for(let p=2;c<64;p++)if(!u[p]){for(let d=0;d<313;d+=p)u[d]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const d=t.charCodeAt(p);a[p>>2]|=d<<(3-p)%4*8}a[a.length]=i/r|0,a[a.length]=i;for(let p=0;p<a.length;){const d=a.slice(p,p+=16),h=o.slice(0);for(let f=0;f<64;f++){const v=d[f-15],g=d[f-2],S=o[0],w=o[4],k=o[7]+(e(w,6)^e(w,11)^e(w,25))+(w&o[5]^~w&o[6])+l[f]+(d[f]=f<16?d[f]:d[f-16]+(e(v,7)^e(v,18)^v>>>3)+d[f-7]+(e(g,17)^e(g,19)^g>>>10)|0),$=(e(S,2)^e(S,13)^e(S,22))+(S&o[1]^S&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+k|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=k+$|0}for(let f=0;f<8;f++)o[f]=o[f]+h[f]|0}for(let p=0;p<8;p++)for(let d=3;d+1;d--){const h=o[p]>>d*8&255;s+=(h<16?0:"")+h.toString(16)}return s}async function lu(t){var r,s;const e=String(t??"");try{if((s=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&s.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return iu(n)}function cu(t=16){var n;try{if((n=globalThis.crypto)!=null&&n.getRandomValues){const r=new Uint8Array(t);return globalThis.crypto.getRandomValues(r),Array.from(r,s=>s.toString(16).padStart(2,"0")).join("")}}catch{}let e="";for(let r=0;r<t;r++)e+=Math.floor(Math.random()*256).toString(16).padStart(2,"0");return e}function Wn(t){const e=ce(t);if(!e)return null;try{const n=localStorage.getItem(Zr+e);if(!n)return null;const r=JSON.parse(n);if(r&&typeof r.salt=="string"&&typeof r.hash=="string"&&r.hash.length===64)return r}catch{}return null}function Ji(t){const e=ce(t);if(!e)return{count:0,lockUntil:0};try{const n=localStorage.getItem(Er+e);if(n){const r=JSON.parse(n);return{count:Number(r==null?void 0:r.count)||0,lockUntil:Number(r==null?void 0:r.lockUntil)||0}}}catch{}return{count:0,lockUntil:0}}function pn(t,e,n){const r=ce(t);if(r)try{e<=0&&n<=0?localStorage.removeItem(Er+r):localStorage.setItem(Er+r,JSON.stringify({count:e,lockUntil:n}))}catch{}}async function Qi(t,e,n){const r=ce(t);return lu(`rdm-edit-pin-v1:${r}:${e}:${n}`)}function To(t){return!!Wn(t)}function Ro(t){const e=ce(t);if(!e)return!1;if(!To(e))return!0;const n=Fe.get(e);return n?Date.now()>n.expiresAt?(Fe.delete(e),!1):!0:!1}function du(t){const e=ce(t);return e?To(e)&&!Ro(e):!1}function uu(t){const e=ce(t);e&&Fe.delete(e)}function Zi(){Fe.clear()}function Ua(t){const n=Ji(t).lockUntil-Date.now();return n>0?Math.ceil(n/1e3):0}function pu(t,e){const n=String(t||"").trim(),r=String(e||"").trim();return!n||r.length!==64?"":`epin1:${n}:${r}`}function hu(t){const e=String(t||"").trim();if(!e.startsWith("epin1:"))return null;const n=e.split(":");if(n.length!==3)return null;const r=n[1],s=n[2];return!r||!/^[a-f0-9]{64}$/i.test(s)?null:{v:1,salt:r,hash:s.toLowerCase(),cloudSync:!0}}function mu(t){const e=Wn(t);return e?e.cloudSync!==!1:!0}function fu(t,e){const n=ce(t);if(!n||e===void 0||e===null)return;const r=String(e).trim();if(r.startsWith("epin1:")){const s=hu(r);if(!s)return;const a=Wn(n);if(!a||a.hash!==s.hash||a.salt!==s.salt)try{localStorage.setItem(Zr+n,JSON.stringify({v:1,salt:s.salt,hash:s.hash,cloudSync:!0,updatedMs:Date.now()})),pn(n,0,0)}catch{}}else if(r===""){const s=Wn(n);s&&s.cloudSync===!0&&tl(n)}}function gu(t){const e=ce(t);return e?(pn(e,0,0),Fe.set(e,{expiresAt:Date.now()+_o}),!0):!1}async function bu(t,e,{cloudSync:n=!0}={}){const r=ce(t),s=String(e??"").trim();if(!r)throw new Error("PLAYER_ID_REQUIRED");if(!ta(s))throw new Error("INVALID_PIN_FORMAT");const a=cu(16),i=await Qi(r,a,s);return localStorage.setItem(Zr+r,JSON.stringify({v:1,salt:a,hash:i,cloudSync:!!n,updatedMs:Date.now()})),pn(r,0,0),Fe.set(r,{expiresAt:Date.now()+_o}),n?pu(a,i):""}function tl(t){const e=ce(t);if(e){try{localStorage.removeItem(Zr+e),localStorage.removeItem(Er+e)}catch{}Fe.delete(e)}}async function yu(t,e){const n=ce(t),r=Wn(n);if(!r)return{ok:!0,skipped:!0};const s=Ua(n);if(s>0)return{ok:!1,code:"LOCKED_OUT",retryAfterSec:s};const a=String(e??"").trim();if(!ta(a))return{ok:!1,code:"INVALID_FORMAT"};if(await Qi(n,r.salt,a)===r.hash)return pn(n,0,0),Fe.set(n,{expiresAt:Date.now()+_o}),{ok:!0};const o=Ji(n),l=o.lockUntil>0&&Date.now()>=o.lockUntil?1:o.count+1;if(l>=Ks){const c=Date.now()+Ys;return pn(n,l,c),{ok:!1,code:"LOCKED_OUT",retryAfterSec:Math.ceil(Ys/1e3)}}return pn(n,l,0),{ok:!1,code:"MISMATCH",attemptsLeft:Math.max(0,Ks-l)}}const vu="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",qa="rdm_apk_admin_unlocked_v1",Ha="rdm_apk_player_unlocked_v1",Lo={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function Su(t){function e(p,d){return p>>>d|p<<32-d}const n=Math.pow,r=n(2,32);let s="";const a=[],i=t.length*8,o=[],l=[];let c=0;const u={};for(let p=2;c<64;p++)if(!u[p]){for(let d=0;d<313;d+=p)u[d]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const d=t.charCodeAt(p);a[p>>2]|=d<<(3-p)%4*8}a[a.length]=i/r|0,a[a.length]=i;for(let p=0;p<a.length;){const d=a.slice(p,p+=16),h=o.slice(0);for(let f=0;f<64;f++){const v=d[f-15],g=d[f-2],S=o[0],w=o[4],k=o[7]+(e(w,6)^e(w,11)^e(w,25))+(w&o[5]^~w&o[6])+l[f]+(d[f]=f<16?d[f]:d[f-16]+(e(v,7)^e(v,18)^v>>>3)+d[f-7]+(e(g,17)^e(g,19)^g>>>10)|0),$=(e(S,2)^e(S,13)^e(S,22))+(S&o[1]^S&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+k|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=k+$|0}for(let f=0;f<8;f++)o[f]=o[f]+h[f]|0}for(let p=0;p<8;p++)for(let d=3;d+1;d--){const h=o[p]>>d*8&255;s+=(h<16?0:"")+h.toString(16)}return s}async function jn(t){var r,s;const e=String(t??"");try{if((s=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&s.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(a),i=>i.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return Su(n)}function wu(){try{return localStorage.getItem(qa)==="1"}catch{return!1}}function No(t){try{t?localStorage.setItem(qa,"1"):localStorage.removeItem(qa)}catch{}}function ku(){try{const t=String(localStorage.getItem(Ha)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Lo,t)?t:null}catch{return null}}function ir(t){try{t?localStorage.setItem(Ha,String(t).trim().toUpperCase()):localStorage.removeItem(Ha)}catch{}}function Re(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function Yt(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function Bo(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const $u=/\s*\[\[RDM_BEST\]\]\s*/g,Au=/\s*\[\[RDM_STATS_SYNCED\]\]\s*/g,Pu={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function Do(t){return String(t??"").replace($u," ").replace(Au," ").replace(/[ \t]+\n/g,`
`).trim()}function el(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(e[n]=r));return e}function Pt(t,e,{includeTimestamp:n=!0}={}){const r=el(e);if(t==="Matches"){const i=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES",o=r.statsSynced===!0||typeof r.note=="string"&&/\[\[RDM_STATS_SYNCED\]\]/.test(r.note);if("isBestMatch"in r||"bestMatch"in r||"statsSynced"in r||typeof r.note=="string"&&(/\[\[RDM_BEST\]\]/.test(r.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(r.note))){let c=Do(r.note||"");i&&(c=`${c}${c?" ":""}[[RDM_BEST]]`),o&&(c=`${c}${c?" ":""}[[RDM_STATS_SYNCED]]`),r.note=c.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,delete r.statsSynced,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(t==="Availability"){const i=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(i)?i:"AVAILABLE"}t==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),t==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const s=Pu[t],a={};if(Array.isArray(s))for(const i of s)i in r&&r[i]!==void 0&&r[i]!==null&&(a[i]=r[i]);else Object.assign(a,r);return n&&!("updatedAt"in a)&&(a.updatedAt=Bo()),a}function zt(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function Le(t){if(zt(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const Gt=t=>{const n={...t.data()||{},_docId:t.id};return typeof n.note=="string"&&(/\[\[RDM_BEST\]\]/.test(n.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(n.note))&&(/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(n.note)&&(n.statsSynced=!0),n.note=Do(n.note)),n},b={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:wu(),apkPlayerId:ku(),user:null,account:null,role:"guest",playerId:null,brandLogo:J.logoPath,apkDownloadUrl:J.apkDownloadUrl,apkReleasesUrl:J.apkReleasesUrl,appVersion:Ct.versionName,appVersionCode:Ct.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:Pe.map(t=>({...t})),matches:[],news:[],updates:[],honours:ar.map(t=>({...t})),gallery:[],socials:or.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function Gn(){return!!(b.user&&b.account&&b.account.active===!0&&b.account.role==="admin"&&b.role==="admin")}function Dt(){return!!(Gn()||b.apkAdminUnlocked)}function ea(t=""){return!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId)?!1:t?b.playerId===t:!0}function Me(){return ea()?b.playerId:b.apkPlayerId?b.apkPlayerId:null}function Je(t=""){const e=Me();return e?t?e===t:!0:!1}function nl(){const t=Me();return t&&b.players.find(e=>e.id===t)||null}function xu(t,e,n){const r=new Map(Pe.map((l,c)=>[l.id,c+1])),s=new Map(Pe.map(l=>[l.id,l])),a=l=>{var c,u;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((u=l==null?void 0:l.updatedAt)==null?void 0:u.seconds)=="number"?l.updatedAt.seconds*1e3:0};let i;return t.length>0?(i=t.map(l=>{if("pass"in l)try{fu(l.id,l.pass)}catch{}const c=s.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:un(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:a(l),_docId:l._docId||l.id}}),Pe.forEach(l=>{i.some(c=>c.id===l.id)||i.push({...l,_teamUpdatedMs:0})})):i=Pe.map(l=>({...l,_teamUpdatedMs:0})),i.sort((l,c)=>(l.order||999)-(c.order||999)),[...e].sort((l,c)=>{const u=a(l)-a(c);if(u!==0)return u;const p=n&&l._docId===n?1:0,d=n&&c._docId===n?1:0;return p-d}).forEach(l=>{const c=i.find(h=>h.id===l.playerId);if(!c)return;const u=a(l),p=Number(c._teamUpdatedMs||0);u===0||p===0||u>=p?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=un(l.image)?"":String(l.image))):!c.image&&l.image&&!un(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),i.forEach(l=>{const c=Ia[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),i.filter(l=>l.active!==!1)}let Io=[],Oo=[],on=[];function Wa(){var e,n;const t=((n=(e=Re())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";b.players=xu(Io,Oo,t)}function Cu(t){const e=Yt();if(!e)return()=>{};on.forEach(a=>{try{a()}catch{}}),on=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{b.ready=!0,t()},50))},s=(a,i)=>{try{const o=e.collection(a).onSnapshot(l=>{i(l.docs.map(Gt)),r()},()=>{});on.push(o)}catch{}};s("TeamPlayers",a=>{Io=a,Wa()}),s("PlayerProfiles",a=>{Oo=a,Wa()}),s("Matches",a=>{if(b.matches=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),s("News",a=>{b.news=a.sort((i,o)=>(o.pinned?1:0)-(i.pinned?1:0)||(o.createdMs||0)-(i.createdMs||0))}),s("Honours",a=>{b.honours=a.length?a.sort((i,o)=>(i.order||999)-(o.order||999)):ar.map(i=>({...i}))}),s("Gallery",a=>{b.gallery=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Socials",a=>{b.socials=a.length?a.sort((i,o)=>(i.order||999)-(o.order||999)):or.map(i=>({...i}))}),s("PlayerStats",a=>{b.stats=a}),s("Achievements",a=>{b.achievements=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Availability",a=>{b.availability=a}),s("PlayingXI",a=>{b.lineups=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("TeamRecords",a=>{b.records=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Tournaments",a=>{b.tournaments=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Opponents",a=>{b.opponents=a.sort((i,o)=>(o.createdMs||0)-(i.createdMs||0))}),s("Updates",a=>{b.updates=a.filter(i=>i._docId!=="_news_updates_swap_v1").sort((i,o)=>(o.pinned?1:0)-(i.pinned?1:0)||(o.createdMs||0)-(i.createdMs||0))});try{const a=e.collection("BrandSettings").doc("main").onSnapshot(i=>{i.exists&&(il(i.data()||{}),r())},()=>{});on.push(a)}catch{}return()=>{clearTimeout(n),on.forEach(a=>{try{a()}catch{}}),on=[]}}async function Wt(){const t=Yt();if(!t)return b.loadError="Firebase is unavailable. Check your internet connection and retry.",b.ready=!0,!1;b.loadingData=!0,b.loadError="";try{const[e,n,r,s,a,i,o,l,c,u,p,d,h,f,v]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);Io=e.docs.map(Gt),Oo=o.docs.map(Gt),Wa(),b.matches=n.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.news=r.docs.map(Gt).sort((g,S)=>(S.pinned?1:0)-(g.pinned?1:0)||(S.createdMs||0)-(g.createdMs||0)),b.honours=s.empty?ar.map(g=>({...g})):s.docs.map(Gt).sort((g,S)=>(g.order||999)-(S.order||999)),b.gallery=a.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.socials=i.empty?or.map(g=>({...g})):i.docs.map(Gt).sort((g,S)=>(g.order||999)-(S.order||999)),b.stats=l.docs.map(Gt),b.achievements=c.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.availability=u.docs.map(Gt),b.lineups=p.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.records=d.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.tournaments=h.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.opponents=f.docs.map(Gt).sort((g,S)=>(S.createdMs||0)-(g.createdMs||0)),b.updates=v.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(Gt).sort((g,S)=>(S.pinned?1:0)-(g.pinned?1:0)||(S.createdMs||0)-(g.createdMs||0));try{const g=await t.collection("BrandSettings").doc("main").get();g.exists&&il(g.data()||{})}catch{b.brandLogo=J.logoPath}return b.ready=!0,!0}catch(e){return console.error("Team data load failed",e),b.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",b.ready=!0,!1}finally{b.loadingData=!1}}async function Fo(t){var r,s,a,i;const e=Re(),n=Yt();if(!t||!n)return b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return b.user=t,b.account=l,b.role="admin",b.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(b.players.some(p=>p.id===c)||Pe.some(p=>p.id===c))?(b.user=t,b.account=l,b.role="player",b.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),b.user=null,b.account=null,b.role="guest",b.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function Uo(t,e){const n=Re();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=Di(t),s=String(e||"");if(!r||!s)throw new Error("EMAIL_PASSWORD_REQUIRED");const a=await n.signInWithEmailAndPassword(r,s),i=await Fo(a.user);if(!i.ok){const o=new Error(i.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=i.reason,o}return await Wt(),i}async function Mu(t){const e=String(t||"");if(!e){const i=new Error("PASSWORD_REQUIRED");throw i.code="PASSWORD_REQUIRED",i}const n=await jn(e);if(!(n?n===vu:!1)){const i=new Error("INVALID_ADMIN_PASSWORD");throw i.code="INVALID_ADMIN_PASSWORD",i}b.apkAdminUnlocked=!0,b.role="admin",No(!0);let s=Gn();const a=Re();if(a&&!s)for(const i of sd)try{const o=await a.signInWithEmailAndPassword(i,e),l=await Fo(o.user);if(l.ok&&l.role==="admin"){s=!0;break}}catch{}try{await Wt()}catch{}return{ok:!0,role:"admin",cloudSynced:s}}async function Eu(t,e){const n=String(t).trim().toUpperCase(),r=Lo[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const s=String(e||""),a=s.trim();if(!a){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const i=await jn(s),o=a!==s?await jn(a):i;if(!(i===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}b.apkPlayerId=n,ir(n),Dt()||(b.role="player",b.playerId=n);try{await Wt()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:ea(n)}}async function _u(t,e){var o,l,c;const n=String(t||"").trim().toUpperCase(),r=String(e||""),s=r.trim();if(!n||!s)return!1;const a=Lo[n];if(a){const u=await jn(r),p=s!==r?await jn(s):u;if(u===a||p===a)return!0}const i=Re();if((o=i==null?void 0:i.currentUser)!=null&&o.email&&ea(n)&&((c=(l=window.firebase)==null?void 0:l.auth)!=null&&c.EmailAuthProvider))try{const u=window.firebase.auth.EmailAuthProvider.credential(i.currentUser.email,r);return await i.currentUser.reauthenticateWithCredential(u),!0}catch{return!1}return!1}async function Tu(t,e){const n=await Uo(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const s=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw s.code="NOT_PLAYER_ACCOUNT",s}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return b.apkPlayerId=n.playerId,ir(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function Ru(t,e){const n=await Uo(t,e);if(n.role!=="admin"){await al();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return b.apkAdminUnlocked=!0,b.role="admin",No(!0),n}async function Lu(t){const e=Re();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=Di(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function rl(){if(Zi(),b.apkPlayerId=null,ir(null),b.role==="player"||b.account&&b.account.role==="player"){const t=Re();if(t)try{await t.signOut()}catch{}b.user=null,b.account=null}b.apkAdminUnlocked?(b.role="admin",b.playerId=null):(b.role="guest",b.playerId=null)}async function al(){Zi(),b.apkAdminUnlocked=!1,b.apkPlayerId=null,No(!1),ir(null);const t=Re();if(t)try{await t.signOut()}catch{}b.user=null,b.account=null,b.role="guest",b.playerId=null}function Nu(t){const e=Re();return e?e.onAuthStateChanged(async n=>{if(!n){if(b.user=null,b.account=null,b.apkAdminUnlocked){b.role="admin",b.playerId=null,b.authChecked=!0,t({role:"admin",verified:!0});return}if(b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,b.authChecked=!0,t({role:"player",playerId:b.apkPlayerId,verified:!0});return}b.role="guest",b.playerId=null,b.authChecked=!0,t({role:"guest",verified:!1});return}const r=await Fo(n);if(b.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(b.apkPlayerId=r.playerId,ir(r.playerId)),!r.ok&&b.apkAdminUnlocked){b.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&b.apkPlayerId){b.role="player",b.playerId=b.apkPlayerId,t({role:"player",playerId:b.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(b.authChecked=!0,b.apkAdminUnlocked?(b.role="admin",t({role:"admin",verified:!0})):b.apkPlayerId?(b.role="player",b.playerId=b.apkPlayerId,t({role:"player",playerId:b.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function qo(t){return t?Dt()||Me()===t?!0:!!(b.user&&b.account&&b.account.active===!0&&b.role==="player"&&b.playerId===t):!1}const ja="rdm_apk_pending_sync_v1";let ba=!1;function Ho(){try{const t=JSON.parse(localStorage.getItem(ja)||"[]");return Array.isArray(t)?t:[]}catch{return[]}}function ol(t){try{!Array.isArray(t)||!t.length?localStorage.removeItem(ja):localStorage.setItem(ja,JSON.stringify(t.slice(-40)))}catch{}if(typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-sync-queue-changed"))}catch{}}function Ga(){return Ho().length}function le(t){const e=Ho(),n=`${t.type}:${t.collection||""}:${t.docId||t.playerId||""}`,r=n&&!n.endsWith(":")?e.filter(s=>`${s.type}:${s.collection||""}:${s.docId||s.playerId||""}`!==n):e;r.push({...t,queuedAt:Date.now()}),ol(r)}async function Tr(){var s,a;if(ba)return{synced:0,remaining:Ga()};const t=Yt();if(!t||typeof navigator<"u"&&navigator.onLine===!1)return{synced:0,remaining:Ga()};const e=Ho();if(!e.length)return{synced:0,remaining:0};ba=!0;const n=[];let r=0;try{for(const i of e)try{if(i.type==="profile"&&i.playerId){const o=b.players.find(c=>c.id===i.playerId)||Pe.find(c=>c.id===i.playerId),l=i.docId||(o==null?void 0:o._profileUid)||`profile_${i.playerId}`;await t.collection("PlayerProfiles").doc(l).set(Pt("PlayerProfiles",i.payload),{merge:!0}),i.teamPatch&&await t.collection("TeamPlayers").doc(i.playerId).set(Pt("TeamPlayers",i.teamPatch),{merge:!0}).catch(()=>{}),r++}else if(i.type==="availability"&&i.playerId)await t.collection("Availability").doc(i.playerId).set(Pt("Availability",i.payload),{merge:!0}),r++;else if(i.type==="cloudPin"&&i.playerId)await t.collection("TeamPlayers").doc(i.playerId).set(Pt("TeamPlayers",{id:i.playerId,pass:String(i.token||""),updatedMs:Date.now()}),{merge:!0}),r++;else if(i.type==="upsert"&&i.collection){const o=Pt(i.collection,i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection(i.collection).doc(l).set(o,{merge:!0}):await t.collection(i.collection).add(Pt(i.collection,{...i.payload,createdMs:((s=i.payload)==null?void 0:s.createdMs)||Date.now()})),r++}else if(i.type==="match"){const o=Pt("Matches",i.payload),l=i.docId&&!String(i.docId).startsWith("loc_")?String(i.docId):"";l?await t.collection("Matches").doc(l).set(o,{merge:!0}):await t.collection("Matches").add(Pt("Matches",{...i.payload,createdMs:((a=i.payload)==null?void 0:a.createdMs)||Date.now()})),r++}else i.type==="player"&&i.playerId&&(await t.collection("TeamPlayers").doc(i.playerId).set(Pt("TeamPlayers",i.playerPayload),{merge:!0}),await t.collection("PlayerProfiles").doc(i.profileDocId||`profile_${i.playerId}`).set(Pt("PlayerProfiles",i.profPayload),{merge:!0}),r++)}catch(o){zt(o)||n.push(i)}ol(n),r>0&&await Wt().catch(()=>{})}finally{ba=!1}return{synced:r,remaining:n.length}}typeof window<"u"&&!window.__rdmApkQueueOnlineBound&&(window.__rdmApkQueueOnlineBound=!0,window.addEventListener("online",()=>{Tr().catch(()=>{})}));async function Bu(t,e){const n=String(t||"").trim().toUpperCase();if(!n)return!1;const r=Yt();if(!r||typeof navigator<"u"&&navigator.onLine===!1)return le({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0};try{return await r.collection("TeamPlayers").doc(n).set(Pt("TeamPlayers",{id:n,pass:String(e||""),updatedMs:Date.now()}),{merge:!0}),!0}catch(s){return zt(s)?!1:(le({type:"cloudPin",playerId:n,token:String(e||"")}),{queued:!0})}}async function _n(t,e){const n=Yt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!qo(t))throw new Error("NOT_ALLOWED");const r=b.players.find(l=>l.id===t)||Pe.find(l=>l.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const s=r._profileUid||`profile_${t}`,a=Array.isArray(e.socials)?e.socials.slice(0,3).map(l=>({name:String((l==null?void 0:l.name)||"").trim()||"Social",url:String((l==null?void 0:l.url)||"").trim()})):(r.socials||[]).slice(0,3),i={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:a,updatedMs:Date.now(),updatedAt:Bo()};"image"in e&&(i.image=String(e.image||""));const o="jersey"in e||"image"in e?{id:t,jersey:i.jersey,updatedMs:i.updatedMs,..."image"in e?{image:i.image}:{}}:null;if(Object.assign(r,{jersey:i.jersey,nick:i.nick,bio:i.bio,socials:a,..."image"in e?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"profile",playerId:t,docId:s,payload:i,teamPatch:o}),{queued:!0};try{if(await n.collection("PlayerProfiles").doc(s).set(Pt("PlayerProfiles",i),{merge:!0}),o)try{await n.collection("TeamPlayers").doc(t).set(Pt("TeamPlayers",o),{merge:!0})}catch{}return await Wt(),!0}catch(l){if(!zt(l))return le({type:"profile",playerId:t,docId:s,payload:i,teamPatch:o}),{queued:!0};throw Le(l)}}async function sl(t,e){const n=Yt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!qo(t))throw new Error("NOT_ALLOWED");const s=b.availability.findIndex(a=>a.playerId===t);if(s>=0?b.availability[s]={...b.availability[s],status:r}:b.availability.push({playerId:t,status:r,_docId:t}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};try{return await n.collection("Availability").doc(t).set(Pt("Availability",{playerId:t,status:r}),{merge:!0}),await Wt(),!0}catch(a){if(!zt(a))return le({type:"availability",playerId:t,payload:{playerId:t,status:r}}),{queued:!0};throw Le(a)}}async function Bt(t,e,n){const r=Yt();if(!r||!Dt())throw new Error("ADMIN_REQUIRED");const s=Pt(t,n),a=e&&!String(e).startsWith("loc_")?String(e):"";if(typeof navigator<"u"&&navigator.onLine===!1)return le({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?ar:or,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==a){const{_docId:u,...p}=c;l.set(r.collection(t).doc(u),Pt(t,p),{merge:!0})}}),await l.commit()}return a?await r.collection(t).doc(a).set(s,{merge:!0}):await r.collection(t).add(Pt(t,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Wt(),!0}catch(i){if(!zt(i))return le({type:"upsert",collection:t,docId:a,payload:n}),{queued:!0};throw Le(i)}}async function ya(t,e){const n=Yt();if(!n||!Dt())throw new Error("ADMIN_REQUIRED");const r=Pt("Matches",e),s=t&&!String(t).startsWith("loc_")?String(t):"",a=i=>{const o={...e};typeof o.note=="string"&&(/\[\[RDM_BEST\]\]/.test(o.note)||/\[\[RDM_STATS_SYNCED\]\]/.test(o.note))&&(/\[\[RDM_BEST\]\]/.test(o.note)&&(o.isBestMatch=!0,o.bestMatch=!0),/\[\[RDM_STATS_SYNCED\]\]/.test(o.note)&&(o.statsSynced=!0),o.note=Do(o.note));const l=b.matches.findIndex(c=>c._docId===i||t&&c._docId===t);if(l>=0?b.matches[l]={...b.matches[l],...o,_docId:i}:b.matches.unshift({...o,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}};if(typeof navigator<"u"&&navigator.onLine===!1){const i=t||`loc_${Date.now()}`;return a(i),le({type:"match",docId:s,payload:e}),i}try{let i=s;return s?await n.collection("Matches").doc(s).set(r,{merge:!0}):i=(await n.collection("Matches").add(Pt("Matches",{...e,createdMs:(e==null?void 0:e.createdMs)||Date.now()}))).id,a(i),i}catch(i){if(!zt(i)){const o=t||`loc_${Date.now()}`;return a(o),le({type:"match",docId:s,payload:e}),o}throw Le(i)}}async function Du(t,e){const n=Yt();if(!n||!Dt())throw new Error("ADMIN_REQUIRED");const r=Date.now(),s=b.players.find(p=>p.id===t),a=Array.isArray(e.socials)?e.socials.slice(0,3):Array.isArray(s==null?void 0:s.socials)?s.socials.slice(0,3):[],i={id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},o=Pt("TeamPlayers",i),l=(s==null?void 0:s._profileUid)||`profile_${t}`,c={playerId:t,name:o.name,role:o.role,detail:o.detail,jersey:o.jersey,nick:String(e.nick??(s==null?void 0:s.nick)??"").trim(),bio:String(e.bio??(s==null?void 0:s.bio)??"").trim(),socials:a,updatedMs:r,..."image"in e&&e.image!==void 0&&e.image!==null?{image:String(e.image)}:{}},u=Pt("PlayerProfiles",c);if(s&&Object.assign(s,{name:i.name,role:i.role,detail:i.detail,jersey:i.jersey,nick:c.nick,bio:c.bio,socials:a,..."image"in i?{image:i.image}:{}}),typeof navigator<"u"&&navigator.onLine===!1)return le({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};try{return await n.collection("TeamPlayers").doc(t).set(o,{merge:!0}),await n.collection("PlayerProfiles").doc(l).set(u,{merge:!0}),await Wt(),!0}catch(p){if(!zt(p))return le({type:"player",playerId:t,profileDocId:l,playerPayload:i,profPayload:c}),{queued:!0};throw Le(p)}}async function Iu(t){const e=Yt();if(!e||!Dt())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=Pt("BrandSettings",{appVersion:String(t.appVersion||J.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:b.appVersionCode||Ct.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||J.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||J.apkReleasesUrl).trim(),updatedMs:Date.now(),...t.logo?{logo:String(t.logo)}:{}});try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Wt()}catch(s){throw Le(s)}}function il(t){t&&(t.logo&&!un(t.logo)&&(b.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(b.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(b.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(b.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(b.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(b.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(b.forceUpdate=!!t.forceUpdate))}async function Ou(){const t=await Wi();return t&&(t.versionName||t.versionCode)&&(b.nativeVersionName=String(t.versionName||Ct.versionName).trim(),b.nativeVersionCode=Number(t.versionCode)||Ct.versionCode,b.otaBuild=Number(t.otaBuild)||0,b.otaVersion=String(t.otaVersion||""),b.canInstallPackages=!!t.canInstallPackages),t}function Vn(){var a;const t=b.nativeVersionName||Ct.versionName,e=Number(b.nativeVersionCode)||Ct.versionCode,n=[];(b.appVersion||b.appVersionCode)&&n.push({versionName:b.appVersion||t,versionCode:Number(b.appVersionCode)||e,apkDownloadUrl:b.apkDownloadUrl||J.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||J.apkReleasesUrl,notes:b.updateNotes||"",forceUpdate:!!b.forceUpdate}),b.remoteVersionInfo&&n.push(b.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:b.apkDownloadUrl||J.apkDownloadUrl,apkReleasesUrl:b.apkReleasesUrl||J.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(i=>{const o=String(i.versionName||"0.0.0").trim(),l=Number(i.versionCode)||0,c=Da(r.versionName,o)<0,u=Da(r.versionName,o)===0&&l>r.versionCode;(c||u||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(i.apkDownloadUrl||""))?String(i.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(i.apkReleasesUrl||""))?String(i.apkReleasesUrl).trim():r.apkReleasesUrl,notes:i.notes||r.notes,forceUpdate:!!(i.forceUpdate||r.forceUpdate)})}),{hasUpdate:Xi({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(b.otaBuild)||0,otaVersion:b.otaVersion||"",canInstallPackages:!!b.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((a=b.remoteVersionInfo)==null?void 0:a.source)||"metadata.json"}}async function Fu(){await Ou().catch(()=>null);const t=await Yi({isNative:Xe()}).catch(()=>null);if(t)return b.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},Vn();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!Xe()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${ad}?t=${Date.now()}`);for(const s of r)try{const a=await fetch(s,{cache:"no-store",signal:e==null?void 0:e.signal});if(!a.ok)continue;const i=await a.json();if(i&&(i.versionName||i.versionCode)){b.remoteVersionInfo={versionName:String(i.versionName||Ct.versionName).trim(),versionCode:Number(i.versionCode)||Ct.versionCode,apkDownloadUrl:String(i.apkDownloadUrl||J.apkDownloadUrl).trim(),apkReleasesUrl:String(i.apkReleasesUrl||J.apkReleasesUrl).trim(),notes:String(i.notes||""),forceUpdate:!!i.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),Vn()}async function Va(){const t=await Gd(od).catch(()=>({updated:!1})),e=await Fu();return{otaResult:t,apkUpdate:e}}async function Uu(t,e){const n=Yt();if(!n||!Dt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const s=t==="Honours"?ar:or,a=n.batch();s.forEach(i=>{if(i._docId&&i._docId!==String(e)){const{_docId:o,...l}=i;a.set(n.collection(t).doc(o),el({...l,updatedAt:Bo()}),{merge:!0})}}),await a.commit(),await Wt();return}await n.collection(t).doc(String(e)).delete(),await Wt()}catch(r){throw Le(r)}}async function qu(t){const e=Yt();if(!e||!Dt()||!t)throw new Error("ADMIN_REQUIRED");const n=Pe.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set(Pt("TeamPlayers",{id:t,active:!1,updatedMs:Date.now()}),{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await Wt()}catch(r){throw Le(r)}}async function Hu(t,e,n){const r=Yt();if(!r||!Dt()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const s=await r.collection(t).where("pinned","==",!0).get();if(!s.empty){const a=r.batch();s.docs.forEach(i=>{i.id!==e&&a.set(i.ref,Pt(t,{pinned:!1}),{merge:!0})}),await a.commit()}}await r.collection(t).doc(e).set(Pt(t,{pinned:!!n}),{merge:!0}),await Wt()}catch(s){throw Le(s)}}function Ve(t,e=960,n=.74){return new Promise((r,s)=>{if(!t)return r("");const a=new FileReader;a.onerror=()=>s(new Error("READ_FAILED")),a.onload=()=>{const i=new Image;i.onerror=()=>s(new Error("IMAGE_INVALID")),i.onload=()=>{const o=Math.min(1,e/Math.max(i.width,i.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(i.width*o)),l.height=Math.max(1,Math.round(i.height*o)),l.getContext("2d").drawImage(i,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return s(new Error("IMAGE_TOO_LARGE"));r(c)},i.src=a.result},a.readAsDataURL(t)})}const za="__rdmPremiumSelectAttached";let wr=null,va=null,Ka=null,Sa=!1;function Wu(t){Ka=typeof t=="function"?t:null}function Ne(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function wa(t){const e=String(t||"").replace(/[^A-Za-z0-9\s]/g," ").trim();if(!e)return"RD";const n=e.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}function ll(t,e){var o;const n=String(t||"").trim(),r=String((e==null?void 0:e.value)??""),s=((o=e==null?void 0:e.getAttribute)==null?void 0:o.call(e,"data-sub"))||"",a=n.match(/^(.+?)\s*[·•]\s*(.+)$/);if(a)return{title:a[1].trim(),sub:s||a[2].replace(/[()]/g,"").replace(/\s+/g," ").trim(),isEntity:/^(RDM\d+|RA\d+|SA|SO|AK|AS|WS|JB|GL|SH|LK|KL|SK|AB|SB|ZS|JV)/i.test(r)||/\bRDM\d+\b/i.test(n),initials:wa(a[1])};const i=n.match(/^(.+?)\s*\(([^)]{2,36})\)$/);return i?{title:i[1].trim(),sub:s||i[2].trim(),isEntity:/\bRDM\d+\b/i.test(r),initials:wa(i[1])}:{title:n||"Select Option",sub:s,isEntity:/^RDM\d+$/i.test(r),initials:wa(n)}}function ju(t){const e=t.getAttribute("data-select-title");if(e)return e.trim();const n=t.getAttribute("aria-label");if(n)return n.trim();const r=t.closest("label");if(r){const s=r.querySelector(":scope > span, :scope > .proLabel");if(s!=null&&s.textContent)return s.textContent.replace(/\*/g,"").trim();const a=r.cloneNode(!0);a.querySelectorAll("select, .rdmSelectWrap, input, textarea, small, .rdmSelectTrigger").forEach(o=>o.remove());const i=a.textContent.replace(/\*/g,"").replace(/\s+/g," ").trim();if(i)return i}if(t.id){const s=document.querySelector(`label[for="${CSS.escape(t.id)}"]`);if(s!=null&&s.textContent)return s.textContent.replace(/\*/g,"").trim()}return"Choose Option"}function Gu(t){var e;return(e=t==null?void 0:t.options)!=null&&e.length?t.selectedIndex>=0&&t.options[t.selectedIndex]?t.options[t.selectedIndex]:t.options[0]||null:null}function Ge(t){if(!t||!t._rdmTrigger)return;const e=t._rdmTrigger,n=t._rdmWrap,r=Gu(t),s=r?r.textContent.trim():"Select…",a=ll(s,r),i=e.querySelector(".rdmSelectTriggerValue"),o=e.querySelector(".rdmSelectTriggerMeta");i&&(i.textContent=a.title),o&&(a.sub?(o.textContent=a.sub,o.hidden=!1):(o.textContent="",o.hidden=!0));const l=!!t.disabled;e.disabled=l,n&&(n.classList.toggle("is-disabled",l),n.hidden=!!t.hidden)}function Tn(t=!0){if(!wr)return;const{overlay:e,trigger:n,cleanup:r}=wr;if(wr=null,r==null||r(),e.classList.remove("is-open"),setTimeout(()=>e.remove(),180),t&&(n!=null&&n.isConnected))try{n.focus({preventScroll:!0})}catch{}}function ka(t){var v;if(!t||t.disabled||!((v=t.options)!=null&&v.length))return;Tn(!1);const e=ju(t),n=Array.from(t.options),r=t.value,s=t.selectedIndex,a=n.length>=7||t.getAttribute("data-searchable")==="true",i=document.createElement("div");i.className="rdmSelectOverlay",i.setAttribute("role","presentation");const o=n.map((g,S)=>{const w=ll(g.textContent,g),k=g.getAttribute("data-avatar")||(Ka?Ka(g.value,g):""),$=S===s||s<0&&g.value===r;return{idx:S,value:g.value,disabled:!!g.disabled,rawText:g.textContent.trim(),title:w.title,sub:w.sub,isEntity:w.isEntity||!!k,initials:w.initials,avatarUrl:k||"",selected:$}}),l=g=>g.length?g.map(S=>`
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
  `,document.body.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-open"));const c=i.querySelector(".rdmSelectList"),u=i.querySelector(".rdmSelectSearchInput"),p=i.querySelector(".rdmSelectClose"),d=t._rdmTrigger;d&&d.setAttribute("aria-expanded","true");const h=g=>{const S=Number(g),w=t.options[S];if(!w||w.disabled)return;const k=t.selectedIndex!==S||t.value!==w.value;t.selectedIndex=S,t.value!==w.value&&(t.value=w.value),Ge(t),Tn(!0),k&&(t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))};c.addEventListener("click",g=>{const S=g.target.closest(".rdmSelectOption");S&&!S.disabled&&h(S.dataset.optIdx)}),u&&u.addEventListener("input",()=>{const g=u.value.trim().toLowerCase(),S=g?o.filter(w=>`${w.rawText} ${w.title} ${w.sub} ${w.value}`.toLowerCase().includes(g)):o;c.innerHTML=l(S)}),p==null||p.addEventListener("click",()=>Tn(!0)),i.addEventListener("click",g=>{g.target===i&&Tn(!0)});const f=g=>{var S;if(g.key==="Escape"){g.preventDefault(),g.stopPropagation(),Tn(!0);return}if(g.key==="ArrowDown"||g.key==="ArrowUp"){const w=Array.from(c.querySelectorAll(".rdmSelectOption:not([disabled])"));if(!w.length)return;g.preventDefault();const k=w.findIndex(A=>A===document.activeElement),$=g.key==="ArrowDown"?k<w.length-1?k+1:0:k>0?k-1:w.length-1;(S=w[$])==null||S.focus()}};document.addEventListener("keydown",f,!0),wr={overlay:i,trigger:d,cleanup:()=>{document.removeEventListener("keydown",f,!0),d&&d.setAttribute("aria-expanded","false")}},setTimeout(()=>{var S,w;const g=c.querySelector(".rdmSelectOption.is-selected");g&&g.scrollIntoView({block:"center",behavior:"instant"}),u&&((S=window.matchMedia)!=null&&S.call(window,"(pointer: fine)").matches)?u.focus({preventScroll:!0}):(w=g||c.querySelector(".rdmSelectOption"))==null||w.focus({preventScroll:!0})},45)}function Vu(t){var a;if(!t||t[za]||t.hasAttribute("data-native-select")||t.multiple)return;t[za]=!0;const e=document.createElement("div");e.className="rdmSelectWrap",t.className&&(e.dataset.sourceClass=t.className);const n=document.createElement("button");n.type="button",n.className="rdmSelectTrigger",n.setAttribute("aria-haspopup","listbox"),n.setAttribute("aria-expanded","false"),n.innerHTML=`
    <span class="rdmSelectTriggerMain">
      <span class="rdmSelectTriggerValue"></span>
      <span class="rdmSelectTriggerMeta" hidden></span>
    </span>
    <span class="rdmSelectChevron" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </span>
  `,(a=t.parentNode)==null||a.insertBefore(e,t),e.appendChild(n),e.appendChild(t),t.classList.add("rdmNativeSelectHidden"),t.setAttribute("tabindex","-1"),t.setAttribute("aria-hidden","true"),t._rdmTrigger=n,t._rdmWrap=e,n.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),ka(t)}),n.addEventListener("keydown",i=>{(i.key==="ArrowDown"||i.key==="ArrowUp"||i.key===" "||i.key==="Enter")&&(i.preventDefault(),ka(t))}),t.addEventListener("change",()=>Ge(t)),t.addEventListener("invalid",i=>{i.preventDefault(),n.focus({preventScroll:!1}),ka(t)});const r=t.form;r&&!r.__rdmSelectResetBound&&(r.__rdmSelectResetBound=!0,r.addEventListener("reset",()=>{requestAnimationFrame(()=>zn(r))}));try{const i=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"value"),o=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,"selectedIndex");i!=null&&i.get&&(i!=null&&i.set)&&Object.defineProperty(t,"value",{configurable:!0,get(){return i.get.call(this)},set(l){i.set.call(this,l),Ge(this)}}),o!=null&&o.get&&(o!=null&&o.set)&&Object.defineProperty(t,"selectedIndex",{configurable:!0,get(){return o.get.call(this)},set(l){o.set.call(this,l),Ge(this)}})}catch{}new MutationObserver(()=>Ge(t)).observe(t,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),Ge(t)}function zn(t=document){if(!t)return;(t instanceof Element||t instanceof Document?t:document).querySelectorAll("select").forEach(r=>{r[za]?Ge(r):Vu(r)})}function zu(){zn(document),!(va||!document.body)&&(va=new MutationObserver(t=>{var e;for(const n of t)if(n.type==="childList"&&((e=n.addedNodes)!=null&&e.length)){Sa||(Sa=!0,requestAnimationFrame(()=>{Sa=!1,zn(document)}));break}}),va.observe(document.body,{childList:!0,subtree:!0}))}let Fn=[];function U(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function De(){return!!document.querySelector(".rdmSelectOverlay")||Fn.length>0}function cl(){const t=document.querySelector(".rdmSelectOverlay");if(t){const n=t.querySelector(".rdmSelectClose");return n?n.click():t.remove(),!0}const e=Fn.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function me(t){return Fn.push(t),()=>{Fn=Fn.filter(e=>e!==t),t.isConnected&&(t.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function dl(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function yn({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:s,onPermissionDenied:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
  `,document.body.appendChild(i);const o=me(i);i.querySelector("[data-cancel]").onclick=o,i.querySelector("[data-close-sheet]").onclick=o,i.addEventListener("click",l=>{l.target===i&&o()}),i.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await s(),o()}catch(u){if(dl(u)&&typeof a=="function"){o(),a(u);return}c.disabled=!1,U((u==null?void 0:u.message)||"Action failed")}}}function ye({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:s,onPermissionDenied:a}){const i=document.createElement("div");i.className="sheetOverlay show";const o=n.map(c=>{const u=c.required?"required":"",p=m(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${m(c.label)}</span>
          <textarea name="${m(c.name)}" rows="${c.rows||4}" placeholder="${m(c.placeholder||"")}" ${u}>${p}</textarea>
        </label>
      `;if(c.type==="select"){const d=(c.options||[]).map(h=>{const f=typeof h=="object"?h.value:h,v=typeof h=="object"?h.label:h,g=String(f)===String(c.value??"")?"selected":"";return`<option value="${m(f)}" ${g}>${m(v)}</option>`}).join("");return`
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
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${m(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(i),zn(i);const l=me(i);i.querySelector("[data-cancel]").onclick=l,i.querySelector("[data-close-sheet]").onclick=l,i.addEventListener("click",c=>{c.target===i&&l()}),i.querySelector("form").onsubmit=async c=>{c.preventDefault();const u=c.currentTarget,p=u.querySelector('[type="submit"]');p.disabled=!0;try{const d={};n.forEach(h=>{var v;const f=u.elements[h.name];f&&(h.type==="checkbox"?d[h.name]=f.checked:h.type==="file"?d[h.name]=((v=f.files)==null?void 0:v[0])||null:h.type==="textarea"?d[h.name]=String(f.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):d[h.name]=String(f.value??"").trim())}),await s(d),l()}catch(d){if(dl(d)&&typeof a=="function"){l(),a(d);return}p.disabled=!1,U((d==null?void 0:d.message)||"Save failed")}}}function $a({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${Ao.map(s=>`
          <button type="button" class="themeChoiceRow ${t===s.id?"active":""}" data-pick-theme="${s.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${s.swatches.map(a=>`<span style="background:${a}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${m(s.label)}</strong>
              <span>${m(s.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===s.id?"Active":s.dark?"Dark":"Light"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=me(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",s=>{s.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(s=>{s.addEventListener("click",()=>{e(s.dataset.pickTheme),r()})})}function Ya(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=me(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",s=>{(s.target===n||s.target.classList.contains("lightboxCanvas"))&&r()})}function Ku({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var s;const n=(s=e.files)==null?void 0:s[0];if(!n)return;const r=new FileReader;r.onload=()=>{const a=new Image;a.onload=()=>{const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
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
        `,document.body.appendChild(i);const o=me(i);i.querySelector("[data-close-sheet]").onclick=o;const l=i.querySelector("#rdmCropCanvas"),c=i.querySelector("#rdmCropZoom"),u=l.getContext("2d"),p={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},d=()=>{u.clearRect(0,0,300,300);const f=Math.max(300/a.width,300/a.height)*p.scale,v=a.width*f,g=a.height*f,S=(300-v)/2+p.x,w=(300-g)/2+p.y;u.save(),u.beginPath(),u.arc(150,150,146,0,Math.PI*2),u.clip(),u.drawImage(a,S,w,v,g),u.restore()};d(),c.oninput=h=>{p.scale=Number(h.target.value)||1,d()},l.onpointerdown=h=>{p.drag=!0,p.lx=h.clientX,p.ly=h.clientY,l.setPointerCapture(h.pointerId)},l.onpointermove=h=>{p.drag&&(p.x+=h.clientX-p.lx,p.y+=h.clientY-p.ly,p.lx=h.clientX,p.ly=h.clientY,d())},l.onpointerup=()=>{p.drag=!1},i.querySelector("[data-cancel]").onclick=o,i.addEventListener("click",h=>{h.target===i&&o()}),i.querySelector("[data-save]").onclick=async h=>{const f=h.currentTarget;f.disabled=!0;try{const v=document.createElement("canvas");v.width=320,v.height=320,v.getContext("2d").drawImage(l,0,0,320,320);const g=v.toDataURL("image/jpeg",.72);await t(g),o()}catch(v){f.disabled=!1,U((v==null?void 0:v.message)||"Photo save failed")}}},a.src=r.result},r.readAsDataURL(n)},e.click()}async function Yu({player:t,stat:e=null,availability:n="",potmCount:r=0,brandLogo:s}){var N;try{(N=document.fonts)!=null&&N.ready&&await Promise.race([document.fonts.ready,new Promise(X=>setTimeout(X,400))])}catch{}const a=1080,o=document.createElement("canvas").getContext("2d"),l=(X,rt,Z,et)=>{X.font=et;const dt=String(rt||"").replace(/\r/g,"").split(`
`),G=[];for(const B of dt){const O=B.trim();if(!O){G.length&&G[G.length-1]!==""&&G.push("");continue}const Y=O.split(/\s+/);let nt="";for(const ct of Y){const pt=nt?`${nt} ${ct}`:ct;if(X.measureText(pt).width<=Z)nt=pt;else if(nt&&G.push(nt),X.measureText(ct).width<=Z)nt=ct;else{let K="";for(const st of ct)X.measureText(K+st).width<=Z?K+=st:(K&&G.push(K),K=st);nt=K}}nt&&G.push(nt)}for(;G.length&&G[G.length-1]==="";)G.pop();return G},c=ie[t.id]||t.id,u=E(t.name||"RDM Player"),p=E(t.role||"Squad Member"),d=E(t.detail||""),h=E(t.nick||""),f=E(n||"Squad Member"),v=E(t.bio||""),g=(Array.isArray(t.socials)?t.socials:[]).filter(X=>X&&(typeof X=="string"||X.url||X.name)),S=l(o,u,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),w=d?l(o,d,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],k=v?l(o,v,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],$=Math.max(1,S.length)*56,A=w.length?w.length*32+12:0,_=h?34:0,q=r>0?44:0,C=440+$+A+_+q,T=114,D=386,z=k.length?96+k.length*32:120,M=g.length?Math.ceil(g.length/2):0,I=M?88+M*80:0,Q=148,L=68,F=24;let j=24+C+F+T+F+D+F+z;I&&(j+=F+I),j+=F+Q;const ot=Math.max(1520,j+88),x=document.createElement("canvas");x.width=a,x.height=ot;const y=x.getContext("2d"),W=async X=>{const rt=String(X||"").trim();if(!rt)throw new Error("empty image");const Z=et=>new Promise((dt,G)=>{const B=new Image;!et.startsWith("data:")&&!et.startsWith("blob:")&&(B.crossOrigin="anonymous");const O=setTimeout(()=>G(new Error("image timeout")),6500);B.onload=()=>{clearTimeout(O),dt(B)},B.onerror=()=>{clearTimeout(O),G(new Error("image load failed"))},B.src=et});if(/^https?:\/\//i.test(rt)&&typeof fetch=="function"){const et=typeof AbortController<"u"?new AbortController:null,dt=et?setTimeout(()=>{try{et.abort()}catch{}},6e3):null;try{const G=await fetch(rt,{mode:"cors",credentials:"omit",cache:"no-store",signal:et==null?void 0:et.signal});if(G.ok){const B=await G.blob(),O=URL.createObjectURL(B);return R.push(O),await Z(O)}}catch{}finally{dt&&clearTimeout(dt)}}return await Z(rt)},R=[];try{const X=(lt,ft,xt,Ft,He)=>{const jt=Math.min(He,xt/2,Ft/2);y.beginPath(),y.moveTo(lt+jt,ft),y.arcTo(lt+xt,ft,lt+xt,ft+Ft,jt),y.arcTo(lt+xt,ft+Ft,lt,ft+Ft,jt),y.arcTo(lt,ft+Ft,lt,ft,jt),y.arcTo(lt,ft,lt+xt,ft,jt),y.closePath()},rt=(lt,ft,xt,Ft,He,jt,ge,pa=1.5)=>{X(lt,ft,xt,Ft,He),jt&&(y.fillStyle=jt,y.fill()),ge&&(y.strokeStyle=ge,y.lineWidth=pa,y.stroke())},Z=y.createLinearGradient(0,0,0,ot);Z.addColorStop(0,"#E9EAF0"),Z.addColorStop(.45,"#F5F5F7"),Z.addColorStop(1,"#E6E7ED"),y.fillStyle=Z,y.fillRect(0,0,a,ot);const et=y.createRadialGradient(a/2,160,40,a/2,160,560);et.addColorStop(0,"rgba(200, 30, 37, 0.10)"),et.addColorStop(1,"rgba(200, 30, 37, 0)"),y.fillStyle=et,y.fillRect(0,0,a,720),y.save(),y.shadowColor="rgba(15, 23, 42, 0.16)",y.shadowBlur=44,y.shadowOffsetY=16,rt(44,44,a-88,ot-88,44,"#FFFFFF",null),y.restore();const dt=y.createLinearGradient(44,44,a-44,ot-44);dt.addColorStop(0,"#D4AF37"),dt.addColorStop(.5,"#C81E25"),dt.addColorStop(1,"#D4AF37"),rt(44,44,a-88,ot-88,44,null,dt,3);const G=68,B=L,O=a-136;y.save(),X(G,B,O,C,34),y.clip();const Y=y.createLinearGradient(G,B,G+O,B+C);Y.addColorStop(0,"#090B12"),Y.addColorStop(.52,"#1D0A12"),Y.addColorStop(1,"#10162B"),y.fillStyle=Y,y.fillRect(G,B,O,C),y.strokeStyle="rgba(245, 200, 105, 0.045)",y.lineWidth=26;for(let lt=G-240;lt<G+O+240;lt+=108)y.beginPath(),y.moveTo(lt,B+C),y.lineTo(lt+280,B),y.stroke();y.fillStyle="rgba(255, 255, 255, 0.032)";for(let lt=G+24;lt<G+O-12;lt+=28)for(let ft=B+24;ft<B+C-12;ft+=28)y.beginPath(),y.arc(lt,ft,1.1,0,Math.PI*2),y.fill();const nt=y.createRadialGradient(a/2,B+240,20,a/2,B+240,360);nt.addColorStop(0,"rgba(245, 200, 105, 0.24)"),nt.addColorStop(.5,"rgba(225, 29, 72, 0.26)"),nt.addColorStop(1,"rgba(225, 29, 72, 0)"),y.fillStyle=nt,y.fillRect(G,B,O,C);const ct=y.createLinearGradient(G+80,0,G+O-80,0);ct.addColorStop(0,"rgba(245,200,105,0)"),ct.addColorStop(.5,"rgba(253,230,138,0.92)"),ct.addColorStop(1,"rgba(245,200,105,0)"),y.fillStyle=ct,y.fillRect(G+80,B+1,O-160,3.5),y.save(),y.strokeStyle="rgba(253, 230, 138, 0.58)",y.lineWidth=2.2,y.lineCap="round";const pt=22,K=G+18,st=B+18,gt=O-36,yt=C-36;y.beginPath(),y.moveTo(K,st+pt),y.lineTo(K,st),y.lineTo(K+pt,st),y.moveTo(K+gt-pt,st),y.lineTo(K+gt,st),y.lineTo(K+gt,st+pt),y.moveTo(K,st+yt-pt),y.lineTo(K,st+yt),y.lineTo(K+pt,st+yt),y.moveTo(K+gt-pt,st+yt),y.lineTo(K+gt,st+yt),y.lineTo(K+gt,st+yt-pt),y.stroke(),y.restore();let St=null;try{St=await W(s||J.logoPath)}catch{try{St=await W(J.logoPath)}catch{}}St?(y.save(),y.beginPath(),y.arc(G+60,B+56,26,0,Math.PI*2),y.closePath(),y.clip(),y.drawImage(St,G+34,B+30,52,52),y.restore()):(y.save(),y.beginPath(),y.arc(G+60,B+56,28,0,Math.PI*2),y.fillStyle="#C81E25",y.fill(),y.fillStyle="#FFFFFF",y.font='700 18px "Outfit", sans-serif',y.textAlign="center",y.fillText("RDM",G+60,B+62),y.restore()),y.strokeStyle="#F5C869",y.lineWidth=2.2,y.beginPath(),y.arc(G+60,B+56,28,0,Math.PI*2),y.stroke(),y.textAlign="left",y.fillStyle="#FFFFFF",y.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Rehan Dominators Mahuawan",G+102,B+52),y.fillStyle="rgba(255, 255, 255, 0.68)",y.font='600 15px "Plus Jakarta Sans", sans-serif',y.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",G+102,B+75);const H=`${c} · ${t.id}`;y.font='700 16px "JetBrains Mono", monospace';const V=Math.max(150,y.measureText(H).width+36);rt(G+O-V-30,B+34,V,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),y.textAlign="center",y.fillStyle="#F8FAFC",y.fillText(H,G+O-V/2-30,B+60);let at=null;try{at=await W(sr(t.image,s))}catch{at=St}const ut=B+236,At=118;if(y.save(),y.beginPath(),y.arc(a/2,ut,At,0,Math.PI*2),y.fillStyle="#18181B",y.fill(),y.clip(),at){const lt=Math.max(At*2/at.width,At*2/at.height);y.drawImage(at,a/2-at.width*lt/2,ut-at.height*lt/2,at.width*lt,at.height*lt)}else{const lt=u.split(/\s+/).filter(Boolean).slice(0,2).map(ft=>ft[0].toUpperCase()).join("")||"RD";y.fillStyle="#E11D48",y.fillRect(a/2-At,ut-At,At*2,At*2),y.fillStyle="#FFFFFF",y.font='700 72px "Outfit", sans-serif',y.textAlign="center",y.fillText(lt,a/2,ut+24)}y.restore();const Rt=y.createLinearGradient(a/2-At,ut-At,a/2+At,ut+At);Rt.addColorStop(0,"#FDE68A"),Rt.addColorStop(.5,"#E11D48"),Rt.addColorStop(1,"#F5C869"),y.strokeStyle=Rt,y.lineWidth=6,y.beginPath(),y.arc(a/2,ut,At+5,0,Math.PI*2),y.stroke(),y.save(),y.setLineDash([10,7]),y.strokeStyle="rgba(253, 230, 138, 0.52)",y.lineWidth=2.2,y.beginPath(),y.arc(a/2,ut,At+16,0,Math.PI*2),y.stroke(),y.restore(),y.font='700 18px "Plus Jakarta Sans", sans-serif';const Xt=Math.min(O-80,Math.max(200,y.measureText(p).width+48));rt(a/2-Xt/2,B+372,Xt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),y.fillStyle="#FECDD3",y.textAlign="center",y.fillText(p,a/2,B+397);let It=B+462;y.fillStyle="#FFFFFF",y.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const lt of S)y.fillText(lt,a/2,It),It+=56;if(r>0){const lt=`★ ${r}× Player of the Match`;y.font='700 17px "Plus Jakarta Sans", sans-serif';const ft=Math.max(210,y.measureText(lt).width+40);rt(a/2-ft/2,It-22,ft,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),y.fillStyle="#FDE68A",y.fillText(lt,a/2,It+2),It+=44}if(h&&(y.fillStyle="rgba(255, 255, 255, 0.78)",y.font='600 19px "Plus Jakarta Sans", sans-serif',y.fillText(`Nickname: "${h}"`,a/2,It),It+=34),w.length){y.fillStyle="rgba(255, 255, 255, 0.86)",y.font='500 22px "Plus Jakarta Sans", sans-serif';for(const lt of w)y.fillText(lt,a/2,It+6),It+=32}y.restore(),rt(G,B,O,C,34,null,"rgba(255,255,255,0.12)",1.5);let mt=B+C+F;const Ht=[["PLAYER CODE",c],["SQUAD ID",t.id||"—"],["JERSEY NO",t.jersey?`#${t.jersey}`:"—"],["MATCH STATUS",f]],Kt=(O-36)/4;Ht.forEach(([lt,ft],xt)=>{const Ft=G+xt*(Kt+12);rt(Ft,mt,Kt,T,22,"#F5F5F7","#E4E4EA",1.5),y.textAlign="center",y.fillStyle="#C81E25",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(lt,Ft+Kt/2,mt+38),y.fillStyle="#0F172A",y.font=ft.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',y.fillText(ft,Ft+Kt/2,mt+78,Kt-20)}),mt+=T+F,rt(G,mt,O,D,28,"#F5F5F7","#E4E4EA",1.5),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("PERFORMANCE RECORD",G+28,mt+38),y.fillStyle="#0F172A",y.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Verified Career Statistics",G+28,mt+70),y.textAlign="right",y.fillStyle="#64748B",y.font='600 15px "JetBrains Mono", monospace',y.fillText(e?"OFFICIAL MATCH STATS":"SEASON LOG READY",G+O-28,mt+56);const de=[["MATCHES",String(Number((e==null?void 0:e.matches)||0))],["RUNS SCORED",String(Number((e==null?void 0:e.runs)||0))],["HIGH SCORE",String(Number((e==null?void 0:e.highScore)||0))],["WICKETS",String(Number((e==null?void 0:e.wickets)||0))]],Et=(O-56-36)/4,ke=mt+94;de.forEach(([lt,ft],xt)=>{const Ft=G+28+xt*(Et+12);rt(Ft,ke,Et,118,20,"#FFFFFF","#E4E4EA",1.5),y.textAlign="center",y.fillStyle="#0F172A",y.font='700 42px "Outfit", sans-serif',y.fillText(ft,Ft+Et/2,ke+62),y.fillStyle="#64748B",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(lt,Ft+Et/2,ke+94)});const Cn=[["BALLS FACED",String(Number((e==null?void 0:e.ballsFaced)||0))],["4s / 6s",`${Number((e==null?void 0:e.fours)||0)} / ${Number((e==null?void 0:e.sixes)||0)}`],["50s / 100s",`${Number((e==null?void 0:e.fifties)||0)} / ${Number((e==null?void 0:e.hundreds)||0)}`],["STRIKE RATE",String(Number((e==null?void 0:e.strikeRate)||0))],["ECONOMY",String(Number((e==null?void 0:e.economy)||0))],["BEST BOWLING",String((e==null?void 0:e.bestBowling)||"—")],["RUN OUTS",String(Number((e==null?void 0:e.runOuts)||0))],["POTM AWARDS",String(r)]],Mn=(O-56-36)/4,$e=ke+134;if(Cn.forEach(([lt,ft],xt)=>{const Ft=xt%4,He=Math.floor(xt/4),jt=G+28+Ft*(Mn+12),ge=$e+He*68;rt(jt,ge,Mn,58,16,"#FFFFFF","#E4E4EA",1.2),y.textAlign="left",y.fillStyle="#64748B",y.font='700 12px "Plus Jakarta Sans", sans-serif',y.fillText(lt,jt+12,ge+34),y.textAlign="right",y.fillStyle="#0F172A",y.font='700 17px "JetBrains Mono", monospace',y.fillText(ft,jt+Mn-12,ge+35)}),mt+=D+F,rt(G,mt,O,z,28,"#F5F5F7","#E4E4EA",1.5),rt(G+24,mt+26,6,z-52,3,"#C81E25",null),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("ABOUT PLAYER",G+44,mt+42),y.fillStyle="#0F172A",y.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Player Biography & Squad Profile",G+44,mt+70),k.length){y.fillStyle="#334155",y.font='500 22px "Plus Jakarta Sans", sans-serif';let lt=mt+104;for(const ft of k)ft&&y.fillText(ft,G+44,lt),lt+=32}else y.fillStyle="#475569",y.font='500 21px "Plus Jakarta Sans", sans-serif',y.fillText(`Official squad member of Rehan Dominators Mahuawan (${p}).`,G+44,mt+102);if(mt+=z+F,I){rt(G,mt,O,I,28,"#F5F5F7","#E4E4EA",1.5),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("OFFICIAL CONNECTIONS",G+28,mt+38),y.fillStyle="#0F172A",y.font='700 22px "Outfit", sans-serif',y.fillText("Verified Social Profiles",G+28,mt+66);const lt=(O-56-14)/2;g.forEach((ft,xt)=>{const Ft=xt%2,He=Math.floor(xt/2),jt=G+28+Ft*(lt+14),ge=mt+84+He*74,pa=E(typeof ft=="string"?`Social ${xt+1}`:ft.name||`Social ${xt+1}`),Jc=String(typeof ft=="string"?ft:ft.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");rt(jt,ge,lt,64,18,"#FFFFFF","#E4E4EA",1.2),y.textAlign="left",y.fillStyle="#0F172A",y.font='700 17px "Plus Jakarta Sans", sans-serif',y.fillText(pa,jt+18,ge+27,lt-36),y.fillStyle="#64748B",y.font='500 14px "JetBrains Mono", monospace',y.fillText(Jc||"Verified RDM Link",jt+18,ge+49,lt-36)}),mt+=I+F}y.strokeStyle="#E4E4EA",y.lineWidth=1.5,y.beginPath(),y.moveTo(G,mt+4),y.lineTo(G+O,mt+4),y.stroke();const an=`${J.websiteUrl}#player=${encodeURIComponent(t.id||"")}`,ne=104,Es=G+O-ne-10,_s=mt+18;try{rt(Es-6,_s-6,ne+12,ne+12,14,"#FFFFFF","#D4D4DD",1.5),Qr(y,an,Es,_s,ne,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}y.textAlign="left",y.fillStyle="#B45309",y.font='700 19px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",G+8,mt+44),y.fillStyle="#0F172A",y.font='700 15px "JetBrains Mono", monospace',y.fillText("REHAN DOMINATORS MAHUWAN · EST. 2024",G+8,mt+74),y.fillStyle="#64748B",y.font='600 14px "Plus Jakarta Sans", sans-serif',y.fillText("Scan QR on right for Live Stats & Official Squad Profile",G+8,mt+102);const Ts=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let En=null;try{En=await new Promise(lt=>{try{x.toBlob(lt,"image/png")}catch{lt(null)}})}catch{}let pr="";try{pr=x.toDataURL("image/png")}catch{En&&typeof FileReader<"u"&&(pr=await new Promise(ft=>{const xt=new FileReader;xt.onload=()=>ft(String(xt.result||"")),xt.onerror=()=>ft(""),xt.readAsDataURL(En)}))}const Ot=await Vi({dataUrl:pr,blob:En,fileName:Ts,playerId:t.id});(Ot==null?void 0:Ot.method)==="gallery"?U("Player card saved to Gallery"):(Ot==null?void 0:Ot.method)==="share"?U("Choose Photos / Gallery to save card"):(Ot==null?void 0:Ot.method)==="downloads"?U("Player card saved to Downloads"):(Ot==null?void 0:Ot.method)==="cancelled"?U("Card save cancelled"):(Ot==null?void 0:Ot.method)==="preview"?ul({dataUrl:Ot.dataUrl||pr,blob:Ot.blob||En,fileName:Ot.fileName||Ts,playerName:u,playerId:Ot.playerId||t.id}):U("Unable to save card to Gallery")}finally{setTimeout(()=>{R.forEach(X=>{try{URL.revokeObjectURL(X)}catch{}})},4e3)}}async function Wo({match:t,liveState:e=null,brandLogo:n=""}){var rt,Z,et,dt,G,B,O,Y,nt,ct,pt;if(!t){U("Match record unavailable");return}try{(rt=document.fonts)!=null&&rt.ready&&await Promise.race([document.fonts.ready,new Promise(K=>setTimeout(K,450))])}catch{}const r=1080,s=1350,a=document.createElement("canvas");a.width=r,a.height=s;const i=a.getContext("2d"),o=(K,st,gt,yt,St)=>{const H=Math.min(St,gt/2,yt/2);i.beginPath(),i.moveTo(K+H,st),i.arcTo(K+gt,st,K+gt,st+yt,H),i.arcTo(K+gt,st+yt,K,st+yt,H),i.arcTo(K,st+yt,K,st,H),i.arcTo(K,st,K+gt,st,H),i.closePath()},l=(K,st,gt,yt,St,H,V,at=1.5)=>{o(K,st,gt,yt,St),H&&(i.fillStyle=H,i.fill()),V&&(i.strokeStyle=V,i.lineWidth=at,i.stroke())},c=K=>new Promise((st,gt)=>{if(!K)return gt(new Error("empty"));const yt=new Image;!K.startsWith("data:")&&!K.startsWith("blob:")&&(yt.crossOrigin="anonymous");const St=setTimeout(()=>gt(new Error("timeout")),5e3);yt.onload=()=>{clearTimeout(St),st(yt)},yt.onerror=()=>{clearTimeout(St),gt(new Error("failed"))},yt.src=K}),u=i.createLinearGradient(0,0,0,s);u.addColorStop(0,"#0F1117"),u.addColorStop(.5,"#190B11"),u.addColorStop(1,"#0F1117"),i.fillStyle=u,i.fillRect(0,0,r,s),l(38,38,r-76,s-76,36,"#FFFFFF","#E2E4EB",2);const p=64,d=64,h=r-128,f=420;i.save(),o(p,d,h,f,28),i.clip();const v=i.createLinearGradient(p,d,p+h,d+f);v.addColorStop(0,"#101218"),v.addColorStop(.6,"#230A13"),v.addColorStop(1,"#3D0F1C"),i.fillStyle=v,i.fillRect(p,d,h,f);let g=null;try{g=await c(n||J.logoPath)}catch{try{g=await c(J.logoPath)}catch{}}g&&(i.save(),i.drawImage(g,p+30,d+26,56,56),i.restore()),i.textAlign="left",i.fillStyle="#FFFFFF",i.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS MAHUAWAN",p+98,d+50),i.fillStyle="rgba(255,255,255,0.72)",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("OFFICIAL MATCH RESULT POSTER · GOPALGANJ, BIHAR",p+98,d+72);const S=E(t.tournament||t.matchType||"OFFICIAL MATCH").slice(0,30);i.font='700 14px "JetBrains Mono", monospace';const w=Math.min(340,Math.max(150,i.measureText(S).width+32));l(p+h-w-26,d+34,w,36,18,"rgba(255,255,255,0.12)","rgba(255,255,255,0.25)",1.2),i.textAlign="center",i.fillStyle="#F8FAFC",i.fillText(S,p+h-w/2-26,d+57);const k=[E(t.date||t.matchDate||""),E(t.venueName||t.venue||"Mahuawan Ground")].filter(Boolean).join(" · ");i.fillStyle="#FCA5A5",i.font='700 16px "Plus Jakarta Sans", sans-serif',i.fillText(k.slice(0,68),r/2,d+128);const $=E(t.opponent||"Opponent XI").slice(0,24);i.fillStyle="#FFFFFF",i.font='800 34px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(`RDM  vs  ${$}`,r/2,d+178);const A=(h-76)/2,_=d+206;l(p+26,_,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),l(p+50+A,_,A,128,20,"rgba(255,255,255,0.08)","rgba(255,255,255,0.18)",1.2),i.textAlign="center",i.fillStyle="rgba(255,255,255,0.75)",i.font='700 15px "Plus Jakarta Sans", sans-serif',i.fillText("REHAN DOMINATORS",p+26+A/2,_+34),i.fillText($.toUpperCase(),p+50+A+A/2,_+34);const q=String(t.ourScore||(e?`${((et=(Z=e.s)==null?void 0:Z.R)==null?void 0:et.r)??0}/${((G=(dt=e.s)==null?void 0:dt.R)==null?void 0:G.w)??0}`:"—")),C=String(t.oppScore||(e?`${((O=(B=e.s)==null?void 0:B.O)==null?void 0:O.r)??0}/${((nt=(Y=e.s)==null?void 0:Y.O)==null?void 0:nt.w)??0}`:"—"));i.fillStyle="#FFFFFF",i.font='800 44px "JetBrains Mono", monospace',i.fillText(q,p+26+A/2,_+86),i.fillText(C,p+50+A+A/2,_+86);const T=t.ourOvers?`${t.ourOvers} Ov`:t.overs?`${t.overs} Ov`:"",D=t.oppOvers?`${t.oppOvers} Ov`:t.overs?`${t.overs} Ov`:"";i.fillStyle="rgba(255,255,255,0.68)",i.font='600 15px "JetBrains Mono", monospace',T&&i.fillText(T,p+26+A/2,_+112),D&&i.fillText(D,p+50+A+A/2,_+112);const z=E([t.result,t.margin].filter(Boolean).join(" · ")||t.matchStatus||"Match Result"),M=/won|win|victory|champion/i.test(String(t.result||""));l(p+26,d+352,h-52,48,14,M?"rgba(16, 185, 129, 0.24)":"rgba(225, 29, 72, 0.28)",M?"rgba(52, 211, 153, 0.55)":"rgba(251, 113, 133, 0.5)",1.5),i.fillStyle=M?"#A7F3D0":"#FECDD3",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(z.slice(0,56),r/2,d+383),i.restore();let I=d+f+28;const Q=(h-22)/2,L=440;l(p,I,Q,L,24,"#F6F7FA","#E4E6EE",1.5),l(p+Q+22,I,Q,L,24,"#F6F7FA","#E4E6EE",1.5),i.textAlign="left",i.fillStyle="#C81E25",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("RDM TOP BATTERS",p+24,I+38),i.fillText("RDM TOP BOWLERS",p+Q+46,I+38),i.fillStyle="#0F172A",i.font='700 22px "Outfit", sans-serif',i.fillText("Batting Leaders",p+24,I+68),i.fillText("Bowling Leaders",p+Q+46,I+68);const F=[...((ct=e==null?void 0:e.bt)==null?void 0:ct.R)||[]].filter(K=>K&&K.n).sort((K,st)=>Number(st.r||0)-Number(K.r||0)||Number(K.b||0)-Number(st.b||0)).slice(0,3),j=[...((pt=e==null?void 0:e.bw)==null?void 0:pt.R)||[]].filter(K=>K&&K.n).sort((K,st)=>Number(st.w||0)-Number(K.w||0)||Number(K.r||0)-Number(st.r||0)).slice(0,3);for(let K=0;K<3;K++){const st=I+94+K*106,gt=F[K];l(p+20,st,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),gt?(i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(E(gt.n).slice(0,20),p+36,st+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${Number(gt.f4||0)}×4 · ${Number(gt.f6||0)}×6`,p+36,st+66),i.textAlign="right",i.fillStyle="#C81E25",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(gt.r||0)}(${Number(gt.b||0)})`,p+Q-36,st+54)):K===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.batting?String(t.batting).slice(0,28):"Scorecard summary recorded",p+Q/2,st+52));const yt=j[K],St=p+Q+42;if(l(St,st,Q-40,92,16,"#FFFFFF","#E4E6EE",1.2),yt){const H=`${Math.floor(Number(yt.b||0)/6)}.${Number(yt.b||0)%6}`;i.textAlign="left",i.fillStyle="#0F172A",i.font='700 19px "Plus Jakarta Sans", sans-serif',i.fillText(E(yt.n).slice(0,20),St+16,st+36),i.fillStyle="#64748B",i.font='600 14px "JetBrains Mono", monospace',i.fillText(`${H} Overs · ${Number(yt.m||0)}M`,St+16,st+66),i.textAlign="right",i.fillStyle="#0F172A",i.font='800 24px "JetBrains Mono", monospace',i.fillText(`${Number(yt.w||0)}/${Number(yt.r||0)}`,St+Q-56,st+54)}else K===0&&(i.textAlign="center",i.fillStyle="#64748B",i.font='600 16px "Plus Jakarta Sans", sans-serif',i.fillText(t.bowling?String(t.bowling).slice(0,28):"Bowling summary recorded",St+(Q-40)/2,st+52))}I+=L+26,l(p,I,h,110,22,"#FFFBEB","#FCD34D",1.5),i.textAlign="left",i.fillStyle="#B45309",i.font='700 14px "Plus Jakarta Sans", sans-serif',i.fillText("PLAYER OF THE MATCH",p+26,I+38),i.fillStyle="#0F172A",i.font='800 30px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText(t.potm?`★ ${E(t.potm)}`:"Team Effort · Rehan Dominators Mahuawan",p+26,I+80),I+=132,i.strokeStyle="#E4E6EE",i.lineWidth=1.5,i.beginPath(),i.moveTo(p,I),i.lineTo(p+h,I),i.stroke();const ot=114,x=p+h-ot-6,y=I+18;try{l(x-6,y-6,ot+12,ot+12,12,"#FFFFFF","#D4D4DD",1.5),Qr(i,`${J.websiteUrl}#matches`,x,y,ot,{fg:"#0F172A",bg:"#FFFFFF",quietModules:2})}catch{}i.textAlign="left",i.fillStyle="#C81E25",i.font='700 20px "Outfit", "Plus Jakarta Sans", sans-serif',i.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",p+8,I+48),i.fillStyle="#0F172A",i.font='700 15px "JetBrains Mono", monospace',i.fillText("REHAN DOMINATORS MAHUWAN · MATCH POSTER",p+8,I+80),i.fillStyle="#64748B",i.font='600 14px "Plus Jakarta Sans", sans-serif',i.fillText("Scan QR for complete ball-by-ball scorecard & league tables",p+8,I+108);const W=`RDM-vs-${String(t.opponent||"Match").replace(/[^a-zA-Z0-9]+/g,"-")}-Poster.png`;let R=null;try{R=await new Promise(K=>{try{a.toBlob(K,"image/png")}catch{K(null)}})}catch{}let N="";try{N=a.toDataURL("image/png")}catch{}const X=await Vi({dataUrl:N,blob:R,fileName:W,playerId:""});(X==null?void 0:X.method)==="gallery"?U("Match poster saved to Gallery"):(X==null?void 0:X.method)==="share"?U("Choose Photos / Gallery to save poster"):(X==null?void 0:X.method)==="downloads"?U("Match poster downloaded"):(X==null?void 0:X.method)==="preview"&&ul({dataUrl:X.dataUrl||N,blob:X.blob||R,fileName:X.fileName||W,playerName:`vs ${$}`,playerId:""})}function ul({dataUrl:t,blob:e,fileName:n,playerName:r="Player",playerId:s=""}){var c,u;const a=document.createElement("div");a.className="sheetOverlay show";const i=t||(e&&typeof URL<"u"?URL.createObjectURL(e):""),o=s?`${J.websiteUrl}?downloadCard=${encodeURIComponent(s)}`:J.websiteUrl;a.innerHTML=`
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
  `,document.body.appendChild(a);const l=me(a);a.querySelector("[data-close-sheet]").onclick=l,a.addEventListener("click",p=>{p.target===a&&l()}),(c=a.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await bn(o)||U("Unable to open browser — check internet connection")}),(u=a.querySelector("#btnCardPreviewShare"))==null||u.addEventListener("click",async()=>{var p;try{if(typeof window<"u"&&((p=window.RdmAndroidBridge)!=null&&p.saveImageToGallery)&&t&&window.RdmAndroidBridge.saveImageToGallery(t,n||"RDM-Player-Card.png")){U("Player card saved to Gallery"),l();return}if(e&&typeof File<"u"&&navigator.share){const d=new File([e],n||"RDM-Player-Card.png",{type:e.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[d]})){await navigator.share({files:[d],title:n||"RDM Player Card"}),U("Choose Photos / Gallery to save card"),l();return}}}catch(d){if(d&&d.name==="AbortError")return}U('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function Xu({perms:t={},alerts:e=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:s,onOpenInstallSettings:a,onMarkAllRead:i,onClearAlerts:o,onOpenAlertTarget:l}){var h,f,v,g,S;const c=document.createElement("div");c.className="sheetOverlay show";const u=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!t.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!t.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!t.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!t.installUpdates}]:[]],p=w=>w.length?`
      <div class="alertList">
        ${w.map((k,$)=>`
          <button type="button" class="alertRow ${k.read?"":"is-unread"}" data-alert-idx="${$}">
            <div class="alertRowTop">
              <strong>${m(E(k.title||"RDM Update"))}</strong>
              <span>${k.timeMs?new Date(k.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${m(E(k.body||""))}</p>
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
  `,document.body.appendChild(c);const d=me(c);c.querySelector("[data-close-sheet]").onclick=d,c.addEventListener("click",w=>{w.target===c&&d()}),(h=c.querySelector("[data-allow-all]"))==null||h.addEventListener("click",async w=>{const k=w.currentTarget;k.disabled=!0;try{const $=await(r==null?void 0:r());U($!=null&&$.notifications?"All permissions updated":"Please allow permissions when prompted"),d()}catch{k.disabled=!1}}),(f=c.querySelector("[data-open-settings]"))==null||f.addEventListener("click",()=>{s==null||s()}),(v=c.querySelector("[data-install-perm]"))==null||v.addEventListener("click",()=>{a==null||a()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{i==null||i(),c.querySelectorAll(".alertRow.is-unread").forEach(w=>w.classList.remove("is-unread")),U("All alerts marked read")}),(S=c.querySelector("[data-clear-alerts]"))==null||S.addEventListener("click",()=>{o==null||o();const w=c.querySelector("#rdmAlertsInboxWrap");w&&(w.innerHTML=p([])),U("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(w=>{w.addEventListener("click",()=>{const k=e[Number(w.dataset.alertIdx)];i==null||i(),d(),k!=null&&k.target&&typeof l=="function"&&l(k.target)})})}function Ju({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:s,forceUpdate:a=!1,isNative:i=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:u}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const p=document.createElement("div");p.id="rdmUpdateSheetOverlay",p.className="sheetOverlay show";let d=!!(i&&o);const h=i?d?"Allow App Updates Setting":`Update App In-Place (v${m(n)})`:`Download APK v${m(n)}`,f=Number(e)>0?` (Code ${Number(e)})`:"",v=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};p.innerHTML=`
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
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${m(n)}${m(v)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${m(s||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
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
  `,document.body.appendChild(p);const S=me(p),w=p.querySelector("#rdmUpdatePermBox"),k=p.querySelector("#rdmUpdateProgressWrap"),$=p.querySelector("#rdmUpdateStatusText"),A=p.querySelector("#rdmUpdatePercentText"),_=p.querySelector("#rdmUpdateProgressFill"),q=p.querySelector("#rdmUpdateErrorBox"),C=p.querySelector("[data-download]"),T=p.querySelector("[data-later]");let D=()=>{};const z=()=>{D(),S()};typeof u=="function"&&(D=u(({percent:I=0,downloadedBytes:Q=0,totalBytes:L=0})=>{k.style.display="block",q.style.display="none";const F=Math.max(0,Math.min(100,Number(I)||0));_.style.width=`${F}%`,A.textContent=`${F}%`;const j=(Q/(1024*1024)).toFixed(1);if(L>0){const ot=(L/1048576).toFixed(1);$.textContent=F>=100?"Verifying & opening Android updater...":`Downloading ${j} / ${ot} MB...`}else $.textContent=`Downloading ${j} MB...`}));const M=p.querySelector("[data-close-sheet]");M&&!a&&(M.onclick=()=>{g(),z()}),T&&(T.onclick=()=>{g(),z()}),a||p.addEventListener("click",I=>{I.target===p&&(g(),z())}),C.onclick=async()=>{if(q.style.display="none",i&&d){d=!1,w.style.display="none",C.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!i){typeof l=="function"&&l(),a||z();return}C.disabled=!0,C.textContent="Downloading Update...",k.style.display="block",$.textContent="Starting secure download...";try{const I=await(l==null?void 0:l());if(I&&I.needsPermission){d=!0,w.style.display="flex",k.style.display="none",C.disabled=!1,C.textContent="Allow App Updates Setting";return}$.textContent="Installer ready. Confirm Update on Android prompt.",A.textContent="100%",_.style.width="100%",C.disabled=!1,C.textContent=`Install Update v${n}`,a||setTimeout(()=>z(),900)}catch(I){C.disabled=!1,C.textContent=`Retry Update (v${n})`,q.textContent=(I==null?void 0:I.message)||"Unable to download update. Please check your connection and try again.",q.style.display="block"}}}function Jt({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:s}){const a=document.createElement("div");a.className="sheetOverlay show",a.innerHTML=`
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
  `,document.body.appendChild(a);const i=me(a);return a.querySelector("[data-close-sheet]").onclick=i,a.addEventListener("click",o=>{o.target===a&&i()}),typeof s=="function"&&s(a,i),i}function Xa(t,{label:e="4-Digit Edit PIN",allowReveal:n=!0}={}){return`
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
  `}function Ja(t,e,n){const r=t.querySelector(`#${e}`),s=t.querySelector(`[data-pin-wrap="${e}"]`),a=t.querySelector(`[data-pin-reveal="${e}"]`),i=Array.from((s==null?void 0:s.querySelectorAll("[data-pin-slot]"))||[]);let o=!1;const l=()=>{const c=_r((r==null?void 0:r.value)||"");r&&r.value!==c&&(r.value=c),i.forEach((u,p)=>{const d=c[p]||"";u.textContent=d?o?d:"•":"",u.classList.toggle("is-filled",!!d),u.classList.toggle("is-active",p===Math.min(c.length,3))})};return r==null||r.addEventListener("input",()=>{l(),typeof n=="function"&&n(r.value)}),r==null||r.addEventListener("focus",()=>{s==null||s.classList.add("is-focused"),l()}),r==null||r.addEventListener("blur",()=>{s==null||s.classList.remove("is-focused")}),a==null||a.addEventListener("click",()=>{o=!o,r&&(r.type=o?"text":"password"),a.textContent=o?"Hide":"Show",l(),r==null||r.focus()}),l(),{input:r,syncVisual:l}}function Qu({player:t,biometricAvailable:e=!1,onBiometricUnlock:n,onUnlocked:r,onOpenPasswordReset:s}){var S;const a=document.createElement("div");a.className="sheetOverlay show";const i=E((t==null?void 0:t.name)||"Player");a.innerHTML=`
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
  `,document.body.appendChild(a);const o=me(a);let l=null;const c=()=>{clearInterval(l),o()},u=a.querySelector("#rdmApkPinVerifyForm"),p=a.querySelector("#rdmApkPinErr"),d=a.querySelector("#rdmApkPinSubmit"),h=a.querySelector("#rdmApkPinBiometric"),{input:f,syncVisual:v}=Ja(a,"rdmApkPinInput",()=>{Ua(t==null?void 0:t.id)<=0&&(p.hidden=!0)}),g=()=>{const w=Ua(t==null?void 0:t.id);return w>0?(p.textContent=`Too many wrong attempts. Try again in ${w}s or reset PIN with your Password.`,p.hidden=!1,d.disabled=!0):d.disabled&&!l&&(d.disabled=!1),w};return g()>0&&(l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);g()<=0&&(clearInterval(l),l=null,p.hidden=!0,d.disabled=!1)},1e3)),a.querySelector("[data-close-sheet]").onclick=c,a.querySelector("[data-cancel-pin]").onclick=c,a.addEventListener("click",w=>{w.target===a&&c()}),(S=a.querySelector("#rdmApkPinForgot"))==null||S.addEventListener("click",()=>{c(),typeof s=="function"&&s()}),h==null||h.addEventListener("click",async()=>{if(typeof n=="function"){h.disabled=!0;try{if(await n()){c(),U("Unlocked via biometrics"),typeof r=="function"&&r();return}}catch(w){p.textContent=(w==null?void 0:w.message)||"Biometric verification cancelled.",p.hidden=!1}h.disabled=!1}}),u==null||u.addEventListener("submit",async w=>{w.preventDefault();const k=_r((f==null?void 0:f.value)||"");if(f&&(f.value=k),v(),!ta(k)){p.textContent="Enter your exact 4-digit numeric PIN.",p.hidden=!1,f==null||f.focus();return}d.disabled=!0;try{const $=await yu(t==null?void 0:t.id,k);if($.ok){c(),U("Editing unlocked"),typeof r=="function"&&r();return}$.code==="LOCKED_OUT"?(clearInterval(l),g(),l=setInterval(()=>{if(!a.isConnected)return clearInterval(l);g()<=0&&(clearInterval(l),l=null,p.hidden=!0,d.disabled=!1)},1e3)):(p.textContent=`Incorrect PIN. ${$.attemptsLeft} attempt${$.attemptsLeft===1?"":"s"} remaining.`,p.hidden=!1,d.disabled=!1,f&&(f.value=""),v(),f==null||f.focus())}catch($){p.textContent=($==null?void 0:$.message)||"Unable to verify PIN right now.",p.hidden=!1,d.disabled=!1}}),setTimeout(()=>f==null?void 0:f.focus(),60),c}function Zu({player:t,mode:e="setup",cloudSyncDefault:n=!0,verifyPassword:r,onSavePinCloud:s,onChanged:a}){const i=document.createElement("div");i.className="sheetOverlay show";const o=E((t==null?void 0:t.name)||"Player"),l=e==="remove",c={setup:"Set 4-Digit Edit PIN",change:"Change 4-Digit Edit PIN",reset:"Reset 4-Digit Edit PIN",remove:"Remove 4-Digit Edit PIN"},u={setup:"Require a 4-digit PIN before any profile edits can be made.",change:"Verify your Player Password to choose a new 4-digit Edit PIN.",reset:"Verify your Player Password to reset a forgotten Edit PIN.",remove:"Verify your Player Password to turn off the 4-digit Edit PIN lock."};i.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="${m(c[e]||"Edit PIN Settings")}">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">Security Settings</span>
          <h3>${m(c[e]||"Edit PIN Security")}</h3>
          <p class="sheetSub">${m(o)} · ${m(u[e]||"")}</p>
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
  `,document.body.appendChild(i);const p=me(i);i.querySelector("[data-close-sheet]").onclick=p,i.querySelector("[data-cancel-pin]").onclick=p,i.addEventListener("click",_=>{_.target===i&&p()});const d=i.querySelector("#rdmApkPinManageForm"),h=i.querySelector("#rdmApkPinPw"),f=i.querySelector("#rdmApkPinPwToggle"),v=i.querySelector("#rdmApkPinManageErr"),g=i.querySelector("#rdmApkPinManageSubmit"),S=i.querySelector("#rdmApkPinCloudSync");f==null||f.addEventListener("click",()=>{if(!h)return;const _=h.type==="password";h.type=_?"text":"password",f.textContent=_?"Hide":"Show"});const w=l?null:Ja(i,"rdmApkPinNew",()=>{v.hidden=!0}),k=l?null:Ja(i,"rdmApkPinConfirm",()=>{v.hidden=!0}),$=w==null?void 0:w.input,A=k==null?void 0:k.input;return d==null||d.addEventListener("submit",async _=>{_.preventDefault(),v.hidden=!0;const q=String((h==null?void 0:h.value)||"");if(!q.trim()){v.textContent="Enter your Player Password to continue.",v.hidden=!1,h==null||h.focus();return}let C="";if(!l){C=_r(($==null?void 0:$.value)||"");const T=_r((A==null?void 0:A.value)||"");if(!ta(C)){v.textContent="Enter a valid 4-digit numeric PIN (digits 0–9 only).",v.hidden=!1,$==null||$.focus();return}if(C!==T){v.textContent="PIN confirmation does not match.",v.hidden=!1,A==null||A.focus();return}}g.disabled=!0;try{if(!await(r==null?void 0:r(t==null?void 0:t.id,q))){v.textContent="Incorrect Player Password.",v.hidden=!1,g.disabled=!1,h==null||h.focus();return}if(l)tl(t==null?void 0:t.id),typeof s=="function"&&await s(t==null?void 0:t.id,"").catch(()=>{}),p(),U("Edit PIN lock removed");else{const D=await bu(t==null?void 0:t.id,C,{cloudSync:!!(S!=null&&S.checked)});S!=null&&S.checked&&typeof s=="function"&&D&&await s(t==null?void 0:t.id,D).catch(()=>{}),p(),U(e==="setup"?"4-digit Edit PIN enabled":"4-digit Edit PIN updated")}typeof a=="function"&&a()}catch(T){v.textContent=(T==null?void 0:T.message)||"Unable to save PIN settings.",v.hidden=!1,g.disabled=!1}}),setTimeout(()=>h==null?void 0:h.focus(),60),p}const pl="RDM_APPLE_SUITE_V1",tp=new Set(["ledger","attendance","kits","scouting","reminder"]),ue={calc:{target:128,overs:12,runs:64,wickets:2,bowled:36},remLang:"HI"};function ep(){try{return JSON.parse(localStorage.getItem(pl)||"{}")||{}}catch{return{}}}function We(t){try{localStorage.setItem(pl,JSON.stringify(t))}catch{}}function jo(){const t=ep();return{ledger:[{date:"2026-12-01",item:"MPL Entry Fund Collected",type:"IN",amt:2500},{date:"2026-12-05",item:"Match Balls & Tape",type:"OUT",amt:650}],attendance:{},kits:{},scouting:[{team:"Mahuawan Lions XI",danger:"Aggressive powerplay openers",plan:"Hard length early, yorkers at death"}],...t}}function _t(t,e,n,r,s,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+r,n,e+r,n+s,a),t.arcTo(e+r,n+s,e,n+s,a),t.arcTo(e,n+s,e,n,a),t.arcTo(e,n,e+r,n,a),t.closePath()}function hl(t){const n=(Array.isArray(b.stats)?b.stats:[]).find(r=>String(r.playerId||r.id||r._docId||"")===String(t))||{};return{matches:+n.matches||0,runs:+n.runs||0,balls:+n.ballsFaced||0,hs:+n.highScore||0,sr:+n.strikeRate||0,wkts:+n.wickets||0,econ:+n.economy||0,last5:String(n.last5||"")}}function mr(t){return String(t||"").replace(/[A-Za-z]/g,e=>{const n=e.charCodeAt(0);return String.fromCodePoint(n>=97?120406+(n-97):120380+(n-65))})}function ml(t,e){const n=document.createElement("a");n.download=e,n.href=t,n.click()}function fl(t){const e=(b.players||[]).find(d=>d.id===t)||(b.players||[])[0];if(!e)return;const n=hl(e.id),r=ie[e.id]||e.id,s=document.createElement("canvas");s.width=1080,s.height=680;const a=s.getContext("2d"),i=d=>new Promise(h=>{if(!d)return h(null);const f=new Image;/^data:|^blob:/i.test(d)||(f.crossOrigin="anonymous");const v=setTimeout(()=>h(null),5e3);f.onload=()=>{clearTimeout(v),h(f)},f.onerror=()=>{clearTimeout(v),h(null)},f.src=d}),o=(d,h,f,v,g,S)=>{let w=f;for(;w>=v;){if(a.font=`${g} ${w}px ${S}`,a.measureText(d).width<=h)return w;w-=2}return a.font=`${g} ${v}px ${S}`,v},l=(d,h,f,v,g,S,w)=>{a.save(),a.strokeStyle=S,a.lineWidth=w,a.lineCap="round",a.beginPath(),a.moveTo(d,h+g),a.lineTo(d,h),a.lineTo(d+g,h),a.moveTo(d+f-g,h),a.lineTo(d+f,h),a.lineTo(d+f,h+g),a.moveTo(d,h+v-g),a.lineTo(d,h+v),a.lineTo(d+g,h+v),a.moveTo(d+f-g,h+v),a.lineTo(d+f,h+v),a.lineTo(d+f,h+v-g),a.stroke(),a.restore()},c=(d,h,f,v)=>{a.save(),a.beginPath(),a.arc(h,f,v,0,Math.PI*2),a.closePath(),a.clip();const g=Math.max(v*2/d.width,v*2/d.height),S=d.width*g,w=d.height*g;a.drawImage(d,h-S/2,f-w/2,S,w),a.restore()},u=sr(e.image)||J.logoPath,p=J.logoPath;Promise.all([i(u),i(p)]).then(([d,h])=>{const f='-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", system-ui, sans-serif',v='"Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',g='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',S=a.createLinearGradient(0,0,1080,680);S.addColorStop(0,"#07090F"),S.addColorStop(.42,"#160B15"),S.addColorStop(.75,"#0F1528"),S.addColorStop(1,"#07090E"),a.fillStyle=S,a.fillRect(0,0,1080,680);const w=a.createRadialGradient(176,250,18,176,250,380);w.addColorStop(0,"rgba(225, 29, 72, 0.34)"),w.addColorStop(1,"rgba(225, 29, 72, 0)"),a.fillStyle=w,a.fillRect(0,0,1080,680);const k=a.createRadialGradient(910,110,16,910,110,460);k.addColorStop(0,"rgba(245, 200, 105, 0.24)"),k.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=k,a.fillRect(0,0,1080,680),a.save(),_t(a,26,26,1028,628,40),a.clip(),a.strokeStyle="rgba(245, 200, 105, 0.045)",a.lineWidth=24;for(let et=-300;et<1200;et+=110)a.beginPath(),a.moveTo(et,680),a.lineTo(et+340,0),a.stroke();a.fillStyle="rgba(255, 255, 255, 0.032)";for(let et=48;et<1040;et+=26)for(let dt=48;dt<640;dt+=26)a.beginPath(),a.arc(et,dt,1.1,0,Math.PI*2),a.fill();a.strokeStyle="rgba(245, 200, 105, 0.07)",a.lineWidth=1.5,a.beginPath(),a.arc(1060,680,420,Math.PI,Math.PI*1.5),a.stroke(),a.beginPath(),a.arc(1060,680,470,Math.PI,Math.PI*1.5),a.stroke();const $=a.createLinearGradient(0,0,560,420);$.addColorStop(0,"rgba(255, 255, 255, 0.065)"),$.addColorStop(.5,"rgba(255, 255, 255, 0.015)"),$.addColorStop(1,"rgba(255, 255, 255, 0)"),a.fillStyle=$,a.fillRect(0,0,1080,680),a.restore();const A=a.createLinearGradient(26,26,1054,654);A.addColorStop(0,"#FDE68A"),A.addColorStop(.32,"rgba(212, 175, 55, 0.45)"),A.addColorStop(.68,"rgba(225, 29, 72, 0.48)"),A.addColorStop(1,"#F5C869"),_t(a,26,26,1028,628,40),a.strokeStyle=A,a.lineWidth=3,a.stroke(),_t(a,38,38,1004,604,30),a.strokeStyle="rgba(255, 255, 255, 0.11)",a.lineWidth=1.2,a.stroke();const _=a.createLinearGradient(120,0,960,0);_.addColorStop(0,"rgba(245, 200, 105, 0)"),_.addColorStop(.5,"rgba(253, 230, 138, 0.92)"),_.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=_,a.fillRect(140,26,800,3.5),a.fillRect(220,650.5,640,2.5),l(52,52,976,576,22,"rgba(253, 230, 138, 0.62)",2.2),h?(a.save(),a.beginPath(),a.arc(96,88,26,0,Math.PI*2),a.fillStyle="#0F1526",a.fill(),a.restore(),c(h,96,88,23)):(a.beginPath(),a.arc(96,88,24,0,Math.PI*2),a.fillStyle="#E11D48",a.fill(),a.fillStyle="#FFFFFF",a.textAlign="center",a.font=`800 15px ${v}`,a.fillText("RDM",96,94),a.textAlign="left"),a.strokeStyle="#F5C869",a.lineWidth=2,a.beginPath(),a.arc(96,88,26,0,Math.PI*2),a.stroke(),a.fillStyle="#F8FAFC",a.font=`800 19px ${f}`,a.fillText("OFFICIAL PLAYER PASS",136,84),a.fillStyle="rgba(253, 230, 138, 0.85)",a.font=`600 12.5px ${g}`,a.fillText("SEASON 2024–26  ·  2× MPL CHAMPIONS",136,105),a.textAlign="right",a.fillStyle="#FDE68A",a.font=`800 20px ${v}`,a.fillText("REHAN DOMINATORS MAHUAWAN",1004,84),a.fillStyle="rgba(248, 250, 252, 0.62)",a.font=`600 12.5px ${g}`,a.fillText("VERIFIED SQUAD MEMBER  ·  BIHAR",1004,105),a.textAlign="left";const q=a.createLinearGradient(70,0,1010,0);q.addColorStop(0,"rgba(245, 200, 105, 0.55)"),q.addColorStop(.5,"rgba(255, 255, 255, 0.16)"),q.addColorStop(1,"rgba(245, 200, 105, 0.55)"),a.fillStyle=q,a.fillRect(70,128,940,1.5);const C=168,T=262,D=84,z=a.createRadialGradient(C,T,D-8,C,T,D+44);z.addColorStop(0,"rgba(245, 200, 105, 0.42)"),z.addColorStop(.55,"rgba(225, 29, 72, 0.22)"),z.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=z,a.beginPath(),a.arc(C,T,D+44,0,Math.PI*2),a.fill(),a.save(),a.setLineDash([8,6]),a.strokeStyle="rgba(253, 230, 138, 0.48)",a.lineWidth=2,a.beginPath(),a.arc(C,T,D+15,0,Math.PI*2),a.stroke(),a.restore();const M=a.createLinearGradient(C-D,T-D,C+D,T+D);if(M.addColorStop(0,"#FDE68A"),M.addColorStop(.5,"#E11D48"),M.addColorStop(1,"#F5C869"),a.strokeStyle=M,a.lineWidth=4.5,a.beginPath(),a.arc(C,T,D+4,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(C,T,D,0,Math.PI*2),a.fillStyle="#121520",a.fill(),d)c(d,C,T,D-1);else if(h)c(h,C,T,D-12);else{const et=String(e.name||"RD").split(/\s+/).filter(Boolean).slice(0,2).map(dt=>dt[0].toUpperCase()).join("")||"RD";a.fillStyle="#FFFFFF",a.textAlign="center",a.font=`800 54px ${v}`,a.fillText(et,C,T+19),a.textAlign="left"}const I=String(e.id||"").toUpperCase(),Q=I==="RDM001"||/\bCAPTAIN\b/i.test(String(e.detail||"")),L=I==="RDM003"||/\bVICE/i.test(String(e.detail||""));if(Q||L){const et=Q?"★ CAPTAIN":"★ VICE-CAPTAIN";a.font=`800 12px ${g}`;const dt=a.measureText(et).width+26;_t(a,C-dt/2,T+D-12,dt,26,13);const G=a.createLinearGradient(C-dt/2,0,C+dt/2,0);G.addColorStop(0,"#B45309"),G.addColorStop(.5,"#FDE68A"),G.addColorStop(1,"#B45309"),a.fillStyle=G,a.fill(),a.fillStyle="#0B0F19",a.textAlign="center",a.fillText(et,C,T+D+5),a.textAlign="left"}const F=String(e.name||"Player");o(F,466,52,32,"800",v),a.fillStyle="#FFFFFF",a.shadowColor="rgba(0, 0, 0, 0.45)",a.shadowBlur=14,a.fillText(F,286,224),a.shadowBlur=0;const j=String(e.role||"Squad Player")+(e.nick?`  ·  "${e.nick}"`:"");o(j,466,22,16,"600",f),a.fillStyle="rgba(253, 230, 138, 0.90)",a.fillText(j,286,260);const ot=(et,dt,G,B,O,Y)=>{a.font=`700 16px ${g}`;const nt=a.measureText(G).width+28;return _t(a,et,dt,nt,36,18),a.fillStyle=B,a.fill(),a.strokeStyle=O,a.lineWidth=1.4,a.stroke(),a.fillStyle=Y,a.fillText(G,et+14,dt+23.5),et+nt+10};let x=286;x=ot(x,286,`${e.id} · ${r}`,"rgba(255,255,255,0.09)","rgba(255,255,255,0.22)","#F8FAFC"),e.jersey&&(x=ot(x,286,`#${e.jersey}`,"rgba(245,200,105,0.16)","rgba(253,230,138,0.52)","#FDE68A")),x+104<766&&ot(x,286,"EST. 2024","rgba(225,29,72,0.16)","rgba(251,113,133,0.44)","#FECDD3"),a.fillStyle="rgba(248, 250, 252, 0.56)",a.font=`500 15.5px ${f}`,a.fillText("One Team  ·  One Dream  ·  One Domination",286,354),[["MATCHES",n.matches,"CAREER"],["RUNS",n.runs,n.hs?`HS ${n.hs}`:"BATTING"],["STRIKE RATE",n.sr||"—","SCORING"],["WICKETS",n.wkts,n.econ?`EC ${n.econ}`:"BOWLING"]].forEach(([et,dt,G],B)=>{const O=70+B*170,Y=400,nt=156,ct=140;_t(a,O,Y,nt,ct,22);const pt=a.createLinearGradient(O,Y,O,Y+ct);pt.addColorStop(0,"rgba(255, 255, 255, 0.095)"),pt.addColorStop(1,"rgba(255, 255, 255, 0.035)"),a.fillStyle=pt,a.fill(),a.strokeStyle="rgba(245, 200, 105, 0.24)",a.lineWidth=1.4,a.stroke();const K=a.createLinearGradient(O+24,0,O+nt-24,0);K.addColorStop(0,"rgba(245, 200, 105, 0)"),K.addColorStop(.5,B===1||B===3?"rgba(253, 230, 138, 0.85)":"rgba(244, 63, 94, 0.8)"),K.addColorStop(1,"rgba(245, 200, 105, 0)"),a.fillStyle=K,a.fillRect(O+24,Y+1,nt-48,2.5),a.fillStyle="rgba(248, 250, 252, 0.62)",a.font=`700 13px ${g}`,a.fillText(et,O+18,Y+34),a.fillStyle="#FFFFFF";const st=String(dt);o(st,nt-34,42,26,"800",v),a.fillText(st,O+18,Y+90),a.fillStyle="rgba(253, 230, 138, 0.72)",a.font=`600 11.5px ${g}`,a.fillText(G,O+18,Y+120)});const W=774,R=266,N=236,X=274;a.save(),a.shadowColor="rgba(0, 0, 0, 0.5)",a.shadowBlur=24,a.shadowOffsetY=10,_t(a,W,R,N,X,28),a.fillStyle="#FFFFFF",a.fill(),a.restore(),_t(a,W-4,R-4,N+8,X+8,31),a.strokeStyle="rgba(245, 200, 105, 0.68)",a.lineWidth=2,a.stroke();try{Qr(a,`${J.websiteUrl}#player=${encodeURIComponent(e.id)}`,W+24,R+20,188,{fg:"#09090d",bg:"#ffffff",quietModules:1})}catch{}_t(a,W+22,R+222,N-44,32,16),a.fillStyle="#0F1526",a.fill(),a.fillStyle="#FDE68A",a.textAlign="center",a.font=`700 12.5px ${g}`,a.fillText("SCAN FOR LIVE STATS",W+N/2,R+242.5),a.textAlign="left",a.fillStyle=q,a.fillRect(70,566,940,1.2),a.fillStyle="rgba(248, 250, 252, 0.72)",a.font=`600 15.5px ${f}`,a.fillText("Mahuawan · Gopalganj, Bihar",70,606),a.fillStyle="rgba(253, 230, 138, 0.72)",a.font=`600 14px ${g}`,a.fillText("rehandominatorsmahuawan.github.io",70,628);const rt=`${e.id}${r}RDM2026`;let Z=816;for(let et=0;et<34;et++){const dt=rt.charCodeAt(et%rt.length),G=(dt+et*7)%3===0?3.2:1.7;a.fillStyle=et%5===0?"rgba(253, 230, 138, 0.72)":"rgba(255, 255, 255, 0.42)",a.fillRect(Z,584,G,28),Z+=G+((dt+et)%2?2.4:3.6)}a.fillStyle="rgba(248, 250, 252, 0.56)",a.textAlign="right",a.font=`700 11.5px ${g}`,a.fillText(`AUTH · ${e.id} · ${r}`,1010,628),a.textAlign="left",ml(s.toDataURL("image/png"),`RDM-Pass-${e.id}.png`),U(`${e.name} Championship ID Card downloaded!`)})}const Qa={royal:{label:"Royal",bg0:"#030611",bg1:"#0C1736",bg2:"#040710",glowA:"rgba(99, 102, 241, 0.38)",glowB:"rgba(56, 189, 248, 0.24)",beam:"rgba(186, 220, 255, 0.14)",turf:"rgba(16, 185, 129, 0.16)",turfDeep:"rgba(6, 78, 59, 0.34)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#C68E28",cardA:"#818CF8",cardB:"#38BDF8",swatch:"#4F46E5"},gold:{label:"Gold",bg0:"#090602",bg1:"#231807",bg2:"#080502",glowA:"rgba(245, 158, 11, 0.36)",glowB:"rgba(253, 224, 71, 0.22)",beam:"rgba(254, 240, 178, 0.15)",turf:"rgba(132, 204, 22, 0.10)",turfDeep:"rgba(54, 83, 20, 0.26)",gold:"#FDE047",goldLight:"#FEF9C3",goldDeep:"#CA8A04",cardA:"#FBBF24",cardB:"#FB923C",swatch:"#D97706"},crimson:{label:"Crimson",bg0:"#0E0207",bg1:"#2D0A18",bg2:"#0B0206",glowA:"rgba(244, 63, 94, 0.40)",glowB:"rgba(245, 200, 105, 0.24)",beam:"rgba(254, 205, 211, 0.14)",turf:"rgba(16, 185, 129, 0.12)",turfDeep:"rgba(6, 78, 59, 0.28)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#B45309",cardA:"#FB7185",cardB:"#FBBF24",swatch:"#E11D48"},emerald:{label:"Turf",bg0:"#020E09",bg1:"#092B1D",bg2:"#020B07",glowA:"rgba(16, 185, 129, 0.38)",glowB:"rgba(56, 189, 248, 0.22)",beam:"rgba(167, 243, 208, 0.14)",turf:"rgba(16, 185, 129, 0.22)",turfDeep:"rgba(6, 78, 59, 0.40)",gold:"#F5C869",goldLight:"#FFF2C0",goldDeep:"#CA8A04",cardA:"#34D399",cardB:"#38BDF8",swatch:"#059669"}};let sn=null;const Xs=new Map;function gl(t){if(sn&&sn.complete&&sn.naturalWidth>0){t(sn);return}const e=Array.from(document.querySelectorAll("img")).find(a=>/rdm-logo/i.test(a.getAttribute("src")||"")&&a.complete&&a.naturalWidth>0);if(e){sn=e,t(e);return}const n=[J.logoPath,"assets/rdm-logo.png?v=38000","assets/rdm-logo.png","./assets/rdm-logo.png",b.brandLogo].filter(Boolean);let r=0;const s=()=>{if(r>=n.length){t(null);return}const a=n[r++],i=new Image;/^https?:/i.test(a)&&(i.crossOrigin="anonymous"),i.onload=()=>{sn=i,t(i)},i.onerror=s,i.src=a};s()}function bl(t,e){const n=String(t||"").trim();if(!n){e(null);return}const r=Xs.get(n);if(r&&r.complete&&r.naturalWidth>0){e(r);return}const s=new Image;/^https?:/i.test(n)&&(s.crossOrigin="anonymous"),s.onload=()=>{Xs.set(n,s),e(s)},s.onerror=()=>e(null),s.src=n}function Js(t,e,n,r,s){const a=e.naturalWidth||e.width,i=e.naturalHeight||e.height;if(!a||!i)return!1;const o=s*2,l=Math.max(o/a,o/i),c=a*l,u=i*l;return t.drawImage(e,n-c/2,r-u/2,c,u),!0}function re(t,e,n,r,s,a,i){let o=r;for(;o>s&&(t.font=`${a} ${o}px ${i}`,!(t.measureText(e).width<=n));)o-=2;return t.font=`${a} ${o}px ${i}`,e}function np(t,e,n,r=2){const s=String(e||"").trim().split(/\s+/).filter(Boolean);if(!s.length)return[""];const a=[];let i=s[0];for(let o=1;o<s.length;o++){const l=`${i} ${s[o]}`;if(t.measureText(l).width<=n)i=l;else if(a.push(i),i=s[o],a.length===r-1){i=[i,...s.slice(o+1)].join(" ");break}}return a.push(i),a.slice(0,r)}let Aa=null;function yl(t){if(typeof document>"u"||!document.fonts||!document.fonts.load){t();return}if(!Aa){const e=['800 68px "Barlow Condensed"','700 42px "Barlow Condensed"','700 32px "Oswald"','800 18px "Outfit"','700 18px "Outfit"','600 18px "Plus Jakarta Sans"'],n=Promise.allSettled(e.map(s=>document.fonts.load(s))),r=new Promise(s=>setTimeout(s,1200));Aa=Promise.race([n,r])}Aa.then(()=>t(),()=>t())}function wt(t,e){try{"letterSpacing"in t&&(t.letterSpacing=`${e}px`)}catch{}}function vl(t,e,n="royal",r=null,s=null){const a=e||(b.matches||[])[0]||{opponent:"Opponent XI",ourScore:"",oppScore:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),result:"One Team · One Dream · One Domination"},i=Qa[n]||Qa.royal;t.width=1080,t.height=1350;const o=t.getContext("2d"),l='"Barlow Condensed", "Oswald", "Outfit", sans-serif',c='"Outfit", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',u='"Plus Jakarta Sans", "Outfit", -apple-system, BlinkMacSystemFont, system-ui, sans-serif';wt(o,0);const p=H=>{const V=String(H||"").trim();return!V||/^(tbd|tba|-|—)$/i.test(V)?"":V},d=H=>{const V=String(H||"").trim();if(!V)return"MATCHDAY";const at=V.match(/^(\d{4})-(\d{2})-(\d{2})/);if(at){const ut=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];return`${Number(at[3])} ${ut[Number(at[2])-1]||""} ${at[1]}`}return V.toUpperCase().slice(0,18)},h=H=>{const V=String(H||"").match(/^(\d+)/);return V?Number(V[1]):-1},f=p(a.ourScore),v=p(a.oppScore),g=!!(f||v),S=String(a.result||"").trim(),w=h(f),k=h(v),$=g&&(/\b(rdm|rehan|dominators)\s+won\b/i.test(S)||w>=0&&k>=0&&w>k&&!/lost|opp.*won/i.test(S)),A=g&&!$&&(/\b(won|beat)\b/i.test(S)&&!/rdm|rehan|dominators/i.test(S)||w>=0&&k>=0&&k>w),_=o.createLinearGradient(0,0,0,1350);_.addColorStop(0,i.bg0),_.addColorStop(.28,i.bg1),_.addColorStop(.56,i.bg0),_.addColorStop(.84,i.bg1),_.addColorStop(1,i.bg2),o.fillStyle=_,o.fillRect(0,0,1080,1350),o.save();const q=o.createRadialGradient(540,995,40,540,995,620);q.addColorStop(0,"rgba(255, 255, 255, 0.08)"),q.addColorStop(.45,i.beam),q.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=q,o.fillRect(0,620,1080,460),o.strokeStyle="rgba(255,255,255,0.035)",o.lineWidth=2;for(let H=0;H<4;H++)o.beginPath(),o.ellipse(540,1020+H*28,760-H*55,190-H*20,0,Math.PI,Math.PI*2),o.stroke();o.restore(),o.save(),o.strokeStyle="rgba(255,255,255,0.018)",o.lineWidth=1;for(let H=-500;H<1600;H+=36)o.beginPath(),o.moveTo(H,0),o.lineTo(H+420,1350),o.stroke();o.restore();const C=o.createRadialGradient(268,735,30,268,735,520);C.addColorStop(0,i.glowA),C.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=C,o.fillRect(0,340,680,820);const T=o.createRadialGradient(812,735,30,812,735,520);T.addColorStop(0,i.glowB),T.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=T,o.fillRect(400,340,680,820);const D=(H,V,at)=>{o.save(),o.beginPath(),o.moveTo(H,0),o.lineTo(at,1060),o.lineTo(V,1060),o.closePath();const ut=o.createLinearGradient(H,0,(V+at)/2,1060);ut.addColorStop(0,i.beam),ut.addColorStop(.5,"rgba(255,255,255,0.032)"),ut.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=ut,o.fill();const At=o.createRadialGradient(H,18,4,H,18,195);At.addColorStop(0,"rgba(255,252,240,0.72)"),At.addColorStop(.24,i.beam),At.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=At,o.fillRect(H-195,0,390,240);const Rt=o.createLinearGradient(H-170,18,H+170,18);Rt.addColorStop(0,"rgba(255,255,255,0)"),Rt.addColorStop(.5,"rgba(255,250,235,0.38)"),Rt.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=Rt,o.fillRect(H-170,15,340,6),o.restore()};D(92,-180,630),D(988,450,1260),o.save();const z=968,M=o.createLinearGradient(0,z,0,1350);M.addColorStop(0,"rgba(0,0,0,0)"),M.addColorStop(.24,i.turf),M.addColorStop(1,i.turfDeep),o.fillStyle=M,o.fillRect(0,z,1080,382);for(let H=-6;H<6;H++)Math.abs(H)%2!==0&&(o.fillStyle="rgba(255,255,255,0.025)",o.beginPath(),o.moveTo(540+H*56,z+18),o.lineTo(540+(H+1)*56,z+18),o.lineTo(540+(H+1)*168,1350),o.lineTo(540+H*168,1350),o.closePath(),o.fill());o.strokeStyle="rgba(245, 200, 105, 0.28)",o.lineWidth=2,o.beginPath(),o.ellipse(540,1020,560,68,0,Math.PI,Math.PI*2),o.stroke(),o.setLineDash([12,12]),o.strokeStyle="rgba(255,255,255,0.14)",o.lineWidth=1.5,o.beginPath(),o.ellipse(540,1090,340,44,0,Math.PI,Math.PI*2),o.stroke(),o.setLineDash([]);const I=o.createLinearGradient(0,994,0,1350);I.addColorStop(0,"rgba(245, 200, 105, 0.06)"),I.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),I.addColorStop(1,"rgba(245, 200, 105, 0.05)"),o.fillStyle=I,o.beginPath(),o.moveTo(494,994),o.lineTo(586,994),o.lineTo(682,1350),o.lineTo(398,1350),o.closePath(),o.fill(),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=2,o.beginPath(),o.moveTo(456,1058),o.lineTo(624,1058),o.stroke(),o.restore(),o.save(),o.strokeStyle="rgba(255,255,255,0.042)",o.lineWidth=2.5;for(let H=0;H<5;H++){const V=42+H*24;o.beginPath(),o.moveTo(V,560),o.lineTo(V+56,738),o.lineTo(V,916),o.stroke(),o.beginPath(),o.moveTo(1080-V,560),o.lineTo(1080-V-56,738),o.lineTo(1080-V,916),o.stroke()}o.restore(),o.save(),[[158,196,3.2,.58],[236,332,2.2,.42],[318,154,2.8,.52],[788,168,3.2,.58],[886,288,2.4,.46],[938,402,3,.48],[132,438,2.6,.4],[408,302,1.8,.5],[682,286,2,.48],[540,492,3.4,.54],[198,956,2.4,.36],[872,946,2.8,.4],[342,1034,2,.32],[748,1026,2.2,.36]].forEach(([H,V,at,ut])=>{o.fillStyle=`rgba(253, 224, 130, ${ut})`,o.beginPath(),o.arc(H,V,at,0,Math.PI*2),o.fill()}),o.restore(),_t(o,28,28,1024,1294,42),o.strokeStyle="rgba(255, 255, 255, 0.14)",o.lineWidth=2,o.stroke(),_t(o,44,44,992,1262,32);const L=o.createLinearGradient(44,44,1036,1306);L.addColorStop(0,"rgba(245, 200, 105, 0.42)"),L.addColorStop(.5,"rgba(255, 255, 255, 0.14)"),L.addColorStop(1,"rgba(245, 200, 105, 0.42)"),o.strokeStyle=L,o.lineWidth=1.8,o.stroke();const F=(H,V,at,ut)=>{o.save(),o.strokeStyle=i.gold,o.lineWidth=6,o.lineCap="round",o.beginPath(),o.moveTo(H+at*56,V),o.lineTo(H,V),o.lineTo(H,V+ut*56),o.stroke(),o.restore()};F(64,64,1,1),F(1016,64,-1,1),F(64,1286,1,-1),F(1016,1286,-1,-1);const j=g?"OFFICIAL MATCH RESULT":String(a.status||"").toUpperCase().includes("LIVE")?"LIVE MATCHDAY":"UPCOMING FIXTURE";o.save(),o.strokeStyle="rgba(245, 200, 105, 0.52)",o.lineWidth=2,o.beginPath(),o.moveTo(146,104),o.lineTo(304,104),o.stroke(),o.beginPath(),o.moveTo(776,104),o.lineTo(934,104),o.stroke(),[[304,104],[776,104]].forEach(([H,V])=>{o.fillStyle=i.gold,o.beginPath(),o.moveTo(H,V-6),o.lineTo(H+6,V),o.lineTo(H,V+6),o.lineTo(H-6,V),o.closePath(),o.fill()}),_t(o,322,78,436,52,26);const ot=o.createLinearGradient(322,78,758,130);ot.addColorStop(0,i.gold),ot.addColorStop(.5,i.goldLight),ot.addColorStop(1,i.goldDeep),o.fillStyle=ot,o.fill(),o.textAlign="center",o.fillStyle="#110C04",wt(o,2.5),re(o,j,392,17,13,800,c),o.fillText(j,540,110),wt(o,0),o.restore(),o.save();const x=250,y=o.createRadialGradient(540,x,24,540,x,178);y.addColorStop(0,"rgba(245, 200, 105, 0.36)"),y.addColorStop(.52,i.glowA),y.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=y,o.beginPath(),o.arc(540,x,178,0,Math.PI*2),o.fill();for(let H=0;H<40;H++){const V=H/40*Math.PI*2,at=98,ut=H%5===0?112:105;o.strokeStyle=H%5===0?i.gold:"rgba(245, 200, 105, 0.32)",o.lineWidth=H%5===0?3:1.4,o.beginPath(),o.moveTo(540+Math.cos(V)*at,x+Math.sin(V)*at),o.lineTo(540+Math.cos(V)*ut,x+Math.sin(V)*ut),o.stroke()}const W=o.createLinearGradient(454,x-86,626,x+86);if(W.addColorStop(0,i.goldLight),W.addColorStop(.5,i.gold),W.addColorStop(1,i.goldDeep),o.beginPath(),o.arc(540,x,88,0,Math.PI*2),o.strokeStyle=W,o.lineWidth=6,o.stroke(),o.beginPath(),o.arc(540,x,82,0,Math.PI*2),o.fillStyle="#090F1E",o.fill(),o.clip(),r)try{Js(o,r,540,x,82)}catch{}else o.fillStyle=i.gold,wt(o,2),o.font=`800 56px ${l}`,o.textAlign="center",o.fillText("RDM",540,x+19),wt(o,0);o.restore(),o.save(),o.textAlign="center",o.shadowColor="rgba(0,0,0,0.72)",o.shadowBlur=24,o.shadowOffsetY=8;const R=o.createLinearGradient(0,372,0,442);R.addColorStop(0,"#FFFFFF"),R.addColorStop(.58,"#F8FAFC"),R.addColorStop(1,"#CBD5E1"),o.fillStyle=R,wt(o,1.8),re(o,"REHAN DOMINATORS MAHUAWAN",944,68,40,800,l),o.fillText("REHAN DOMINATORS MAHUAWAN",540,428),wt(o,0),o.restore(),o.save(),o.textAlign="center",o.fillStyle=i.gold,wt(o,3.6),re(o,"◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",880,18,13,700,c),o.fillText("◆   GOPALGANJ  ·  BIHAR  ·  EST. 2024   ◆",540,466),wt(o,0),o.restore();const N=o.createLinearGradient(220,488,860,488);N.addColorStop(0,"rgba(245,200,105,0)"),N.addColorStop(.5,"rgba(245,200,105,0.48)"),N.addColorStop(1,"rgba(245,200,105,0)"),o.strokeStyle=N,o.lineWidth=1.5,o.beginPath(),o.moveTo(220,488),o.lineTo(860,488),o.stroke();const X=String(a.opponent||"Opponent XI").trim(),rt=X.split(/\s+/).slice(0,2).map(H=>H[0]||"").join("").toUpperCase()||"OP",Z=f?a.ourOvers||a.overs?`${a.ourOvers||a.overs} OVERS`:"OFFICIAL INNINGS":a.overs?`${a.overs} OVERS · HOME`:"HOME TEAM",et=v?a.oppOvers||a.overs?`${a.oppOvers||a.overs} OVERS`:"OFFICIAL INNINGS":a.overs?`${a.overs} OVERS · AWAY`:"VISITING TEAM",dt=(H,V)=>{const at=String(H||"").trim();if(at.startsWith("rgba("))return at;if(at.startsWith("rgb("))return at.replace(/^rgb\((.+)\)$/i,(At,Rt)=>`rgba(${Rt}, ${V})`);const ut=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(at);if(ut){const At=ut[1].length===3?ut[1].split("").map(mt=>mt+mt).join(""):ut[1],Rt=parseInt(At.slice(0,2),16),Xt=parseInt(At.slice(2,4),16),It=parseInt(At.slice(4,6),16);return`rgba(${Rt}, ${Xt}, ${It}, ${V})`}return`rgba(255, 255, 255, ${V})`},G=(H,V,at,ut,At,Rt,Xt)=>{o.save();const It=o.createRadialGradient(H,V,at*.45,H,V,at*1.58);It.addColorStop(0,Xt?"rgba(245, 200, 105, 0.42)":dt(Rt,.34)),It.addColorStop(.45,Xt?"rgba(245, 200, 105, 0.22)":dt(Rt,.14)),It.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=It,o.beginPath(),o.arc(H,V,at*1.58,0,Math.PI*2),o.fill(),o.save(),o.strokeStyle=Xt?"rgba(245, 200, 105, 0.55)":"rgba(255, 255, 255, 0.22)",o.lineWidth=1.6,o.setLineDash([5,6]),o.beginPath(),o.arc(H,V,at+11,0,Math.PI*2),o.stroke(),o.restore();const mt=at-4;o.save(),o.beginPath(),o.arc(H,V,mt,0,Math.PI*2);const Ht=o.createRadialGradient(H-mt*.28,V-mt*.28,6,H,V,mt);ut?(Ht.addColorStop(0,"#141E35"),Ht.addColorStop(1,"#070C18")):(Ht.addColorStop(0,Rt),Ht.addColorStop(1,"#0B1222")),o.fillStyle=Ht,o.fill(),o.clip();let Kt=!1;if(ut)try{Kt=Js(o,ut,H,V,mt)}catch{Kt=!1}Kt||(o.textAlign="center",o.fillStyle="#FFFFFF",o.shadowColor="rgba(0,0,0,0.45)",o.shadowBlur=10,wt(o,1.5),o.font=`800 46px ${l}`,o.fillText(At,H,V+16),wt(o,0)),o.restore();const de=o.createLinearGradient(H-at,V-at,H+at,V+at);Xt||Kt?(de.addColorStop(0,i.goldLight),de.addColorStop(.5,i.gold),de.addColorStop(1,i.goldDeep)):(de.addColorStop(0,"rgba(255,255,255,0.88)"),de.addColorStop(.5,Rt),de.addColorStop(1,"rgba(255,255,255,0.34)")),o.beginPath(),o.arc(H,V,at-2,0,Math.PI*2),o.strokeStyle=de,o.lineWidth=Xt?5.5:4.5,o.stroke(),o.beginPath(),o.arc(H,V,mt-1,0,Math.PI*2),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=1.2,o.stroke(),o.restore()},B=(H,V,at,ut,At,Rt,Xt,It,mt,Ht,Kt,de=null)=>{const Et=H+at/2;o.save(),o.shadowColor="rgba(0, 0, 0, 0.45)",o.shadowBlur=28,o.shadowOffsetY=14,_t(o,H,V,at,ut,36);const ke=o.createLinearGradient(H,V,H,V+ut);ke.addColorStop(0,"rgba(18, 26, 48, 0.80)"),ke.addColorStop(.5,"rgba(10, 16, 32, 0.84)"),ke.addColorStop(1,"rgba(6, 10, 22, 0.90)"),o.fillStyle=ke,o.fill(),o.shadowColor="transparent",o.save(),_t(o,H,V,at,ut,36),o.clip();const Cn=o.createRadialGradient(Et,V+ut-20,10,Et,V+ut-20,220);if(Cn.addColorStop(0,Ht?"rgba(245, 200, 105, 0.24)":"rgba(255, 255, 255, 0.08)"),Cn.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=Cn,o.fillRect(H,V+ut-240,at,240),o.restore(),_t(o,H,V,at,ut,36),o.strokeStyle=Ht?i.gold:Kt?"rgba(245, 200, 105, 0.44)":"rgba(255, 255, 255, 0.20)",o.lineWidth=Ht?3.5:2,o.stroke(),_t(o,H+94,V+0,at-188,7,3.5),o.fillStyle=Ht?i.gold:mt,o.fill(),Ht){_t(o,Et-76,V+20,152,30,15);const ne=o.createLinearGradient(Et-76,V+20,Et+76,V+50);ne.addColorStop(0,i.gold),ne.addColorStop(.5,i.goldLight),ne.addColorStop(1,i.goldDeep),o.fillStyle=ne,o.fill(),o.textAlign="center",o.fillStyle="#110C04",wt(o,2),o.font=`800 12.5px ${c}`,o.fillText("★  WINNER",Et,V+40),wt(o,0)}else o.textAlign="center",o.fillStyle=Kt?"rgba(245, 200, 105, 0.86)":"rgba(255, 255, 255, 0.56)",wt(o,2.2),o.font=`700 12.5px ${c}`,o.fillText(Kt?"HOME TEAM":"OPPONENT",Et,V+39),wt(o,0);G(Et,V+124,58,de,Rt,mt,Ht);const Mn=String(At).toUpperCase();o.textAlign="center",o.fillStyle="#FFFFFF",wt(o,1),o.font=`800 34px ${l}`;const $e=np(o,Mn,at-44,2);$e.length===1?(re(o,$e[0],at-40,38,22,800,l),o.fillText($e[0],Et,V+232)):(re(o,$e[0],at-40,31,19,800,l),o.fillText($e[0],Et,V+219),re(o,$e[1],at-40,29,18,800,l),o.fillText($e[1],Et,V+249)),wt(o,0);const an=o.createLinearGradient(H+48,V+266,H+at-48,V+266);if(an.addColorStop(0,"rgba(255,255,255,0)"),an.addColorStop(.5,Ht?"rgba(245,200,105,0.45)":"rgba(255,255,255,0.20)"),an.addColorStop(1,"rgba(255,255,255,0)"),o.strokeStyle=an,o.lineWidth=1.5,o.beginPath(),o.moveTo(H+48,V+266),o.lineTo(H+at-48,V+266),o.stroke(),Xt){o.save(),o.shadowColor=Ht?"rgba(245, 200, 105, 0.36)":"rgba(0,0,0,0.45)",o.shadowBlur=18,o.fillStyle=Ht?i.gold:"#FFFFFF";const ne=Xt.toUpperCase();wt(o,1.5),re(o,ne,at-38,96,52,800,l),o.fillText(ne,Et,V+352),wt(o,0),o.restore()}else o.fillStyle="rgba(255,255,255,0.34)",o.font=`700 58px ${l}`,o.fillText("—",Et,V+344);_t(o,Et-108,V+378,216,38,19),o.fillStyle="rgba(255,255,255,0.09)",o.fill(),o.strokeStyle="rgba(255,255,255,0.12)",o.lineWidth=1,o.stroke(),o.fillStyle="rgba(255,255,255,0.88)",wt(o,1.4),re(o,It,192,14,11,700,c),o.fillText(It,Et,V+402),wt(o,0),o.restore()};B(66,514,434,448,"Rehan Dominators Mahuawan","RDM",f,Z,i.cardA,$,!0,r),B(580,514,434,448,X,rt,v,et,i.cardB,A,!1,s),o.save();const O=o.createLinearGradient(540,498,540,976);O.addColorStop(0,"rgba(245,200,105,0)"),O.addColorStop(.5,i.gold),O.addColorStop(1,"rgba(245,200,105,0)"),o.strokeStyle=O,o.lineWidth=3.5,o.beginPath(),o.moveTo(540,498),o.lineTo(540,976),o.stroke();const Y=o.createRadialGradient(540,738,12,540,738,86);Y.addColorStop(0,"rgba(245, 200, 105, 0.56)"),Y.addColorStop(1,"rgba(245, 200, 105, 0)"),o.fillStyle=Y,o.beginPath(),o.arc(540,738,86,0,Math.PI*2),o.fill(),o.beginPath(),o.arc(540,738,52,0,Math.PI*2),o.strokeStyle="rgba(245, 200, 105, 0.34)",o.lineWidth=2,o.stroke(),o.beginPath(),o.arc(540,738,43,0,Math.PI*2);const nt=o.createRadialGradient(540,728,6,540,738,44);nt.addColorStop(0,"#1B2542"),nt.addColorStop(1,i.bg0),o.fillStyle=nt,o.fill(),o.strokeStyle=i.gold,o.lineWidth=4.5,o.stroke(),o.textAlign="center",o.fillStyle=i.goldLight,wt(o,1.5),o.font=`800 38px ${l}`,o.fillText("VS",540,751),wt(o,0),o.restore();const ct=String(a.potm||a.mom||a.playerOfMatch||"").trim(),pt=String(S||"One Team · One Dream · One Domination").trim(),K=ct?992:1018;o.save(),_t(o,84,K,912,76,38);const st=o.createLinearGradient(84,K,996,K+76);st.addColorStop(0,"rgba(245, 200, 105, 0.28)"),st.addColorStop(.5,"rgba(245, 200, 105, 0.14)"),st.addColorStop(1,"rgba(245, 200, 105, 0.28)"),o.fillStyle=st,o.fill(),o.strokeStyle=i.gold,o.lineWidth=2.5,o.stroke(),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=1.2,o.beginPath(),o.moveTo(148,K+3),o.lineTo(932,K+3),o.stroke(),o.textAlign="center",o.fillStyle="#FFF5CC",wt(o,1.4),re(o,pt.toUpperCase(),856,36,20,800,l),o.fillText(pt.toUpperCase(),540,K+50),wt(o,0),o.restore(),ct&&(o.save(),_t(o,202,1084,676,56,28),o.fillStyle="rgba(10, 15, 30, 0.62)",o.fill(),o.strokeStyle="rgba(245, 200, 105, 0.50)",o.lineWidth=1.6,o.stroke(),o.textAlign="center",o.fillStyle=i.goldLight,wt(o,1.2),re(o,`★  PLAYER OF THE MATCH:  ${ct.toUpperCase()}`,628,19,13,700,c),o.fillText(`★  PLAYER OF THE MATCH:  ${ct.toUpperCase()}`,540,1118),wt(o,0),o.restore());const gt=1158;_t(o,68,gt,944,92,24),o.fillStyle="rgba(8, 12, 24, 0.78)",o.fill(),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=1.5,o.stroke(),[["DATE",d(a.date)],["VENUE",String(a.venue||"Mahuawan Ground").toUpperCase().slice(0,24)],["FORMAT",a.overs?`${a.overs} OVERS`:String(a.format||"MATCHDAY").toUpperCase()]].forEach(([H,V],at)=>{const ut=68+314.6666666666667*(at+.5);at>0&&(o.strokeStyle="rgba(255,255,255,0.16)",o.beginPath(),o.moveTo(68+944/3*at,gt+20),o.lineTo(68+944/3*at,gt+72),o.stroke()),o.textAlign="center",o.fillStyle=i.gold,wt(o,2.4),o.font=`700 13px ${c}`,o.fillText(H,ut,gt+33),o.fillStyle="#FFFFFF",wt(o,.8),re(o,V,278,28,17,700,l),o.fillText(V,ut,gt+70),wt(o,0)}),o.save(),o.textAlign="center",o.fillStyle="rgba(255, 255, 255, 0.72)";const St="rehandominatorsmahuawan.github.io  ·  @itsrehandominatorsmahuawan";wt(o,.6),re(o,St,920,17,13,600,u),o.fillText(St,540,1283),wt(o,0),o.restore()}function Za(t,e="royal",n=""){const r=document.createElement("canvas"),s=n||(t==null?void 0:t.oppLogo)||(t==null?void 0:t.opponentLogo)||"";yl(()=>{gl(a=>{bl(s,i=>{vl(r,t,e,a,i),ml(r.toDataURL("image/png"),`RDM-Match-Poster-${e}.png`),U("Match Poster PNG downloaded!")})})})}function rp({navigateTo:t,openPlayerDetail:e}){Dt();const n=r=>{const s=String(r||"").trim().toLowerCase(),a=[];return[["home","Home","Team overview & captaincy",()=>t({screen:"public",publicTab:"home"})],["squad","Squad","17 registered players",()=>t({screen:"public",publicTab:"squad"})],["matches","Matches","Fixtures, live scores & results",()=>t({screen:"public",publicTab:"matches"})],["gallery","Gallery","Photos & album highlights",()=>t({screen:"public",publicTab:"gallery"})],["xi","Playing XI","Starting eleven & substitutes",()=>t({screen:"public",publicTab:"xi"})],["availability","Player Availability","Matchday squad availability poll",()=>t({screen:"subpage",morePage:"availability"})],["commentary","Live Commentary","Ball-by-ball live match feed",()=>t({screen:"subpage",morePage:"commentary"})],["calendar","Match Calendar","Monthly schedule & fixtures",()=>t({screen:"subpage",morePage:"calendar"})],["posters","Poster Studio","MOTM & champion posters",()=>t({screen:"subpage",morePage:"posters"})],["leaderboards","Leaderboards","Orange & Purple Cap leaders",()=>t({screen:"subpage",morePage:"leaderboards"})],["points","Points Table","Auto-calculated standings",()=>t({screen:"subpage",morePage:"points"})],["bestmatch","Best Match","Standout completed fixture",()=>t({screen:"subpage",morePage:"bestmatch"})],["mvp","All-Time MVP","Player impact leader rankings",()=>t({screen:"subpage",morePage:"mvp"})],["compare","Player Compare","Side-by-side stat comparison",()=>t({screen:"subpage",morePage:"compare"})],["records","Team Records","Team milestones & records",()=>t({screen:"subpage",morePage:"records"})],["breakdowns","Ground & Opponent","Venue & opponent win percentages",()=>t({screen:"subpage",morePage:"breakdowns"})],["tournaments","Tournaments","Official season campaigns",()=>t({screen:"subpage",morePage:"tournaments"})],["h2h","Head-to-Head","Opponent rivalries & win/loss",()=>t({screen:"subpage",morePage:"h2h"})],["honours","Honours","2× MPL trophy cabinet",()=>t({screen:"subpage",morePage:"honours"})],["news","News","Team desk & announcements",()=>t({screen:"subpage",morePage:"news"})],["updates","Updates","Releases & changelog",()=>t({screen:"subpage",morePage:"updates"})],["socials","Socials","Channels & Captain desk",()=>t({screen:"subpage",morePage:"socials"})],["download","Get App","Android APK & updates",()=>t({screen:"subpage",morePage:"download"})]].forEach(([l,c,u,p])=>{(!s||c.toLowerCase().includes(s)||u.toLowerCase().includes(s)||l.includes(s))&&a.push({kind:"Page",title:c,sub:u,run:p})}),[["calc","RRR & Chase Calculator","Match Centre tool · required run rate"],["poster","Match Result Poster PNG","Apple Sports 1080×1350 card"],["challenge","Challenge RDM","Book a friendly match with Captain"]].forEach(([l,c,u])=>{(!s||c.toLowerCase().includes(s)||u.toLowerCase().includes(s))&&a.push({kind:"Tool",title:c,sub:u,run:()=>Ie(l)})}),(b.players||[]).forEach(l=>{const c=`${l.id} ${l.name} ${l.role||""} ${l.nick||""} ${l.jersey||""}`.toLowerCase();(!s&&a.length<18||s&&c.includes(s))&&a.push({kind:"Player",title:l.name,sub:`${l.id}${l.jersey?" · #"+l.jersey:""} · ${l.role||""}`,run:()=>e(l.id)})}),(b.matches||[]).forEach(l=>{const c=`${l.opponent||""} ${l.venue||""} ${l.date||""} ${l.result||""}`.toLowerCase();s&&c.includes(s)&&a.push({kind:"Match",title:`RDM vs ${l.opponent||"Opponent"}`,sub:`${l.date||""} · ${l.result||l.venue||""}`,run:()=>t({screen:"public",publicTab:"matches"})})}),(b.honours||[]).forEach(l=>{s&&`${l.year} ${l.title} ${l.sub}`.toLowerCase().includes(s)&&a.push({kind:"Trophy",title:`${l.year} · ${l.title}`,sub:l.sub||"",run:()=>t({screen:"subpage",morePage:"honours"})})}),(b.news||[]).forEach(l=>{s&&`${l.title||""} ${l.text||""}`.toLowerCase().includes(s)&&a.push({kind:"News",title:l.title||"Announcement",sub:(l.text||"").slice(0,48),run:()=>t({screen:"subpage",morePage:"news"})})}),a.slice(0,22)};Jt({title:"Spotlight Search",subtitle:"Search players, matches, records, trophies & tools",bodyHtml:`
      <div class="rdmApkSpotWrap">
        <input type="search" id="rdmApkSpotInput" class="rdmApkInput" placeholder="Search RDM app..." autocomplete="off">
        <div id="rdmApkSpotList" class="rdmApkSpotList"></div>
      </div>
    `,onReady:(r,s)=>{const a=r.querySelector("#rdmApkSpotInput"),i=r.querySelector("#rdmApkSpotList"),o=l=>{const c=n(l);i.innerHTML=c.map((u,p)=>`
          <button type="button" class="rdmApkSpotRow" data-spot-i="${p}">
            <span class="rdmApkSpotTag">${m(u.kind)}</span>
            <div class="rdmApkSpotCopy"><strong>${m(u.title)}</strong><small>${m(u.sub)}</small></div>
            <span class="rdmApkSpotChev">›</span>
          </button>
        `).join("")||'<div class="emptyState" style="margin:8px 0;">Nothing matched your search.</div>',i.querySelectorAll("[data-spot-i]").forEach(u=>{u.onclick=()=>{var d;const p=c[Number(u.dataset.spotI)];s(),(d=p==null?void 0:p.run)==null||d.call(p)}})};o(""),a.addEventListener("input",l=>o(l.target.value)),setTimeout(()=>a.focus(),60)}})}function Ie(t){if(tp.has(t)&&!Dt()){U("Admin login required for this tool");return}const e=jo(),n={calc:"D/L & Run Rate Calculator",poster:"Match Result Poster",challenge:"Challenge RDM",ledger:"Match Fee & Expense Tracker",attendance:"Practice & Match Attendance",kits:"Jersey & Kit Size Sheet",scouting:"Opponent Scouting Notes",reminder:"WhatsApp Match Reminder"};if(t==="calc"){const r=()=>{const s=ue.calc,a=Math.max(6,Math.round(s.overs*6)),i=Math.max(0,Math.min(a,s.bowled)),o=Math.max(0,a-i),l=Math.max(0,s.target-s.runs),c=i?(s.runs/i*6).toFixed(2):"0.00",u=o?(l/o*6).toFixed(2):"—",p=i?Math.round(s.runs/i*a):s.target;return`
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
          <div><span>Required RR</span><strong>${u}</strong></div>
        </div>
        <div class="rdmApkFootNote">Projected Score at Current Pace: <b>${p}</b></div>
      `};Jt({title:n[t],bodyHtml:`<div id="rdmApkCalcWrap" class="rdmApkStack">${r()}</div>`,onReady:s=>{const a=s.querySelector("#rdmApkCalcWrap"),i=()=>a.querySelectorAll("[data-tc]").forEach(o=>{o.oninput=()=>{ue.calc[o.dataset.tc]=Number(o.value)||0,a.innerHTML=r(),i()}});i()}});return}if(t==="poster"){const r=b.matches||[],s=d=>!d||/^(tbd|tba)$/i.test(String(d).trim())?"":String(d),a={opponent:"Opponent XI",ourScore:"",oppScore:"",ourOvers:"",oppOvers:"",venue:"Mahuawan Ground",date:new Date().toISOString().slice(0,10),overs:"10",result:"One Team · One Dream · One Domination",potm:"",oppLogo:""},i=r.length?r:[a];let o=0,l="royal",c={...a,...i[0],ourScore:s(i[0].ourScore),oppScore:s(i[0].oppScore),oppLogo:i[0].oppLogo||i[0].opponentLogo||""};const u=d=>String(d||"Opponent XI").trim().split(/\s+/).slice(0,2).map(h=>h[0]||"").join("").toUpperCase()||"OP",p=()=>{const d=!!(c.ourScore||c.oppScore),h=u(c.opponent);return`
      <div class="rdmApkStack rdmApkCenter rdmPosterStudio">
        ${i.length>1?`<label class="rdmApkField rdmPosterMatchPick">Select Match
          <select id="rdmApkPosterMatchSel" class="rdmApkInput rdmPosterSelect">
            ${i.map((f,v)=>`<option value="${v}" ${v===o?"selected":""}>vs ${m(f.opponent||"Opponent XI")} · ${m(f.date||"TBA")}</option>`).join("")}
          </select>
        </label>`:""}
        <div class="rdmPosterThemes" role="tablist" aria-label="Poster Theme">
          ${Object.entries(Qa).map(([f,v])=>`<button type="button" class="rdmPosterThemeBtn ${l===f?"is-on":""}" data-apk-ptheme="${f}"><i style="background:${v.swatch}"></i>${v.label}</button>`).join("")}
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
    `};Jt({title:n[t],bodyHtml:`<div id="rdmApkPosterHost">${p()}</div>`,onReady:d=>{const h=d.querySelector("#rdmApkPosterHost"),f=()=>{const v=h.querySelector("#rdmApkPosterPreviewCanvas"),g=()=>yl(()=>{gl(y=>{bl(c.oppLogo||"",W=>vl(v,c,l,y,W))})});g();const S=h.querySelector("#rdmApkPosterOppLogoInput");S&&(S.onchange=()=>{const y=S.files&&S.files[0];if(!y)return;const W=new FileReader;W.onload=()=>{typeof W.result=="string"&&(c.oppLogo=W.result,h.innerHTML=p(),f())},W.readAsDataURL(y)});const w=h.querySelector("#rdmApkPosterOppLogoClear");w&&(w.onclick=()=>{c.oppLogo="",h.innerHTML=p(),f()});const k=["January","February","March","April","May","June","July","August","September","October","November","December"],$=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],A=new Date;A.setHours(0,0,0,0);const _=y=>{const W=String(y||"").match(/^(\d{4})-(\d{2})-(\d{2})/);if(W)return new Date(Number(W[1]),Number(W[2])-1,Number(W[3]));const R=new Date(y);return Number.isNaN(R.getTime())?new Date(A):R},q=y=>`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,"0")}-${String(y.getDate()).padStart(2,"0")}`,C=y=>`${y.getDate()} ${$[y.getMonth()]} ${y.getFullYear()}`,T=(y,W)=>y.getFullYear()===W.getFullYear()&&y.getMonth()===W.getMonth()&&y.getDate()===W.getDate();let D=_(c.date),z=D.getFullYear(),M=D.getMonth(),I=!1;const Q=h.querySelector("#rdmApkPosterDateBtn"),L=h.querySelector("#rdmApkPosterDateText"),F=h.querySelector("#rdmApkPosterCalPop");L&&(L.textContent=C(D));const j=y=>{D=y,z=y.getFullYear(),M=y.getMonth(),c.date=q(y),L&&(L.textContent=C(y)),I=!1,F&&(F.hidden=!0),Q&&(Q.setAttribute("aria-expanded","false"),Q.classList.remove("is-open")),g()},ot=()=>{if(!F)return;const y=new Date(z,M,1).getDay(),W=new Date(z,M+1,0).getDate(),R=[];for(let N=0;N<y;N++)R.push('<span class="rdmCalEmpty"></span>');for(let N=1;N<=W;N++){const X=new Date(z,M,N);R.push(`<button type="button" class="rdmCalDay${T(X,D)?" is-sel":""}${T(X,A)?" is-today":""}" data-apkpday="${N}">${N}</button>`)}F.innerHTML=`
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
            `,F.querySelectorAll("[data-apkpmov]").forEach(N=>N.onclick=()=>{M+=Number(N.dataset.apkpmov),M<0&&(M=11,z--),M>11&&(M=0,z++),ot()}),F.querySelectorAll("[data-apkpq]").forEach(N=>N.onclick=()=>{const X=new Date(A);N.dataset.apkpq==="yesterday"?X.setDate(A.getDate()-1):N.dataset.apkpq==="tomorrow"&&X.setDate(A.getDate()+1),j(X)}),F.querySelectorAll("[data-apkpday]").forEach(N=>N.onclick=()=>{j(new Date(z,M,Number(N.dataset.apkpday)))})};Q&&F&&(Q.onclick=()=>{I=!I,F.hidden=!I,Q.setAttribute("aria-expanded",I?"true":"false"),Q.classList.toggle("is-open",I),I&&ot()});const x=h.querySelector("#rdmApkPosterMatchSel");x&&(x.onchange=()=>{o=Number(x.value)||0;const y=i[o]||a;c={...a,...y,ourScore:s(y.ourScore),oppScore:s(y.oppScore),oppLogo:y.oppLogo||y.opponentLogo||""},h.innerHTML=p(),f()}),h.querySelectorAll("[data-apk-pf]").forEach(y=>{y.oninput=()=>{if(c[y.dataset.apkPf]=y.value,y.dataset.apkPf==="opponent"&&!c.oppLogo){const W=h.querySelector("#rdmApkPosterOppThumb span");W&&(W.textContent=u(c.opponent))}g()}}),h.querySelectorAll("[data-apk-ptheme]").forEach(y=>{y.onclick=()=>{l=y.dataset.apkPtheme,h.innerHTML=p(),f()}}),h.querySelector("#rdmApkDlPosterBtn").onclick=()=>Za(c,l,c.oppLogo),h.querySelector("#rdmApkSharePosterBtn").onclick=async()=>{try{const y=await new Promise(R=>v.toBlob(R,"image/png")),W=new File([y],`RDM-Match-Poster-${l}.png`,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[W]})){await navigator.share({files:[W],title:"RDM Match Poster",text:`RDM vs ${c.opponent||"Opponent XI"}`});return}}catch(y){if(y&&y.name==="AbortError")return}Za(c,l,c.oppLogo)}};f()}});return}if(t==="challenge"){const r=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],s=["January","February","March","April","May","June","July","August","September","October","November","December"],a=h=>`${r[h.getDay()]}, ${h.getDate()} ${s[h.getMonth()]} ${h.getFullYear()}`,i=(h,f)=>h.getFullYear()===f.getFullYear()&&h.getMonth()===f.getMonth()&&h.getDate()===f.getDate(),o=new Date;o.setHours(0,0,0,0);const l=new Date(o);l.setDate(o.getDate()+((7-o.getDay())%7||7));let c=new Date(l),u=c.getFullYear(),p=c.getMonth(),d=!1;Jt({title:n[t],subtitle:"Send a friendly match challenge to Captain Rehan Akhtar",bodyHtml:`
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
      `,onReady:h=>{const f=h.querySelector("#rdmApkChDateBtn"),v=h.querySelector("#rdmApkChDateText"),g=h.querySelector("#rdmApkChCalPop"),S=()=>{d=!1,g.hidden=!0,f.setAttribute("aria-expanded","false"),f.classList.remove("is-open")},w=()=>{const k=new Date(u,p,1).getDay(),$=new Date(u,p+1,0).getDate(),A=[];for(let _=0;_<k;_++)A.push('<span class="rdmCalEmpty"></span>');for(let _=1;_<=$;_++){const q=new Date(u,p,_),C=q<o,T=i(q,c),D=i(q,o);A.push(`<button type="button" class="rdmCalDay${T?" is-sel":""}${D?" is-today":""}${C?" is-past":""}" data-cday="${_}" ${C?"disabled":""}>${_}</button>`)}g.innerHTML=`
            <div class="rdmCalHead">
              <button type="button" class="rdmCalNav" data-cmov="-1" aria-label="Previous month">‹</button>
              <strong>${s[p]} ${u}</strong>
              <button type="button" class="rdmCalNav" data-cmov="1" aria-label="Next month">›</button>
            </div>
            <div class="rdmCalQuick">
              <button type="button" data-cq="tomorrow">Tomorrow</button>
              <button type="button" data-cq="sun">This Sunday</button>
              <button type="button" data-cq="nextsun">Next Sunday</button>
            </div>
            <div class="rdmCalWeek"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
            <div class="rdmCalGrid">${A.join("")}</div>
          `,g.querySelectorAll("[data-cmov]").forEach(_=>{_.onclick=()=>{p+=Number(_.dataset.cmov),p<0&&(p=11,u--),p>11&&(p=0,u++),w()}}),g.querySelectorAll("[data-cq]").forEach(_=>{_.onclick=()=>{const q=new Date(o);_.dataset.cq==="tomorrow"?q.setDate(o.getDate()+1):_.dataset.cq==="sun"?q.setDate(o.getDate()+((7-o.getDay())%7||7)):_.dataset.cq==="nextsun"&&q.setDate(o.getDate()+((7-o.getDay())%7||7)+7),c=q,u=q.getFullYear(),p=q.getMonth(),v.textContent=a(c),S()}}),g.querySelectorAll("[data-cday]").forEach(_=>{_.onclick=()=>{c=new Date(u,p,Number(_.dataset.cday)),v.textContent=a(c),S()}})};f.onclick=()=>{d=!d,g.hidden=!d,f.setAttribute("aria-expanded",String(d)),f.classList.toggle("is-open",d),d&&w()},h.querySelector("#rdmApkChSendBtn").onclick=()=>{const k=(h.querySelector("#rdmApkChTeam").value||"").trim()||"Royal Strikers XI",$=a(c),A=(h.querySelector("#rdmApkChOv").value||"").trim()||"T-10 Match",_=(h.querySelector("#rdmApkChVen").value||"").trim()||"Mahuawan Cricket Ground",q=["━━━━━━━━━━━━━━━━━━━━","🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑪𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 ✨🏏","━━━━━━━━━━━━━━━━━━━━","","🕌 𝑨𝒔𝒔𝒂𝒍𝒂𝒎𝒖 𝑨𝒍𝒂𝒊𝒌𝒖𝒎, 𝘾𝙖𝙥𝙩𝙖𝙞𝙣 𝙍𝙚𝙝𝙖𝙣! 👑","🤝 𝑾𝒆 𝒂𝒓𝒆 𝒑𝒍𝒆𝒂𝒔𝒆𝒅 𝒕𝒐 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆 𝒚𝒐𝒖𝒓 𝒕𝒆𝒂𝒎 𝒕𝒐 𝒂 𝒇𝒓𝒊𝒆𝒏𝒅𝒍𝒚 𝒄𝒓𝒊𝒄𝒌𝒆𝒕 𝒃𝒂𝒕𝒕𝒍𝒆!","","┌─── 🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔 ───",`│ 🔹 𝑻𝒆𝒂𝒎   : ${mr(k)}`,`│ 📅 𝑫𝒂𝒕𝒆   : ${mr($)}`,`│ 🏏 𝑭𝒐𝒓𝒎𝒂𝒕 : ${mr(A)}`,`│ 📍 𝑽𝒆𝒏𝒖𝒆  : ${mr(_)}`,"└────────────────────","","📢 𝘾𝙖𝙥𝙩𝙖𝙞𝙣, 𝙬𝙚 𝙖𝙬𝙖𝙞𝙩 𝙮𝙤𝙪𝙧 𝙧𝙚𝙨𝙥𝙤𝙣𝙨𝙚!","✅ 𝑰𝒇 𝒚𝒐𝒖 𝒂𝒄𝒄𝒆𝒑𝒕 𝒕𝒉𝒊𝒔 𝒄𝒉𝒂𝒍𝒍𝒆𝒏𝒈𝒆, 𝒑𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒍𝒚:","🔥 𝘾𝙝𝙖𝙡𝙡𝙚𝙣𝙜𝙚 𝘼𝙘𝙘𝙚𝙥𝙩𝙚𝙙! 🔥","","━━━━━━━━━━━━━━━━━━━━","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒎𝒂𝒚 𝒊𝒕 𝒃𝒆 𝒂 𝒘𝒐𝒏𝒅𝒆𝒓𝒇𝒖𝒍 𝒎𝒂𝒕𝒄𝒉 𝒇𝒊𝒍𝒍𝒆𝒅 𝒘𝒊𝒕𝒉 𝒓𝒆𝒔𝒑𝒆𝒄𝒕, 𝒇𝒂𝒊𝒓 𝒑𝒍𝒂𝒚 & 𝒔𝒑𝒐𝒓𝒕𝒔𝒎𝒂𝒏𝒔𝒉𝒊𝒑.","","🕌 𝑱𝒂𝒛𝒂𝒌𝑨𝒍𝒍𝒂𝒉𝒖 𝑲𝒉𝒂𝒊𝒓𝒂𝒏!","🏏 𝑳𝒆𝒕 𝒕𝒉𝒆 𝒈𝒂𝒎𝒆 𝒃𝒆𝒈𝒊𝒏! 👑","━━━━━━━━━━━━━━━━━━━━"].join(`
`);bn(`https://wa.me/918521254605?text=${encodeURIComponent(q)}`)}}});return}if(t==="ledger"){const r=e.ledger.filter(a=>a.type==="IN").reduce((a,i)=>a+(+i.amt||0),0),s=e.ledger.filter(a=>a.type==="OUT").reduce((a,i)=>a+(+i.amt||0),0);Jt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkStat3">
            <div><span>Collected</span><strong>₹${r}</strong></div>
            <div><span>Spent</span><strong>₹${s}</strong></div>
            <div><span>Balance</span><strong>₹${r-s}</strong></div>
          </div>
          <div class="rdmApkList">
            ${e.ledger.map((a,i)=>`<div class="rdmApkRow"><div><strong>${m(a.item)}</strong><small>${m(a.date)}</small></div><span class="${a.type==="IN"?"is-pos":"is-neg"}">${a.type==="IN"?"+":"-"}₹${a.amt}</span><button type="button" class="btnGhost btnSm" data-ldel="${i}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddLedgerBtn">+ Add Entry</button>
        </div>
      `,onReady:(a,i)=>{a.querySelectorAll("[data-ldel]").forEach(o=>o.onclick=()=>{e.ledger.splice(+o.dataset.ldel,1),We(e),i(),Ie("ledger")}),a.querySelector("#rdmApkAddLedgerBtn").onclick=()=>{i(),ye({title:"Add Fund / Expense",fields:[{name:"item",label:"Description",type:"text",required:!0},{name:"amt",label:"Amount (₹)",type:"number",value:"500",required:!0},{name:"type",label:"Type (IN or OUT)",type:"text",value:"IN",required:!0}],onSubmit:async o=>{e.ledger.unshift({date:new Date().toISOString().slice(0,10),item:o.item||"Team Fund",type:String(o.type).toUpperCase()==="OUT"?"OUT":"IN",amt:+o.amt||0}),We(e),Ie("ledger")}})}}});return}if(t==="attendance"){Jt({title:n[t],subtitle:"Tap any player to record +1 session",bodyHtml:`
        <div class="rdmApkGrid2">
          ${(b.players||[]).map(r=>`<button type="button" class="rdmApkTile" data-att="${m(r.id)}"><strong>${m(r.name)}</strong><span>${+e.attendance[r.id]||0} sessions · +1</span></button>`).join("")}
        </div>
      `,onReady:(r,s)=>{r.querySelectorAll("[data-att]").forEach(a=>a.onclick=()=>{e.attendance[a.dataset.att]=(+e.attendance[a.dataset.att]||0)+1,We(e),s(),Ie("attendance")})}});return}if(t==="kits"){Jt({title:n[t],bodyHtml:`
        <div class="rdmApkList">
          ${(b.players||[]).map(r=>{const s=e.kits[r.id]||{size:"M / L",status:"Issued"};return`<div class="rdmApkRow"><div><strong>${m(r.name)} ${r.jersey?"#"+m(r.jersey):""}</strong><small>Size: ${m(s.size)} · ${m(s.status)}</small></div><button type="button" class="btnSecondary btnSm" data-kedit="${m(r.id)}">Edit</button></div>`}).join("")}
        </div>
      `,onReady:(r,s)=>{r.querySelectorAll("[data-kedit]").forEach(a=>a.onclick=()=>{const i=a.dataset.kedit,o=e.kits[i]||{size:"M",status:"Issued"};s(),ye({title:`Kit · ${i}`,fields:[{name:"size",label:"Jersey Size (S/M/L/XL)",type:"text",value:o.size},{name:"status",label:"Status (Issued / Pending)",type:"text",value:o.status}],onSubmit:async l=>{e.kits[i]={size:l.size||"M",status:l.status||"Issued"},We(e),Ie("kits")}})})}});return}if(t==="scouting"){Jt({title:n[t],bodyHtml:`
        <div class="rdmApkStack">
          <div class="rdmApkList">
            ${e.scouting.map((r,s)=>`<div class="rdmApkRow"><div><strong>${m(r.team)}</strong><small>Danger: ${m(r.danger)} · Plan: ${m(r.plan)}</small></div><button type="button" class="btnGhost btnSm" data-sdel="${s}">×</button></div>`).join("")}
          </div>
          <button type="button" class="btnPrimary btnSm btnFull" id="rdmApkAddScoutBtn">+ Add Scouting Note</button>
        </div>
      `,onReady:(r,s)=>{r.querySelectorAll("[data-sdel]").forEach(a=>a.onclick=()=>{e.scouting.splice(+a.dataset.sdel,1),We(e),s(),Ie("scouting")}),r.querySelector("#rdmApkAddScoutBtn").onclick=()=>{s(),ye({title:"Opponent Scouting Note",fields:[{name:"team",label:"Opponent Team",type:"text",required:!0},{name:"danger",label:"Key Danger Player",type:"text"},{name:"plan",label:"Winning Plan",type:"text"}],onSubmit:async a=>{e.scouting.unshift({team:a.team||"Opponent",danger:a.danger||"—",plan:a.plan||"—"}),We(e),Ie("scouting")}})}}});return}if(t==="reminder"){const r=c=>String(c||"").replace(/[A-Za-z]/g,u=>{const p=u.charCodeAt(0);return String.fromCodePoint(p>=97?119938+(p-97):119912+(p-65))}),s=(b.matches||[])[0]||{opponent:"Opponent XI",date:"Sunday Morning",venue:"Mahuawan Ground"},a=s.opponent||"Opponent XI",i=s.date||"Sunday Morning",o=s.venue||"Mahuawan Ground",l=()=>ue.remLang==="HN"?["🏏✨ 𝑹𝑫𝑴 *मैच दिवस सूचना* ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 *मैच की जानकारी*",`🆚 *विपक्षी टीम :* ${a}`,`📅 *तारीख :* ${i}`,`📍 *मैदान :* ${o}`,"","⏰ *ज़रूरी सूचना*","📢 *_सभी खिलाड़ी टॉस से 30 मिनट पहले मैदान पर पहुँचें।_*","","🤲 _इंशाअल्लाह, मुलाकात मैदान पर होगी!_","","🔥 *एक टीम · एक सपना · एक दबदबा* 👑🏏"].join(`
`):ue.remLang==="EN"?["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉𝒅𝒂𝒚 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${r(a)}`,`📅 𝑫𝒂𝒕𝒆 : ${r(i)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${r(o)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","📢 𝑷𝒍𝒆𝒂𝒔𝒆 𝒓𝒆𝒑𝒐𝒓𝒕 30 𝒎𝒊𝒏𝒖𝒕𝒆𝒔 𝒃𝒆𝒇𝒐𝒓𝒆 𝒕𝒐𝒔𝒔.","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒔𝒆𝒆 𝒚𝒐𝒖 𝒂𝒍𝒍 𝒐𝒏 𝒎𝒂𝒕𝒄𝒉𝒅𝒂𝒚!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`):["🏏✨ 𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓 ✨🏏","","👑 𝑹𝒆𝒉𝒂𝒏 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒐𝒓𝒔 𝑴𝒂𝒉𝒖𝒂𝒘𝒂𝒏","","🏆 𝑴𝒂𝒕𝒄𝒉 𝑫𝒆𝒕𝒂𝒊𝒍𝒔",`🆚 𝑶𝒑𝒑𝒐𝒏𝒆𝒏𝒕 : ${r(a)}`,`📅 𝑫𝒂𝒕𝒆 : ${r(i)}`,`📍 𝑽𝒆𝒏𝒖𝒆 : ${r(o)}`,"","⏰ 𝑰𝒎𝒑𝒐𝒓𝒕𝒂𝒏𝒕 𝑹𝒆𝒎𝒊𝒏𝒅𝒆𝒓","⚡ 𝑻𝒐𝒔𝒔 𝒔𝒆 30 𝒎𝒊𝒏𝒖𝒕𝒆 𝒑𝒆𝒉𝒍𝒆 𝒈𝒓𝒐𝒖𝒏𝒅 𝒑𝒂𝒓 𝒛𝒂𝒓𝒐𝒐𝒓 𝒑𝒂𝒉𝒖𝒏𝒄𝒉𝒆𝒏!","","🤲 𝑰𝒏𝒔𝒉𝒂𝑨𝒍𝒍𝒂𝒉, 𝒍𝒆𝒕'𝒔 𝒎𝒂𝒌𝒆 𝒊𝒕 𝒂 𝒈𝒓𝒆𝒂𝒕 𝒎𝒂𝒕𝒄𝒉!","","🔥 𝑶𝒏𝒆 𝑻𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒓𝒆𝒂𝒎 · 𝑶𝒏𝒆 𝑫𝒐𝒎𝒊𝒏𝒂𝒕𝒊𝒐𝒏 👑🏏"].join(`
`);Jt({title:n[t],bodyHtml:`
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
      `,onReady:c=>{c.querySelectorAll("[data-rl]").forEach(u=>u.onclick=()=>{ue.remLang=u.dataset.rl,c.querySelectorAll("[data-rl]").forEach(d=>d.classList.toggle("is-on",d.dataset.rl===ue.remLang));const p=c.querySelector("#rdmApkRemPre");p.textContent=l(),p.classList.toggle("is-hindi",ue.remLang==="HN")}),c.querySelector("#rdmApkRemWaBtn").onclick=()=>bn(`https://wa.me/?text=${encodeURIComponent(l())}`),c.querySelector("#rdmApkRemCopyBtn").onclick=()=>{var u;(u=navigator.clipboard)==null||u.writeText(l()),U("Copied for WhatsApp!")}}})}}function ap(){const t={calc:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="16" y2="16"/></svg>',poster:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',challenge:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'},e=(n,r)=>`<button type="button" class="drawerNavBtn" data-apk-tool="${n}"><span class="drawerNavLeft"><span class="drawerNavIcon" aria-hidden="true">${t[n]||""}</span><span>${m(r)}</span></span><span aria-hidden="true">›</span></button>`;return`
    <div class="drawerGroupLabel" style="margin-top:12px;">Quick Tools</div>
    ${e("calc","RRR Calculator")}
    ${e("poster","Match Poster PNG")}
    ${e("challenge","Challenge RDM")}
  `}function op(){return`
    <div class="rdmApkToolsBar">
      <span class="rdmApkToolsLbl">Match Utilities</span>
      <div class="rdmApkToolsBtns">
        <button type="button" class="btnSecondary btnSm" data-apk-tool="calc">RRR Calculator</button>
        <button type="button" class="btnSecondary btnSm" data-apk-tool="poster">Match Poster PNG</button>
      </div>
    </div>
  `}function sp(){return Dt()?`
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
  `:""}function ip(){return`
    <div class="surfaceCard" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
      <div>
        <span class="sectionKicker">Friendly Fixtures</span>
        <strong style="display:block;font-size:0.96rem;">Challenge Rehan Dominators</strong>
        <span style="font-size:0.78rem;color:var(--ink-muted);">Send a styled WhatsApp match challenge straight to Captain Rehan.</span>
      </div>
      <button type="button" class="btnPrimary btnSm" data-apk-tool="challenge">Challenge RDM</button>
    </div>
  `}function lp({player:t,stat:e}){if(!t)return"";const n=hl(t.id),r=n.last5?n.last5.split(/[\s,|/]+/).map(l=>parseInt(l,10)||0).slice(-5):[],s=r.length?Math.max(...r,10):10,a=[];/captain/i.test(t.role||"")&&!/vice/i.test(t.role||"")&&a.push("Skipper"),((e==null?void 0:e.runs)||n.runs)>=50&&a.push("50+ Runs Club"),((e==null?void 0:e.wickets)||n.wkts)>=5&&a.push("5+ Wkts Haul"),((e==null?void 0:e.economy)||n.econ)>0&&((e==null?void 0:e.economy)||n.econ)<6&&a.push("Economy < 6");const i=String(t.name||"").toLowerCase(),o=(b.gallery||[]).filter(l=>String(l.caption||"").toLowerCase().includes(i));return`
    ${a.length?`<div class="rdmMilestonesStrip" style="margin-top:8px;">${a.map(l=>`<span class="rdmMilestoneTag is-gold">${m(l)}</span>`).join("")}</div>`:""}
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
        <div class="rdmApkPhotoStrip">${o.slice(0,6).map(l=>`<img src="${m(l.image)}" alt="${m(l.caption||t.name)}" data-apk-zoom="${m(l.image)}">`).join("")}</div>
      </section>
    `:""}
  `}function cp(t){if(!t)return"";const e=t.toss?`Toss: ${t.toss}`:t.venue||"Official Match",n=t.fow?` · FoW: ${t.fow}`:"",r=["━━━━━━━━━━━━━━━━━━━━","🏏✨ *𝑹𝑫𝑴 𝑴𝒂𝒕𝒄𝒉 𝑼𝒑𝒅𝒂𝒕𝒆* ✨🏏","━━━━━━━━━━━━━━━━━━━━","",`👑 *RDM* : ${t.ourScore||"—"}`,`🆚 *${t.opponent||"Opponent"}* : ${t.oppScore||"—"}`,"",`🏆 *${t.result||t.date||"Official Match"}*`,t.venue?`📍 ${t.venue}`:"","","🌐 rehandominatorsmahuawan.github.io","━━━━━━━━━━━━━━━━━━━━"].filter(Boolean).join(`
`),s=m(t._docId||t.id||"");return`
    <div class="rdmApkSubtleMatch">
      <span>${m(e+n)}</span>
      <div class="rdmApkSubtleBtns">
        <button type="button" class="btnGhost btnSm" data-apk-share-match="${encodeURIComponent(r)}">Share</button>
        <button type="button" class="btnGhost btnSm" data-apk-poster-match="${s}">Poster</button>
      </div>
    </div>
  `}function dp(t,e){var s;if(!(t!=null&&t.id))return;const n=jo(),r=((s=n.kits)==null?void 0:s[t.id])||{size:"M / L",status:"Issued"};ye({title:"My Jersey Size",subtitle:"Attendance and Kit Status are managed by Admin only.",fields:[{name:"size",label:"Jersey Size (S / M / L / XL / XXL)",type:"text",value:r.size||"M / L",required:!0}],onSubmit:async a=>{n.kits=n.kits||{},n.kits[t.id]={size:(a.size||r.size||"M / L").trim(),status:r.status||"Issued"},We(n),U("Jersey size updated"),e==null||e()}})}function up(t){var s,a;if(!t)return"";const e=jo(),n=Number(((s=e.attendance)==null?void 0:s[t.id])||0),r=((a=e.kits)==null?void 0:a[t.id])||{size:"M / L",status:"Issued"};return`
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
  `}function pp({root:t,navigateTo:e,openPlayerDetail:n,closeDrawer:r}){var s;t&&((s=t.querySelector("#btnOpenSpotlight"))==null||s.addEventListener("click",()=>rp({navigateTo:e,openPlayerDetail:n})),t.querySelectorAll("[data-apk-tool]").forEach(a=>{a.addEventListener("click",()=>{r==null||r(),Ie(a.dataset.apkTool)})}),t.querySelectorAll("[data-apk-wallet-pass]").forEach(a=>{a.addEventListener("click",()=>fl(a.dataset.apkWalletPass))}),t.querySelectorAll("[data-apk-share-match]").forEach(a=>{a.addEventListener("click",i=>{i.stopPropagation(),bn(`https://wa.me/?text=${a.dataset.apkShareMatch}`)})}),t.querySelectorAll("[data-apk-poster-match]").forEach(a=>{a.addEventListener("click",i=>{i.stopPropagation();const o=a.dataset.apkPosterMatch,l=(b.matches||[]).find(c=>String(c._docId||c.id||"")===o)||(b.matches||[])[0];Za(l)})}),t.querySelectorAll("[data-apk-zoom]").forEach(a=>{a.addEventListener("click",()=>Ya(a.dataset.apkZoom,a.alt||"Photo"))}))}const Pa="rdm-notify-baseline-v1",na="rdm-alerts-history-v1",Sl="rdm-perm-prompted-v1",hp=40;function wl(t,e){try{const n=localStorage.getItem(t);return n?JSON.parse(n):e}catch{return e}}function Kn(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function mp(){try{return localStorage.getItem(Sl)!=="1"}catch{return!1}}function to(){try{localStorage.setItem(Sl,"1")}catch{}}function ra(){const t=wl(na,[]);return Array.isArray(t)?t:[]}function kl(){return ra().filter(t=>!t.read).length}function fp(){const t=ra().map(e=>({...e,read:!0}));Kn(na,t),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function gp(){Kn(na,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function bp(t){if(!t.length)return;const e=ra(),n=[...t,...e].slice(0,hp);Kn(na,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function yp(t){const e={};return(t.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const s=String(n.matchStatus||n.status||n.result||"").trim(),a=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");e[`match:${r}`]={sig:`${n.opponent||""}|${s}|${a}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||a||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(t.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(t.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official team notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(t.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(t.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(e[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"public",publicTab:"xi"}})}),(t.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(e[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(t.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(t.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(e[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(t.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(e[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),e}async function fr(t){var o,l,c;if(!t||!((o=t.players)!=null&&o.length)&&!((l=t.matches)!=null&&l.length)&&!((c=t.news)!=null&&c.length))return;const e=yp(t),n=wl(Pa,null);if(!n||!n.initialized){const u={};Object.keys(e).forEach(p=>{u[p]=e[p].sig}),Kn(Pa,{initialized:!0,signatures:u,updatedAt:Date.now()});return}const r=n.signatures||{},s=[],a=Date.now();Object.entries(e).forEach(([u,p])=>{const d=r[u];d!==p.sig&&(d===void 0||!u.startsWith("player:"))&&s.push({id:`${u}:${a}`,title:p.title,body:p.body,tag:p.tag,target:p.target,timeMs:a,read:!1})});const i={};if(Object.keys(e).forEach(u=>{i[u]=e[u].sig}),Kn(Pa,{initialized:!0,signatures:i,updatedAt:a}),s.length){bp(s);const u=s.slice(0,3);for(let p=0;p<u.length;p++){const d=u[p];await Qd({title:d.title,body:d.body,tag:d.tag,id:Math.floor(a%1e5+p)})}}}function Un(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function $l(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Go(t){let e,n,r;t.length!==2?(e=Un,n=(o,l)=>Un(t(o),l),r=(o,l)=>t(o)-l):(e=t===Un||t===$l?t:vp,n=t,r=t);function s(o,l,c=0,u=o.length){if(c<u){if(e(l,l)!==0)return u;do{const p=c+u>>>1;n(o[p],l)<0?c=p+1:u=p}while(c<u)}return c}function a(o,l,c=0,u=o.length){if(c<u){if(e(l,l)!==0)return u;do{const p=c+u>>>1;n(o[p],l)<=0?c=p+1:u=p}while(c<u)}return c}function i(o,l,c=0,u=o.length){const p=s(o,l,c,u-1);return p>c&&r(o[p-1],l)>-r(o[p],l)?p-1:p}return{left:s,center:i,right:a}}function vp(){return 0}function Sp(t){return t===null?NaN:+t}const wp=Go(Un),eo=wp.right;Go(Sp).center;class no extends Map{constructor(e,n=Ap){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,s]of e)this.set(r,s)}get(e){return super.get(Qs(this,e))}has(e){return super.has(Qs(this,e))}set(e,n){return super.set(kp(this,e),n)}delete(e){return super.delete($p(this,e))}}function Qs({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function kp({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function $p({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function Ap(t){return t!==null&&typeof t=="object"?t.valueOf():t}const Pp=Math.sqrt(50),xp=Math.sqrt(10),Cp=Math.sqrt(2);function Rr(t,e,n){const r=(e-t)/Math.max(0,n),s=Math.floor(Math.log10(r)),a=r/Math.pow(10,s),i=a>=Pp?10:a>=xp?5:a>=Cp?2:1;let o,l,c;return s<0?(c=Math.pow(10,-s)/i,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,s)*i,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?Rr(t,e,n*2):[o,l,c]}function Al(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[s,a,i]=r?Rr(e,t,n):Rr(t,e,n);if(!(a>=s))return[];const o=a-s+1,l=new Array(o);if(r)if(i<0)for(let c=0;c<o;++c)l[c]=(a-c)/-i;else for(let c=0;c<o;++c)l[c]=(a-c)*i;else if(i<0)for(let c=0;c<o;++c)l[c]=(s+c)/-i;else for(let c=0;c<o;++c)l[c]=(s+c)*i;return l}function Lr(t,e,n){return e=+e,t=+t,n=+n,Rr(t,e,n)[2]}function Pl(t,e,n){e=+e,t=+t,n=+n;const r=e<t,s=r?Lr(e,t,n):Lr(t,e,n);return(r?-1:1)*(s<0?1/-s:s)}function xl(t,e,n){t=+t,e=+e,n=(s=arguments.length)<2?(e=t,t=0,1):s<3?1:+n;for(var r=-1,s=Math.max(0,Math.ceil((e-t)/n))|0,a=new Array(s);++r<s;)a[r]=t+r*n;return a}function Mp(t){return t}var Ep=4,Zs=1e-6;function _p(t){return"translate(0,"+t+")"}function Tp(t){return e=>+t(e)}function Rp(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function Lp(){return!this.__axis}function Np(t,e){var n=[],r=null,s=null,a=6,i=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,u="x",p=_p;function d(h){var f=r??(e.ticks?e.ticks.apply(e,n):e.domain()),v=s??(e.tickFormat?e.tickFormat.apply(e,n):Mp),g=Math.max(a,0)+o,S=e.range(),w=+S[0]+l,k=+S[S.length-1]+l,$=(e.bandwidth?Rp:Tp)(e.copy(),l),A=h.selection?h.selection():h,_=A.selectAll(".domain").data([null]),q=A.selectAll(".tick").data(f,e).order(),C=q.exit(),T=q.enter().append("g").attr("class","tick"),D=q.select("line"),z=q.select("text");_=_.merge(_.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),q=q.merge(T),D=D.merge(T.append("line").attr("stroke","currentColor").attr(u+"2",c*a)),z=z.merge(T.append("text").attr("fill","currentColor").attr(u,c*g).attr("dy","0.32em")),h!==A&&(_=_.transition(h),q=q.transition(h),D=D.transition(h),z=z.transition(h),C=C.transition(h).attr("opacity",Zs).attr("transform",function(M){return isFinite(M=$(M))?p(M+l):this.getAttribute("transform")}),T.attr("opacity",Zs).attr("transform",function(M){var I=this.parentNode.__axis;return p((I&&isFinite(I=I(M))?I:$(M))+l)})),C.remove(),_.attr("d",i?"M"+c*i+","+w+"H"+l+"V"+k+"H"+c*i:"M"+l+","+w+"V"+k),q.attr("opacity",1).attr("transform",function(M){return p($(M)+l)}),D.attr(u+"2",c*a),z.attr(u,c*g).text(v),A.filter(Lp).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),A.each(function(){this.__axis=$})}return d.scale=function(h){return arguments.length?(e=h,d):e},d.ticks=function(){return n=Array.from(arguments),d},d.tickArguments=function(h){return arguments.length?(n=h==null?[]:Array.from(h),d):n.slice()},d.tickValues=function(h){return arguments.length?(r=h==null?null:Array.from(h),d):r&&r.slice()},d.tickFormat=function(h){return arguments.length?(s=h,d):s},d.tickSize=function(h){return arguments.length?(a=i=+h,d):a},d.tickSizeInner=function(h){return arguments.length?(a=+h,d):a},d.tickSizeOuter=function(h){return arguments.length?(i=+h,d):i},d.tickPadding=function(h){return arguments.length?(o=+h,d):o},d.offset=function(h){return arguments.length?(l=+h,d):l},d}function Cl(t){return Np(Ep,t)}var Bp={value:()=>{}};function Vo(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new kr(n)}function kr(t){this._=t}function Dp(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",s=n.indexOf(".");if(s>=0&&(r=n.slice(s+1),n=n.slice(0,s)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}kr.prototype=Vo.prototype={constructor:kr,on:function(t,e){var n=this._,r=Dp(t+"",n),s,a=-1,i=r.length;if(arguments.length<2){for(;++a<i;)if((s=(t=r[a]).type)&&(s=Ip(n[s],t.name)))return s;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++a<i;)if(s=(t=r[a]).type)n[s]=ti(n[s],t.name,e);else if(e==null)for(s in n)n[s]=ti(n[s],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new kr(t)},call:function(t,e){if((s=arguments.length-2)>0)for(var n=new Array(s),r=0,s,a;r<s;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(a=this._[t],r=0,s=a.length;r<s;++r)a[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],s=0,a=r.length;s<a;++s)r[s].value.apply(e,n)}};function Ip(t,e){for(var n=0,r=t.length,s;n<r;++n)if((s=t[n]).name===e)return s.value}function ti(t,e,n){for(var r=0,s=t.length;r<s;++r)if(t[r].name===e){t[r]=Bp,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var ro="http://www.w3.org/1999/xhtml",ao={svg:"http://www.w3.org/2000/svg",xhtml:ro,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function lr(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),ao.hasOwnProperty(e)?{space:ao[e],local:t}:t}function Op(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===ro&&e.documentElement.namespaceURI===ro?e.createElement(t):e.createElementNS(n,t)}}function Fp(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function zo(t){var e=lr(t);return(e.local?Fp:Op)(e)}function Up(){}function aa(t){return t==null?Up:function(){return this.querySelector(t)}}function qp(t){typeof t!="function"&&(t=aa(t));for(var e=this._groups,n=e.length,r=new Array(n),s=0;s<n;++s)for(var a=e[s],i=a.length,o=r[s]=new Array(i),l,c,u=0;u<i;++u)(l=a[u])&&(c=t.call(l,l.__data__,u,a))&&("__data__"in l&&(c.__data__=l.__data__),o[u]=c);return new ee(r,this._parents)}function Hp(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function Wp(){return[]}function Ko(t){return t==null?Wp:function(){return this.querySelectorAll(t)}}function jp(t){return function(){return Hp(t.apply(this,arguments))}}function Gp(t){typeof t=="function"?t=jp(t):t=Ko(t);for(var e=this._groups,n=e.length,r=[],s=[],a=0;a<n;++a)for(var i=e[a],o=i.length,l,c=0;c<o;++c)(l=i[c])&&(r.push(t.call(l,l.__data__,c,i)),s.push(l));return new ee(r,s)}function Yo(t){return function(){return this.matches(t)}}function Ml(t){return function(e){return e.matches(t)}}var Vp=Array.prototype.find;function zp(t){return function(){return Vp.call(this.children,t)}}function Kp(){return this.firstElementChild}function Yp(t){return this.select(t==null?Kp:zp(typeof t=="function"?t:Ml(t)))}var Xp=Array.prototype.filter;function Jp(){return Array.from(this.children)}function Qp(t){return function(){return Xp.call(this.children,t)}}function Zp(t){return this.selectAll(t==null?Jp:Qp(typeof t=="function"?t:Ml(t)))}function th(t){typeof t!="function"&&(t=Yo(t));for(var e=this._groups,n=e.length,r=new Array(n),s=0;s<n;++s)for(var a=e[s],i=a.length,o=r[s]=[],l,c=0;c<i;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&o.push(l);return new ee(r,this._parents)}function El(t){return new Array(t.length)}function eh(){return new ee(this._enter||this._groups.map(El),this._parents)}function Nr(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Nr.prototype={constructor:Nr,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function nh(t){return function(){return t}}function rh(t,e,n,r,s,a){for(var i=0,o,l=e.length,c=a.length;i<c;++i)(o=e[i])?(o.__data__=a[i],r[i]=o):n[i]=new Nr(t,a[i]);for(;i<l;++i)(o=e[i])&&(s[i]=o)}function ah(t,e,n,r,s,a,i){var o,l,c=new Map,u=e.length,p=a.length,d=new Array(u),h;for(o=0;o<u;++o)(l=e[o])&&(d[o]=h=i.call(l,l.__data__,o,e)+"",c.has(h)?s[o]=l:c.set(h,l));for(o=0;o<p;++o)h=i.call(t,a[o],o,a)+"",(l=c.get(h))?(r[o]=l,l.__data__=a[o],c.delete(h)):n[o]=new Nr(t,a[o]);for(o=0;o<u;++o)(l=e[o])&&c.get(d[o])===l&&(s[o]=l)}function oh(t){return t.__data__}function sh(t,e){if(!arguments.length)return Array.from(this,oh);var n=e?ah:rh,r=this._parents,s=this._groups;typeof t!="function"&&(t=nh(t));for(var a=s.length,i=new Array(a),o=new Array(a),l=new Array(a),c=0;c<a;++c){var u=r[c],p=s[c],d=p.length,h=ih(t.call(u,u&&u.__data__,c,r)),f=h.length,v=o[c]=new Array(f),g=i[c]=new Array(f),S=l[c]=new Array(d);n(u,p,v,g,S,h,e);for(var w=0,k=0,$,A;w<f;++w)if($=v[w]){for(w>=k&&(k=w+1);!(A=g[k])&&++k<f;);$._next=A||null}}return i=new ee(i,r),i._enter=o,i._exit=l,i}function ih(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function lh(){return new ee(this._exit||this._groups.map(El),this._parents)}function ch(t,e,n){var r=this.enter(),s=this,a=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(s=e(s),s&&(s=s.selection())),n==null?a.remove():n(a),r&&s?r.merge(s).order():s}function dh(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,s=n.length,a=r.length,i=Math.min(s,a),o=new Array(s),l=0;l<i;++l)for(var c=n[l],u=r[l],p=c.length,d=o[l]=new Array(p),h,f=0;f<p;++f)(h=c[f]||u[f])&&(d[f]=h);for(;l<s;++l)o[l]=n[l];return new ee(o,this._parents)}function uh(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],s=r.length-1,a=r[s],i;--s>=0;)(i=r[s])&&(a&&i.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(i,a),a=i);return this}function ph(t){t||(t=hh);function e(p,d){return p&&d?t(p.__data__,d.__data__):!p-!d}for(var n=this._groups,r=n.length,s=new Array(r),a=0;a<r;++a){for(var i=n[a],o=i.length,l=s[a]=new Array(o),c,u=0;u<o;++u)(c=i[u])&&(l[u]=c);l.sort(e)}return new ee(s,this._parents).order()}function hh(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function mh(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function fh(){return Array.from(this)}function gh(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],s=0,a=r.length;s<a;++s){var i=r[s];if(i)return i}return null}function bh(){let t=0;for(const e of this)++t;return t}function yh(){return!this.node()}function vh(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var s=e[n],a=0,i=s.length,o;a<i;++a)(o=s[a])&&t.call(o,o.__data__,a,s);return this}function Sh(t){return function(){this.removeAttribute(t)}}function wh(t){return function(){this.removeAttributeNS(t.space,t.local)}}function kh(t,e){return function(){this.setAttribute(t,e)}}function $h(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Ah(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function Ph(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function xh(t,e){var n=lr(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?wh:Sh:typeof e=="function"?n.local?Ph:Ah:n.local?$h:kh)(n,e))}function Xo(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Ch(t){return function(){this.style.removeProperty(t)}}function Mh(t,e,n){return function(){this.style.setProperty(t,e,n)}}function Eh(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function _h(t,e,n){return arguments.length>1?this.each((e==null?Ch:typeof e=="function"?Eh:Mh)(t,e,n??"")):Qe(this.node(),t)}function Qe(t,e){return t.style.getPropertyValue(e)||Xo(t).getComputedStyle(t,null).getPropertyValue(e)}function Th(t){return function(){delete this[t]}}function Rh(t,e){return function(){this[t]=e}}function Lh(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function Nh(t,e){return arguments.length>1?this.each((e==null?Th:typeof e=="function"?Lh:Rh)(t,e)):this.node()[t]}function _l(t){return t.trim().split(/^|\s+/)}function Jo(t){return t.classList||new Tl(t)}function Tl(t){this._node=t,this._names=_l(t.getAttribute("class")||"")}Tl.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function Rl(t,e){for(var n=Jo(t),r=-1,s=e.length;++r<s;)n.add(e[r])}function Ll(t,e){for(var n=Jo(t),r=-1,s=e.length;++r<s;)n.remove(e[r])}function Bh(t){return function(){Rl(this,t)}}function Dh(t){return function(){Ll(this,t)}}function Ih(t,e){return function(){(e.apply(this,arguments)?Rl:Ll)(this,t)}}function Oh(t,e){var n=_l(t+"");if(arguments.length<2){for(var r=Jo(this.node()),s=-1,a=n.length;++s<a;)if(!r.contains(n[s]))return!1;return!0}return this.each((typeof e=="function"?Ih:e?Bh:Dh)(n,e))}function Fh(){this.textContent=""}function Uh(t){return function(){this.textContent=t}}function qh(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function Hh(t){return arguments.length?this.each(t==null?Fh:(typeof t=="function"?qh:Uh)(t)):this.node().textContent}function Wh(){this.innerHTML=""}function jh(t){return function(){this.innerHTML=t}}function Gh(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function Vh(t){return arguments.length?this.each(t==null?Wh:(typeof t=="function"?Gh:jh)(t)):this.node().innerHTML}function zh(){this.nextSibling&&this.parentNode.appendChild(this)}function Kh(){return this.each(zh)}function Yh(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Xh(){return this.each(Yh)}function Jh(t){var e=typeof t=="function"?t:zo(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function Qh(){return null}function Zh(t,e){var n=typeof t=="function"?t:zo(t),r=e==null?Qh:typeof e=="function"?e:aa(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function tm(){var t=this.parentNode;t&&t.removeChild(this)}function em(){return this.each(tm)}function nm(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function rm(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function am(t){return this.select(t?rm:nm)}function om(t){return arguments.length?this.property("__data__",t):this.node().__data__}function sm(t){return function(e){t.call(this,e,this.__data__)}}function im(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function lm(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,s=e.length,a;n<s;++n)a=e[n],(!t.type||a.type===t.type)&&a.name===t.name?this.removeEventListener(a.type,a.listener,a.options):e[++r]=a;++r?e.length=r:delete this.__on}}}function cm(t,e,n){return function(){var r=this.__on,s,a=sm(e);if(r){for(var i=0,o=r.length;i<o;++i)if((s=r[i]).type===t.type&&s.name===t.name){this.removeEventListener(s.type,s.listener,s.options),this.addEventListener(s.type,s.listener=a,s.options=n),s.value=e;return}}this.addEventListener(t.type,a,n),s={type:t.type,name:t.name,value:e,listener:a,options:n},r?r.push(s):this.__on=[s]}}function dm(t,e,n){var r=im(t+""),s,a=r.length,i;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,u;l<c;++l)for(s=0,u=o[l];s<a;++s)if((i=r[s]).type===u.type&&i.name===u.name)return u.value}return}for(o=e?cm:lm,s=0;s<a;++s)this.each(o(r[s],e,n));return this}function Nl(t,e,n){var r=Xo(t),s=r.CustomEvent;typeof s=="function"?s=new s(e,n):(s=r.document.createEvent("Event"),n?(s.initEvent(e,n.bubbles,n.cancelable),s.detail=n.detail):s.initEvent(e,!1,!1)),t.dispatchEvent(s)}function um(t,e){return function(){return Nl(this,t,e)}}function pm(t,e){return function(){return Nl(this,t,e.apply(this,arguments))}}function hm(t,e){return this.each((typeof e=="function"?pm:um)(t,e))}function*mm(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],s=0,a=r.length,i;s<a;++s)(i=r[s])&&(yield i)}var Bl=[null];function ee(t,e){this._groups=t,this._parents=e}function An(){return new ee([[document.documentElement]],Bl)}function fm(){return this}ee.prototype=An.prototype={constructor:ee,select:qp,selectAll:Gp,selectChild:Yp,selectChildren:Zp,filter:th,data:sh,enter:eh,exit:lh,join:ch,merge:dh,selection:fm,order:uh,sort:ph,call:mh,nodes:fh,node:gh,size:bh,empty:yh,each:vh,attr:xh,style:_h,property:Nh,classed:Oh,text:Hh,html:Vh,raise:Kh,lower:Xh,append:Jh,insert:Zh,remove:em,clone:am,datum:om,on:dm,dispatch:hm,[Symbol.iterator]:mm};function Dl(t){return typeof t=="string"?new ee([[document.querySelector(t)]],[document.documentElement]):new ee([[t]],Bl)}var gm=0;function ei(){this._="@"+(++gm).toString(36)}ei.prototype={constructor:ei,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function Pn(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function cr(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function qe(){}var Ze=.7,vn=1/Ze,hn="\\s*([+-]?\\d+)\\s*",Yn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",ve="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",bm=/^#([0-9a-f]{3,8})$/,ym=new RegExp(`^rgb\\(${hn},${hn},${hn}\\)$`),vm=new RegExp(`^rgb\\(${ve},${ve},${ve}\\)$`),Sm=new RegExp(`^rgba\\(${hn},${hn},${hn},${Yn}\\)$`),wm=new RegExp(`^rgba\\(${ve},${ve},${ve},${Yn}\\)$`),km=new RegExp(`^hsl\\(${Yn},${ve},${ve}\\)$`),$m=new RegExp(`^hsla\\(${Yn},${ve},${ve},${Yn}\\)$`),ni={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Pn(qe,Ue,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:ri,formatHex:ri,formatHex8:Am,formatHsl:Pm,formatRgb:ai,toString:ai});function ri(){return this.rgb().formatHex()}function Am(){return this.rgb().formatHex8()}function Pm(){return Il(this).formatHsl()}function ai(){return this.rgb().formatRgb()}function Ue(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=bm.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?oi(e):n===3?new qt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?gr(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?gr(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=ym.exec(t))?new qt(e[1],e[2],e[3],1):(e=vm.exec(t))?new qt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=Sm.exec(t))?gr(e[1],e[2],e[3],e[4]):(e=wm.exec(t))?gr(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=km.exec(t))?li(e[1],e[2]/100,e[3]/100,1):(e=$m.exec(t))?li(e[1],e[2]/100,e[3]/100,e[4]):ni.hasOwnProperty(t)?oi(ni[t]):t==="transparent"?new qt(NaN,NaN,NaN,0):null}function oi(t){return new qt(t>>16&255,t>>8&255,t&255,1)}function gr(t,e,n,r){return r<=0&&(t=e=n=NaN),new qt(t,e,n,r)}function Qo(t){return t instanceof qe||(t=Ue(t)),t?(t=t.rgb(),new qt(t.r,t.g,t.b,t.opacity)):new qt}function Br(t,e,n,r){return arguments.length===1?Qo(t):new qt(t,e,n,r??1)}function qt(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}Pn(qt,Br,cr(qe,{brighter(t){return t=t==null?vn:Math.pow(vn,t),new qt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?Ze:Math.pow(Ze,t),new qt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new qt(Ke(this.r),Ke(this.g),Ke(this.b),Dr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:si,formatHex:si,formatHex8:xm,formatRgb:ii,toString:ii}));function si(){return`#${ze(this.r)}${ze(this.g)}${ze(this.b)}`}function xm(){return`#${ze(this.r)}${ze(this.g)}${ze(this.b)}${ze((isNaN(this.opacity)?1:this.opacity)*255)}`}function ii(){const t=Dr(this.opacity);return`${t===1?"rgb(":"rgba("}${Ke(this.r)}, ${Ke(this.g)}, ${Ke(this.b)}${t===1?")":`, ${t})`}`}function Dr(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function Ke(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function ze(t){return t=Ke(t),(t<16?"0":"")+t.toString(16)}function li(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new pe(t,e,n,r)}function Il(t){if(t instanceof pe)return new pe(t.h,t.s,t.l,t.opacity);if(t instanceof qe||(t=Ue(t)),!t)return new pe;if(t instanceof pe)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,s=Math.min(e,n,r),a=Math.max(e,n,r),i=NaN,o=a-s,l=(a+s)/2;return o?(e===a?i=(n-r)/o+(n<r)*6:n===a?i=(r-e)/o+2:i=(e-n)/o+4,o/=l<.5?a+s:2-a-s,i*=60):o=l>0&&l<1?0:i,new pe(i,o,l,t.opacity)}function Ol(t,e,n,r){return arguments.length===1?Il(t):new pe(t,e,n,r??1)}function pe(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Pn(pe,Ol,cr(qe,{brighter(t){return t=t==null?vn:Math.pow(vn,t),new pe(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Ze:Math.pow(Ze,t),new pe(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,s=2*n-r;return new qt(xa(t>=240?t-240:t+120,s,r),xa(t,s,r),xa(t<120?t+240:t-120,s,r),this.opacity)},clamp(){return new pe(ci(this.h),br(this.s),br(this.l),Dr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=Dr(this.opacity);return`${t===1?"hsl(":"hsla("}${ci(this.h)}, ${br(this.s)*100}%, ${br(this.l)*100}%${t===1?")":`, ${t})`}`}}));function ci(t){return t=(t||0)%360,t<0?t+360:t}function br(t){return Math.max(0,Math.min(1,t||0))}function xa(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const Fl=Math.PI/180,Ul=180/Math.PI,Ir=18,ql=.96422,Hl=1,Wl=.82521,jl=4/29,mn=6/29,Gl=3*mn*mn,Cm=mn*mn*mn;function Vl(t){if(t instanceof Se)return new Se(t.l,t.a,t.b,t.opacity);if(t instanceof xe)return Yl(t);t instanceof qt||(t=Qo(t));var e=_a(t.r),n=_a(t.g),r=_a(t.b),s=Ca((.2225045*e+.7168786*n+.0606169*r)/Hl),a,i;return e===n&&n===r?a=i=s:(a=Ca((.4360747*e+.3850649*n+.1430804*r)/ql),i=Ca((.0139322*e+.0971045*n+.7141733*r)/Wl)),new Se(116*s-16,500*(a-s),200*(s-i),t.opacity)}function zl(t,e,n,r){return arguments.length===1?Vl(t):new Se(t,e,n,r??1)}function Se(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}Pn(Se,zl,cr(qe,{brighter(t){return new Se(this.l+Ir*(t??1),this.a,this.b,this.opacity)},darker(t){return new Se(this.l-Ir*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=ql*Ma(e),t=Hl*Ma(t),n=Wl*Ma(n),new qt(Ea(3.1338561*e-1.6168667*t-.4906146*n),Ea(-.9787684*e+1.9161415*t+.033454*n),Ea(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function Ca(t){return t>Cm?Math.pow(t,1/3):t/Gl+jl}function Ma(t){return t>mn?t*t*t:Gl*(t-jl)}function Ea(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function _a(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Mm(t){if(t instanceof xe)return new xe(t.h,t.c,t.l,t.opacity);if(t instanceof Se||(t=Vl(t)),t.a===0&&t.b===0)return new xe(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*Ul;return new xe(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Kl(t,e,n,r){return arguments.length===1?Mm(t):new xe(t,e,n,r??1)}function xe(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function Yl(t){if(isNaN(t.h))return new Se(t.l,0,0,t.opacity);var e=t.h*Fl;return new Se(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}Pn(xe,Kl,cr(qe,{brighter(t){return new xe(this.h,this.c,this.l+Ir*(t??1),this.opacity)},darker(t){return new xe(this.h,this.c,this.l-Ir*(t??1),this.opacity)},rgb(){return Yl(this).rgb()}}));var Xl=-.14861,Zo=1.78277,ts=-.29227,oa=-.90649,Xn=1.97294,di=Xn*oa,ui=Xn*Zo,pi=Zo*ts-oa*Xl;function Em(t){if(t instanceof Ye)return new Ye(t.h,t.s,t.l,t.opacity);t instanceof qt||(t=Qo(t));var e=t.r/255,n=t.g/255,r=t.b/255,s=(pi*r+di*e-ui*n)/(pi+di-ui),a=r-s,i=(Xn*(n-s)-ts*a)/oa,o=Math.sqrt(i*i+a*a)/(Xn*s*(1-s)),l=o?Math.atan2(i,a)*Ul-120:NaN;return new Ye(l<0?l+360:l,o,s,t.opacity)}function Or(t,e,n,r){return arguments.length===1?Em(t):new Ye(t,e,n,r??1)}function Ye(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Pn(Ye,Or,cr(qe,{brighter(t){return t=t==null?vn:Math.pow(vn,t),new Ye(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?Ze:Math.pow(Ze,t),new Ye(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*Fl,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),s=Math.sin(t);return new qt(255*(e+n*(Xl*r+Zo*s)),255*(e+n*(ts*r+oa*s)),255*(e+n*(Xn*r)),this.opacity)}}));var sa=t=>()=>t;function Jl(t,e){return function(n){return t+n*e}}function _m(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Tm(t,e){var n=e-t;return n?Jl(t,n>180||n<-180?n-360*Math.round(n/360):n):sa(isNaN(t)?e:t)}function Rm(t){return(t=+t)==1?fn:function(e,n){return n-e?_m(e,n,t):sa(isNaN(e)?n:e)}}function fn(t,e){var n=e-t;return n?Jl(t,n):sa(isNaN(t)?e:t)}var Jn=(function t(e){var n=Rm(e);function r(s,a){var i=n((s=Br(s)).r,(a=Br(a)).r),o=n(s.g,a.g),l=n(s.b,a.b),c=fn(s.opacity,a.opacity);return function(u){return s.r=i(u),s.g=o(u),s.b=l(u),s.opacity=c(u),s+""}}return r.gamma=t,r})(1);function Ql(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),s;return function(a){for(s=0;s<n;++s)r[s]=t[s]*(1-a)+e[s]*a;return r}}function Lm(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Nm(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,s=new Array(r),a=new Array(n),i;for(i=0;i<r;++i)s[i]=ia(t[i],e[i]);for(;i<n;++i)a[i]=e[i];return function(o){for(i=0;i<r;++i)a[i]=s[i](o);return a}}function Zl(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function oe(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function tc(t,e){var n={},r={},s;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(s in e)s in t?n[s]=ia(t[s],e[s]):r[s]=e[s];return function(a){for(s in n)r[s]=n[s](a);return r}}var oo=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ta=new RegExp(oo.source,"g");function Bm(t){return function(){return t}}function Dm(t){return function(e){return t(e)+""}}function es(t,e){var n=oo.lastIndex=Ta.lastIndex=0,r,s,a,i=-1,o=[],l=[];for(t=t+"",e=e+"";(r=oo.exec(t))&&(s=Ta.exec(e));)(a=s.index)>n&&(a=e.slice(n,a),o[i]?o[i]+=a:o[++i]=a),(r=r[0])===(s=s[0])?o[i]?o[i]+=s:o[++i]=s:(o[++i]=null,l.push({i,x:oe(r,s)})),n=Ta.lastIndex;return n<e.length&&(a=e.slice(n),o[i]?o[i]+=a:o[++i]=a),o.length<2?l[0]?Dm(l[0].x):Bm(e):(e=l.length,function(c){for(var u=0,p;u<e;++u)o[(p=l[u]).i]=p.x(c);return o.join("")})}function ia(t,e){var n=typeof e,r;return e==null||n==="boolean"?sa(e):(n==="number"?oe:n==="string"?(r=Ue(e))?(e=r,Jn):es:e instanceof Ue?Jn:e instanceof Date?Zl:Lm(e)?Ql:Array.isArray(e)?Nm:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?tc:oe)(t,e)}function ec(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var hi=180/Math.PI,so={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function nc(t,e,n,r,s,a){var i,o,l;return(i=Math.sqrt(t*t+e*e))&&(t/=i,e/=i),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,i=-i),{translateX:s,translateY:a,rotate:Math.atan2(e,t)*hi,skewX:Math.atan(l)*hi,scaleX:i,scaleY:o}}var yr;function Im(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?so:nc(e.a,e.b,e.c,e.d,e.e,e.f)}function Om(t){return t==null||(yr||(yr=document.createElementNS("http://www.w3.org/2000/svg","g")),yr.setAttribute("transform",t),!(t=yr.transform.baseVal.consolidate()))?so:(t=t.matrix,nc(t.a,t.b,t.c,t.d,t.e,t.f))}function rc(t,e,n,r){function s(c){return c.length?c.pop()+" ":""}function a(c,u,p,d,h,f){if(c!==p||u!==d){var v=h.push("translate(",null,e,null,n);f.push({i:v-4,x:oe(c,p)},{i:v-2,x:oe(u,d)})}else(p||d)&&h.push("translate("+p+e+d+n)}function i(c,u,p,d){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),d.push({i:p.push(s(p)+"rotate(",null,r)-2,x:oe(c,u)})):u&&p.push(s(p)+"rotate("+u+r)}function o(c,u,p,d){c!==u?d.push({i:p.push(s(p)+"skewX(",null,r)-2,x:oe(c,u)}):u&&p.push(s(p)+"skewX("+u+r)}function l(c,u,p,d,h,f){if(c!==p||u!==d){var v=h.push(s(h)+"scale(",null,",",null,")");f.push({i:v-4,x:oe(c,p)},{i:v-2,x:oe(u,d)})}else(p!==1||d!==1)&&h.push(s(h)+"scale("+p+","+d+")")}return function(c,u){var p=[],d=[];return c=t(c),u=t(u),a(c.translateX,c.translateY,u.translateX,u.translateY,p,d),i(c.rotate,u.rotate,p,d),o(c.skewX,u.skewX,p,d),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,p,d),c=u=null,function(h){for(var f=-1,v=d.length,g;++f<v;)p[(g=d[f]).i]=g.x(h);return p.join("")}}}var ac=rc(Im,"px, ","px)","deg)"),oc=rc(Om,", ",")",")"),Fm=1e-12;function mi(t){return((t=Math.exp(t))+1/t)/2}function Um(t){return((t=Math.exp(t))-1/t)/2}function qm(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function s(a,i){var o=a[0],l=a[1],c=a[2],u=i[0],p=i[1],d=i[2],h=u-o,f=p-l,v=h*h+f*f,g,S;if(v<Fm)S=Math.log(d/c)/e,g=function(q){return[o+q*h,l+q*f,c*Math.exp(e*q*S)]};else{var w=Math.sqrt(v),k=(d*d-c*c+r*v)/(2*c*n*w),$=(d*d-c*c-r*v)/(2*d*n*w),A=Math.log(Math.sqrt(k*k+1)-k),_=Math.log(Math.sqrt($*$+1)-$);S=(_-A)/e,g=function(q){var C=q*S,T=mi(A),D=c/(n*w)*(T*qm(e*C+A)-Um(A));return[o+D*h,l+D*f,c*T/mi(e*C+A)]}}return g.duration=Math.abs(S)*1e3*e/Math.SQRT2,g}return s.rho=function(a){var i=Math.max(.001,+a),o=i*i,l=o*o;return t(i,o,l)},s})(Math.SQRT2,2,4);function sc(t){return(function e(n){n=+n;function r(s,a){var i=t((s=Or(s)).h,(a=Or(a)).h),o=fn(s.s,a.s),l=fn(s.l,a.l),c=fn(s.opacity,a.opacity);return function(u){return s.h=i(u),s.s=o(u),s.l=l(Math.pow(u,n)),s.opacity=c(u),s+""}}return r.gamma=e,r})(1)}sc(Tm);sc(fn);var Sn=0,Ln=0,Rn=0,ic=1e3,Fr,Nn,Ur=0,tn=0,la=0,Qn=typeof performance=="object"&&performance.now?performance:Date,lc=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function ca(){return tn||(lc(Hm),tn=Qn.now()+la)}function Hm(){tn=0}function qr(){this._call=this._time=this._next=null}qr.prototype=ns.prototype={constructor:qr,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?ca():+n)+(e==null?0:+e),!this._next&&Nn!==this&&(Nn?Nn._next=this:Fr=this,Nn=this),this._call=t,this._time=n,io()},stop:function(){this._call&&(this._call=null,this._time=1/0,io())}};function ns(t,e,n){var r=new qr;return r.restart(t,e,n),r}function cc(){ca(),++Sn;for(var t=Fr,e;t;)(e=tn-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Sn}function fi(){tn=(Ur=Qn.now())+la,Sn=Ln=0;try{cc()}finally{Sn=0,jm(),tn=0}}function Wm(){var t=Qn.now(),e=t-Ur;e>ic&&(la-=e,Ur=t)}function jm(){for(var t,e=Fr,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:Fr=n);Nn=t,io(r)}function io(t){if(!Sn){Ln&&(Ln=clearTimeout(Ln));var e=t-tn;e>24?(t<1/0&&(Ln=setTimeout(fi,Math.ceil(t-Qn.now()-la)+1)),Rn&&(Rn=clearInterval(Rn))):(Rn||(Ur=Qn.now(),Rn=setInterval(Wm,ic)),Sn=1,lc(fi))}}function lo(t,e,n){var r=new qr;return e=e==null?0:+e,r.restart(s=>{r.stop(),t(s+e)},e,n),r}function co(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var rs=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(rs);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(rs);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(rs);function Hr(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var as=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(as);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(as);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(as);var wn=2*Math.PI,os=1,ss=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=wn);function s(a){return e*Hr(- --a)*Math.sin((r-a)/n)}return s.amplitude=function(a){return t(a,n*wn)},s.period=function(a){return t(e,a)},s})(os,ss);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=wn);function s(a){return 1-e*Hr(a=+a)*Math.sin((a+r)/n)}return s.amplitude=function(a){return t(a,n*wn)},s.period=function(a){return t(e,a)},s})(os,ss);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=wn);function s(a){return((a=a*2-1)<0?e*Hr(-a)*Math.sin((r-a)/n):2-e*Hr(a)*Math.sin((r+a)/n))/2}return s.amplitude=function(a){return t(a,n*wn)},s.period=function(a){return t(e,a)},s})(os,ss);var Gm=Vo("start","end","cancel","interrupt"),Vm=[],dc=0,gi=1,uo=2,$r=3,bi=4,po=5,Ar=6;function da(t,e,n,r,s,a){var i=t.__transition;if(!i)t.__transition={};else if(n in i)return;zm(t,n,{name:e,index:r,group:s,on:Gm,tween:Vm,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:dc})}function is(t,e){var n=fe(t,e);if(n.state>dc)throw new Error("too late; already scheduled");return n}function we(t,e){var n=fe(t,e);if(n.state>$r)throw new Error("too late; already running");return n}function fe(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function zm(t,e,n){var r=t.__transition,s;r[e]=n,n.timer=ns(a,0,n.time);function a(c){n.state=gi,n.timer.restart(i,n.delay,n.time),n.delay<=c&&i(c-n.delay)}function i(c){var u,p,d,h;if(n.state!==gi)return l();for(u in r)if(h=r[u],h.name===n.name){if(h.state===$r)return lo(i);h.state===bi?(h.state=Ar,h.timer.stop(),h.on.call("interrupt",t,t.__data__,h.index,h.group),delete r[u]):+u<e&&(h.state=Ar,h.timer.stop(),h.on.call("cancel",t,t.__data__,h.index,h.group),delete r[u])}if(lo(function(){n.state===$r&&(n.state=bi,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=uo,n.on.call("start",t,t.__data__,n.index,n.group),n.state===uo){for(n.state=$r,s=new Array(d=n.tween.length),u=0,p=-1;u<d;++u)(h=n.tween[u].value.call(t,t.__data__,n.index,n.group))&&(s[++p]=h);s.length=p+1}}function o(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=po,1),p=-1,d=s.length;++p<d;)s[p].call(t,u);n.state===po&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Ar,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function uc(t,e){var n=t.__transition,r,s,a=!0,i;if(n){e=e==null?null:e+"";for(i in n){if((r=n[i]).name!==e){a=!1;continue}s=r.state>uo&&r.state<po,r.state=Ar,r.timer.stop(),r.on.call(s?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[i]}a&&delete t.__transition}}function Km(t){return this.each(function(){uc(this,t)})}function Ym(t,e){var n,r;return function(){var s=we(this,t),a=s.tween;if(a!==n){r=n=a;for(var i=0,o=r.length;i<o;++i)if(r[i].name===e){r=r.slice(),r.splice(i,1);break}}s.tween=r}}function Xm(t,e,n){var r,s;if(typeof n!="function")throw new Error;return function(){var a=we(this,t),i=a.tween;if(i!==r){s=(r=i).slice();for(var o={name:e,value:n},l=0,c=s.length;l<c;++l)if(s[l].name===e){s[l]=o;break}l===c&&s.push(o)}a.tween=s}}function Jm(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=fe(this.node(),n).tween,s=0,a=r.length,i;s<a;++s)if((i=r[s]).name===t)return i.value;return null}return this.each((e==null?Ym:Xm)(n,t,e))}function ls(t,e,n){var r=t._id;return t.each(function(){var s=we(this,r);(s.value||(s.value={}))[e]=n.apply(this,arguments)}),function(s){return fe(s,r).value[e]}}function pc(t,e){var n;return(typeof e=="number"?oe:e instanceof Ue?Jn:(n=Ue(e))?(e=n,Jn):es)(t,e)}function Qm(t){return function(){this.removeAttribute(t)}}function Zm(t){return function(){this.removeAttributeNS(t.space,t.local)}}function tf(t,e,n){var r,s=n+"",a;return function(){var i=this.getAttribute(t);return i===s?null:i===r?a:a=e(r=i,n)}}function ef(t,e,n){var r,s=n+"",a;return function(){var i=this.getAttributeNS(t.space,t.local);return i===s?null:i===r?a:a=e(r=i,n)}}function nf(t,e,n){var r,s,a;return function(){var i,o=n(this),l;return o==null?void this.removeAttribute(t):(i=this.getAttribute(t),l=o+"",i===l?null:i===r&&l===s?a:(s=l,a=e(r=i,o)))}}function rf(t,e,n){var r,s,a;return function(){var i,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(i=this.getAttributeNS(t.space,t.local),l=o+"",i===l?null:i===r&&l===s?a:(s=l,a=e(r=i,o)))}}function af(t,e){var n=lr(t),r=n==="transform"?oc:pc;return this.attrTween(t,typeof e=="function"?(n.local?rf:nf)(n,r,ls(this,"attr."+t,e)):e==null?(n.local?Zm:Qm)(n):(n.local?ef:tf)(n,r,e))}function of(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function sf(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function lf(t,e){var n,r;function s(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&sf(t,a)),n}return s._value=e,s}function cf(t,e){var n,r;function s(){var a=e.apply(this,arguments);return a!==r&&(n=(r=a)&&of(t,a)),n}return s._value=e,s}function df(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=lr(t);return this.tween(n,(r.local?lf:cf)(r,e))}function uf(t,e){return function(){is(this,t).delay=+e.apply(this,arguments)}}function pf(t,e){return e=+e,function(){is(this,t).delay=e}}function hf(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?uf:pf)(e,t)):fe(this.node(),e).delay}function mf(t,e){return function(){we(this,t).duration=+e.apply(this,arguments)}}function ff(t,e){return e=+e,function(){we(this,t).duration=e}}function gf(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?mf:ff)(e,t)):fe(this.node(),e).duration}function bf(t,e){if(typeof e!="function")throw new Error;return function(){we(this,t).ease=e}}function yf(t){var e=this._id;return arguments.length?this.each(bf(e,t)):fe(this.node(),e).ease}function vf(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;we(this,t).ease=n}}function Sf(t){if(typeof t!="function")throw new Error;return this.each(vf(this._id,t))}function wf(t){typeof t!="function"&&(t=Yo(t));for(var e=this._groups,n=e.length,r=new Array(n),s=0;s<n;++s)for(var a=e[s],i=a.length,o=r[s]=[],l,c=0;c<i;++c)(l=a[c])&&t.call(l,l.__data__,c,a)&&o.push(l);return new Ee(r,this._parents,this._name,this._id)}function kf(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,s=n.length,a=Math.min(r,s),i=new Array(r),o=0;o<a;++o)for(var l=e[o],c=n[o],u=l.length,p=i[o]=new Array(u),d,h=0;h<u;++h)(d=l[h]||c[h])&&(p[h]=d);for(;o<r;++o)i[o]=e[o];return new Ee(i,this._parents,this._name,this._id)}function $f(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function Af(t,e,n){var r,s,a=$f(e)?is:we;return function(){var i=a(this,t),o=i.on;o!==r&&(s=(r=o).copy()).on(e,n),i.on=s}}function Pf(t,e){var n=this._id;return arguments.length<2?fe(this.node(),n).on.on(t):this.each(Af(n,t,e))}function xf(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function Cf(){return this.on("end.remove",xf(this._id))}function Mf(t){var e=this._name,n=this._id;typeof t!="function"&&(t=aa(t));for(var r=this._groups,s=r.length,a=new Array(s),i=0;i<s;++i)for(var o=r[i],l=o.length,c=a[i]=new Array(l),u,p,d=0;d<l;++d)(u=o[d])&&(p=t.call(u,u.__data__,d,o))&&("__data__"in u&&(p.__data__=u.__data__),c[d]=p,da(c[d],e,n,d,c,fe(u,n)));return new Ee(a,this._parents,e,n)}function Ef(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Ko(t));for(var r=this._groups,s=r.length,a=[],i=[],o=0;o<s;++o)for(var l=r[o],c=l.length,u,p=0;p<c;++p)if(u=l[p]){for(var d=t.call(u,u.__data__,p,l),h,f=fe(u,n),v=0,g=d.length;v<g;++v)(h=d[v])&&da(h,e,n,v,d,f);a.push(d),i.push(u)}return new Ee(a,i,e,n)}var _f=An.prototype.constructor;function Tf(){return new _f(this._groups,this._parents)}function Rf(t,e){var n,r,s;return function(){var a=Qe(this,t),i=(this.style.removeProperty(t),Qe(this,t));return a===i?null:a===n&&i===r?s:s=e(n=a,r=i)}}function hc(t){return function(){this.style.removeProperty(t)}}function Lf(t,e,n){var r,s=n+"",a;return function(){var i=Qe(this,t);return i===s?null:i===r?a:a=e(r=i,n)}}function Nf(t,e,n){var r,s,a;return function(){var i=Qe(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),Qe(this,t))),i===l?null:i===r&&l===s?a:(s=l,a=e(r=i,o))}}function Bf(t,e){var n,r,s,a="style."+e,i="end."+a,o;return function(){var l=we(this,t),c=l.on,u=l.value[a]==null?o||(o=hc(e)):void 0;(c!==n||s!==u)&&(r=(n=c).copy()).on(i,s=u),l.on=r}}function Df(t,e,n){var r=(t+="")=="transform"?ac:pc;return e==null?this.styleTween(t,Rf(t,r)).on("end.style."+t,hc(t)):typeof e=="function"?this.styleTween(t,Nf(t,r,ls(this,"style."+t,e))).each(Bf(this._id,t)):this.styleTween(t,Lf(t,r,e),n).on("end.style."+t,null)}function If(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function Of(t,e,n){var r,s;function a(){var i=e.apply(this,arguments);return i!==s&&(r=(s=i)&&If(t,i,n)),r}return a._value=e,a}function Ff(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,Of(t,e,n??""))}function Uf(t){return function(){this.textContent=t}}function qf(t){return function(){var e=t(this);this.textContent=e??""}}function Hf(t){return this.tween("text",typeof t=="function"?qf(ls(this,"text",t)):Uf(t==null?"":t+""))}function Wf(t){return function(e){this.textContent=t.call(this,e)}}function jf(t){var e,n;function r(){var s=t.apply(this,arguments);return s!==n&&(e=(n=s)&&Wf(s)),e}return r._value=t,r}function Gf(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,jf(t))}function Vf(){for(var t=this._name,e=this._id,n=mc(),r=this._groups,s=r.length,a=0;a<s;++a)for(var i=r[a],o=i.length,l,c=0;c<o;++c)if(l=i[c]){var u=fe(l,e);da(l,t,n,c,i,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new Ee(r,this._parents,t,n)}function zf(){var t,e,n=this,r=n._id,s=n.size();return new Promise(function(a,i){var o={value:i},l={value:function(){--s===0&&a()}};n.each(function(){var c=we(this,r),u=c.on;u!==t&&(e=(t=u).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),s===0&&a()})}var Kf=0;function Ee(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function mc(){return++Kf}var Ae=An.prototype;Ee.prototype={constructor:Ee,select:Mf,selectAll:Ef,selectChild:Ae.selectChild,selectChildren:Ae.selectChildren,filter:wf,merge:kf,selection:Tf,transition:Vf,call:Ae.call,nodes:Ae.nodes,node:Ae.node,size:Ae.size,empty:Ae.empty,each:Ae.each,on:Pf,attr:af,attrTween:df,style:Df,styleTween:Ff,text:Hf,textTween:Gf,remove:Cf,tween:Jm,delay:hf,duration:gf,ease:yf,easeVarying:Sf,end:zf,[Symbol.iterator]:Ae[Symbol.iterator]};var Yf={time:null,delay:0,duration:250,ease:co};function Xf(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function Jf(t){var e,n;t instanceof Ee?(e=t._id,t=t._name):(e=mc(),(n=Yf).time=ca(),t=t==null?null:t+"");for(var r=this._groups,s=r.length,a=0;a<s;++a)for(var i=r[a],o=i.length,l,c=0;c<o;++c)(l=i[c])&&da(l,t,e,c,i,n||Xf(l,e));return new Ee(r,this._parents,t,e)}An.prototype.interrupt=Km;An.prototype.transition=Jf;const Bn=Math.PI,ho=2*Bn,je=1e-6,Qf=ho-je;function fc(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function Zf(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return fc;const n=10**e;return function(r){this._+=r[0];for(let s=1,a=r.length;s<a;++s)this._+=Math.round(arguments[s]*n)/n+r[s]}}function gc(t,e,n,r){return t===n&&e===r}function t0(t){const e=Math.floor(t);if(!(e<=15))return gc;const n=10**e,r=function(s){return Math.round(s*n)};return function(s,a,i,o){return r(s)===r(i)&&r(a)===r(o)}}class bc{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?fc:Zf(e),this._equal=e==null?gc:t0(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,s){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+s}`}bezierCurveTo(e,n,r,s,a,i){this._append`C${+e},${+n},${+r},${+s},${this._x1=+a},${this._y1=+i}`}arcTo(e,n,r,s,a){if(e=+e,n=+n,r=+r,s=+s,a=+a,a<0)throw new Error(`negative radius: ${a}`);let i=this._x1,o=this._y1,l=r-e,c=s-n,u=i-e,p=o-n,d=u*u+p*p;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(d>je)if(!(Math.abs(p*l-c*u)>je)||!a)this._append`L${this._x1=e},${this._y1=n}`;else{let h=r-i,f=s-o,v=l*l+c*c,g=h*h+f*f,S=Math.sqrt(v),w=Math.sqrt(d),k=a*Math.tan((Bn-Math.acos((v+d-g)/(2*S*w)))/2),$=k/w,A=k/S;Math.abs($-1)>je&&this._append`L${e+$*u},${n+$*p}`,this._append`A${a},${a},0,0,${+(p*h>u*f)},${this._x1=e+A*l},${this._y1=n+A*c}`}}arc(e,n,r,s,a,i){if(e=+e,n=+n,r=+r,i=!!i,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(s),l=r*Math.sin(s),c=e+o,u=n+l,p=1^i,d=i?s-a:a-s;if(this._x1===null?this._append`M${c},${u}`:(Math.abs(this._x1-c)>je||Math.abs(this._y1-u)>je)&&this._append`L${c},${u}`,!!r){if(d<0&&(d=d%ho+ho),d>Qf)this._append`A${r},${r},0,1,${p},${e-o},${n-l}A${r},${r},0,1,${p},${this._x1=c},${this._y1=u}`;else if(d>je){const h=e+r*Math.cos(a),f=n+r*Math.sin(a);if(d>=Bn&&this._equal(c,u,h,f)){d/=2;let v=s+d;this._append`A${r},${r},0,${+(d>=Bn)},${p},${e+r*Math.cos(v)},${n+r*Math.sin(v)}`}this._append`A${r},${r},0,${+(d>=Bn)},${p},${this._x1=h},${this._y1=f}`}}}rect(e,n,r,s){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+s}h${-r}Z`}toString(){return this._}}function e0(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Wr(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function kn(t){return t=Wr(Math.abs(t)),t?t[1]:NaN}function n0(t,e){return function(n,r){for(var s=n.length,a=[],i=0,o=t[0],l=0;s>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),a.push(n.substring(s-=o,s+o)),!((l+=o+1)>r));)o=t[i=(i+1)%t.length];return a.reverse().join(e)}}function r0(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var a0=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Zn(t){if(!(e=a0.exec(t)))throw new Error("invalid format: "+t);var e;return new ua({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}Zn.prototype=ua.prototype;function ua(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}ua.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function o0(t){t:for(var e=t.length,n=1,r=-1,s;n<e;++n)switch(t[n]){case".":r=s=n;break;case"0":r===0&&(r=n),s=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(s+1):t}var jr;function s0(t,e){var n=Wr(t,e);if(!n)return jr=void 0,t.toPrecision(e);var r=n[0],s=n[1],a=s-(jr=Math.max(-8,Math.min(8,Math.floor(s/3)))*3)+1,i=r.length;return a===i?r:a>i?r+new Array(a-i+1).join("0"):a>0?r.slice(0,a)+"."+r.slice(a):"0."+new Array(1-a).join("0")+Wr(t,Math.max(0,e+a-1))[0]}function yi(t,e){var n=Wr(t,e);if(!n)return t+"";var r=n[0],s=n[1];return s<0?"0."+new Array(-s).join("0")+r:r.length>s+1?r.slice(0,s+1)+"."+r.slice(s+1):r+new Array(s-r.length+2).join("0")}var vi={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:e0,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>yi(t*100,e),r:yi,s:s0,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function Si(t){return t}var wi=Array.prototype.map,ki=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function yc(t){var e=t.grouping===void 0||t.thousands===void 0?Si:n0(wi.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",s=t.decimal===void 0?".":t.decimal+"",a=t.numerals===void 0?Si:r0(wi.call(t.numerals,String)),i=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(p,d){p=Zn(p);var h=p.fill,f=p.align,v=p.sign,g=p.symbol,S=p.zero,w=p.width,k=p.comma,$=p.precision,A=p.trim,_=p.type;_==="n"?(k=!0,_="g"):vi[_]||($===void 0&&($=12),A=!0,_="g"),(S||h==="0"&&f==="=")&&(S=!0,h="0",f="=");var q=(d&&d.prefix!==void 0?d.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(_)?"0"+_.toLowerCase():""),C=(g==="$"?r:/[%p]/.test(_)?i:"")+(d&&d.suffix!==void 0?d.suffix:""),T=vi[_],D=/[defgprs%]/.test(_);$=$===void 0?6:/[gprs]/.test(_)?Math.max(1,Math.min(21,$)):Math.max(0,Math.min(20,$));function z(M){var I=q,Q=C,L,F,j;if(_==="c")Q=T(M)+Q,M="";else{M=+M;var ot=M<0||1/M<0;if(M=isNaN(M)?l:T(Math.abs(M),$),A&&(M=o0(M)),ot&&+M==0&&v!=="+"&&(ot=!1),I=(ot?v==="("?v:o:v==="-"||v==="("?"":v)+I,Q=(_==="s"&&!isNaN(M)&&jr!==void 0?ki[8+jr/3]:"")+Q+(ot&&v==="("?")":""),D){for(L=-1,F=M.length;++L<F;)if(j=M.charCodeAt(L),48>j||j>57){Q=(j===46?s+M.slice(L+1):M.slice(L))+Q,M=M.slice(0,L);break}}}k&&!S&&(M=e(M,1/0));var x=I.length+M.length+Q.length,y=x<w?new Array(w-x+1).join(h):"";switch(k&&S&&(M=e(y+M,y.length?w-Q.length:1/0),y=""),f){case"<":M=I+M+Q+y;break;case"=":M=I+y+M+Q;break;case"^":M=y.slice(0,x=y.length>>1)+I+M+Q+y.slice(x);break;default:M=y+I+M+Q;break}return a(M)}return z.toString=function(){return p+""},z}function u(p,d){var h=Math.max(-8,Math.min(8,Math.floor(kn(d)/3)))*3,f=Math.pow(10,-h),v=c((p=Zn(p),p.type="f",p),{suffix:ki[8+h/3]});return function(g){return v(f*g)}}return{format:c,formatPrefix:u}}var vr,cs,ds;vc({thousands:",",grouping:[3],currency:["$",""]});function vc(t){return vr=yc(t),cs=vr.format,ds=vr.formatPrefix,vr}function Sc(t){return Math.max(0,-kn(Math.abs(t)))}function wc(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(kn(e)/3)))*3-kn(Math.abs(t)))}function kc(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,kn(e)-kn(t))+1}function us(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const mo=Symbol("implicit");function ps(){var t=new no,e=[],n=[],r=mo;function s(a){let i=t.get(a);if(i===void 0){if(r!==mo)return r;t.set(a,i=e.push(a)-1)}return n[i%n.length]}return s.domain=function(a){if(!arguments.length)return e.slice();e=[],t=new no;for(const i of a)t.has(i)||t.set(i,e.push(i)-1);return s},s.range=function(a){return arguments.length?(n=Array.from(a),s):n.slice()},s.unknown=function(a){return arguments.length?(r=a,s):r},s.copy=function(){return ps(e,n).unknown(r)},us.apply(s,arguments),s}function hs(){var t=ps().unknown(void 0),e=t.domain,n=t.range,r=0,s=1,a,i,o=!1,l=0,c=0,u=.5;delete t.unknown;function p(){var d=e().length,h=s<r,f=h?s:r,v=h?r:s;a=(v-f)/Math.max(1,d-l+c*2),o&&(a=Math.floor(a)),f+=(v-f-a*(d-l))*u,i=a*(1-l),o&&(f=Math.round(f),i=Math.round(i));var g=xl(d).map(function(S){return f+a*S});return n(h?g.reverse():g)}return t.domain=function(d){return arguments.length?(e(d),p()):e()},t.range=function(d){return arguments.length?([r,s]=d,r=+r,s=+s,p()):[r,s]},t.rangeRound=function(d){return[r,s]=d,r=+r,s=+s,o=!0,p()},t.bandwidth=function(){return i},t.step=function(){return a},t.round=function(d){return arguments.length?(o=!!d,p()):o},t.padding=function(d){return arguments.length?(l=Math.min(1,c=+d),p()):l},t.paddingInner=function(d){return arguments.length?(l=Math.min(1,d),p()):l},t.paddingOuter=function(d){return arguments.length?(c=+d,p()):c},t.align=function(d){return arguments.length?(u=Math.max(0,Math.min(1,d)),p()):u},t.copy=function(){return hs(e(),[r,s]).round(o).paddingInner(l).paddingOuter(c).align(u)},us.apply(p(),arguments)}function $c(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return $c(e())},t}function fo(){return $c(hs.apply(null,arguments).paddingInner(1))}function i0(t){return function(){return t}}function l0(t){return+t}var $i=[0,1];function cn(t){return t}function go(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:i0(isNaN(e)?NaN:.5)}function c0(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function d0(t,e,n){var r=t[0],s=t[1],a=e[0],i=e[1];return s<r?(r=go(s,r),a=n(i,a)):(r=go(r,s),a=n(a,i)),function(o){return a(r(o))}}function u0(t,e,n){var r=Math.min(t.length,e.length)-1,s=new Array(r),a=new Array(r),i=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++i<r;)s[i]=go(t[i],t[i+1]),a[i]=n(e[i],e[i+1]);return function(o){var l=eo(t,o,1,r)-1;return a[l](s[l](o))}}function p0(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function h0(){var t=$i,e=$i,n=ia,r,s,a,i=cn,o,l,c;function u(){var d=Math.min(t.length,e.length);return i!==cn&&(i=c0(t[0],t[d-1])),o=d>2?u0:d0,l=c=null,p}function p(d){return d==null||isNaN(d=+d)?a:(l||(l=o(t.map(r),e,n)))(r(i(d)))}return p.invert=function(d){return i(s((c||(c=o(e,t.map(r),oe)))(d)))},p.domain=function(d){return arguments.length?(t=Array.from(d,l0),u()):t.slice()},p.range=function(d){return arguments.length?(e=Array.from(d),u()):e.slice()},p.rangeRound=function(d){return e=Array.from(d),n=ec,u()},p.clamp=function(d){return arguments.length?(i=d?!0:cn,u()):i!==cn},p.interpolate=function(d){return arguments.length?(n=d,u()):n},p.unknown=function(d){return arguments.length?(a=d,p):a},function(d,h){return r=d,s=h,u()}}function m0(){return h0()(cn,cn)}function Ac(t,e,n,r){var s=Pl(t,e,n),a;switch(r=Zn(r??",f"),r.type){case"s":{var i=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(a=wc(s,i))&&(r.precision=a),ds(r,i)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(a=kc(s,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=a-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(a=Sc(s))&&(r.precision=a-(r.type==="%")*2);break}}return cs(r)}function f0(t){var e=t.domain;return t.ticks=function(n){var r=e();return Al(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var s=e();return Ac(s[0],s[s.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),s=0,a=r.length-1,i=r[s],o=r[a],l,c,u=10;for(o<i&&(c=i,i=o,o=c,c=s,s=a,a=c);u-- >0;){if(c=Lr(i,o,n),c===l)return r[s]=i,r[a]=o,e(r);if(c>0)i=Math.floor(i/c)*c,o=Math.ceil(o/c)*c;else if(c<0)i=Math.ceil(i*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function ms(){var t=m0();return t.copy=function(){return p0(t,ms())},us.apply(t,arguments),f0(t)}function Ut(t){return function(){return t}}const Ai=1e-12;function Pc(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new bc(e)}function xc(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Cc(t){this._context=t}Cc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function fs(t){return new Cc(t)}function Mc(t){return t[0]}function Ec(t){return t[1]}function gs(t,e){var n=Ut(!0),r=null,s=fs,a=null,i=Pc(o);t=typeof t=="function"?t:t===void 0?Mc:Ut(t),e=typeof e=="function"?e:e===void 0?Ec:Ut(e);function o(l){var c,u=(l=xc(l)).length,p,d=!1,h;for(r==null&&(a=s(h=i())),c=0;c<=u;++c)!(c<u&&n(p=l[c],c,l))===d&&((d=!d)?a.lineStart():a.lineEnd()),d&&a.point(+t(p,c,l),+e(p,c,l));if(h)return a=null,h+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:Ut(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:Ut(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Ut(!!l),o):n},o.curve=function(l){return arguments.length?(s=l,r!=null&&(a=s(r)),o):s},o.context=function(l){return arguments.length?(l==null?r=a=null:a=s(r=l),o):r},o}function _c(t,e,n){var r=null,s=Ut(!0),a=null,i=fs,o=null,l=Pc(c);t=typeof t=="function"?t:t===void 0?Mc:Ut(+t),e=typeof e=="function"?e:Ut(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?Ec:Ut(+n);function c(p){var d,h,f,v=(p=xc(p)).length,g,S=!1,w,k=new Array(v),$=new Array(v);for(a==null&&(o=i(w=l())),d=0;d<=v;++d){if(!(d<v&&s(g=p[d],d,p))===S)if(S=!S)h=d,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),f=d-1;f>=h;--f)o.point(k[f],$[f]);o.lineEnd(),o.areaEnd()}S&&(k[d]=+t(g,d,p),$[d]=+e(g,d,p),o.point(r?+r(g,d,p):k[d],n?+n(g,d,p):$[d]))}if(w)return o=null,w+""||null}function u(){return gs().defined(s).curve(i).context(a)}return c.x=function(p){return arguments.length?(t=typeof p=="function"?p:Ut(+p),r=null,c):t},c.x0=function(p){return arguments.length?(t=typeof p=="function"?p:Ut(+p),c):t},c.x1=function(p){return arguments.length?(r=p==null?null:typeof p=="function"?p:Ut(+p),c):r},c.y=function(p){return arguments.length?(e=typeof p=="function"?p:Ut(+p),n=null,c):e},c.y0=function(p){return arguments.length?(e=typeof p=="function"?p:Ut(+p),c):e},c.y1=function(p){return arguments.length?(n=p==null?null:typeof p=="function"?p:Ut(+p),c):n},c.lineX0=c.lineY0=function(){return u().x(t).y(e)},c.lineY1=function(){return u().x(t).y(n)},c.lineX1=function(){return u().x(r).y(e)},c.defined=function(p){return arguments.length?(s=typeof p=="function"?p:Ut(!!p),c):s},c.curve=function(p){return arguments.length?(i=p,a!=null&&(o=i(a)),c):i},c.context=function(p){return arguments.length?(p==null?a=o=null:o=i(a=p),c):a},c}function Gr(){}function Pi(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function bs(t){this._context=t}bs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Pi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Pi(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function Tc(t,e){this._basis=new bs(t),this._beta=e}Tc.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],s=e[0],a=t[n]-r,i=e[n]-s,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*a),this._beta*e[o]+(1-this._beta)*(s+l*i));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new bs(r):new Tc(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function Vr(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function ys(t,e){this._context=t,this._k=(1-e)/6}ys.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Vr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:Vr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new ys(r,e)}return n.tension=function(r){return t(+r)},n})(0);function vs(t,e){this._context=t,this._k=(1-e)/6}vs.prototype={areaStart:Gr,areaEnd:Gr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Vr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new vs(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Ss(t,e){this._context=t,this._k=(1-e)/6}Ss.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Vr(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Ss(r,e)}return n.tension=function(r){return t(+r)},n})(0);function ws(t,e,n){var r=t._x1,s=t._y1,a=t._x2,i=t._y2;if(t._l01_a>Ai){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,s=(s*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Ai){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,u=3*t._l23_a*(t._l23_a+t._l12_a);a=(a*c+t._x1*t._l23_2a-e*t._l12_2a)/u,i=(i*c+t._y1*t._l23_2a-n*t._l12_2a)/u}t._context.bezierCurveTo(r,s,a,i,t._x2,t._y2)}function Rc(t,e){this._context=t,this._alpha=e}Rc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:ws(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Rc(r,e):new ys(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Lc(t,e){this._context=t,this._alpha=e}Lc.prototype={areaStart:Gr,areaEnd:Gr,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:ws(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Lc(r,e):new vs(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function Nc(t,e){this._context=t,this._alpha=e}Nc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:ws(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new Nc(r,e):new Ss(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function xi(t){return t<0?-1:1}function Ci(t,e,n){var r=t._x1-t._x0,s=e-t._x1,a=(t._y1-t._y0)/(r||s<0&&-0),i=(n-t._y1)/(s||r<0&&-0),o=(a*s+i*r)/(r+s);return(xi(a)+xi(i))*Math.min(Math.abs(a),Math.abs(i),.5*Math.abs(o))||0}function Mi(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function Ra(t,e,n){var r=t._x0,s=t._y0,a=t._x1,i=t._y1,o=(a-r)/3;t._context.bezierCurveTo(r+o,s+o*e,a-o,i-o*n,a,i)}function zr(t){this._context=t}zr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Ra(this,this._t0,Mi(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,Ra(this,Mi(this,n=Ci(this,t,e)),n);break;default:Ra(this,this._t0,n=Ci(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(zr.prototype).point=function(t,e){zr.prototype.point.call(this,e,t)};function bo(t){return new zr(t)}function dn(t,e,n){this.k=t,this.x=e,this.y=n}dn.prototype={constructor:dn,scale:function(t){return t===1?this:new dn(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new dn(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};dn.prototype;const g0=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:ua,InternMap:no,Path:bc,ZoomTransform:dn,area:_c,ascending:Un,axisLeft:Cl,bisect:eo,bisectRight:eo,bisector:Go,color:Ue,creator:zo,cubehelix:Or,curveLinear:fs,curveMonotoneX:bo,descending:$l,dispatch:Vo,easeCubic:co,easeCubicInOut:co,get format(){return cs},formatDefaultLocale:vc,formatLocale:yc,get formatPrefix(){return ds},formatSpecifier:Zn,hcl:Kl,hsl:Ol,interpolate:ia,interpolateDate:Zl,interpolateNumber:oe,interpolateNumberArray:Ql,interpolateObject:tc,interpolateRgb:Jn,interpolateRound:ec,interpolateString:es,interpolateTransformCss:ac,interpolateTransformSvg:oc,interrupt:uc,lab:zl,line:gs,matcher:Yo,namespace:lr,namespaces:ao,now:ca,precisionFixed:Sc,precisionPrefix:wc,precisionRound:kc,range:xl,rgb:Br,scaleBand:hs,scaleImplicit:mo,scaleLinear:ms,scaleOrdinal:ps,scalePoint:fo,select:Dl,selection:An,selector:aa,selectorAll:Ko,style:Qe,tickFormat:Ac,tickIncrement:Lr,tickStep:Pl,ticks:Al,timeout:lo,timer:ns,timerFlush:cc,window:Xo},Symbol.toStringTag,{value:"Module"}));function bt(t){const e=Number(t);return Number.isFinite(e)?e:0}function Ei(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),s=Number(e[3]||0),a=(e[4]||"").toUpperCase();return a==="PM"&&n<12&&(n+=12),a==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:s}}function b0(t){var p;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const d=e.toDate();return isNaN((p=d==null?void 0:d.getTime)==null?void 0:p.call(d))?null:d}if(typeof e.seconds=="number"){const d=new Date(e.seconds*1e3);return isNaN(d.getTime())?null:d}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),s=Ei(r),a=Ei(n),i=s||a||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!s){const d=new Date(n);if(!isNaN(d.getTime()))return d}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),i.hh,i.mm,i.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),i.hh,i.mm,i.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,u=new Date(c);return isNaN(u.getTime())?null:(s&&!/\d{1,2}:\d{2}/.test(n)?u.setHours(s.hh,s.mm,s.ss,0):!s&&!a&&u.setHours(9,0,0,0),u)}function Zt(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function en(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function ks(t){if(!t)return null;const e=Zt(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=u=>{const p=String(u||"").trim().toUpperCase();if(!p)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(p))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(p))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(p)||n&&p.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(p)&&!/\bRDM\b/.test(p))return"LOSS";const d=p.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(d){const h=d[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!h||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(h)?"WIN":"LOSS"}return null},s=r(t.result);if(s)return s;const a=r(t.status||t.matchStatus);if(a)return a;const i=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(i);if(o)return o;const l=en(t.ourScore),c=en(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function $s(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,s=0,a=0,i=0,o=null;const l=[];e.forEach((k,$)=>{var q;const A=Zt(k);A==="LIVE"?n.LIVE++:A==="COMPLETED"?n.COMPLETED++:A==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const _=ks(k);if(_==="WIN"?r++:_==="LOSS"?s++:_==="TIE"?a++:_==="NO_RESULT"&&i++,_==="WIN"||_==="LOSS"||_==="TIE"||_==="NO_RESULT"){const C=b0(k),T=(C==null?void 0:C.getTime())||Number(k.createdMs||0)||e.length-$,D=String(k.date||k.matchDate||"").trim();let z="";if(C&&!isNaN(C.getTime()))z=C.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(D)z=D;else if(k.updatedAt&&typeof k.updatedAt.toDate=="function"){const I=k.updatedAt.toDate();isNaN((q=I==null?void 0:I.getTime)==null?void 0:q.call(I))||(z=I.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(k.createdMs||0)>0&&(z=new Date(Number(k.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const M=_==="WIN"?"W":_==="LOSS"?"L":_==="TIE"?"T":"NR";l.push({code:M,outcome:_,ts:T,date:D,dateLabel:z||"Result logged",opponent:String(k.opponent||"Opponent").trim()||"Opponent",venue:String(k.venueName||k.venue||"").trim(),potm:String(k.potm||"").trim(),ourScore:String(k.ourScore||"").trim(),oppScore:String(k.oppScore||"").trim(),result:String(k.result||k.margin||k.note||"").trim()})}if(A==="COMPLETED"||A==="LIVE"){const C=en(k.ourScore);C&&C.runs>=0&&String(k.ourScore||"").trim()&&(!o||C.runs>o.runs||C.runs===o.runs&&(C.wickets??99)<(o.wickets??99))&&(o={runs:C.runs,wickets:C.wickets,display:String(k.ourScore).trim(),opponent:k.opponent||"Opponent"})}});const c=n.COMPLETED,u=r+s+a,p=u>0?u:c>i?c-i:0,d=p>0?Math.round(r/p*1e3)/10:null,h=d===null?"—":Number.isInteger(d)?`${d}%`:`${d.toFixed(1)}%`;l.sort((k,$)=>$.ts-k.ts);let f=0;for(const k of l)if(k.outcome!=="NO_RESULT")if(k.outcome==="WIN")f++;else break;const v=l.slice(0,5);let g=0,S=0;const w=[...l.slice(0,8)].reverse().map((k,$)=>{k.outcome==="WIN"?(g++,S++):(k.outcome==="LOSS"||k.outcome==="TIE")&&S++;const A=S>0?Math.round(g/S*1e3)/10:g>0?100:50;return{...k,index:$+1,runningWinPct:A}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:s,ties:a,noResult:i,decided:u,winStreak:f,winPctNum:d,winPctText:h,highestScore:o,recentForm:v,recentTrend:w}}function Bc(t){const e=(t||[]).filter(a=>{const i=Zt(a);return i==="CANCELLED"?!1:i==="COMPLETED"||!!(a.result||a.ourScore||a.oppScore||a.potm)});if(!e.length)return null;const n=e.find(a=>a.isBestMatch===!0||a.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(a.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const s=e.map((a,i)=>{const o=en(a.ourScore),l=en(a.oppScore),u=ks(a)==="WIN",p=(o==null?void 0:o.runs)||0,d=(l==null?void 0:l.runs)||0,h=p+d,f=o&&l?Math.abs(p-d):null,v=f!==null&&f<=15,g=u&&f!==null&&f>=40;let S=0;u&&(S+=1e3),S+=h,v&&(S+=120),g&&(S+=80),a.potm&&(S+=60),a.batting&&(S+=40),a.bowling&&(S+=40);let w="Top Logged Match Result";return u&&v?w="Thriller Victory · Narrow Margin Contest":u&&g?w="Commanding RDM Victory":u&&p>0?w=`RDM Victory · ${p} Runs Scored`:a.potm?w=`Standout Performance · POTM ${E(a.potm)}`:h>0&&(w=`High-Scoring Match · ${h} Combined Runs`),{match:a,pts:S,reason:w,idx:i}}).sort((a,i)=>i.pts-a.pts||a.idx-i.idx)[0];return{match:s.match,reason:s.reason,completedCount:e.length}}function tr(t,e,n,r){var o;const s=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=[...(t||[]).map(l=>{const c=(e||[]).filter(S=>S.playerId===l.id).reduce((S,w)=>{["matches","runs","ballsFaced","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach($=>{S[$]=bt(S[$])+bt(w[$])}),S.highScore=Math.max(bt(S.highScore),bt(w.highScore)),S.strikeRate=Math.max(bt(S.strikeRate),bt(w.strikeRate));const k=bt(w.economy);return k>0&&(S.economy=S.economy>0?Math.min(S.economy,k):k),w.bestBowling&&(S.bestBowling=w.bestBowling),S},{matches:0,runs:0,ballsFaced:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),u=s(l.name),p=s(l.id),d=(n||[]).filter(S=>{const w=s(S.potm);return w&&(u&&w.includes(u)||p&&w.includes(p))}).length,h=(r||[]).filter(S=>{if(!/player of the match|potm/i.test(`${S.title||""} ${S.detail||""}`))return!1;const w=s(S.playerName);return w&&(u&&w.includes(u)||p&&w.includes(p))}).length,f=Math.max(d,h),v=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+f*30,g=c.matches>0||c.runs>0||c.ballsFaced>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||f>0;return{p:l,s:c,potmCount:f,mvpPoints:v,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:i,bestPlayer:(o=i[0])!=null&&o.hasPerformance?i[0]:null}}function Dc(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=r(n);if(!s)return null;const a=e.find(o=>r(o.id)===s||r(o.name)===s);if(a)return a;const i=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(s.includes(l)||l.includes(s))||c&&s.includes(c)});return i.sort((o,l)=>r(l.name).length-r(o.name).length),i[0]||null}function er(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${m(e)}" aria-label="${m(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${m(String(t))}×</span>`:""}</span>`}function As(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${m(t)}</span>`}function nr(t,e=""){const n=sr(t,e),r=n===e||n===J.logoPath;return{src:n,isCrest:r}}function y0(t,e){if(!t||!g0)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=Dl(t);r.selectAll("svg.matchTrendSvg").remove();const s=680,a=168,i={top:20,right:24,bottom:32,left:42},o=s-i.left-i.right,l=a-i.top-i.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${s} ${a}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),u=c.append("defs"),p="rdmTrendAreaGrad",d=u.append("linearGradient").attr("id",p).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");d.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),d.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),d.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const h=c.append("g").attr("transform",`translate(${i.left},${i.top})`),f=ms().domain([0,100]).range([l,0]);h.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",L=>L===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",L=>f(L)).attr("y2",L=>f(L));const v=Cl(f).tickValues([0,50,100]).tickFormat(L=>`${L}%`).tickSize(0).tickPadding(8);if(h.append("g").attr("class","rdmD3Axis").call(v).select(".domain").remove(),!n.length){const L=["M1","M2","M3","M4","M5"],F=fo().domain(L).range([28,o-28]);h.selectAll("text.rdmD3XLabel").data(L).join("text").attr("class","rdmD3XLabel").attr("x",j=>F(j)).attr("y",l+20).attr("text-anchor","middle").text(j=>j),h.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",f(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const S=n.map((L,F)=>F),w=fo().domain(S).range(n.length===1?[o/2,o/2]:[30,o-30]),k=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),$=L=>L.code==="W"?l*.86:L.code==="T"?l*.52:L.code==="NR"?l*.36:l*.24,A=L=>L.code==="W"?"is-win":L.code==="L"?"is-loss":L.code==="T"?"is-tie":"is-nr";if(h.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",L=>`rdmD3Stem ${A(L)}`).attr("x",(L,F)=>w(F)-k/2).attr("y",L=>l-$(L)).attr("width",k).attr("height",L=>$(L)).attr("rx",5),n.length>1){const L=_c().x((j,ot)=>w(ot)).y0(l).y1(j=>f(j.runningWinPct)).curve(bo);h.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${p})`).attr("d",L);const F=gs().x((j,ot)=>w(ot)).y(j=>f(j.runningWinPct)).curve(bo);h.append("path").datum(n).attr("class","rdmD3Line").attr("d",F)}const _=L=>{const F=E(L||"Opp");return F.length>10?F.slice(0,9)+"…":F};h.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(L,F)=>`rdmD3XLabel${F===n.length-1?" is-latest":""}`).attr("x",(L,F)=>w(F)).attr("y",l+20).attr("text-anchor","middle").text((L,F)=>`M${F+1} · ${_(L.opponent)}`);const q=h.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),C=t.querySelector(".matchTrendTooltip"),T=L=>{if(h.selectAll("rect.rdmD3Stem").classed("is-hovered",(F,j)=>j===L),h.selectAll("g.rdmD3Node").classed("is-hovered",(F,j)=>j===L),L>=0&&L<n.length){const F=w(L);q.attr("x1",F).attr("x2",F).style("opacity",1)}else q.style("opacity",0)},D=(L,F)=>{if(!C)return;T(F);const j=E(L.opponent||"Opponent"),ot=L.dateLabel||L.date||"Result logged",x=L.venue?E(L.venue):"",y=L.ourScore||L.oppScore?`RDM ${L.ourScore||"—"} vs ${L.oppScore||"—"}`:"",W=L.code==="W"?"WIN":L.code==="L"?"LOSS":L.code==="T"?"TIE":"NR",R=L.result?E(L.result):L.code==="W"?"RDM Won":L.code==="L"?"RDM Lost":L.code==="T"?"Match Tied":"No Result",N=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${m(j)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${m(ot)}</strong></div>`];x&&N.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${m(x)}</strong></div>`),y&&N.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${m(y)}</strong></div>`);const X=L.potm?`<span>POTM: <b>${m(E(L.potm))}</b></span>`:"";C.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${A(L)}">${m(W)}</b><span class="matchTrendTipMatchNum">Match ${F+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${N.join("")}</div><div class="matchTrendTipMeta">${m(R)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${m(String(L.runningWinPct))}%</b></span>${X}</div>`,C.hidden=!1;const rt=(i.left+w(F))/s*100,Z=(i.top+f(L.runningWinPct))/a*100,et=Z<50;C.classList.toggle("is-below",et),C.style.left=`${Math.min(78,Math.max(22,rt))}%`,C.style.top=et?`${Math.min(84,Z+11)}%`:`${Math.max(14,Z-9)}%`},z=()=>{T(-1),C&&(C.hidden=!0,C.classList.remove("is-below"))},M=n.length>1?(o-60)/(n.length-1):o,I=n.length>1?Math.max(44,M):o;h.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(L,F)=>w(F)-I/2).attr("y",0).attr("width",I).attr("height",l).on("mouseenter",function(L,F){D(F,n.indexOf(F))}).on("click",function(L,F){const j=n.indexOf(F);C&&!C.hidden&&C.dataset.activeIdx===String(j)?(z(),delete C.dataset.activeIdx):(C&&(C.dataset.activeIdx=String(j)),D(F,j))});const Q=h.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(L,F)=>`rdmD3Node ${A(L)}${F===n.length-1?" is-latest":""}`).attr("transform",(L,F)=>`translate(${w(F)},${f(L.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(L,F)=>`Match ${F+1}, Opponent ${E(L.opponent)}, Date ${L.dateLabel||"logged date"}, Result ${L.code}, running win rate ${L.runningWinPct}%`);Q.append("circle").attr("class","rdmD3Hit").attr("r",16),Q.append("circle").attr("class","rdmD3Dot").attr("r",(L,F)=>F===n.length-1?7:5.5),Q.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(L=>L.code),Q.on("mouseenter focus",function(L,F){D(F,n.indexOf(F))}).on("click",function(L,F){const j=n.indexOf(F);C&&!C.hidden&&C.dataset.activeIdx===String(j)?(z(),delete C.dataset.activeIdx):(C&&(C.dataset.activeIdx=String(j)),D(F,j))}).on("blur",()=>{C&&delete C.dataset.activeIdx,z()}),c.on("mouseleave",()=>{C&&delete C.dataset.activeIdx,z()})}function Ps(t){return String(t||"").split(/[\s,|/]+/).map(e=>e.trim()).filter(Boolean).slice(-5)}function Ic({stat:t,potmCount:e=0}={}){const n=t||{},r=[],s=bt(n.runs),a=bt(n.highScore),i=bt(n.ballsFaced),o=bt(n.fours),l=bt(n.sixes),c=bt(n.fifties),u=bt(n.hundreds),p=bt(n.wickets),d=bt(n.economy),h=bt(n.strikeRate)||(i>0?Math.round(s/i*1e3)/10:0),f=bt(e);return u>0||a>=100?r.push({label:"100+ Club",tone:"gold"}):(c>0||a>=50)&&r.push({label:`${Math.max(c,1)}× 50+ Knock`,tone:"gold"}),p>=5?r.push({label:`${p} Wicket Haul`,tone:"gold"}):p>=3&&r.push({label:`${p} Wickets`,tone:"accent"}),f>0&&r.push({label:`${f}× POTM Winner`,tone:"gold"}),h>=150&&(s>=20||i>=10)&&r.push({label:`SR ${h} Blaster`,tone:"accent"}),o+l>=8&&r.push({label:`Boundary Blitz (${o}×4 / ${l}×6)`,tone:"neutral"}),d>0&&d<=6.5&&p>=1&&r.push({label:`Economical (${d})`,tone:"accent"}),bt(n.runOuts)>=2&&r.push({label:`${bt(n.runOuts)} Run Outs`,tone:"neutral"}),r}function Oc(t,e){const n=new Map;return(Array.isArray(t)?t:[]).forEach(r=>{const s=String(e(r)||"").trim();if(!s)return;const a=s.toLowerCase(),i=Zt(r);if(i==="CANCELLED")return;const o=ks(r),l=n.get(a)||{name:s,played:0,won:0,lost:0,tied:0,nr:0,runsFor:0,runsAgainst:0};s.length>l.name.length&&(l.name=s),(i==="COMPLETED"||o)&&(l.played++,o==="WIN"?l.won++:o==="LOSS"?l.lost++:o==="TIE"?l.tied++:o==="NO_RESULT"&&l.nr++);const c=en(r.ourScore),u=en(r.oppScore);c&&(l.runsFor+=c.runs),u&&(l.runsAgainst+=u.runs),n.set(a,l)}),Array.from(n.values()).filter(r=>r.played>0).map(r=>{const s=r.won+r.lost+r.tied,a=s>0?Math.round(r.won/s*1e3)/10:0;return{...r,winPct:a}}).sort((r,s)=>s.played-r.played||s.won-r.won||r.name.localeCompare(s.name))}function v0(t){return Oc(t,e=>e.opponent||"")}function S0(t){return Oc(t,e=>e.venueName||e.venue||"")}function w0({match:t={},liveState:e=null,stats:n=[],players:r=[]}={}){var h,f;const s=v=>String(v||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=v=>{const g=s(v);return g&&((r||[]).find(S=>s(S.id)===g||s(S.name)===g)||(r||[]).find(S=>g.includes(s(S.name))||s(S.name).includes(g)))||null},i=v=>(n||[]).find(g=>g.playerId===v)||{},o=new Map,l=v=>{if(!v)return null;if(!o.has(v.id)){const g=i(v.id);o.set(v.id,{player:v,prev:g,matchRuns:0,matchBalls:0,matchFours:0,matchSixes:0,matchWkts:0,matchBowlBalls:0,matchBowlRuns:0,batted:!1,bowled:!1})}return o.get(v.id)};(Array.isArray((h=e==null?void 0:e.bt)==null?void 0:h.R)?e.bt.R:[]).forEach(v=>{const g=a(v==null?void 0:v.n),S=l(g);S&&(S.batted=!0,S.matchRuns+=bt(v.r),S.matchBalls+=bt(v.b),S.matchFours+=bt(v.f4),S.matchSixes+=bt(v.f6))}),(Array.isArray((f=e==null?void 0:e.bw)==null?void 0:f.R)?e.bw.R:[]).forEach(v=>{const g=a(v==null?void 0:v.n),S=l(g);S&&(S.bowled=!0,S.matchWkts+=bt(v.w),S.matchBowlBalls+=bt(v.b),S.matchBowlRuns+=bt(v.r))});const p=v=>{const g=String(v||"").match(/(\d+)\s*[\/\-]\s*(\d+)/);return g?{w:Number(g[1])||0,r:Number(g[2])||0}:null},d=[];return o.forEach(v=>{if(!v.batted&&!v.bowled)return;const g=v.prev||{},S=bt(g.matches)+1,w=bt(g.runs)+v.matchRuns,k=bt(g.ballsFaced)+v.matchBalls,$=bt(g.fours)+v.matchFours,A=bt(g.sixes)+v.matchSixes,_=bt(g.wickets)+v.matchWkts,q=bt(g.fifties)+(v.matchRuns>=50&&v.matchRuns<100?1:0),C=bt(g.hundreds)+(v.matchRuns>=100?1:0),T=Math.max(bt(g.highScore),v.matchRuns),D=k>0?Math.round(w/k*1e3)/10:bt(g.strikeRate);let z=String(g.bestBowling||"").trim();if(v.bowled){const F=p(z);(!F||v.matchWkts>F.w||v.matchWkts===F.w&&v.matchBowlRuns<F.r)&&(z=`${v.matchWkts}/${v.matchBowlRuns}`)}let M=bt(g.economy);if(v.bowled&&v.matchBowlBalls>0){const F=Math.round(v.matchBowlRuns/(v.matchBowlBalls/6)*100)/100;M=M>0?Math.round((M+F)/2*100)/100:F}const I=Ps(g.last5),Q=v.batted?v.matchWkts>0?`${v.matchRuns}r/${v.matchWkts}w`:String(v.matchRuns):`${v.matchWkts}/${v.matchBowlRuns}`,L=[...I,Q].slice(-5).join(", ");d.push({playerId:v.player.id,playerName:v.player.name,summary:`${v.batted?`${v.matchRuns}(${v.matchBalls})`:""}${v.batted&&v.bowled?" · ":""}${v.bowled?`${v.matchWkts}/${v.matchBowlRuns}`:""}`,payload:{playerId:v.player.id,matches:S,runs:w,ballsFaced:k,highScore:T,fours:$,sixes:A,fifties:q,hundreds:C,wickets:_,runOuts:bt(g.runOuts),strikeRate:D,economy:M,bestBowling:z,last5:L,season:String(g.season||t.season||new Date().getFullYear()),updatedMs:Date.now()}})}),d}const Fc=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function vt(t,e=""){return String(t??e).trim()}function it(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function k0(t=""){return String(t||"").replace(Fc,"").trim()}function se(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function yo(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,s=Math.min(5,Number(n[2])||0);return r*6+s}function vo(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function he(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function dr(t){return t==="R"?"O":"R"}function nn(t){return JSON.parse(JSON.stringify(t))}function _i(t="",e="",n=0,r=0){const s=vo(t,n),a=Math.max(0,Math.floor(Number(r)||0));return{r:s.runs,w:s.wickets,b:yo(e),x:{wd:a,nb:0,b:0,lb:0,p:0}}}function Ti(t){return!t||!t.n?null:{n:vt(t.n),r:it(t.r),b:it(t.b),f4:it(t.f4),f6:it(t.f6),out:vt(t.out,"not out")}}function Ri(t){return!t||!t.n?null:{n:vt(t.n),b:it(t.b),m:it(t.m),r:it(t.r),w:it(t.w)}}function $0(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:he(t.k||"R"),w:Math.max(1,it(t.w,1)),b1:vt(t.b1,"Batter 1"),b2:vt(t.b2,"Batter 2"),r:Math.max(0,it(t.r)),b:Math.max(0,it(t.b))}}function A0(t){return!t||typeof t!="object"?null:{i:it(t.i,1)===2?2:1,k:he(t.k||"R"),o:Math.max(1,it(t.o,1)),b:vt(t.b,"Bowler"),r:Math.max(0,it(t.r)),w:Math.max(0,it(t.w)),m:t.m?1:0,t:Math.max(0,it(t.t)),wt:Math.max(0,it(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function So(t={},e={}){const n=Math.max(1,Math.min(50,it(e.oversLimit??t.overs,20)||20)),r=vt(t.opponent,"Opponent");let s=vt(e.battingSide);const a=vt(e.tossWinner??t.tossWinner).toUpperCase(),i=vt(e.tossDecision??t.tossDecision).toUpperCase();s||(a==="RDM"&&(i==="BOWL"||i==="BOWLING")||(a==="OPPONENT"||a==="OPP")&&(i==="BAT"||i==="BATTING")?s="OPP":s="RDM");const o=he(s),l=_i(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=_i(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),u=it(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,p=it(e.target,u===2?o==="R"?c.r+1:l.r+1:0),d=vt(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),h=vt(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),f=vt(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),v={R:[],O:[]},g={R:[],O:[]};d&&v[o].push({n:d,r:0,b:0,f4:0,f6:0,out:"not out"}),h&&h.toLowerCase()!==d.toLowerCase()&&v[o].push({n:h,r:0,b:0,f4:0,f6:0,out:"not out"});const S=dr(o);return f&&g[S].push({n:f,b:0,m:0,r:0,w:0}),{v:2,inn:u,bat:o==="R"?"RDM":"OPP",ov:n,tgt:p,tw:a==="OPPONENT"?"OPP":a==="RDM"||a==="OPP"?a:"",td:i.startsWith("BOWL")?"BOWL":i.startsWith("BAT")?"BAT":"",str:d,nstr:h,bwl:f,s:{R:l,O:c},pt:{r:0,b:0,b1:d,b2:h},co:[],cor:0,cow:0,rb:[],bt:v,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:vt(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function ur(t={}){var r,s,a,i,o,l,c,u,p,d,h,f,v,g,S,w,k,$,A,_,q,C;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(Fc);if(!n)return null;try{const T=JSON.parse(n[1]);if(!T||typeof T!="object")return null;const D=So(t,{innings:T.inn,battingSide:T.bat,oversLimit:T.ov??t.overs,target:T.tgt,tossWinner:T.tw,tossDecision:T.td,striker:T.str,nonStriker:T.nstr,bowler:T.bwl,lastEvent:T.ev}),z=((r=T.s)==null?void 0:r.R)||{},M=((s=T.s)==null?void 0:s.O)||{};return D.s={R:{r:it(z.r,D.s.R.r),w:it(z.w,D.s.R.w),b:it(z.b,D.s.R.b),x:{wd:it((a=z.x)==null?void 0:a.wd),nb:it((i=z.x)==null?void 0:i.nb),b:it((o=z.x)==null?void 0:o.b),lb:it((l=z.x)==null?void 0:l.lb),p:it((c=z.x)==null?void 0:c.p)}},O:{r:it(M.r,D.s.O.r),w:it(M.w,D.s.O.w),b:it(M.b,D.s.O.b),x:{wd:it((u=M.x)==null?void 0:u.wd),nb:it((p=M.x)==null?void 0:p.nb),b:it((d=M.x)==null?void 0:d.b),lb:it((h=M.x)==null?void 0:h.lb),p:it((f=M.x)==null?void 0:f.p)}}},D.pt={r:it((v=T.pt)==null?void 0:v.r),b:it((g=T.pt)==null?void 0:g.b),b1:vt((S=T.pt)==null?void 0:S.b1,D.str),b2:vt((w=T.pt)==null?void 0:w.b2,D.nstr)},D.co=Array.isArray(T.co)?T.co.map(String).slice(-14):[],D.cor=it(T.cor),D.cow=it(T.cow),D.rb=Array.isArray(T.rb)?T.rb.map(String).slice(-30):[],D.bt={R:Array.isArray((k=T.bt)==null?void 0:k.R)?T.bt.R.map(Ti).filter(Boolean).slice(0,12):D.bt.R,O:Array.isArray(($=T.bt)==null?void 0:$.O)?T.bt.O.map(Ti).filter(Boolean).slice(0,12):D.bt.O},D.bw={R:Array.isArray((A=T.bw)==null?void 0:A.R)?T.bw.R.map(Ri).filter(Boolean).slice(0,10):D.bw.R,O:Array.isArray((_=T.bw)==null?void 0:_.O)?T.bw.O.map(Ri).filter(Boolean).slice(0,10):D.bw.O},D.fw={R:Array.isArray((q=T.fw)==null?void 0:q.R)?T.fw.R.map(String).slice(0,10):[],O:Array.isArray((C=T.fw)==null?void 0:C.O)?T.fw.O.map(String).slice(0,10):[]},D.ph=Array.isArray(T.ph)?T.ph.map($0).filter(Boolean).slice(0,20):[],D.oh=Array.isArray(T.oh)?T.oh.map(A0).filter(Boolean).slice(0,100):[],D.oc=T.oc?1:0,D.ts=it(T.ts,Date.now()),D}catch{return null}}function Oe(t,e,n){const r=vt(n);if(!r)return null;const s=t.bt[e];let a=s.find(i=>i.n.toLowerCase()===r.toLowerCase());return a?a.out==="retired hurt"&&(a.out="not out"):(a={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},s.length<12&&s.push(a)),a}function xs(t,e,n){const r=vt(n);if(!r)return null;const s=t.bw[e];let a=s.find(i=>i.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,b:0,m:0,r:0,w:0},s.length<10&&s.push(a)),a}function P0(t){const e=nn(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function La(t,e,n,r="RENAME"){var c,u;const s=vt(n);if(!s)return nn(t);const a=nn(t),i=he(a.bat),o=dr(i),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const p=l==="STR"?a.str:a.nstr;if(r==="RENAME"&&p){const d=a.bt[i].find(h=>h.n.toLowerCase()===p.toLowerCase());d&&(d.n=s),(c=a.pt)!=null&&c.b1&&a.pt.b1.toLowerCase()===p.toLowerCase()&&(a.pt.b1=s),(u=a.pt)!=null&&u.b2&&a.pt.b2.toLowerCase()===p.toLowerCase()&&(a.pt.b2=s),(a.ph||[]).forEach(h=>{h.k===i&&h.b1.toLowerCase()===p.toLowerCase()&&(h.b1=s),h.k===i&&h.b2.toLowerCase()===p.toLowerCase()&&(h.b2=s)})}l==="STR"?a.str=s:a.nstr=s,Oe(a,i,s),r!=="RENAME"&&(l==="STR"?a.pt.b1=s:a.pt.b2=s)}else if(l==="BWL"){const p=a.bwl;if(r==="RENAME"&&p){const d=a.bw[o].find(h=>h.n.toLowerCase()===p.toLowerCase());d&&(d.n=s),(a.oh||[]).forEach(h=>{h.k===i&&h.b.toLowerCase()===p.toLowerCase()&&(h.b=s)})}a.bwl=s,xs(a,o,s),a.oc=0}return a.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${s}`,a.ts=Date.now(),a}function x0(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const s=nn(t),a=he(s.bat),i=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=i==="STR"?s.str:s.nstr;if(o){const c=s.bt[a].find(u=>u.n.toLowerCase()===o.toLowerCase());c&&(c.out=vt(r,"retired hurt"))}const l=vt(n);return l&&Oe(s,a,l),i==="STR"?(s.str=l,s.pt.b1=l||s.pt.b1):(s.nstr=l,s.pt.b2=l||s.pt.b2),s.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,s.ts=Date.now(),s}function C0(t,e,n){const r=Math.max(0,it(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Sr(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:s=!1,dismissal:a="b",fielder:i="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:u="",nonStriker:p="",commentary:d=""}={}){const h=nn(t),f=he(h.bat),v=dr(f);u&&(h.str=vt(u)),p&&(h.nstr=vt(p)),c&&(h.bwl=vt(c));const g=h.s[f],S=Oe(h,f,h.str),w=Oe(h,f,h.nstr),k=xs(h,v,h.bwl),$=String(n||"NONE").toUpperCase(),A=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),_=$==="WD",q=$==="NB",C=$==="B",T=$==="LB",D=$==="PEN",z=!_&&!q&&!D;let M=A,I=0,Q=0,L=0,F=0;if(D){const Z=Math.max(1,A||5);M=Z,g.x.p=it(g.x.p)+Z}else if(_)F=1+A,M=F,L=F,g.x.wd+=F;else if(q)F=1,M=1+A,I=r?0:A,Q=1,L=1+(r?0:A),g.x.nb+=1,r&&A>0&&(g.x.b+=A);else if(C){const Z=Math.max(1,A);M=Z,Q=1,g.x.b+=Z}else if(T){const Z=Math.max(1,A);M=Z,Q=1,g.x.lb+=Z}else M=A,I=A,Q=1,L=A;g.r+=M,z&&(g.b+=1),h.pt.r+=M,z&&(h.pt.b+=1),h.pt.b1||(h.pt.b1=h.str),h.pt.b2||(h.pt.b2=h.nstr),S&&(S.r+=I,S.b+=Q,I===4&&(S.f4+=1),I===6&&(S.f6+=1)),k&&(k.r+=L,z&&(k.b+=1));const j=C||T?Math.max(1,A):D?Math.max(1,A||5):A,ot=C0(j,$,s);h.co.push(ot),h.cor=it(h.cor)+M,s&&(h.cow=it(h.cow)+1),h.oc=0;const x=se(g.b),y=h.str||"Batter",W=h.nstr||"Batter 2",R=h.bwl||"Bowler",N=vt(i);let X=y;if(s){g.w=Math.min(10,g.w+1);const Z=vt(a,"b").toLowerCase(),et=/run\s*out/i.test(Z),dt=/retire/i.test(Z),G=et&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";X=G==="NSTR"?W:y;const B=G==="NSTR"?w:S;k&&!et&&!dt&&(k.w+=1),B&&(dt?B.out="retired out":et?B.out=N?`run out (${N})`:"run out":Z==="c&b"||/c\s*&\s*b/i.test(Z)?B.out=`c & b ${R}`:/caught|^c$/i.test(Z)?B.out=N?`c ${N} b ${R}`:`c sub b ${R}`:/lbw/i.test(Z)?B.out=`lbw b ${R}`:/stump|^st$/i.test(Z)?B.out=N?`st ${N} b ${R}`:`st b ${R}`:/hit/i.test(Z)?B.out=`hit wicket b ${R}`:B.out=`b ${R}`),h.fw[f].push(`${g.r}-${g.w} (${X}, ${x} ov)`),h.ph=h.ph||[],h.ph.push({i:h.inn,k:f,w:g.w,b1:h.pt.b1||y,b2:h.pt.b2||W,r:h.pt.r,b:h.pt.b});const O=vt(l);if(G==="NSTR"?(h.nstr=O,O&&Oe(h,f,O)):(h.str=O,O&&Oe(h,f,O)),A%2===1&&h.str&&h.nstr){const Y=h.str;h.str=h.nstr,h.nstr=Y}h.pt={r:0,b:0,b1:h.str||"Batter 1",b2:h.nstr||"Batter 2"}}else if(A%2===1&&h.str&&h.nstr){const Z=h.str;h.str=h.nstr,h.nstr=Z}const rt=d?vt(d):s?`WICKET! ${X} out (${x} ov)`:D?`Penalty +${M} runs`:_?`Wide ball${A>0?` + ${A}`:""} (${F} extra${F>1?"s":""})`:q?`No ball + ${A} run${A===1?"":"s"}`:C?`${j} Bye${j>1?"s":""}`:T?`${j} Leg Bye${j>1?"s":""}`:A===6?`SIX! ${y} hits 6 off ${R}`:A===4?`FOUR! ${y} hits 4 off ${R}`:A===0?`Dot ball · ${R} to ${y}`:`${A} run${A===1?"":"s"} · ${y}`;if(h.rb.push(`${x}|${ot}|${y}|${R}|${rt.slice(0,60)}`),h.rb.length>30&&(h.rb=h.rb.slice(-30)),h.ev=`${x} · ${rt}`,z&&g.b>0&&g.b%6===0){const Z=Math.floor(g.b/6),et=h.co.slice(),dt=et.length>=6&&it(h.cor)===0;if(dt&&k&&(k.m+=1),h.oh=h.oh||[],h.oh.push({i:h.inn,k:f,o:Z,b:R,r:it(h.cor),w:it(h.cow),m:dt?1:0,t:g.r,wt:g.w,c:et.slice(0,14)}),h.str&&h.nstr){const G=h.str;h.str=h.nstr,h.nstr=G}h.co=[],h.cor=0,h.cow=0,h.oc=1}return h.ts=Date.now(),h}function M0(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const s=nn(t),a=he(s.bat),i=s.s[a];(s.pt.r>0||s.pt.b>0)&&(s.str||s.nstr)&&(s.ph=s.ph||[],s.ph.push({i:s.inn,k:a,w:i.w+1,b1:s.pt.b1||s.str||"Batter 1",b2:s.pt.b2||s.nstr||"Batter 2",r:s.pt.r,b:s.pt.b})),s.co.length>0&&(s.oh=s.oh||[],s.oh.push({i:s.inn,k:a,o:Math.floor(i.b/6)+1,b:s.bwl||"Bowler",r:it(s.cor),w:it(s.cow),m:0,t:i.r,wt:i.w,c:s.co.slice(0,14)}));const o=dr(a),l=i.r;return s.inn=2,s.bat=o==="R"?"RDM":"OPP",s.tgt=l+1,s.co=[],s.cor=0,s.cow=0,s.oc=0,s.str=vt(e),s.nstr=vt(n),s.bwl=vt(r),s.pt={r:0,b:0,b1:s.str,b2:s.nstr},s.str&&Oe(s,o,s.str),s.nstr&&Oe(s,o,s.nstr),s.bwl&&xs(s,a,s.bwl),s.ev=`2nd Innings started · Target ${s.tgt}`,s.ts=Date.now(),s}function wo(t){return it(t==null?void 0:t.wd)+it(t==null?void 0:t.nb)+it(t==null?void 0:t.b)+it(t==null?void 0:t.lb)+it(t==null?void 0:t.p)}function E0(t,e="Opponent"){const n=[],r=(s,a)=>{const i=t.bt[s]||[],o=t.s[s];if(!(i.length>0||o.r>0||o.b>0))return;const c=he(t.bat),u=i.map(h=>{const f=h.b>0?(h.r/h.b*100).toFixed(1):"0.0",v=c===s&&t.str&&h.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${h.n}${v} — ${h.r} (${h.b}b, ${h.f4}×4, ${h.f6}×6, SR ${f}) [${h.out}]`}),p=wo(o.x),d=o.x.p?`, Pen ${o.x.p}`:"";u.push(`Extras: ${p} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${d})`),n.push(`[${a} BATTING]
${u.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function _0(t,e="Opponent"){const n=[],r=(s,a)=>{const i=t.bw[s]||[];if(!i.length)return;const o=i.map(l=>{const c=se(l.b),u=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${u})`});n.push(`[${a} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function T0(t,e="Opponent"){var r,s;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(s=t.fw.O)!=null&&s.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function R0(t){var a,i,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=nn(t);let s=JSON.stringify(r);for(;n.length+s.length+18>3820&&r.rb.length>6;)r.rb.shift(),s=JSON.stringify(r);if(n.length+s.length+18>3820&&((a=r.oh)==null?void 0:a.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(i=r.oh[l])==null?void 0:i.c)!=null&&o.length&&(r.oh[l].c=[]);s=JSON.stringify(r)}return n.length+s.length+18>3850&&(r.rb=r.rb.slice(-4),s=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${s}]]`.slice(0,3980)}function Na(t={},e,{complete:n=!1,result:r="",margin:s="",potm:a=""}={}){const i=vt(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=wo(o.x),u=wo(l.x),p={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:se(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:se(l.b),oppWickets:l.w,oppExtras:u,batting:E0(e,i),bowling:_0(e,i),fow:T0(e,i),partnerships:R0(e),updatedMs:Date.now()};if(e.tw&&(p.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(p.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let d=vt(r),h=vt(s);d||(o.r>l.r?(d="RDM WON",h||(h=he(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(d="RDM LOST",h||(h=he(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):d="TIE"),p.result=d,h&&(p.margin=h),a!==void 0&&(p.potm=vt(a))}return p}function $n(t={}){var Z,et,dt,G,B,O;const e=vt(t.opponent,"Opponent"),n=ur(t),r=Math.max(1,it((n==null?void 0:n.ov)??t.overs,20)||20),s=r*6,a=vo(t.ourScore,t.ourWickets),i=vo(t.oppScore,t.oppWickets),o=n?n.s.R:{r:a.runs,w:a.wickets,b:yo(t.ourOvers),x:{wd:it(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:i.runs,w:i.wickets,b:yo(t.oppOvers),x:{wd:it(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?he(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",u=c==="R"?o:l,p=c==="R"?l:o,d=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),h=(n==null?void 0:n.tgt)||(d===2&&p.r>0?p.r+1:0),f=c==="R"?"RDM":e,v=c==="R"?e:"RDM",g=u.b>0?u.r/(u.b/6):0,S=Math.max(0,s-u.b),w=Math.max(0,10-u.w);let k=0,$=0,A="",_="",q="neutral",C=50,T=u.b>0?Math.round(g*r):r*8;T=Math.max(u.r,T);const D=s>0?u.b/s:0,z=D<=.3?"Powerplay":D<=.75?"Middle Overs":"Death Overs";if(d===2&&h>0)if(k=Math.max(0,h-u.r),$=S>0?k/(S/6):k>0?99.99:0,k===0)A=`${f} reached the target of ${h}!`,_=`${f} Winning Target Achieved`,q=c==="R"?"win":"loss",C=c==="R"?98:2;else if(S===0||w===0)A=`${v} defend ${h-1} · Short by ${k} run${k===1?"":"s"}`,_=`${v} Ahead at Close`,q=c==="R"?"loss":"win",C=c==="R"?5:95;else{A=`${f} need ${k} run${k===1?"":"s"} from ${S} ball${S===1?"":"s"} · RRR ${$.toFixed(2)}`;const Y=(g||$)-$,nt=(w-5)*4.5,ct=Math.max(6,Math.min(94,Math.round(50+Y*9+nt)));C=c==="R"?ct:100-ct,$<=6.5&&w>=5?(_=`${f} in Control · Easy Chase`,q=c==="R"?"win":"loss"):Y>=.75&&w>=4?(_=`${f} Ahead of Required Rate`,q=c==="R"?"win":"loss"):$>12||w<=2?(_=`${v} on Top · Steep Ask (${$.toFixed(2)} RPO)`,q=c==="R"?"loss":"win"):(_=`Tight Finish · ${$.toFixed(2)} RPO Required`,q="neutral")}else{A=`${f} ${u.r}/${u.w} (${se(u.b)} / ${r} ov) · Proj ${T}`;const nt=(g||0)-7.5,ct=Math.max(15,Math.min(85,Math.round(50+nt*5+(w-6)*3)));C=c==="R"?ct:100-ct,g>=9&&w>=5?(_=`${z} Acceleration · Projected ${T}`,q=c==="R"?"win":"loss"):u.w>=5&&D<.6?(_=`Rebuilding Under Pressure · ${w} wkts left`,q=c==="R"?"loss":"win"):(_=`${z} · Current Rate ${g.toFixed(2)} RPO`,q="neutral")}const M=((n==null?void 0:n.rb)||[]).map(Y=>{const nt=String(Y).split("|");return{over:nt[0]||"",code:nt[1]||"",batter:nt[2]||"",bowler:nt[3]||"",text:nt[4]||""}}),I=Y=>{const ct=String(Y||"").toLowerCase().match(/(\d+)/);return ct?Number(ct[1]):0},Q=M.slice(-6),L=M.slice(-12),F=Q.reduce((Y,nt)=>Y+I(nt.code),0),j=L.reduce((Y,nt)=>Y+I(nt.code),0),ot=Q.filter(Y=>Y.code.startsWith("W")).length,x=((et=(Z=n==null?void 0:n.bt)==null?void 0:Z[c])==null?void 0:et.find(Y=>Y.n.toLowerCase()===(n.str||"").toLowerCase()))||null,y=((G=(dt=n==null?void 0:n.bt)==null?void 0:dt[c])==null?void 0:G.find(Y=>Y.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,W=dr(c),R=((O=(B=n==null?void 0:n.bw)==null?void 0:B[W])==null?void 0:O.find(Y=>Y.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,N=(n==null?void 0:n.oh)||[],X=N.length?N[N.length-1]:null,rt=!!(n&&n.oc&&u.b>0&&u.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:s,innings:d,batKey:c,battingTeam:f,bowlingTeam:v,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${se(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${se(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:$,rrrText:$>0?$.toFixed(2):"—",target:h,runsNeeded:k,ballsRemaining:S,wicketsInHand:w,projectedScore:T,phase:z,equation:A,verdict:_,tone:q,rdmMomentumPct:C,oppMomentumPct:100-C,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:rt,lastCompletedOver:X,overHistory:N,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:M,last6Runs:F,last6Wkts:ot,last12Runs:j,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:x,nonStrikerRow:y,bowlerRow:R,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function L0(t,e="Opponent"){var F;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,s=(t==null?void 0:t.batKey)||"R",a=s==="R"?t.rSide:t.oSide,i=n.map(j=>({...j}));r&&((F=r.co)!=null&&F.length)&&i.push({i:r.inn,k:s,o:Math.floor(a.b/6)+1,b:r.bwl||"Bowler",r:it(r.cor),w:it(r.cow),m:0,t:a.r,wt:a.w,c:r.co});const o=i.filter(j=>j.k==="R").sort((j,ot)=>j.o-ot.o),l=i.filter(j=>j.k==="O").sort((j,ot)=>j.o-ot.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?s==="O"?l:o:o.length?o:l,u=c===o?"RDM":e,p=Math.max(12,...c.map(j=>j.r)),d=520,h=158,f=28,v=24,g=16,S=d-f-12,w=h-v-g,k=Math.max(12,Math.min(34,S/Math.max(1,c.length))),$=Math.max(3,Math.min(8,k*.22)),A=Math.max(8,k-$),_=c.map((j,ot)=>{const x=f+ot*k+$*.5,y=Math.max(2,j.r/p*w),W=g+w-y,R=j.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",N=j.w>0?`<circle cx="${(x+A/2).toFixed(1)}" cy="${Math.max(7,W-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(x+A/2).toFixed(1)}" y="${Math.max(10,W-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${j.w}</text>`:"";return`
      <rect x="${x.toFixed(1)}" y="${W.toFixed(1)}" width="${A.toFixed(1)}" height="${y.toFixed(1)}" rx="3" fill="${R}" opacity="0.9"></rect>
      <text x="${(x+A/2).toFixed(1)}" y="${(g+w+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${j.o}</text>
      ${N}
    `}).join(""),q=`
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
        ${_}
      </svg>
    </div>
  `,C=Math.max(1,...o.map(j=>j.o),...l.map(j=>j.o)),T=Math.max(20,...o.map(j=>j.t),...l.map(j=>j.t)),D=j=>{if(!j.length)return"";const ot=[[f,g+w]];return j.forEach(x=>{const y=f+x.o/C*(S-8),W=g+w-x.t/T*w;ot.push([y,W])}),ot.map(x=>`${x[0].toFixed(1)},${x[1].toFixed(1)}`).join(" ")},z=D(o),M=D(l),I=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${d} ${h}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${f}" y1="${g}" x2="${f}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${f}" y1="${g+w}" x2="${d-8}" y2="${g+w}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${f-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${T}</text>
        <text x="${f-4}" y="${g+w*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(T/2)}</text>
        <text x="${f-4}" y="${g+w}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${z?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${z}"/>`:""}
        ${M?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${z?"5 3":""}" points="${M}"/>`:""}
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
              ${(j.c||[]).map(ot=>`<span class="ballChip ${ot.startsWith("W")?"is-wicket":ot==="4"?"is-four":ot==="6"?"is-six":/wd|nb|b|lb|pen/i.test(ot)?"is-extra":""}">${ot}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${j.t}/${j.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${q}${I}${L}`}function N0(t={},e=null){const n=e||$n(t),r=vt(t.opponent,"Opponent"),s=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],a=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((u,p)=>p.r-u.r).slice(0,3);s.push(`*${l} Top Bat:* `+c.map(u=>`${u.n} ${u.r}(${u.b})`).join(" · "))},i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((u,p)=>p.w-u.w||u.r-p.r).slice(0,3);s.push(`*${l} Top Bowl:* `+c.map(u=>`${u.n} ${u.w}/${u.r} (${se(u.b)})`).join(" · "))};return a(n.batters.R,"RDM"),i(n.bowlers.O,r),a(n.batters.O,r),i(n.bowlers.R,"RDM"),s.filter(Boolean).join(`
`)}const P={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:D0(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,biometricAvailable:!1,lastBackPressAt:0},ht=[];function Cs(){return{screen:P.screen,publicTab:P.publicTab,matchesSubTab:P.matchesSubTab,detailPlayerId:P.detailPlayerId,morePage:P.morePage,adminTab:P.adminTab,playerAuthSelectedId:P.playerAuthSelectedId}}function B0(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function ae(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&P.portalPlayerId?`#portal-${P.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function Kr(t){let e=t.screen,n=t.publicTab||"home",r=t.morePage||"news";e==="public"&&n==="more"&&(n="xi"),e==="subpage"&&r==="xi"&&(e="public",n="xi"),P.screen=e,P.publicTab=n,P.matchesSubTab=t.matchesSubTab||"fixtures",P.detailPlayerId=t.detailPlayerId||null,P.morePage=r,P.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(P.playerAuthSelectedId=t.playerAuthSelectedId),P.drawerOpen=!1,tt(),window.scrollTo({top:0,behavior:"auto"})}function $t(t,{push:e=!0,replace:n=!1}={}){var i,o,l;if(t.publicTab==="more"&&(t={...t,publicTab:"xi"}),t.screen==="subpage"&&t.morePage==="xi"&&(t={screen:"public",publicTab:"xi"}),t.screen==="admin"&&(Dt()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const c=t.portalPlayerId||P.portalPlayerId||Me();!c||!Je(c)?t={screen:"playerAuth",playerAuthSelectedId:c||P.playerAuthSelectedId||"RDM001"}:(P.portalMode="player",P.portalPlayerId=c)}t.screen,t.screen;const r={...Cs(),...t},s=ht[ht.length-1],a=()=>({...r,screen:"public",publicTab:"home",detailPlayerId:null});if(!B0(s,r)){if(r.screen==="public")if((r.publicTab||"home")==="home"){const u=!!((i=window.history.state)!=null&&i.rdmPushed&&((o=window.history.state)==null?void 0:o.rdmIdx)===1);ht.length=0,ht.push(r);try{u?window.history.back():window.history.replaceState({rdmIdx:0,rdmPushed:!1},"",ae(r))}catch{}}else{const u=ht.length===1&&(s==null?void 0:s.screen)==="public"&&((s==null?void 0:s.publicTab)||"home")==="home";ht.length=0,ht.push(a(),r);try{u&&!n&&e?window.history.pushState({rdmIdx:1,rdmPushed:!0},"",ae(r)):window.history.replaceState({rdmIdx:1,rdmPushed:!!((l=window.history.state)!=null&&l.rdmPushed)},"",ae(r))}catch{}}else if(r.screen==="admin"&&(s==null?void 0:s.screen)==="admin"){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(r))}catch{}}else if(n&&ht.length>0){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(r))}catch{}}else if(r.screen==="subpage"&&(s==null?void 0:s.screen)==="subpage"){ht[ht.length-1]=r;try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(r))}catch{}}else if(e||ht.length===0){ht.push(r),ht.length>4&&ht.splice(1,ht.length-4);try{window.history.pushState({rdmIdx:ht.length-1},"",ae(r))}catch{}}}Kr(r)}function be(t){P.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",P.drawerOpen),e.setAttribute("aria-hidden",P.drawerOpen?"false":"true")}else tt()}function Uc(){if(De())return cl(),!0;if(P.drawerOpen)return be(!1),!0;if(ht.length>1){ht.pop();const e=ht[ht.length-1];try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(e))}catch{}return Kr(e),!0}const t=ht[0]||Cs();if(t.screen!=="public"||(t.publicTab||"home")!=="home"){const e={...t,screen:"public",publicTab:"home",detailPlayerId:null};ht.length=0,ht.push(e);try{window.history.replaceState({rdmIdx:0},"",ae(e))}catch{}return Kr(e),!0}return!1}function D0(){try{const t=localStorage.getItem("rdm-app-theme")||"royal",e=Po(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"royal"}}function I0(t){return xo(t).label}function Dn(t){var n;const e=Po(t);P.theme=e,document.documentElement.setAttribute("data-theme",e),document.documentElement.classList.toggle("dark",!!((n=xo(e))!=null&&n.dark));try{localStorage.setItem("rdm-app-theme",e)}catch{}Hi(e),tt()}function Mt(){return b.brandLogo||J.logoPath}function Yr(){return te(b.apkDownloadUrl)||J.apkDownloadUrl}function O0(){return te(b.apkReleasesUrl)||J.apkReleasesUrl}function Pr(){return String(b.nativeVersionName||b.appVersion||Ct.versionName||J.appVersion||"1.3.1").replace(/^v/i,"")}function rn(t){const e=sr(t,Mt()),n=e===Mt()||e===J.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Qt(t){return{home:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M3 10.6 12 3l9 7.6v8.9a2 2 0 0 1-2 2h-4.5v-6.2a1.5 1.5 0 0 0-1.5-1.5h-2a1.5 1.5 0 0 0-1.5 1.5v6.2H5a2 2 0 0 1-2-2v-8.9Z" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',squad:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="9" cy="8" r="3.5" fill="currentColor"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0 1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1Z" fill="currentColor"/><circle cx="16.6" cy="9" r="2.6" fill="currentColor" fill-opacity="0.72"/><path d="M15.6 13.7a4.6 4.6 0 0 1 5.9 4.4v.9a1 1 0 0 1-1 1h-4.8a6.8 6.8 0 0 0-.1-6.3Z" fill="currentColor" fill-opacity="0.72"/></svg>',matches:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M3 9.5h18" stroke="currentColor" stroke-width="1.9"/><rect x="7" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><rect x="14.8" y="2.5" width="2.2" height="4" rx="1.1" fill="currentColor"/><circle cx="9" cy="14" r="1.4" fill="currentColor"/><circle cx="15" cy="14" r="1.4" fill="currentColor"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><circle cx="8.5" cy="9.2" r="1.8" fill="currentColor"/><path d="M4.5 18.5 9.8 13a1.2 1.2 0 0 1 1.7 0l2.2 2.2 1.9-1.9a1.2 1.2 0 0 1 1.7 0l2.8 3.2v1.3a1.2 1.2 0 0 1-1.2 1.2H5.7a1.2 1.2 0 0 1-1.2-1.2v-.3Z" fill="currentColor"/></svg>',xi:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="4" width="16" height="17" rx="3" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><rect x="8.5" y="2.2" width="7" height="3.6" rx="1.2" fill="currentColor"/><path d="m8.2 13 2.6 2.6 5.2-5.4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'}[t]||""}function rr(t){return{home:Qt("home"),squad:Qt("squad"),matches:Qt("matches"),gallery:Qt("gallery"),xi:Qt("xi"),records:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="3.5" y="12" width="4.2" height="8.5" rx="1.4" fill="currentColor" fill-opacity="0.78"/><rect x="9.9" y="5" width="4.2" height="15.5" rx="1.4" fill="currentColor"/><rect x="16.3" y="9" width="4.2" height="11.5" rx="1.4" fill="currentColor" fill-opacity="0.88"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="9" r="6" fill="currentColor"/><path d="M8.4 13.7 7 21.2a.8.8 0 0 0 1.2.8L12 19.7l3.8 2.3a.8.8 0 0 0 1.2-.8l-1.4-7.5a7.2 7.2 0 0 1-7.2 0Z" fill="currentColor" fill-opacity="0.72"/><circle cx="12" cy="9" r="2.3" fill="rgba(255,255,255,0.42)"/></svg>',honours:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M7 3h10v2h3a1 1 0 0 1 1 1v2a4 4 0 0 1-3.3 3.94A5.5 5.5 0 0 1 13 15.9V18h3a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2h3v-2.1a5.5 5.5 0 0 1-4.7-3.96A4 4 0 0 1 3 8V6a1 1 0 0 1 1-1h3V3Zm0 4H5v1a2 2 0 0 0 1.4 1.9A5.6 5.6 0 0 1 7 7Zm10 0a5.6 5.6 0 0 1 .6 2.9A2 2 0 0 0 19 8V7h-2Z" fill="currentColor"/></svg>',news:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M4 21h15a2.5 2.5 0 0 0 2.5-2.5V5.5A2 2 0 0 0 19.5 3.5H8A2 2 0 0 0 6 5.5v13a2.5 2.5 0 0 1-2.5 2.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8"/><rect x="9.5" y="7" width="8.5" height="3.2" rx="1" fill="currentColor"/><path d="M9.5 13h8.5M9.5 16.5h5.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',updates:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 2.4 14.3 8.2 20 10.5l-5.7 2.3L12 18.6l-2.3-5.8L4 10.5l5.7-2.3L12 2.4Z" fill="currentColor"/><path d="M18.6 15.2 19.5 17.6 22 18.5l-2.5.9-.9 2.4-.9-2.4-2.5-.9 2.5-.9.9-2.4Z" fill="currentColor" fill-opacity="0.72"/></svg>',socials:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="8.8" cy="11.5" r="1.2" fill="currentColor"/><circle cx="12.2" cy="11.5" r="1.2" fill="currentColor"/><circle cx="15.6" cy="11.5" r="1.2" fill="currentColor"/></svg>',about:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.3" fill="currentColor"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M12 3a6 6 0 0 0-6 6v4l-2 2.5h16L18 13V9a6 6 0 0 0-6-6Z" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.6 18.8a2.5 2.5 0 0 0 4.8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',download:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="6" y="2.5" width="12" height="19" rx="2.8" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.9"/><path d="M12 7v6.5m0 0-2.6-2.5m2.6 2.5 2.6-2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="17.8" r="1.2" fill="currentColor"/></svg>',calc:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><rect x="4" y="2.5" width="16" height="19" rx="3" fill="currentColor" fill-opacity="0.26" stroke="currentColor" stroke-width="1.9"/><rect x="7.5" y="5.8" width="9" height="3.2" rx="1" fill="currentColor"/><circle cx="9" cy="13" r="1.15" fill="currentColor"/><circle cx="12" cy="13" r="1.15" fill="currentColor"/><circle cx="15" cy="13" r="1.15" fill="currentColor"/><circle cx="9" cy="17" r="1.15" fill="currentColor"/><circle cx="12" cy="17" r="1.15" fill="currentColor"/><circle cx="15" cy="17" r="1.15" fill="currentColor"/></svg>',poster:Qt("gallery"),posters:Qt("gallery"),commentary:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',calendar:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',leaderboards:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',points:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',h2h:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',availability:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',bestmatch:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',mvp:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',compare:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',breakdowns:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',challenge:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none"><path d="M13 2 3.5 13.5h7L9.8 22l10.7-12h-7L13 2Z" fill="currentColor"/></svg>'}[t]||""}function _e({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const s=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing XI"]],a=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${kl()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,l='<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>',c='<button type="button" class="topThemeBtn" id="btnOpenSpotlight" aria-label="Search RDM"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>',u=r?`${o}${c}${r}`:`${o}${l}${c}`;return`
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
            ${s.map(([p,d])=>`
              <button type="button" class="topNavLink ${P.screen==="public"&&P.publicTab===p?"active":""}" data-public-tab="${p}">${d}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${u?`<div class="topBarActions">${u}</div>`:""}
      </div>
    </header>
  `}function F0(){const t=[{label:"Matchday",items:[["availability","Player Availability"],["commentary","Live Commentary"],["calendar","Match Calendar"],["posters","Poster Studio"]]},{label:"Stats & Records",items:[["leaderboards","Leaderboards"],["points","Points Table"],["bestmatch","Best Match"],["mvp","All-Time MVP"],["compare","Player Compare"],["records","Team Records"],["breakdowns","Ground & Opponent"]]},{label:"Competitions & Team",items:[["tournaments","Tournaments"],["h2h","Head-to-Head"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]]}],e=nl(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${m(E(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Dt()?"Open Admin Console":"Admin Panel"}</button>`;return`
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
          ${t.map(s=>`
            <div class="drawerGroup">
              <div class="drawerGroupLabel">${m(s.label)}</div>
              ${s.items.map(([a,i])=>`
                <button type="button" class="drawerNavBtn ${P.screen==="subpage"&&P.morePage===a?"active":""}" data-open-subpage="${a}">
                  <span class="drawerNavLeft">
                    <span class="drawerNavIcon" aria-hidden="true">${rr(a)}</span>
                    <span>${i}</span>
                  </span>
                  <span aria-hidden="true">›</span>
                </button>
              `).join("")}
            </div>
          `).join("")}
          ${ap()}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${m(I0(P.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Xr(){const t=nl();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${m(Mt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
          <div>
            <strong>${m(E(J.orgName))}</strong>
            <span>${m(J.location)} · Est. ${m(J.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${m(J.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function qc(t="player"){const e=t==="admin";return`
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
  `}function U0(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["xi","Playing XI"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${P.screen==="public"&&P.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${P.screen==="public"&&P.publicTab===e?"page":"false"}">
            <span class="navIconPill">${Qt(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function q0(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(E).join(" · "),s=[n.result,n.margin].filter(Boolean).map(E).join(" · ")||E(n.note||"Completed Match"),a=n.potm?Dc(n.potm,b.players):null,i=E(a?a.name:n.potm||""),o=nr((a==null?void 0:a.image)||"",Mt()),l=n.potm?`
    <div class="spotlightPotmRow${a?" is-clickable":""}"${a?` role="button" tabindex="0" data-open-player="${m(a.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${m(o.src)}" alt="${m(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        ${er(1,`Player of the Match: ${i}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${As("Player of the Match")}
        <strong>${m(i)}</strong>
        ${a!=null&&a.role?`<small>${m(E(a.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${m(t.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${m(E(n.opponent||"Opponent"))}</h3>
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
            <span>${m(E(n.opponent||"Opponent"))}</span>
            <strong class="num">${m(n.oppScore||"—")}${n.oppOvers?` (${m(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${m(s)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function H0(){const t=Bc(b.matches),n=tr(b.players,b.stats,b.matches,b.achievements).bestPlayer;let r="";if(n){const s=nr(n.p.image,Mt()),a=n.potmCount>0?er(n.potmCount,`${n.potmCount}× Player of the Match`):"",i=n.potmCount>0?As(`${n.potmCount}× Player of the Match`):"",o=ie[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${m(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${s.isCrest?"is-crest":"is-photo"}" src="${m(s.src)}" alt="${m(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${a}
          </div>
          <div class="mvpIdentity">
            <small class="num">${m(n.p.id)} · ${m(o)} · ${m(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${m(E(n.p.name))}</h3>
            <b>${m(E(n.p.role))}</b>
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
        ${q0(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function W0(){const t=b.matches.find(d=>Zt(d)==="LIVE"),e=t||b.matches.find(d=>Zt(d)==="UPCOMING"),n=b.matches.find(d=>Zt(d)==="COMPLETED"),r=t||e||n,s=b.updates.find(d=>d.pinned)||b.updates[0],a=b.news.find(d=>d.pinned)||b.news[0],i=s||a,o=b.players.find(d=>d.id==="RDM001")||b.players[0],l=b.players.find(d=>d.id==="RDM003"),c=b.players.find(d=>d.id==="RDM006"),u=[o,l,c].filter(Boolean),p=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${t?"Live Matchday":e?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${m(r.date||"Scheduled")}${r.time?" · "+m(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${m(E(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${m(E(r.venueName||r.venue||J.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${b.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${m(E(J.motto))}</div>
      <div class="heroTicketBottom">
        <span>${m(J.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${b.loadError?`<div class="infoBanner"><span>${m(b.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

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
              <h1 class="heroDisplayTitle">${m(E(J.orgName))}</h1>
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
          <span class="kpiIconBox" aria-hidden="true">${Qt("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${rr("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Qt("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${b.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Qt("gallery")}</span>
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
              <h2 class="sectionTitle">${i?m(E(i.title||"Team Update")):"Team Announcements"}</h2>
            </div>
          </div>
          ${i?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${m(E(i.text||""))}</p>
            ${i.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${m(i.date)}</p>`:""}
          `:'<p class="sectionSub" style="margin-top:4px;">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        <div class="apkCardBottomAction">
          ${s!=null&&s.url&&te(s.url)?`<button type="button" class="btnSecondary btnSm" data-ext-url="${m(te(s.url))}">Open Link</button>`:""}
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
        ${u.map(d=>{const h=rn(d.image),f=ie[d.id]||d.id;return`
            <button type="button" class="leaderCard" data-open-player="${m(d.id)}">
              <div class="leaderCardTop">
                <img class="${h.cls}" src="${m(h.src)}" alt="${m(d.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
                <span class="metaCode">${m(d.jersey?"#"+d.jersey:f)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${m(E(d.role))}</div>
                <div class="leaderCardTitle">${m(E(d.name))}</div>
                ${d.detail?`<div class="leaderCardSub">${m(E(d.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
      <div class="apkCardBottomAction">
        <button type="button" class="btnGhost btnSm" data-public-tab="squad">Full Squad ›</button>
      </div>
    </section>

    ${H0()}
    ${j0()}
  `}function j0(){var t,e,n,r;try{const s=Array.isArray(b.players)?b.players:[],a=Array.isArray(b.matches)?b.matches:[],i=Array.isArray(b.honours)?b.honours:[],o=tr(s,b.stats||[],a,b.achievements||[]),l=Array.isArray(o==null?void 0:o.ranked)?o.ranked:[],c=$s(a)||{},u={BATSMAN:0,ALLROUNDER:0,BOWLER:0,LEADERS:0};s.forEach(R=>{const N=String((R==null?void 0:R.role)||"").toUpperCase();(N.includes("CAPTAIN")||N.includes("KEEPER")||N.includes("WK"))&&u.LEADERS++,N.includes("ALL-ROUNDER")||N.includes("ALL ROUNDER")?u.ALLROUNDER++:N.includes("BOWLER")?u.BOWLER++:(N.includes("BATSMAN")||N.includes("BATTER"))&&u.BATSMAN++});const p=Math.max(1,s.length||17),d=Number(c.played||0),h=Number(c.wins||0),f=Number(c.losses||0),v=typeof c.winPctNum=="number"&&Number.isFinite(c.winPctNum)?c.winPctNum:0,g=d>0&&typeof c.winPctText=="string"&&c.winPctText!=="—"?c.winPctText:"—",S=Array.isArray(c.recentForm)?c.recentForm.slice(0,5):[],w=2*Math.PI*30,k=d>0?Math.max(0,Math.min(1,v/100)):.72,$=w*(1-k),A=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.runs)||0)},_=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.highScore)||0)},q=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.wickets)||0)},C=R=>{var N;return Number(((N=R==null?void 0:R.s)==null?void 0:N.matches)||0)},T=R=>Number((R==null?void 0:R.mvpPoints)||0),D=[...l].sort((R,N)=>A(N)-A(R)||_(N)-_(R)||T(N)-T(R)),z=[...l].sort((R,N)=>q(N)-q(R)||C(N)-C(R)||T(N)-T(R)),M=D[0]||null,I=z.find(R=>{var N,X;return((N=R==null?void 0:R.p)==null?void 0:N.id)!==((X=M==null?void 0:M.p)==null?void 0:X.id)&&q(R)>0})||z[0]||null,Q=(o==null?void 0:o.bestPlayer)||l[0]||null,L=l.reduce((R,N)=>R+A(N),0),F=l.reduce((R,N)=>R+q(N),0),j=[{year:"2024",title:"MPL Champions",img:"assets/trophy-2024.png"},{year:"2025",title:"Defending Winners",img:"assets/trophy-2025.png"},{year:"2026",title:"Season Honours",img:"assets/trophy-2026.png"}];i.slice(0,3).forEach((R,N)=>{!j[N]||!R||(R.year&&(j[N].year=String(R.year)),R.title&&(j[N].title=String(R.title)))});const ot=(R,N,X,rt,Z,et)=>{if(!(Z!=null&&Z.p))return"";const dt=rn(Z.p.image);return`
        <button type="button" class="apkSpotCard ${et}" data-open-player="${m(Z.p.id)}">
          <div class="apkSpotTop">
            <span class="apkSpotLabel">${m(R)}</span>
            <span class="apkSpotCode num">${m(Z.p.id||"")}</span>
          </div>
          <div class="apkSpotRow">
            <img class="apkSpotAvatar ${dt.cls}" src="${m(dt.src)}" alt="${m(Z.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            <div class="apkSpotMeta">
              <strong>${m(E(Z.p.name))}</strong>
              <span>${m(rt)}</span>
            </div>
            <div class="apkSpotStat">
              <b class="num">${m(N)}</b>
              <small>${m(X)}</small>
            </div>
          </div>
        </button>
      `},x=M?`${E(((t=M.p)==null?void 0:t.role)||"Batter")}${_(M)>0?` · HS ${_(M)}`:""}`:"Batter",y=I?`${E(((e=I.p)==null?void 0:e.role)||"Bowler")}${(n=I.s)!=null&&n.bestBowling?` · Best ${I.s.bestBowling}`:""}`:"Bowler",W=Q?`${E(((r=Q.p)==null?void 0:r.role)||"All-Rounder")}${Q.potmCount>0?` · ${Q.potmCount}× POTM`:""}`:"Core Impact";return`
      <section class="apkProSection" aria-label="Quick Matchday Access">
        <div class="apkQuickGrid">
          <button type="button" class="apkQuickTile" data-public-tab="matches">
            <span class="apkQuickIcon" aria-hidden="true">${Qt("matches")}</span>
            <span class="apkQuickKicker">Center</span>
            <strong>Matches</strong>
            <small class="num">${a.length} Logged</small>
          </button>
          <button type="button" class="apkQuickTile" data-open-subpage="xi">
            <span class="apkQuickIcon" aria-hidden="true">${Qt("xi")}</span>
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
                  stroke-dasharray="${w.toFixed(1)}" stroke-dashoffset="${$.toFixed(1)}" transform="rotate(-90 37 37)"/>
              </svg>
              <div class="apkRingCenter">
                <strong class="num">${m(g)}</strong>
                <span>Win Rate</span>
              </div>
            </div>
            <div class="apkIntelNums">
              <div><span>Runs</span><strong class="num">${L>0?L:"—"}</strong></div>
              <div><span>Wickets</span><strong class="num">${F>0?F:"—"}</strong></div>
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
            <span class="num">${s.length} Players</span>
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
          ${(()=>{var Z,et,dt,G,B,O;const R=A(M)>0,N=q(I)>0,X=T(Q)>0;if(!R&&!N&&!X)return ot("Team Captain · Lead",`${s.length}`,"Squad",x,M,"is-bat");const rt=[];return rt.push(ot("Batting Leader",R?String(A(M)):"—","Runs",x,M,"is-bat")),(N||((Z=I==null?void 0:I.p)==null?void 0:Z.id)!==((et=M==null?void 0:M.p)==null?void 0:et.id))&&rt.push(ot("Bowling Leader",N?String(q(I)):"—","Wkts",y,I,"is-bowl")),Q&&((dt=Q.p)==null?void 0:dt.id)!==((G=M==null?void 0:M.p)==null?void 0:G.id)&&((B=Q.p)==null?void 0:B.id)!==((O=I==null?void 0:I.p)==null?void 0:O.id)&&X&&rt.push(ot("Core Impact",String(T(Q)),"MVP",W,Q,"is-mvp")),rt.join("")})()}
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
              ${j.map((R,N)=>`
                <button type="button" class="apkTrophyCard ${N===1?"is-featured":""}" data-open-subpage="honours">
                  <span class="apkTrophyYear num">${m(R.year)}</span>
                  <div class="apkTrophyStage">
                    <img src="${m(R.img)}" alt="${m(R.year+" "+R.title)}" loading="lazy" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
                  </div>
                  <strong class="apkTrophyLabel">${m(E(R.title))}</strong>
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
    `}catch(s){return console.warn("renderApkProShowcaseSections skipped:",s),""}}function Jr(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${m(e)}</span>`}function Hc(t){var h,f,v,g,S,w;const e=Zt(t),n=e==="LIVE",r=E(t.matchStatus||t.status||"Match"),s=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(E).join(" · "),a=t.potm?Dc(t.potm,b.players):null,i=E(a?a.name:t.potm||""),o=a?nr(a.image,Mt()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?$n(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),u=!!(Dt()&&t._docId&&(n||e==="UPCOMING")),p=!!(t._docId&&(e==="COMPLETED"||!n&&(t.ourScore||t.oppScore))),d=l&&(n||l.hasLiveState)?`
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
          <strong>${m(((v=l.live)==null?void 0:v.nstr)||((g=l.nonStrikerRow)==null?void 0:g.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${m(((S=l.live)==null?void 0:S.bwl)||((w=l.bowlerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${se(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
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
        <strong>RDM vs ${m(E(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${m(r)}</span>`}
      </div>
      ${s?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${m(s)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${m(t.ourScore||"0/0")}${t.ourOvers?` (${m(t.ourOvers)})`:""}</span>
          <span>${m(E(t.opponent||"Opp"))}: ${m(t.oppScore||"0/0")}${t.oppOvers?` (${m(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${d}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${m(E(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?a?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${m(a.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${m(o.src)}" alt="${m(i)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${er(1,`Player of the Match: ${i}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${As("Player of the Match")}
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
  `}function xn({kicker:t,title:e,sub:n="",img:r,actionHtml:s="",tone:a="default",titleTag:i="h2"}){const o=i==="h1"?"h1":"h2";return`
    <div class="apkPageBanner ${a!=="default"?`is-${m(a)}`:""}">
      <img class="apkPageBannerImg" src="${m(r)}" alt="" aria-hidden="true" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
      <span class="apkPageBannerScrim" aria-hidden="true"></span>
      <div class="apkPageBannerBody">
        <div class="apkPageBannerCopy">
          <span class="sectionKicker">${m(t)}</span>
          <${o} class="sectionTitle">${m(e)}</${o}>
          ${n?`<p class="sectionSub">${n}</p>`:""}
        </div>
        ${s?`<div class="apkPageBannerAction">${s}</div>`:""}
      </div>
    </div>
  `}function G0(){const t=P.squadQuery.trim().toLowerCase(),e=b.players.filter(n=>{const r=String(n.role||"").toUpperCase();return P.squadFilter==="ALL"||P.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||P.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||P.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${ie[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
    ${xn({kicker:"Official Roster",title:"RDM Squad",sub:`<span class="num">${b.players.length}</span> registered players`,img:"src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg",actionHtml:'<button type="button" class="btnSecondary btnSm" data-compare-players="">Compare</button>',tone:"crimson"})}

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${m(P.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All"],["LEADERS","Leaders"],["ALLROUNDER","All-Round"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${P.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=ie[n.id]||n.id,s=rn(n.image);return`
            <button type="button" class="playerCard" data-open-player="${m(n.id)}">
              <img class="playerCardAvatar ${s.cls}" src="${m(s.src)}" alt="${m(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${m(r)}${n.jersey?" · #"+m(n.jersey):""}</span>
                <h3>${m(E(n.name))}</h3>
                <div class="playerCardRole">${m(E(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${m(E(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function V0(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",s=[`${t.losses} Lost`];t.ties>0&&s.push(`${t.ties} Tied`),t.noResult>0&&s.push(`${t.noResult} NR`);const a=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",i=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",u=t.highestScore?t.highestScore.display:"—",p=t.highestScore?`vs ${E(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",d=t.recentTrend,h=d.filter($=>$.code==="W").length,f=d.filter($=>$.code==="L").length,v=d.filter($=>$.code==="T").length,g=d.length?`Win / Loss Trend · Last ${d.length} Match${d.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",S=d.length?`${h}W · ${f}L${v?` · ${v}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",w=t.winStreak>0?"is-hot":"is-neutral",k=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${m(r)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${m(s.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${m(t.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${i}%"></i></div>
        <small class="matchSummarySub">${m(a)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${m(o)}</strong>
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
  `}function z0(){const t=$s(b.matches),e=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],n=b.matches.filter(r=>{const s=Zt(r);return P.matchesStatusFilter==="ALL"||s===P.matchesStatusFilter});return`
    ${xn({kicker:"Schedule & Results",title:"Matches Centre",sub:`${b.matches.length} official fixtures &amp; results`,img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"})}
    ${V0(t)}
    ${op()}
    ${b.matches.length?`
      <div class="filterRow filterRowAuto">
        ${e.map(([r,s,a])=>`<button type="button" class="segTab ${P.matchesStatusFilter===r?"active":""}" data-matches-status-filter="${r}">${s} (${a})</button>`).join("")}
      </div>
    `:""}
    ${n.length?`<div class="stackList">${n.map(r=>`<article class="surfaceCard">${Hc(r)}${cp(r)}</article>`).join("")}</div>`:`<div class="emptyState">${b.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
  `}function Wc(){return b.lineups.length?`<div class="stackList">${b.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${m(E(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${m(E(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((n,r)=>{const s=b.players.find(i=>i.id===n),a=`${r+1}. ${E((s==null?void 0:s.name)||n)}`;return s?`<button type="button" class="xiPlayerBtn" data-open-player="${m(n)}">${m(a)}</button>`:`<div style="padding:6px 8px;">${m(a)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(n=>{var r;return m(E(((r=b.players.find(s=>s.id===n))==null?void 0:r.name)||n))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function K0(t){const e=String((t==null?void 0:t.year)||"").trim(),n=String((t==null?void 0:t.title)||""),r=/win|champ/i.test(n),s=String((t==null?void 0:t.story)||(t==null?void 0:t.detail)||(t==null?void 0:t.note)||"").trim();return e==="2024"&&r?{status:"Champion",story:s||"Inaugural MPL title triumph in Gopalganj that launched Rehan Dominators Mahuawan’s winning legacy.",chips:["MPL Season 1","First Title"]}:e==="2025"&&r?{status:"2× Champion",story:s||"Back-to-back championship defence powered by RDM’s united 17-player squad in Mahuawan Premier League.",chips:["MPL Season 2","Title Defended"]}:e==="2026"&&!r?{status:"Finalist",story:s||"Reached the championship final and secured Runner-Up honours to extend RDM’s silverware streak.",chips:["2026 Campaign","Silver Medal"]}:{status:r?"Champion":"Honour",story:s||"Official team silverware earned by Rehan Dominators Mahuawan in competitive tournament play.",chips:[e||"Official",r?"Title Winner":"Podium Finish"]}}function Y0(){return`
    <div class="honoursGrid">
      ${b.honours.map((t,e)=>{const n=t.image||Mt(),r=!t.image||n===Mt()||n===J.logoPath||/rdm-logo/i.test(n),s=/win|champ/i.test(String(t.title||"")),a=K0(t);return`
        <article class="honourCard ${s?"is-winner":"is-runner"} ${e===1?"is-featured":""}">
          <button type="button" class="honourMediaBtn" data-zoom-src="${m(n)}" data-zoom-cap="${m(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${r?"is-crest":""}" src="${m(n)}" alt="${m(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourBadgeRow">
              <span class="honourYearBadge num">${m(t.year)}</span>
              <span class="honourStatusTag">${m(a.status)}</span>
            </div>
            <h3 class="honourCardTitle">${m(E(t.title))}</h3>
            <p class="honourCardSub">${m(E(t.sub))}</p>
            <p class="honourCardStory">${m(a.story)}</p>
            <div class="honourChipRow">${a.chips.map(i=>`<span class="honourMetaChip">${m(i)}</span>`).join("")}</div>
          </div>
        </article>`}).join("")}
    </div>
  `}function X0(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=b.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return P.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===P.galleryAlbum});return`
    ${xn({kicker:"Team Memories",title:"Team Gallery",sub:`${b.gallery.length} team photos &amp; moments`,img:"src/assets/images/club_victory_gallery_scene_1796305990889.jpg",tone:"gold"})}

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${P.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${m(n==="ALL"?"All Photos":E(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${m(n.image)}" alt="${m(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${m(E(n.album||"Memories"))}</strong>
              <span>${m(E(n.caption||"RDM Memory"))}</span>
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
          <span>${b.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function J0(){const t=s=>{const a=String(s||"").toLowerCase();return a.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':a.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':a.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':a.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':a.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},e=te(J.captainContactUrl),n=new Set,r=[];return e&&(n.add(e.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${J.captainPhoneDisplay}`,actionLabel:"Message",url:e})),b.socials.forEach(s=>{const a=te(s.url);if(!a||n.has(a.toLowerCase()))return;n.add(a.toLowerCase());const i=E(s.displayName||s.name||"Official Channel"),o=E(s.name||""),l=o&&o.toLowerCase()!==i.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${s.name||""} ${i}`,label:i,sub:l,actionLabel:"Open",url:a})}),`
    <div class="socialChannelList">
      ${r.map(s=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(s.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${m(s.label)}</strong>
              ${s.sub?`<span>${m(s.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${m(s.url)}"><span>${m(s.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function Q0(){return`
    ${xn({kicker:"Matchday Selection",title:"Playing XI",sub:"Official matchday squad &amp; starting eleven lineups.",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",actionHtml:'<button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>',tone:"pitch"})}
    ${Wc()}
  `}function Z0(){const t=b.players.find(d=>d.id===P.detailPlayerId);if(!t)return`
      ${_e({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Xr()}
    `;const e=rn(t.image),n=b.stats.find(d=>d.playerId===t.id),r=b.availability.find(d=>d.playerId===t.id),s=ie[t.id]||t.id,a=(Array.isArray(t.socials)?t.socials:[]).filter(d=>te((d==null?void 0:d.url)||d)),i=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.ballsFaced)>0||Number(n.wickets)>0||Number(n.highScore)>0),o=String(t.name||"").trim().toUpperCase(),l=b.matches.filter(d=>{const h=String((d==null?void 0:d.potm)||"").trim().toUpperCase();return h&&(h===t.id.toUpperCase()||o&&h===o)}).length,c=Ic({stat:n,potmCount:l}),u=Ps(n==null?void 0:n.last5),p=`${J.websiteUrl}#player=${encodeURIComponent(t.id||"")}`;return`
    ${_e({title:E(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true">
          <img class="profileBackdropImg" src="src/assets/images/rdm_locker_jersey_banner_1798127649227.jpg" alt="" loading="lazy" referrerPolicy="no-referrer" onerror="this.style.display='none'">
        </div>
        <img class="fullProfileAvatar ${e.cls}" src="${m(e.src)}" alt="${m(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${m(s)} · ${m(t.id)}${t.jersey?" · #"+m(t.jersey):""}</span>
          <h1 class="fullProfileName">${m(E(t.name))}</h1>
          <div class="fullProfileRole">${m(E(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${m(E(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${m(E(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${m(E(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download ID Card PNG</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${m(t.id)}">${Je(t.id)?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${m(E(t.bio))}</p>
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
          <div class="rdmQrSvgHolder" aria-hidden="true">${Ui(p,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${m(E(t.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open verified RDM profile card (${m(s)} · ${m(t.id)})</span>
          </div>
        </div>
      </section>

      ${a.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${a.map((d,h)=>{const f=te(typeof d=="string"?d:d.url),v=typeof d=="string"?`Social ${h+1}`:d.name||`Social ${h+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${m(f)}">${m(E(v))}</button>`}).join("")}
          </div>
        </section>
      `:""}
      ${lp({player:t,stat:n})}
    </div>
    ${Xr()}
  `}function tg(){var s,a,i,o,l,c,u,p,d;const e={availability:"Player Availability",commentary:"Live Commentary",calendar:"Match Calendar",posters:"Poster Studio",leaderboards:"Season Leaderboards",points:"Points Table",bestmatch:"Best Match",mvp:"All-Time MVP",compare:"Player Compare",breakdowns:"Ground & Opponent Stats",h2h:"Head-to-Head",news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[P.morePage]||"Team Info";let n="";if(P.morePage==="availability")n=Sd({state:b});else if(P.morePage==="commentary")n=wd({state:b,parseLiveMatchState:ur});else if(P.morePage==="calendar")n=kd({state:b});else if(P.morePage==="posters")n=$d({state:b});else if(P.morePage==="leaderboards")n=Ad({state:b});else if(P.morePage==="points")n=Pd({state:b});else if(P.morePage==="bestmatch"){const h=Bc(b.matches);n=h?`
      <article class="rdmSeparateCard" data-suite-tone="amber">
        <span class="sectionKicker">Standout Contest</span>
        <h3 class="sectionTitle is-sub">RDM vs ${m(E(((s=h.match)==null?void 0:s.opponent)||"Opponent"))}</h3>
        <p class="rdmSuiteDesc">${m(E(h.reason||"Top completed team performance"))}</p>
        ${(a=h.match)!=null&&a.ourScore||(i=h.match)!=null&&i.oppScore||(o=h.match)!=null&&o.result?`<p class="rdmSuiteDesc" style="margin-top:6px;font-weight:700;color:var(--ink-primary);">${[(l=h.match)!=null&&l.ourScore?`RDM ${h.match.ourScore}`:"",(c=h.match)!=null&&c.oppScore?`${E(((u=h.match)==null?void 0:u.opponent)||"Opp")} ${h.match.oppScore}`:"",(p=h.match)!=null&&p.result?E(h.match.result):""].filter(Boolean).map(m).join(" · ")}</p>`:""}
      </article>
    `:`
      <article class="rdmSeparateCard" data-suite-tone="amber">
        <span class="sectionKicker">Standout Contest</span>
        <h3 class="sectionTitle is-sub">Best Match Spotlight</h3>
        <p class="rdmSuiteDesc">No completed match logged yet. Once scorecards are added, the standout contest highlights here automatically.</p>
      </article>
    `}else if(P.morePage==="mvp"){const f=tr(b.players,b.stats,b.matches,b.achievements).bestPlayer;n=`
      <article class="rdmSeparateCard" data-suite-tone="violet">
        <span class="sectionKicker">Impact Leader</span>
        <h3 class="sectionTitle is-sub">All-Time MVP</h3>
        ${f?`<p class="rdmSuiteDesc"><strong>${m(E(f.p.name))}</strong> · ${f.mvpPoints} MVP Pts (${f.s.runs} Runs, ${f.s.wickets} Wkts, ${f.potmCount} POTM)</p>`:'<p class="rdmSuiteDesc">Impact rankings unlock automatically as match stats and POTM awards are logged.</p>'}
      </article>
    `}else if(P.morePage==="compare"){const f=tr(b.players,b.stats,b.matches,b.achievements).bestPlayer;n=`
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Side-by-Side</span>
        <h3 class="sectionTitle is-sub">Player Compare</h3>
        <p class="rdmSuiteDesc">Compare batting, bowling, POTM, and impact numbers of any two squad members.</p>
        <div class="apkCardBottomAction">
          <button type="button" class="btnPrimary btnSm btnFull" data-compare-players="${m(((d=f==null?void 0:f.p)==null?void 0:d.id)||"")}">Compare Two Players</button>
        </div>
      </article>
    `}else if(P.morePage==="breakdowns"){const h=v0(b.matches),f=S0(b.matches),v=(g,S,w)=>`
      <div class="surfaceCard">
        <span class="sectionKicker">${m(S)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">${m(g)}</h3>
        ${w.length?`
          <div class="rdmBreakdownTableWrap">
            <table class="rdmBreakdownTable num">
              <thead><tr><th>Name</th><th class="num">P</th><th class="num">W</th><th class="num">L</th><th class="num">Win%</th></tr></thead>
              <tbody>
                ${w.map(k=>`<tr><td><strong>${m(E(k.name))}</strong></td><td class="num">${k.played}</td><td class="num">${k.won}</td><td class="num">${k.lost}</td><td class="num"><strong>${k.winPct}%</strong></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        `:'<p class="sectionSub" style="margin:0;">No completed matches recorded yet.</p>'}
      </div>
    `;n=`<div class="rdmBreakdownGrid">${v("Opponent Breakdown","Matchup Summary",h)}${v("Ground Breakdown","Venue Form Summary",f)}</div>`}else if(P.morePage==="h2h")n=`
      <article class="rdmSeparateCard" data-suite-tone="teal">
        <span class="sectionKicker">Rivalries</span>
        <h3 class="sectionTitle is-sub">Head-to-Head &amp; Opponents</h3>
        <p class="rdmSuiteDesc">Historical win/loss record against every opponent team.</p>
        ${b.opponents.length?`<div class="stackList">${b.opponents.map(f=>`
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">RDM vs ${m(E(f.name||"Opponent"))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${Number(f.played||0)} Played · ${Number(f.won||0)} Won · ${Number(f.lost||0)} Lost</span>
            </div>
            <span class="tagChip num">${Number(f.played||0)?Math.round(Number(f.won||0)/Number(f.played||1)*100):0}%</span>
          </div>
        `).join("")}</div>`:'<p class="sectionSub">No head-to-head rivalries recorded yet.</p>'}
      </article>
    `;else if(P.morePage==="news")n=b.news.length?`<div class="stackList">${b.news.map(h=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${m(E(h.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${m(E(h.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(P.morePage==="updates")n=b.updates.length?`<div class="stackList">${b.updates.map(h=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${m(E(h.category||"Official Update"))}${h.date?" · "+m(h.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${m(E(h.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${m(E(h.text||""))}</p>
            ${h.url&&te(h.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${m(te(h.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(P.morePage==="xi")n=Wc();else if(P.morePage==="records")n=b.records.length?`<div class="stackList">${b.records.map(h=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${m(E(h.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${m(E(h.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${m(E(h.value||""))}${h.player?" · "+m(E(h.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>';else if(P.morePage==="tournaments")n=`
      <article class="rdmSeparateCard" data-suite-tone="indigo">
        <span class="sectionKicker">Competitions</span>
        <h3 class="sectionTitle is-sub">Tournaments</h3>
        <p class="rdmSuiteDesc">Official tournaments &amp; season finishes.</p>
        ${b.tournaments.length?`<div class="stackList">${b.tournaments.map(f=>`
          <div class="listRowItem">
            <div>
              <strong style="font-size:0.9rem;">${m(E(f.name||"Tournament"))}</strong>
              <span style="display:block;font-size:0.76rem;color:var(--ink-muted);" class="num">${[f.season,f.position,f.venueName||f.venue].filter(Boolean).map(E).join(" · ")}</span>
            </div>
            <span class="tagChip">${m(E(f.status||"Tournament"))}</span>
          </div>
        `).join("")}</div>`:'<p class="sectionSub">No tournaments recorded yet.</p>'}
      </article>
    `;else if(P.morePage==="honours")n=Y0();else if(P.morePage==="socials")n=J0()+ip();else if(P.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${m(Mt())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:76px;height:76px;aspect-ratio:1/1;border-radius:0;background:transparent;border:0;object-fit:contain;padding:0;overflow:visible;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${m(J.founded)} · ${m(J.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${m(E(J.orgName))}</h3>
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
    `;else{const h=Ud(),f=Vn(),v=f.otaBuild?` · OTA #${f.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${m(f.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${Xe()?`You are running the native RDM Official Android App (v${m(f.currentVersion)}${m(v)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${f.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${m(f.latestVersion)} ready — ${m(f.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${Xe()?`Installed: v${m(f.currentVersion)} (Code ${Number(f.currentCode)||Ct.versionCode})${m(v)}`:`Web Version: v${m(f.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${m(f.latestVersion)} (Code ${Number(f.latestCode)||Ct.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${Tt()?f.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${m(f.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${m(f.latestVersion)})</button>`}
          <button type="button" class="${Tt()&&!f.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${h?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}const r={availability:{kicker:"Matchday Poll",sub:"Confirm your squad availability for the next game",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},commentary:{kicker:"Ball-by-Ball",sub:"Live over updates &amp; key match moments",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"default"},calendar:{kicker:"Season Schedule",sub:"Monthly fixture grid &amp; upcoming match dates",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"default"},posters:{kicker:"Share Cards",sub:"Instant matchday, MOTM &amp; champion graphics",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},leaderboards:{kicker:"Season Caps",sub:"Orange cap, purple cap, sixes &amp; economy leaders",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},points:{kicker:"Standings",sub:"Auto-calculated tournament points &amp; net run rate",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"pitch"},bestmatch:{kicker:"Standout Fixture",sub:"Top completed contest across all seasons",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"gold"},mvp:{kicker:"Impact Leader",sub:"All-time most valuable player rankings",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},compare:{kicker:"Side-by-Side",sub:"Compare batting, bowling &amp; POTM stats",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"default"},breakdowns:{kicker:"Form Breakdown",sub:"Opponent &amp; ground win percentages",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},h2h:{kicker:"Rivalries",sub:"Historical head-to-head record vs every team",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"crimson"},news:{kicker:"Team Desk",sub:"Announcements, fixtures &amp; match notices",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"crimson"},updates:{kicker:"Official Dispatch",sub:"Latest website &amp; APK releases",img:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",tone:"default"},records:{kicker:"Team Almanac",sub:"Team milestones &amp; records",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},tournaments:{kicker:"Competitions",sub:"Official season campaigns &amp; finishes",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"default"},xi:{kicker:"Matchday Selection",sub:"Starting eleven &amp; substitutes",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"pitch"},honours:{kicker:"Silverware Archive",sub:"Trophy cabinet &amp; titles won",img:"src/assets/images/rdm_trophy_hall_banner_1798126949759.jpg",tone:"gold"},socials:{kicker:"Connect",sub:"Captain desk &amp; official channels",img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"crimson"},about:{kicker:`Est. ${J.founded}`,sub:"Our journey, home turf &amp; leadership",img:"src/assets/images/portals_club_pavilion_1796305991604.jpg",tone:"default"},download:{kicker:"Android APK &amp; PWA",sub:"In-app OTA updates &amp; offline access",img:"src/assets/images/rdm_cricket_gear_hero_1798126949714.jpg",tone:"gold"}}[P.morePage]||{kicker:"Rehan Dominators Mahuawan",sub:"",img:"src/assets/images/rdm_floodlit_pitch_banner_1798127649493.jpg",tone:"default"};return`
    ${_e({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      ${xn({kicker:r.kicker,title:e,sub:r.sub,img:r.img,tone:r.tone,titleTag:"h1"})}
      ${n}
    </div>
    ${Xr()}
  `}function jc(){return`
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
  `}function Gc(){const t=b.players.length?b.players:[],e=t.find(i=>i.id===P.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||P.playerAuthSelectedId||"RDM001",r=rn(e==null?void 0:e.image),s=ie[n]||n,a=P.playerAuthTab!=="firebase";return`
    ${_e({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${m(r.src)}" alt="${m((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${m(s)} · ${m(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?m(E(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?m(E(e.role)):"Sign in to manage your RDM player profile"}</p>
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
                ${t.map(i=>{const o=ie[i.id]||i.id;return`<option value="${m(i.id)}" ${i.id===n?"selected":""}>${m(E(i.name))} · ${m(i.id)} (${m(o)})</option>`}).join("")}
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
  `}function eg(){var v;const t=P.portalPlayerId||Me();if(!t||!Je(t))return Gc();const e=b.players.find(g=>g.id===t);if(!e)return`
      ${_e({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=rn(e.image),r=b.stats.find(g=>g.playerId===e.id),s=((v=b.availability.find(g=>g.playerId===e.id))==null?void 0:v.status)||"NOT SET",a=ie[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).map((g,S)=>typeof g=="string"?{name:`Social ${S+1}`,url:g}:{name:(g==null?void 0:g.name)||`Social ${S+1}`,url:(g==null?void 0:g.url)||""}).filter(g=>te(g.url));ea(e.id)||Gn();const o=To(e.id),l=Ro(e.id),c=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.ballsFaced)>0||Number(r.wickets)>0||Number(r.highScore)>0),u=String(e.name||"").trim().toUpperCase(),p=b.matches.filter(g=>{const S=String((g==null?void 0:g.potm)||"").trim().toUpperCase();return S&&(S===e.id.toUpperCase()||u&&S===u)}).length,d=Ic({stat:r,potmCount:p}),h=Ps(r==null?void 0:r.last5),f=`${J.websiteUrl}#player=${encodeURIComponent(e.id||"")}`;return`
    ${_e({title:`${E(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${m(n.src)}" alt="${m(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${m(a)} · ${m(e.id)}${e.jersey?" · #"+m(e.jersey):""}</span>
          <h1 class="fullProfileName">${m(E(e.name))}</h1>
          <div class="fullProfileRole">${m(E(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${m(E(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${m(E(e.nick))}</p>`:""}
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${m(E(s))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+m(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?m(E(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?m(E(e.bio)):"No bio added yet."}</p>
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
              <strong style="display:block;font-size:0.88rem;">${m(E(g.name))}</strong>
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

      ${up(e)}

      <section class="surfaceCard">
        <div class="rdmQrProfileBox">
          <div class="rdmQrSvgHolder" aria-hidden="true">${Ui(f,76)}</div>
          <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
            <span class="sectionKicker">Official Player QR</span>
            <strong style="font-size:0.9rem;">${m(E(e.name))}</strong>
            <span style="font-size:0.75rem;color:var(--ink-muted);">Scan to open your public RDM profile card (${m(a)} · ${m(e.id)})</span>
          </div>
        </div>
      </section>
    </div>
    ${qc("player")}
  `}function ng(){if(!Dt())return jc();let t="";return P.adminTab==="overview"?t=`
      ${xn({kicker:"Command Centre",title:"Admin Console",sub:`Live sync · v${m(Pr())}`,img:"src/assets/images/rdm_pavilion_tunnel_bg_1798126949131.jpg",tone:"gold"})}
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${b.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${b.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${b.news.length+b.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${b.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      ${sp()}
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
            <span class="sectionKicker">APK Admin v${m(Pr())} · ${Gn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${Gn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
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
                  <strong style="display:block;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${m(a.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--muted);">${m(a.detail?a.detail+" · ":"")}${m(s(a.ts))}</span>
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
          ${b.players.map(e=>{var r;const n=((r=b.availability.find(s=>s.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${m(E(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${m(e.id)} · ${m(E(n))}</span>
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
          <h3 class="sectionTitle is-sub">Matches (${b.matches.length})</h3>
        </div>
        ${b.matches.length?b.matches.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${m(E(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${m(E(e.matchStatus||e.status||"Match"))} · ${m(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${m(e.ourScore||"0/0")} vs ${m(e.oppScore||"0/0")}`:""}</span>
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
          <h3 class="sectionTitle is-sub">Playing XI (${b.lineups.length})</h3>
        </div>
        ${b.lineups.length?b.lineups.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${m(E(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${m(E(e.match||""))}</span>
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
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${b.tournaments.length+b.records.length})</h3>
        </div>
        ${[...b.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...b.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${m(E(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${m(e._col)}${e.sub?" · "+m(E(e.sub)):""}</span>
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
        ${[...b.news.map(e=>({...e,_col:"News"})),...b.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${m(E(e.title||"Item"))}</strong>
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
          <h3 class="sectionTitle is-sub">Team Honours (${b.honours.length})</h3>
        </div>
        ${b.honours.length?b.honours.map(e=>{const n=e.image||Mt(),r=!e.image||n===Mt()||n===J.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${m(n)}" alt="${m(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:${r?"0":"50%"};object-fit:${r?"contain":"cover"};background:${r?"transparent":"var(--bg-subtle)"};border:${r?"0":"1.5px solid var(--border-strong)"};padding:0;overflow:${r?"visible":"hidden"};flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${m(e.year||"")} · ${m(E(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${m(E(e.sub||""))}</span>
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
          <h3 class="sectionTitle is-sub">Gallery Photos (${b.gallery.length})</h3>
        </div>
        ${b.gallery.length?b.gallery.map(e=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${m(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${m(E(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${m(E(e.album||"MEMORIES"))}</span>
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
        ${b.socials.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${m(E(e.displayName||e.name))}</strong>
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
            <p class="sectionSub">Latest APK: v${m(Pr())} (Code ${m(String(b.appVersionCode||Ct.versionCode))})</p>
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
    ${qc("admin")}
  `}function rg(){let t="";return P.publicTab==="home"?t=W0():P.publicTab==="squad"?t=G0():P.publicTab==="matches"?t=z0():P.publicTab==="gallery"?t=X0():t=Q0(),`
    ${_e({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Xr()}
    ${U0()}
  `}function ag(){const t=typeof navigator<"u"&&navigator.onLine===!1,e=Ga();if(!t&&e<=0)return null;const n=document.createElement("div");n.className=`offlineSyncBar${t?" is-offline":""}`;const r=t?e>0?`Offline Mode · ${e} pending change${e===1?"":"s"} queued`:"Offline Mode · Using cached team records":`Pending Cloud Sync (${e})`,s=t?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineRetry">Retry</button>':e>0?'<button type="button" class="btnSecondary btnSm" id="btnApkOfflineSyncNow">Sync Now</button>':"";n.innerHTML=`<span>${m(r)}</span>${s}`;const a=n.querySelector("#btnApkOfflineRetry");a==null||a.addEventListener("click",async()=>{if(typeof navigator<"u"&&navigator.onLine===!1){U("Still offline — check internet and retry");return}a.disabled=!0,a.textContent="Checking…";const o=await Tr();U(o.remaining===0?"Back online — data synced":`${o.remaining} update${o.remaining===1?"":"s"} still queued`),tt()});const i=n.querySelector("#btnApkOfflineSyncNow");return i==null||i.addEventListener("click",async()=>{i.disabled=!0,i.textContent="Syncing…";const o=await Tr();o.remaining===0?U(o.synced>0?`Synced ${o.synced} queued update${o.synced===1?"":"s"}`:"All data up to date"):U(`${o.remaining} update${o.remaining===1?"":"s"} still waiting`),tt()}),n}function tt(){const t=document.getElementById("appViewport");if(!t)return;let e="";P.screen==="playerDetail"?e=Z0():P.screen==="subpage"?e=tg():P.screen==="playerPortal"?e=eg():P.screen==="playerAuth"?e=Gc():P.screen==="portalAuth"?e=jc():P.screen==="admin"?e=ng():e=rg(),t.innerHTML=e+F0();const n=t.querySelector(".tabContent");if(n){const r=ag();r&&n.prepend(r)}if(og(),pp({root:t,navigateTo:$t,openPlayerDetail:r=>$t({screen:"playerDetail",detailPlayerId:r}),closeDrawer:()=>be(!1)}),zn(t),P.screen==="public"&&P.publicTab==="matches"&&P.matchesSubTab==="fixtures"){const r=document.getElementById("androidMatchTrendWrap");r&&y0(r,$s(b.matches))}}function og(){var l,c,u,p,d,h,f,v,g,S,w,k,$,A,_,q,C,T,D,z,M,I,Q,L,F,j,ot;const t=x=>document.getElementById(x);(l=t("btnStepBack"))==null||l.addEventListener("click",()=>{Uc()||$t({screen:"public",publicTab:"home"})}),(c=t("btnOpenDrawer"))==null||c.addEventListener("click",()=>{be(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",x=>{x.target.id==="drawerOverlay"&&be(!1)}),e&&n){let x=0,y=0,W=!1;n.addEventListener("touchstart",N=>{!P.drawerOpen||N.touches.length!==1||(x=N.touches[0].clientX,y=0,W=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",N=>{if(!W||N.touches.length!==1)return;const X=N.touches[0].clientX-x;y=Math.min(0,X),n.style.transform=`translateX(${y}px)`},{passive:!0});const R=()=>{W&&(W=!1,e.classList.remove("dragging"),n.style.transform="",y<=-68&&be(!1))};n.addEventListener("touchend",R,{passive:!0}),n.addEventListener("touchcancel",R,{passive:!0})}const r=async()=>{const x=await Mr();Xu({perms:x,alerts:ra(),isNative:Tt(),onAllowAll:async()=>{to();const y=await zi();return await Ki(),y},onOpenAppSettings:()=>Jd(),onOpenInstallSettings:()=>ji(),onMarkAllRead:()=>{fp(),$o()},onClearAlerts:()=>{gp(),$o()},onOpenAlertTarget:y=>$t(y)})};(u=t("btnOpenAlerts"))==null||u.addEventListener("click",()=>{r()}),(p=t("btnPickTheme"))==null||p.addEventListener("click",()=>{$a({currentTheme:P.theme,onSelectTheme:Dn})}),document.querySelectorAll("[data-pick-theme]").forEach(x=>{x.addEventListener("click",()=>{$a({currentTheme:P.theme,onSelectTheme:Dn})})}),(d=t("btnDrawerTheme"))==null||d.addEventListener("click",()=>{be(!1),$a({currentTheme:P.theme,onSelectTheme:Dn})}),document.querySelectorAll("[data-quick-theme]").forEach(x=>{x.addEventListener("click",()=>Dn(x.dataset.quickTheme))}),(h=t("btnBrandHome"))==null||h.addEventListener("click",()=>{$t({screen:"public",publicTab:"home"})}),(f=t("btnPortalPublicView"))==null||f.addEventListener("click",()=>{$t({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(x=>{x.addEventListener("click",()=>{$t({screen:"public",publicTab:"home"})})});const s=(x=null)=>{var W;be(!1);const y=Me();if(x){if(Je(x)){P.portalMode="player",P.portalPlayerId=x,$t({screen:"playerPortal"});return}P.playerLoginError="",P.playerAuthSelectedId=x,$t({screen:"playerAuth",playerAuthSelectedId:x});return}if(y&&Je(y)){P.portalMode="player",P.portalPlayerId=y,$t({screen:"playerPortal"});return}P.playerLoginError="",P.playerAuthSelectedId=P.playerAuthSelectedId||((W=b.players[0])==null?void 0:W.id)||"RDM001",$t({screen:"playerAuth",playerAuthSelectedId:P.playerAuthSelectedId})};(v=t("btnOpenPlayerPortal"))==null||v.addEventListener("click",()=>s()),(g=t("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>s()),(S=t("btnDetailPlayerPortal"))==null||S.addEventListener("click",()=>{var y;const x=((y=t("btnDetailPlayerPortal"))==null?void 0:y.dataset.detailLoginPlayer)||P.detailPlayerId;s(x)});const a=()=>{be(!1),$t({screen:Dt()?"admin":"portalAuth",adminTab:"overview"})};(w=t("btnOpenAdminPortal"))==null||w.addEventListener("click",a),(k=t("btnFooterAdminPortal"))==null||k.addEventListener("click",a),($=t("btnDownloadLatestApk"))==null||$.addEventListener("click",()=>{const x=Vn();if(Tt()){Xc(x);return}Gi(x.apkUrl||Yr()),U(`Downloading RDM Official APK v${x.latestVersion}...`)}),(A=t("btnCheckAppUpdate"))==null||A.addEventListener("click",async()=>{var y;U("Checking for latest update...");const x=await Va();if(tt(),(y=x==null?void 0:x.otaResult)!=null&&y.updated){U(`App updated silently to OTA v${x.otaResult.otaVersion||""}`);return}await In(!0)}),(_=t("btnRetrySync"))==null||_.addEventListener("click",async()=>{await Wt(),tt()}),(q=t("btnInstallWebApp"))==null||q.addEventListener("click",async()=>{await qd()&&(tt(),U("App installed"))});const i=()=>{yn({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await rl(),P.drawerOpen=!1,P.portalMode="public",P.portalPlayerId=null,P.screen==="playerPortal"?$t({screen:"playerAuth"},{replace:!0}):tt(),U("Player profile locked")}})};(C=t("btnPlayerLogout"))==null||C.addEventListener("click",i),(T=t("btnLogout"))==null||T.addEventListener("click",()=>{yn({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const x=P.portalMode==="admin";await al(),P.drawerOpen=!1,P.portalMode="public",P.portalPlayerId=null,x?$t({screen:"portalAuth"},{replace:!0}):P.screen==="admin"?$t({screen:"public",publicTab:"home"},{replace:!0}):tt(),U("Signed out")}})}),(D=t("btnTogglePw"))==null||D.addEventListener("click",()=>{const x=t("loginPassword"),y=t("btnTogglePw");if(!x||!y)return;const W=x.type==="password";x.type=W?"text":"password",y.textContent=W?"Hide":"Show"}),(z=t("rdmPortalAuthForm"))==null||z.addEventListener("submit",async x=>{var W;x.preventDefault();const y=((W=t("loginPassword"))==null?void 0:W.value)||"";P.loginBusy=!0,P.loginError="",tt();try{const R=await Mu(y);P.loginBusy=!1,U(R.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),$t({screen:"admin",adminTab:"overview"},{replace:!0})}catch(R){P.loginBusy=!1;const N=String((R==null?void 0:R.code)||(R==null?void 0:R.message)||"");N==="INVALID_ADMIN_PASSWORD"||N==="PASSWORD_REQUIRED"?P.loginError="Incorrect Admin password. Please enter the correct password.":P.loginError="Unable to unlock Admin Panel. Please try again.",tt()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(x=>{x.addEventListener("click",()=>{P.playerAuthTab=x.dataset.playerAuthTab==="firebase"?"firebase":"password",P.playerLoginError="",tt()})}),(M=t("playerLoginSelect"))==null||M.addEventListener("change",x=>{const y=String(x.target.value||"RDM001").toUpperCase();P.playerAuthSelectedId=y,P.playerLoginError="";const W=b.players.find(R=>R.id===y);if(W){const R=rn(W.image),N=t("playerLoginAvatar");N&&(N.src=R.src,N.className=R.cls,N.alt=W.name);const X=t("playerLoginMeta");X&&(X.textContent=`${ie[W.id]||W.id} · ${W.id}`);const rt=t("playerLoginTitle");rt&&(rt.textContent=E(W.name));const Z=t("playerLoginRole");Z&&(Z.textContent=E(W.role))}}),(I=t("btnTogglePlayerPw"))==null||I.addEventListener("click",()=>{const x=t("playerLoginPassword"),y=t("btnTogglePlayerPw");if(!x||!y)return;const W=x.type==="password";x.type=W?"text":"password",y.textContent=W?"Hide":"Show"}),(Q=t("btnTogglePlayerFbPw"))==null||Q.addEventListener("click",()=>{const x=t("playerFbPassword"),y=t("btnTogglePlayerFbPw");if(!x||!y)return;const W=x.type==="password";x.type=W?"text":"password",y.textContent=W?"Hide":"Show"}),(L=t("btnPlayerForgotPw"))==null||L.addEventListener("click",()=>{var y,W;const x=((W=(y=t("playerFbEmail"))==null?void 0:y.value)==null?void 0:W.trim())||"";ye({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:x,required:!0}],submitLabel:"Send Reset Link",onSubmit:async R=>{await Lu(R.email),U("Password reset email sent")}})}),(F=t("rdmPlayerPasswordForm"))==null||F.addEventListener("submit",async x=>{var R,N;x.preventDefault();const y=((R=t("playerLoginSelect"))==null?void 0:R.value)||P.playerAuthSelectedId||"RDM001",W=((N=t("playerLoginPassword"))==null?void 0:N.value)||"";P.playerAuthSelectedId=y,P.playerLoginBusy=!0,P.playerLoginError="",tt();try{const X=await Eu(y,W);P.playerLoginBusy=!1,P.portalMode="player",P.portalPlayerId=X.playerId;const rt=b.players.find(Z=>Z.id===X.playerId);U(`${E((rt==null?void 0:rt.name)||X.playerId)} profile unlocked`),$t({screen:"playerPortal"},{replace:!0})}catch(X){P.playerLoginBusy=!1;const rt=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");if(rt==="INVALID_PLAYER_PASSWORD"||rt==="PASSWORD_REQUIRED"){const Z=b.players.find(et=>et.id===y);P.playerLoginError=`Incorrect password for ${E((Z==null?void 0:Z.name)||y)}. Please try again.`}else P.playerLoginError="Unable to unlock player profile. Please try again.";tt()}}),(j=t("rdmPlayerFirebaseForm"))==null||j.addEventListener("submit",async x=>{var R,N,X;x.preventDefault();const y=((N=(R=t("playerFbEmail"))==null?void 0:R.value)==null?void 0:N.trim())||"",W=((X=t("playerFbPassword"))==null?void 0:X.value)||"";P.playerLoginBusy=!0,P.playerLoginError="",tt();try{const rt=await Tu(y,W);P.playerLoginBusy=!1,P.portalMode="player",P.portalPlayerId=rt.playerId;const Z=b.players.find(et=>et.id===rt.playerId);U(`Signed in as ${E((Z==null?void 0:Z.name)||rt.playerId)}`),$t({screen:"playerPortal"},{replace:!0})}catch(rt){P.playerLoginBusy=!1;const Z=String((rt==null?void 0:rt.message)||(rt==null?void 0:rt.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(Z)?P.playerLoginError="Invalid email or password. Please check your credentials.":P.playerLoginError=Z||"Unable to sign in with Firebase account.",tt()}}),sg(),document.querySelectorAll("[data-public-tab]").forEach(x=>{x.addEventListener("click",()=>{$t({screen:"public",publicTab:x.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(x=>{x.addEventListener("click",()=>{if(x.dataset.openSubpage==="alerts"){be(!1),r();return}$t({screen:"subpage",morePage:x.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(x=>{x.addEventListener("click",()=>{x.dataset.openPlayer&&$t({screen:"playerDetail",detailPlayerId:x.dataset.openPlayer})}),x.tagName!=="BUTTON"&&x.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&x.dataset.openPlayer&&(y.preventDefault(),$t({screen:"playerDetail",detailPlayerId:x.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(x=>{x.addEventListener("click",()=>{cg(x.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(x=>{x.addEventListener("click",()=>{Yc(x.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(x=>{x.addEventListener("click",()=>{Ms(x.dataset.openLiveScorer||"")})}),document.querySelectorAll("[data-match-poster]").forEach(x=>{x.addEventListener("click",async()=>{const y=b.matches.find(W=>W._docId===x.dataset.matchPoster);if(y)try{await Wo({match:y,liveState:ur(y),brandLogo:Mt()})}catch{U("Unable to export match poster")}})}),xd({state:b,logoPath:Mt(),showToast:U,rerender:tt}),(ot=t("btnDownloadDetailCard"))==null||ot.addEventListener("click",()=>{const x=b.players.find(y=>y.id===P.detailPlayerId);if(x)try{fl(x.id)}catch{U("Unable to export profile card")}});const o=t("squadSearchInput");o&&o.addEventListener("input",x=>{const y=x.target.selectionStart;P.squadQuery=x.target.value,tt();const W=document.getElementById("squadSearchInput");if(W){W.focus();try{W.setSelectionRange(y,y)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(x=>{x.addEventListener("click",()=>{P.squadFilter=x.dataset.squadFilter,tt()})}),document.querySelectorAll("[data-apk-role]").forEach(x=>{x.addEventListener("click",()=>{P.squadFilter=x.dataset.apkRole||"ALL",P.publicTab="squad",tt(),window.scrollTo({top:0,behavior:"smooth"})})}),document.querySelectorAll("[data-matches-sub]").forEach(x=>{x.addEventListener("click",()=>{P.matchesSubTab=x.dataset.matchesSub,tt()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(x=>{x.addEventListener("click",()=>{P.matchesStatusFilter=x.dataset.matchesStatusFilter||"ALL",tt()})}),document.querySelectorAll("[data-gallery-album]").forEach(x=>{x.addEventListener("click",()=>{P.galleryAlbum=x.dataset.galleryAlbum,tt()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(x=>{x.addEventListener("click",()=>{const W=b.gallery.filter(R=>{const N=String(R.album||"MEMORIES").toUpperCase();return P.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(N):N===P.galleryAlbum})[Number(x.dataset.zoomGallery)];W!=null&&W.image&&Ya(W.image,E(W.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(x=>{x.addEventListener("click",()=>Ya(x.dataset.zoomSrc,x.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(x=>{x.addEventListener("click",()=>bn(x.dataset.extUrl))}),ig()}function Be(t){ye({title:`Connect Sync · ${E(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await Uo(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await rl(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);tt(),U("Cloud sync connected")}})}function sg(){var o,l,c,u,p,d,h,f,v,g,S,w,k;const t=P.portalPlayerId||Me();if(P.screen!=="playerPortal"||!t||!Je(t))return;const e=b.players.find($=>$.id===t);if(!e)return;const n=$=>document.getElementById($),r=()=>qo(e.id)?!0:(Be(e),!1),s=$=>{Zu({player:e,mode:$,cloudSyncDefault:mu(e.id),verifyPassword:_u,onSavePinCloud:Bu,onChanged:()=>tt()})},a=$=>{if(!du(e.id))return $();Qu({player:e,biometricAvailable:P.biometricAvailable,onBiometricUnlock:async()=>(await tu({title:"Unlock Profile Editing",subtitle:`${E(e.name)} · Verify Biometrics`}),gu(e.id),tt(),!0),onUnlocked:()=>{tt(),$()},onOpenPasswordReset:()=>s("reset")})};(o=n("btnPlayerPortalVerify"))==null||o.addEventListener("click",()=>Be(e)),(l=n("btnPortalSetupPin"))==null||l.addEventListener("click",()=>s("setup")),(c=n("btnPortalChangePin"))==null||c.addEventListener("click",()=>s("change")),(u=n("btnPortalRemovePin"))==null||u.addEventListener("click",()=>s("remove")),(p=n("btnPortalTogglePinLock"))==null||p.addEventListener("click",()=>{Ro(e.id)?(uu(e.id),tt(),U("Profile editing locked with 4-digit PIN")):a(()=>{})}),(d=n("btnDownloadPortalCard"))==null||d.addEventListener("click",async()=>{var $;try{const A=b.stats.find(T=>T.playerId===e.id)||null,_=(($=b.availability.find(T=>T.playerId===e.id))==null?void 0:$.status)||"",q=String(e.name||"").trim().toUpperCase(),C=b.matches.filter(T=>{const D=String((T==null?void 0:T.potm)||"").trim().toUpperCase();return D&&(D===e.id.toUpperCase()||q&&D===q)}).length;await Yu({player:e,stat:A,availability:_,potmCount:C,brandLogo:Mt()})}catch{U("Unable to export profile card")}}),(h=n("btnPortalPhoto"))==null||h.addEventListener("click",()=>{r()&&a(()=>{Ku({onSaveDataUrl:async $=>{try{await _n(e.id,{image:$}),tt(),U("Profile photo updated live")}catch(A){if(zt(A)){Be(e);return}throw A}}})})}),(f=n("btnPortalResetPhoto"))==null||f.addEventListener("click",()=>{r()&&a(()=>{yn({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await _n(e.id,{image:""}),tt(),U("Photo reset to RDM logo")},onPermissionDenied:()=>Be(e)})})}),(v=n("btnPortalEditProfile"))==null||v.addEventListener("click",()=>{r()&&a(()=>{let $=null;ye({title:`Edit ${E(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async A=>{$={jersey:A.jersey,nick:A.nick,bio:A.bio},await _n(e.id,$),tt(),U("Profile updated live")},onPermissionDenied:()=>Be(e)})})}),(g=n("btnPortalEditKitSize"))==null||g.addEventListener("click",()=>{a(()=>{dp(e,()=>tt())})});const i=$=>{r()&&a(async()=>{try{await sl(e.id,$),tt(),U(`Availability: ${$}`)}catch(A){if(zt(A)){Be(e);return}U((A==null?void 0:A.message)||"Failed to save availability")}})};(S=n("btnPortalAvailYes"))==null||S.addEventListener("click",()=>i("AVAILABLE")),(w=n("btnPortalAvailNo"))==null||w.addEventListener("click",()=>i("UNAVAILABLE")),(k=n("btnPortalAddSocial"))==null||k.addEventListener("click",()=>{r()&&a(()=>{const $=Array.isArray(e.socials)?e.socials:[];if($.length>=3)return U("Maximum 3 social links allowed");ye({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async A=>{const _=te(A.url);if(!_)throw new Error("Valid https:// link required");const q=[...$,{name:A.name,url:_}].slice(0,3);await _n(e.id,{socials:q}),tt(),U("Social link added live")},onPermissionDenied:()=>Be(e)})})}),document.querySelectorAll("[data-portal-ext]").forEach($=>{$.addEventListener("click",()=>bn($.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach($=>{$.addEventListener("click",()=>{r()&&a(()=>{const A=Number($.dataset.portalDelSocial),_=Array.isArray(e.socials)?[...e.socials]:[];_.splice(A,1),yn({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await _n(e.id,{socials:_}),tt(),U("Social link removed")},onPermissionDenied:()=>Be(e)})})})})}function ig(){var t;Dt()&&(document.querySelectorAll("[data-admin-tab]").forEach(e=>{e.addEventListener("click",()=>{$t({screen:"admin",adminTab:e.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(e=>{e.addEventListener("click",()=>lg(e.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(e=>{e.addEventListener("click",()=>{const n=b.players.find(r=>r.id===e.dataset.adminEditPlayer);n&&Nt({title:`Edit ${E(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const s={...r};r.photo&&(s.image=await Ve(r.photo,700,.74)),await Du(n.id,s),tt(),U("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminRemovePlayer,r=b.players.find(a=>a.id===n),s=async()=>{await qu(n),tt(),U("Player removed")};yn({title:"Remove Player",message:`Remove ${E((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:s,onPermissionDenied:()=>Ce(s)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{Ce()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.adminEditStats,r=b.players.find(a=>a.id===n),s=b.stats.find(a=>a.playerId===n)||{};Nt({title:`Stats · ${E((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:s.matches||0},{name:"runs",label:"Runs",type:"number",value:s.runs||0},{name:"ballsFaced",label:"Balls Faced",type:"number",value:s.ballsFaced||0},{name:"highScore",label:"High Score",type:"number",value:s.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:s.wickets||0},{name:"fours",label:"Fours",type:"number",value:s.fours||0},{name:"sixes",label:"Sixes",type:"number",value:s.sixes||0},{name:"fifties",label:"50s",type:"number",value:s.fifties||0},{name:"hundreds",label:"100s",type:"number",value:s.hundreds||0},{name:"runOuts",label:"Run Outs",type:"number",value:s.runOuts||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:s.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:s.economy||0},{name:"bestBowling",label:"Best Bowling",value:s.bestBowling||""},{name:"season",label:"Season",value:s.season||"2027"}],onSubmit:async a=>{const i=o=>Number(o||0)||0;await Bt("PlayerStats",n,{playerId:n,matches:i(a.matches),runs:i(a.runs),ballsFaced:i(a.ballsFaced),highScore:i(a.highScore),wickets:i(a.wickets),fours:i(a.fours),sixes:i(a.sixes),fifties:i(a.fifties),hundreds:i(a.hundreds),runOuts:i(a.runOuts),strikeRate:i(a.strikeRate),economy:i(a.economy),bestBowling:String(a.bestBowling||"").trim(),season:String(a.season||"2027").trim()}),tt(),U("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(e=>{e.addEventListener("click",()=>{var s;const n=e.dataset.adminAvail,r=((s=b.availability.find(a=>a.playerId===n))==null?void 0:s.status)||"AVAILABLE";Nt({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async a=>{await sl(n,a.status),tt(),U("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(e=>{e.addEventListener("click",()=>{const n=b.matches.find(r=>r._docId===e.dataset.adminEditMatch);n&&zc(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(e=>{e.addEventListener("click",()=>{const n=b.lineups.find(r=>r._docId===e.dataset.adminEditLineup);n&&Vc(n)})}),document.querySelectorAll("[data-admin-edit-item]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditItem||""),r=n.indexOf(":"),s=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(s==="Tournaments"){const i=b.tournaments.find(o=>o._docId===a);if(!i)return;Nt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:i.name||"",required:!0},{name:"season",label:"Season / Year",value:i.season||""},{name:"status",label:"Status",type:"select",value:i.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:i.position||""},{name:"venueName",label:"Venue",value:i.venueName||i.venue||""}],onSubmit:async o=>{await Bt("Tournaments",i._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:i.createdMs||Date.now()}),tt(),U("Tournament updated")}})}else if(s==="TeamRecords"){const i=b.records.find(o=>o._docId===a);if(!i)return;Nt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:i.title||"",required:!0},{name:"value",label:"Record Value",value:i.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:i.player||""},{name:"season",label:"Season / Year",value:i.season||""}],onSubmit:async o=>{await Bt("TeamRecords",i._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:i.createdMs||Date.now()}),tt(),U("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminEditPost||""),r=n.indexOf(":"),s=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(s==="News"){const i=b.news.find(o=>o._docId===a);if(!i)return;Nt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!i.pinned}],onSubmit:async o=>{await Bt("News",i._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:i.createdMs||Date.now()}),tt(),U("News updated")}})}else if(s==="Updates"){const i=b.updates.find(o=>o._docId===a);if(!i)return;Nt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:i.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:i.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:i.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:i.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!i.pinned}],onSubmit:async o=>{await Bt("Updates",i._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:i.date||new Date().toISOString().slice(0,10),createdMs:i.createdMs||Date.now()}),tt(),U("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(e=>{e.addEventListener("click",()=>{const n=b.honours.find(r=>r._docId===e.dataset.adminEditHonour);n&&Nt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const s=r.photo?await Ve(r.photo,900,.78):n.image||J.logoPath;await Bt("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:s,order:n.order||99}),tt(),U("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(e=>{e.addEventListener("click",()=>{const n=b.gallery.find(r=>r._docId===e.dataset.adminEditGallery);n&&Nt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const s=r.photo?await Ve(r.photo,960,.72):n.image;await Bt("Gallery",n._docId,{image:s,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),tt(),U("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(e=>{e.addEventListener("click",()=>{const n=b.socials.find(r=>r._docId===e.dataset.adminEditSocial);n&&Nt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await Bt("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),tt(),U("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(e=>{e.addEventListener("click",async()=>{const n=String(e.dataset.adminPin||"").split(":"),r=n[0]||"",s=n[1]||"",a=n[2]||"0";if(!r||!s)return;const i=async()=>{await Hu(r,s,a==="1"),tt(),U(a==="1"?"Pinned to Home":"Unpinned")};try{await i()}catch(o){if(zt(o)){Ce(i);return}U((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(e=>{e.addEventListener("click",()=>{const n=String(e.dataset.adminDel||""),r=n.indexOf(":"),s=r>0?n.slice(0,r):"",a=r>0?n.slice(r+1):"";if(!s||!a){U("Invalid record identifier");return}const i=async()=>{await Uu(s,a),tt(),U("Deleted")};yn({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:i,onPermissionDenied:()=>Ce(i)})})}))}function Ce(t){ye({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await Ru(e.email,e.password),typeof t=="function"?await t():(tt(),U("Firebase Cloud Sync connected"))}})}function Nt(t){let e=null;ye({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>Ce(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function Vc(t=null){const e=new Map((b.availability||[]).map(u=>[u.playerId,String(u.status||"").toUpperCase()])),n=u=>{const p=e.get(u)||"";return p==="AVAILABLE"?0:p==="UNAVAILABLE"?2:1},r=[...b.players].sort((u,p)=>{const d=n(u.id)-n(p.id);return d!==0?d:Number(u.order||999)-Number(p.order||999)}),s=new Set(Array.isArray(t==null?void 0:t.players)?t.players:[]),a=new Set(Array.isArray(t==null?void 0:t.subs)?t.subs.filter(u=>!s.has(u)):[]);!t&&!s.size&&(r.filter(u=>e.get(u.id)!=="UNAVAILABLE").slice(0,11).forEach(u=>s.add(u.id)),r.filter(u=>!s.has(u.id)&&e.get(u.id)!=="UNAVAILABLE").slice(0,4).forEach(u=>a.add(u.id)));let i=(t==null?void 0:t.title)||"Playing XI",o=(t==null?void 0:t.match)||"",l=!1;const c=()=>`
    <div class="formStack">
      <label class="fieldBlock"><span>Lineup Title</span><input id="smartXiTitle" value="${m(i)}" required></label>
      <label class="fieldBlock"><span>Match / Opponent</span><input id="smartXiMatch" value="${m(o)}" placeholder="e.g. RDM vs Mahuawan Strikers"></label>
      <div class="rdmSmartXiToolbar">
        <strong class="num" style="font-size:0.82rem;">XI: ${s.size}/11 · Subs: ${a.size}/4</strong>
        <button type="button" class="btnSecondary btnSm" id="btnSmartXiAutoFill">Pick Top 11 Available</button>
      </div>
      <div class="rdmSmartXiGrid">
        ${r.map(u=>{const p=e.get(u.id)||"NOT SET",d=s.has(u.id),h=a.has(u.id),f=p==="AVAILABLE"?"Available":p==="UNAVAILABLE"?"Unavailable":"Not Set";return`
            <div class="rdmSmartXiRow${d?" is-xi":h?" is-sub":""}">
              <div class="rdmSmartXiInfo">
                <strong>${m(E(u.name))} <span style="font-weight:500;color:var(--ink-muted);">(${m(u.id)})</span></strong>
                <small>${m(E(u.role))} · ${m(f)}</small>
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
  `;Jt({title:t?"Smart Playing XI · Edit":"Smart Playing XI Selector",subtitle:"Players sorted by Match Availability — pick 11 XI + up to 4 Subs",wide:!0,bodyHtml:c(),onReady:(u,p)=>{const d=u.querySelector(".customSheetBody"),h=()=>{var v,g;i=((v=d.querySelector("#smartXiTitle"))==null?void 0:v.value)??i,o=((g=d.querySelector("#smartXiMatch"))==null?void 0:g.value)??o,d.innerHTML=c(),f()},f=()=>{var v,g,S;(v=d.querySelector("#btnSmartXiAutoFill"))==null||v.addEventListener("click",()=>{s.clear(),a.clear(),r.filter(w=>e.get(w.id)!=="UNAVAILABLE").slice(0,11).forEach(w=>s.add(w.id)),r.filter(w=>!s.has(w.id)&&e.get(w.id)!=="UNAVAILABLE").slice(0,4).forEach(w=>a.add(w.id)),h()}),d.querySelectorAll("[data-smart-xi]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartXi;if(s.has(k))s.delete(k);else{if(s.size>=11){U("Playing XI already has 11 players");return}a.delete(k),s.add(k)}h()})}),d.querySelectorAll("[data-smart-sub]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.smartSub;if(a.has(k))a.delete(k);else{if(a.size>=4){U("Maximum 4 substitutes allowed");return}s.delete(k),a.add(k)}h()})}),(g=d.querySelector("#btnSmartXiCancel"))==null||g.addEventListener("click",p),(S=d.querySelector("#btnSmartXiSave"))==null||S.addEventListener("click",async()=>{var _,q;if(l)return;const w=String(((_=d.querySelector("#smartXiTitle"))==null?void 0:_.value)||"Playing XI").trim()||"Playing XI",k=String(((q=d.querySelector("#smartXiMatch"))==null?void 0:q.value)||"").trim(),$=r.map(C=>C.id).filter(C=>s.has(C)).slice(0,11),A=r.map(C=>C.id).filter(C=>a.has(C)&&!$.includes(C)).slice(0,4);if($.length!==11){U(`Select 11 players for Playing XI (${$.length}/11 selected)`);return}l=!0;try{await Bt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:$,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),p(),tt(),U(t?"Playing XI updated":"Playing XI published")}catch(C){zt(C)?Ce(async()=>{await Bt("PlayingXI",(t==null?void 0:t._docId)||null,{title:w,match:k,players:$,subs:A,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),p(),tt(),U(t?"Playing XI updated":"Playing XI published")}):U((C==null?void 0:C.message)||"Unable to save Playing XI")}finally{l=!1}})};f()}})}function zc(t=null){Nt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await Bt("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),tt(),U("Match saved")}})}function lg(t){if(t==="liveScorer")return Ms("");if(t==="addMatch")return zc(null);if(t==="addNews")return Nt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await Bt("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),tt(),U("News added")}});if(t==="addUpdate")return Nt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await Bt("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),tt(),U("Update saved")}});if(t==="addGallery")return Nt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await Ve(e.photo,960,.72);await Bt("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),tt(),U("Photo uploaded")}});if(t==="addPlayer"){const e=b.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return Nt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const s=r.photo?await Ve(r.photo,700,.74):"",a=Date.now();await Bt("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:s,socials:[],order:b.players.length+1,active:!0,createdMs:a,updatedMs:a}),tt(),U("Player added")}})}if(t==="addLineup")return Vc(null);if(t==="addHonour")return Nt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await Ve(e.photo,900,.78):J.logoPath;await Bt("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:b.honours.length+1}),tt(),U("Honour saved")}});if(t==="addTournament")return Nt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await Bt("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),tt(),U("Tournament added")}});if(t==="addRecord")return Nt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await Bt("TeamRecords",null,{...e,createdMs:Date.now()}),tt(),U("Record saved")}});if(t==="editAppConfig")return Nt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:Pr(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(b.appVersionCode||Ct.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:b.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Yr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:O0()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!b.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await Ve(e.logoPhoto,600,.8):"";await Iu({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),tt(),U("APK update settings synced to all devices")}});if(t==="addSocial")return Nt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await Bt("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"",order:b.socials.length+1}),tt(),U("Social channel added")}})}function cg(t=""){const n=tr(b.players,b.stats,b.matches,b.achievements).ranked;if(!n.length){U("No squad players available to compare");return}let r=t&&n.some(i=>i.p.id===t)?t:n[0].p.id,s=(n.find(i=>i.p.id!==r)||n[0]).p.id;const a=()=>{const i=n.find(h=>h.p.id===r)||n[0],o=n.find(h=>h.p.id===s)||n[Math.min(1,n.length-1)]||i,l=nr(i.p.image,Mt()),c=nr(o.p.image,Mt()),u=h=>n.map(f=>`
      <option value="${m(f.p.id)}" ${f.p.id===h?"selected":""}>${m(E(f.p.name))} (${m(ie[f.p.id]||f.p.id)})</option>
    `).join(""),d=[["MVP Points",i.mvpPoints,o.mvpPoints,"high"],["Matches",i.s.matches,o.s.matches,"high"],["Runs",i.s.runs,o.s.runs,"high"],["Balls Faced",i.s.ballsFaced||0,o.s.ballsFaced||0,"high"],["High Score",i.s.highScore,o.s.highScore,"high"],["Wickets",i.s.wickets,o.s.wickets,"high"],["4s / 6s",`${i.s.fours}/${i.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",i.s.fours+i.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${i.s.fifties}/${i.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",i.s.fifties+i.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",i.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",i.s.economy||"—",o.s.economy||"—",i.s.economy>0&&o.s.economy>0?"low":"none",i.s.economy||0,o.s.economy||0],["Best Bowling",i.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",i.potmCount,o.potmCount,"high"]].map(([h,f,v,g,S,w])=>{const k=Number(S!==void 0?S:f),$=Number(w!==void 0?w:v);let A=!1,_=!1;return g==="high"||g==="none"&&S!==void 0?k>$?A=!0:$>k&&(_=!0):g==="low"&&k>0&&$>0&&(k<$?A=!0:$<k&&(_=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${A?" is-leader":""}">${m(String(f))}</div>
          <div class="compareMetricLabel">${m(h)}</div>
          <div class="compareVal num${_?" is-leader":""}">${m(String(v))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${u(i.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${u(o.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${m(l.src)}" alt="${m(i.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${i.potmCount>0?er(i.potmCount,`${i.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${m(E(i.p.name))}</strong>
            <span>${m(E(i.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${m(c.src)}" alt="${m(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${J.logoPath}'">
            ${o.potmCount>0?er(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${m(E(o.p.name))}</strong>
            <span>${m(E(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${d}</div>
    `};Jt({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:a(),onReady:i=>{const o=i.querySelector(".customSheetBody"),l=()=>{var c,u;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",p=>{r=p.target.value,o.innerHTML=a(),l()}),(u=o.querySelector("#cmpSelectB"))==null||u.addEventListener("change",p=>{s=p.target.value,o.innerHTML=a(),l()})};l()}})}const ko="RDM_SCORER_UNDO_";function Ba(t){if(!t)return[];try{const e=localStorage.getItem(`${ko}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Li(t,e){if(t)try{localStorage.setItem(`${ko}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${ko}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function Ni(t){var n,r,s,a;const e=new Set;return b.players.forEach(i=>{i!=null&&i.name&&e.add(E(i.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((s=t==null?void 0:t.bw)==null?void 0:s.R)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.O)||[]).forEach(i=>{i!=null&&i.n&&e.add(i.n)}),[...e].map(i=>`<option value="${m(i)}">`).join("")}function dg(t,e=new Set){var a,i,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),s=c=>{const u=String(c||"").trim();if(!u)return;const p=u.toLowerCase();r.has(p)||(r.add(p),n.push(u))};return b.players.forEach(c=>s(E((c==null?void 0:c.name)||""))),(((a=t==null?void 0:t.bt)==null?void 0:a.R)||[]).forEach(c=>s(c==null?void 0:c.n)),(((i=t==null?void 0:t.bt)==null?void 0:i.O)||[]).forEach(c=>s(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>s(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>s(c==null?void 0:c.n)),n.slice(0,14)}async function Kc(t,e){const n=N0(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${E(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),U("Scorecard summary copied to share!")}catch{U("Unable to copy scorecard")}}function Yc(t){const e=()=>b.matches.find(i=>i._docId===t),n=e();if(!n){U("Match not found");return}let r="strategy",s="ALL";const a=i=>{const l=Zt(i)==="LIVE",c=E(i.opponent||"Opponent"),u=$n(i),p=u.rSide.x.wd+u.rSide.x.nb+u.rSide.x.b+u.rSide.x.lb+(u.rSide.x.p||0),d=u.oSide.x.wd+u.oSide.x.nb+u.oSide.x.b+u.oSide.x.lb+(u.oSide.x.p||0),h=k0(i.partnerships||""),f=(S,w,k,$)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${m(w)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${S.map(A=>{var C;const _=A.b>0?(A.r/A.b*100).toFixed(1):"0.0",q=l&&((C=u.live)==null?void 0:C.str)&&A.n.toLowerCase()===u.live.str.toLowerCase();return`<tr><td><strong>${m(A.n)}${q?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${m(A.out||"not out")}</div></td><td><strong>${A.r}</strong></td><td>${A.b}</td><td>${A.f4}</td><td>${A.f6}</td><td>${_}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${$} (Wd ${k.wd}, Nb ${k.nb}, B ${k.b}, Lb ${k.lb}${k.p?`, Pen ${k.p}`:""})</div>
        </div>
      `,v=(S,w)=>!S||!S.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${m(w)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${S.map(k=>{const $=k.b>0?(k.r/(k.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${m(k.n)}</strong></td><td>${se(k.b)}</td><td>${k.m}</td><td>${k.r}</td><td><strong>${k.w}</strong></td><td>${$}</td></tr>`}).join("")}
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
              <small>${u.bowlerRow?`${se(u.bowlerRow.b)}-${u.bowlerRow.m}-${u.bowlerRow.r}-${u.bowlerRow.w}`:"Bowling"}</small>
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
          ${i.result?`<div><strong>Result:</strong> ${m(E(`${i.result}${i.margin?" · "+i.margin:""}`))}</div>`:""}
          ${i.potm?`<div><strong>Player of the Match:</strong> ${m(E(i.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const S=u.batters.R.length||u.batters.O.length||u.bowlers.R.length||u.bowlers.O.length,w=[...u.partnershipsHistory||[]];u.hasLiveState&&(u.partnership.r>0||u.partnership.b>0)&&w.push({k:u.batKey,w:(u.batKey==="R"?u.rSide.w:u.oSide.w)+1,b1:u.live.str||"Batter 1",b2:u.live.nstr||"Batter 2",r:u.partnership.r,b:u.partnership.b,active:!0});const k=w.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${w.map(_=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${_.w}${_.w===1?"st":_.w===2?"nd":_.w===3?"rd":"th"} wkt</strong> · ${m(_.b1)} &amp; ${m(_.b2)}${_.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${_.r} (${_.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",$=u.fow.R.length||u.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${u.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${m(u.fow.R.join(" · "))}</div>`:""}
          ${u.fow.O.length?`<div><strong>${m(c)}:</strong> ${m(u.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",A=S?"":`
        ${i.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(i.batting)}</pre></div>`:""}
        ${i.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(i.bowling)}</pre></div>`:""}
        ${h?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(h)}</pre></div>`:""}
        ${i.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${m(i.fow)}</pre></div>`:""}
      `;g=S?`${f(u.batters.R,"RDM",u.rSide.x,p)}${v(u.bowlers.O,c)}${f(u.batters.O,c,u.oSide.x,d)}${v(u.bowlers.R,"RDM")}${k}${$}`:A||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=L0(u,c);else{const S=[...u.recentBalls].reverse().filter(k=>s==="BOUNDARY"?k.code==="4"||k.code==="6":s==="WICKET"?k.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${s==="ALL"?"active":""}" data-ball-filter="ALL">All (${u.recentBalls.length})</button>
          <button type="button" class="segTab ${s==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${s==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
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
    `};Jt({title:`RDM vs ${E(n.opponent||"Opponent")}`,subtitle:`${Zt(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:a(n),onReady:(i,o)=>{const l=i.querySelector(".customSheetBody"),c=()=>{var d,h,f;l.querySelectorAll("[data-live-sc-tab]").forEach(v=>{v.addEventListener("click",()=>{r=v.dataset.liveScTab||"strategy";const g=e();g&&(l.innerHTML=a(g),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(v=>{v.addEventListener("click",()=>{s=v.dataset.ballFilter||"ALL";const g=e();g&&(l.innerHTML=a(g),c())})}),(d=l.querySelector("[data-sheet-share-scorecard]"))==null||d.addEventListener("click",()=>{const v=e();v&&Kc(v,$n(v))}),(h=l.querySelector("[data-sheet-match-poster]"))==null||h.addEventListener("click",async()=>{const v=e();if(v)try{await Wo({match:v,liveState:ur(v),brandLogo:Mt()})}catch{U("Unable to export match poster")}}),(f=l.querySelector("[data-sheet-open-scorer]"))==null||f.addEventListener("click",()=>{o(),Ms(t)})};c();const u=()=>{if(!i.isConnected){window.removeEventListener("rdm-matches-updated",u);return}const d=e();d&&(l.innerHTML=a(d),c())};window.addEventListener("rdm-matches-updated",u);const p=new MutationObserver(()=>{i.isConnected||(window.removeEventListener("rdm-matches-updated",u),p.disconnect())});p.observe(document.body,{childList:!0})}})}function Ms(t=""){if(!Dt()){U("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,s="",a="",i=!1;const o=()=>b.matches.find(d=>d._docId===e)||null,l=d=>ur(d)||So(d),c=(d,h)=>{if(!d||!h)return;const f=Ba(d);f.push(JSON.stringify(h)),Li(d,f)},u=()=>{var v,g;const d=b.matches.filter(S=>Zt(S)!=="CANCELLED"),h=(v=b.players[0])!=null&&v.name?E(b.players[0].name):"Rehan Akhtar",f=(g=b.players[2])!=null&&g.name?E(b.players[2].name):"Saif Ali";return`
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
          <datalist id="rdmScorerPlayers">${Ni(null)}</datalist>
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
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${m(E(S.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${m(E(S.matchStatus||S.status||"Match"))} · ${m(S.ourScore||"0/0")} vs ${m(S.oppScore||"0/0")} · ${m(S.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${m(S._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},p=d=>{const h=l(d),f=$n(d),v=E(d.opponent||"Opponent"),g=Ba(e).length,S=Ni(h),w=f.batKey,k=w==="R"?"O":"R",$=(h.bt[w]||[]).filter(M=>M.out==="retired hurt"||M.out==="not out"&&M.n!==h.str&&M.n!==h.nstr),A=(h.bw[k]||[]).map(M=>M.n).filter(M=>M&&M.toLowerCase()!==(h.bwl||"").toLowerCase()),_=new Set((h.bt[w]||[]).filter(M=>M.out&&M.out!=="not out"&&M.out!=="retired hurt").map(M=>M.n)),q=dg(h,_),C=n!=="NONE"?`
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
        ${A.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${A.slice(0,6).map(M=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${m(M)}">${m(M)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",D=s==="STR"?`Edit / Change Striker (${h.str||"TBA"})`:s==="NSTR"?`Edit / Change Non-Striker (${h.nstr||"TBA"})`:s==="BWL"?`Edit / Change Bowler (${h.bwl||"TBA"})`:"",z=s?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${m(D)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot" aria-label="Close edit" style="width:30px;height:30px;min-height:30px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${m(s==="STR"?h.str:s==="NSTR"?h.nstr:h.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${q.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${q.slice(0,8).map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${m(M)}">${m(M)}</button>`).join("")}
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
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${h.inn} · ${h.bat==="RDM"?"RDM Batting":`${m(v)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${h.ov} Ov${h.tgt>0?` · Target ${h.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${m(f.ourDisplay)}</span>
          <span>${m(v)}: ${m(f.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${f.tone==="win"?"is-win":f.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${m(f.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${m(f.crrText)}${f.target>0?` · RRR ${m(f.rrrText)}`:""} · P'ship ${h.pt.r} (${h.pt.b}b)</div>
        </div>
        ${h.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${h.cor||0}r)</span>${h.co.map(Jr).join("")}</div>`:""}
      </div>

      ${T}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${s==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Tap to edit</small></div>
          <strong>${m(h.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${f.strikerRow?`${f.strikerRow.r} (${f.strikerRow.b}) · ${f.strikerRow.f4}×4 ${f.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${s==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Tap to edit</small></div>
          <strong>${m(h.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${f.nonStrikerRow?`${f.nonStrikerRow.r} (${f.nonStrikerRow.b}) · ${f.nonStrikerRow.f4}×4 ${f.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${s==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small class="kdmEditHint"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Change</small></div>
          <strong>${m(h.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${f.bowlerRow?`${se(f.bowlerRow.b)}-${f.bowlerRow.m}-${f.bowlerRow.r}-${f.bowlerRow.w}`:"0.0-0-0-0"}</div>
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
            ${$.length?`<div class="kdmChipRow" style="margin-top:4px;">${$.map(M=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${m(M.n)}">${m(M.n)} (resume)</button>`).join("")}</div>`:""}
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
    `};Jt({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?p(o()):u(),onReady:(d,h)=>{const f=d.querySelector(".customSheetBody"),v=()=>{const w=e?o():null;f.innerHTML=w?p(w):u(),S()},g=async(w,k={})=>{if(i||!e)return;const $=o();if($){i=!0;try{const A=Na($,w,k);await ya(e,A),tt(),v(),k.complete&&U("Match completed & synced live!")}catch(A){zt(A)?Ce(()=>v()):U((A==null?void 0:A.message)||"Unable to sync ball")}finally{i=!1}}},S=()=>{var A,_,q,C,T,D,z,M,I,Q,L,F,j,ot,x,y,W,R,N,X,rt,Z,et,dt,G;const w=f.querySelector("#liveQuickStartForm");if(w){f.querySelectorAll("[data-qs-overs]").forEach(O=>{O.addEventListener("click",()=>{const Y=f.querySelector("#qsOversInput");Y&&(Y.value=O.dataset.qsOvers)})});const B=()=>{var ct,pt;const O=(ct=f.querySelector("#qsTossWinner"))==null?void 0:ct.value,Y=(pt=f.querySelector("#qsTossDecision"))==null?void 0:pt.value,nt=f.querySelector("#qsBattingSide");nt&&O&&Y&&(nt.value=O==="RDM"&&Y==="BAT"||O==="OPP"&&Y==="BOWL"?"RDM":"OPP")};(A=f.querySelector("#qsTossWinner"))==null||A.addEventListener("change",B),(_=f.querySelector("#qsTossDecision"))==null||_.addEventListener("change",B),w.addEventListener("submit",async O=>{if(O.preventDefault(),!i){i=!0;try{const Y=new FormData(w),nt=String(Y.get("opponent")||"").trim(),ct=Math.max(1,Math.min(50,Number(Y.get("overs"))||20)),pt=String(Y.get("tossWinner")||"RDM"),K=String(Y.get("tossDecision")||"BAT"),st=String(Y.get("battingSide")||"RDM"),gt=String(Y.get("venueName")||"Mahuawan Ground").trim(),yt=String(Y.get("striker")||"").trim(),St=String(Y.get("nonStriker")||"").trim(),H=String(Y.get("bowler")||"").trim(),V={opponent:nt,overs:ct,tossWinner:pt==="OPP"?"OPPONENT":"RDM",tossDecision:K==="BOWL"?"BOWLING":"BATTING",venueName:gt,venue:gt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},at=So(V,{battingSide:st,oversLimit:ct,tossWinner:pt,tossDecision:K,striker:yt,nonStriker:St,bowler:H}),ut={...V,...Na(V,at)};e=await ya(null,ut),tt(),v(),U("Live match started!")}catch(Y){zt(Y)?Ce(()=>v()):U((Y==null?void 0:Y.message)||"Unable to start live match")}finally{i=!1}}})}f.querySelectorAll("[data-pick-live-match]").forEach(B=>{B.addEventListener("click",()=>{e=B.dataset.pickLiveMatch,v()})});const k=o();if(!k)return;f.querySelectorAll("[data-tap-edit-slot]").forEach(B=>{B.addEventListener("click",()=>{const O=B.dataset.tapEditSlot;s=s===O?"":O,v()})}),(q=f.querySelector("#btnCloseEditSlot"))==null||q.addEventListener("click",()=>{s="",v()}),f.querySelectorAll("[data-fill-edit-name]").forEach(B=>{B.addEventListener("click",()=>{const O=f.querySelector("#inpEditSlotName");O&&(O.value=B.dataset.fillEditName)})});const $=async B=>{var ct,pt;const O=(pt=(ct=f.querySelector("#inpEditSlotName"))==null?void 0:ct.value)==null?void 0:pt.trim();if(!O){U("Enter a player name");return}const Y=l(k);c(e,Y);const nt=La(Y,s,O,B);s="",await g(nt),U(B==="RENAME"?"Player renamed":"Player switched")};(C=f.querySelector("#btnEditSlotRename"))==null||C.addEventListener("click",()=>$("RENAME")),(T=f.querySelector("#btnEditSlotReplace"))==null||T.addEventListener("click",()=>$("REPLACE")),f.querySelectorAll("[data-quick-next-bowler]").forEach(B=>{B.addEventListener("click",async()=>{const O=l(k);c(e,O),await g(La(O,"BWL",B.dataset.quickNextBowler,"REPLACE")),U(`Bowler: ${B.dataset.quickNextBowler}`)})}),(D=f.querySelector("#btnConfirmNextBowler"))==null||D.addEventListener("click",async()=>{var Y,nt;const B=(nt=(Y=f.querySelector("#inpNextBowlerPrompt"))==null?void 0:Y.value)==null?void 0:nt.trim();if(!B){U("Select next bowler");return}const O=l(k);c(e,O),await g(La(O,"BWL",B,"REPLACE"))}),f.querySelectorAll("[data-toggle-extra]").forEach(B=>{B.addEventListener("click",()=>{const O=B.dataset.toggleExtra;n=n===O?"NONE":O,n!=="NB"&&(r=!1),v()})}),(z=f.querySelector("#btnClearExtraMod"))==null||z.addEventListener("click",()=>{n="NONE",r=!1,v()}),(M=f.querySelector("#btnToggleNbBye"))==null||M.addEventListener("click",()=>{r=!r,v()}),f.querySelectorAll("[data-score-runs]").forEach(B=>{B.addEventListener("click",async()=>{const O=Number(B.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&O===0){U("Bye/Leg Bye needs at least 1 run");return}const Y=l(k);c(e,Y);const nt=Sr(Y,{runs:O,extraType:n,nbBye:r});n="NONE",r=!1,await g(nt)})}),(I=f.querySelector("[data-score-custom-5]"))==null||I.addEventListener("click",async()=>{const B=l(k);c(e,B);const O=Sr(B,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(O)}),(Q=f.querySelector("#btnScrSwapStrike"))==null||Q.addEventListener("click",async()=>{const B=l(k);c(e,B),await g(P0(B))}),(L=f.querySelector("#btnScrUndo"))==null||L.addEventListener("click",async()=>{const B=Ba(e),O=B.pop();O&&(Li(e,B),await g(JSON.parse(O)),U("Undid last action"))}),f.querySelectorAll("[data-close-subpanel]").forEach(B=>{B.addEventListener("click",()=>{a="",v()})}),(F=f.querySelector("#btnScrToggleWicket"))==null||F.addEventListener("click",()=>{a=a==="WICKET"?"":"WICKET",v()}),(j=f.querySelector("#scrDismissal"))==null||j.addEventListener("change",B=>{const O=f.querySelector("#scrOutBatterWrap");O&&(O.style.display=B.target.value==="run out"?"block":"none")}),f.querySelectorAll("[data-fill-next-batter]").forEach(B=>{B.addEventListener("click",()=>{const O=f.querySelector("#scrNextBatter");O&&(O.value=B.dataset.fillNextBatter)})}),(ot=f.querySelector("#btnScrConfirmWicket"))==null||ot.addEventListener("click",async()=>{var gt,yt,St,H,V,at,ut;const B=l(k),O=((gt=f.querySelector("#scrDismissal"))==null?void 0:gt.value)||"b",Y=((yt=f.querySelector("#scrOutSide"))==null?void 0:yt.value)||"STR",nt=((H=(St=f.querySelector("#scrFielder"))==null?void 0:St.value)==null?void 0:H.trim())||"",ct=Number((V=f.querySelector("#scrWicketRuns"))==null?void 0:V.value)||0,pt=((ut=(at=f.querySelector("#scrNextBatter"))==null?void 0:at.value)==null?void 0:ut.trim())||"";c(e,B),a="";const K=n;n="NONE",r=!1;const st=Sr(B,{runs:ct,extraType:K,isWicket:!0,dismissal:O,fielder:nt,outSide:Y,nextBatter:pt});await g(st)}),(x=f.querySelector("#btnScrRetireToggle"))==null||x.addEventListener("click",()=>{a=a==="RETIRE"?"":"RETIRE",v()}),(y=f.querySelector("#btnScrConfirmRetire"))==null||y.addEventListener("click",async()=>{var nt,ct,pt;const B=l(k),O=((nt=f.querySelector("#scrRetireWho"))==null?void 0:nt.value)||"STR",Y=((pt=(ct=f.querySelector("#scrRetireNext"))==null?void 0:ct.value)==null?void 0:pt.trim())||"";c(e,B),a="",await g(x0(B,{who:O,nextBatter:Y}))}),(W=f.querySelector("#btnScrPenaltyToggle"))==null||W.addEventListener("click",()=>{a=a==="PENALTY"?"":"PENALTY",v()}),(R=f.querySelector("#btnScrConfirmPenalty"))==null||R.addEventListener("click",async()=>{var nt,ct,pt;const B=l(k),O=Math.max(1,Number((nt=f.querySelector("#scrPenaltyRuns"))==null?void 0:nt.value)||5),Y=((pt=(ct=f.querySelector("#scrPenaltyNote"))==null?void 0:ct.value)==null?void 0:pt.trim())||"";c(e,B),a="",await g(Sr(B,{runs:O,extraType:"PEN",commentary:Y?`Penalty +${O} (${Y})`:""}))}),(N=f.querySelector("#btnScrSwitchInnings"))==null||N.addEventListener("click",()=>{a=a==="INNINGS"?"":"INNINGS",v()}),(X=f.querySelector("#btnScrConfirmInnings"))==null||X.addEventListener("click",async()=>{var Y,nt,ct,pt,K,st;const B=l(k);c(e,B),a="";const O=M0(B,{striker:((nt=(Y=f.querySelector("#scrInnStriker"))==null?void 0:Y.value)==null?void 0:nt.trim())||"",nonStriker:((pt=(ct=f.querySelector("#scrInnNonStriker"))==null?void 0:ct.value)==null?void 0:pt.trim())||"",bowler:((st=(K=f.querySelector("#scrInnBowler"))==null?void 0:K.value)==null?void 0:st.trim())||""});await g(O),U("2nd Innings started")}),(rt=f.querySelector("#btnScrFinishToggle"))==null||rt.addEventListener("click",()=>{a=a==="FINISH"?"":"FINISH",v()}),(Z=f.querySelector("#btnScrFinishPoster"))==null||Z.addEventListener("click",async()=>{try{await Wo({match:k,liveState:l(k),brandLogo:Mt()})}catch{U("Unable to export match poster")}}),(et=f.querySelector("#btnScrConfirmFinish"))==null||et.addEventListener("click",async()=>{var K,st,gt,yt;const B=l(k),O=((K=f.querySelector("#scrFinishResult"))==null?void 0:K.value)||"",Y=((gt=(st=f.querySelector("#scrFinishPotm"))==null?void 0:st.value)==null?void 0:gt.trim())||"",nt=!!((yt=f.querySelector("#scrFinishAutoSync"))!=null&&yt.checked);let ct=!!k.statsSynced;try{!ct&&localStorage.getItem(`rdm_apk_stats_synced_${e}`)==="1"&&(ct=!0)}catch{}a="";const pt=Na(k,B,{complete:!0,result:O,potm:Y});nt&&!ct&&(pt.statsSynced=!0,pt.note=k.note||"");try{if(await ya(e,pt),nt&&!ct){const St=w0({match:k,liveState:B,players:b.players,stats:b.stats});for(const H of St)await Bt("PlayerStats",H.playerId,H.payload);try{localStorage.setItem(`rdm_apk_stats_synced_${e}`,"1")}catch{}St.length?U(`Match finished · ${St.length} player stats synced!`):U("Match completed & synced live!")}else U("Match completed & synced live!");tt(),h()}catch(St){zt(St)?Ce(()=>v()):U((St==null?void 0:St.message)||"Unable to finish match")}}),(dt=f.querySelector("#btnScrShare"))==null||dt.addEventListener("click",()=>{Kc(k,$n(k))}),(G=f.querySelector("#btnScrViewPublic"))==null||G.addEventListener("click",()=>{h(),Yc(e)})};S()}})}async function Xc(t){const e=Tt(),n=e?await jd():!0;Ju({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>ji(),onSubscribeProgress:r=>zd(r),onDownload:async()=>e?await Vd(t.apkUrl||Yr()):(Gi(t.apkUrl||Yr()),U(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function In(t=!1){const e=Vn();if(!e.hasUpdate)return t&&U(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await su({checkResult:e,forcePrompt:t,onPrompt:r=>Xc(r)});return!!(n!=null&&n.prompted)}function ug(){if(Uc())return;const t=Date.now();if(t-P.lastBackPressAt<2e3){Wd();return}P.lastBackPressAt=t,U("Press back again to exit RDM Official")}function pg(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:650)}function $o(){const t=document.getElementById("btnOpenAlerts");if(!t)return;const e=kl();let n=t.querySelector(".topAlertDot");e>0&&!n?(n=document.createElement("span"),n.className="topAlertDot",n.setAttribute("aria-hidden","true"),t.appendChild(n)):e===0&&n&&n.remove()}async function hg(){Dn(P.theme),Wu(s=>{const a=(b.players||[]).find(i=>String((i==null?void 0:i.id)||"")===String(s||"").trim());return a!=null&&a.image?sr(a.image):""}),zu(),pg(),requestAnimationFrame(()=>hr());try{const s=new URLSearchParams(window.location.search).get("key")||"";if(s.trim()){const a=await cd(s);(a==null?void 0:a.role)==="admin"?(P.portalMode="admin",P.screen="portalAuth"):(a==null?void 0:a.role)==="player"&&a.playerId&&(P.portalMode="player",P.portalPlayerId=a.playerId,P.screen="playerPortal")}}catch{}const t=Cs();ht.length=0,t.screen==="public"&&(t.publicTab||"home")!=="home"?ht.push({...t,screen:"public",publicTab:"home",detailPlayerId:null},t):ht.push(t);try{window.history.replaceState({rdmIdx:ht.length-1},"",ae(t))}catch{}window.addEventListener("popstate",()=>{if(De()){cl();try{window.history.pushState({rdmIdx:ht.length-1},"",ae(ht[ht.length-1]))}catch{}return}if(P.drawerOpen){be(!1);try{window.history.pushState({rdmIdx:ht.length-1},"",ae(ht[ht.length-1]))}catch{}return}ht.length>1&&(ht.pop(),Kr(ht[ht.length-1]))}),await Hd(ug),Zd().then(s=>{P.biometricAvailable=!!s}).catch(()=>{}),window.addEventListener("rdm-pwa-ready",()=>{P.screen==="subpage"&&P.morePage==="download"&&tt()}),await Wt();const e=async()=>{try{if(await Ki(),!mp())return;if((await Mr()).allRuntimeGranted){to();return}Tt()&&(to(),await zi());return}catch{}};window.addEventListener("rdm-alerts-updated",$o);let n=Date.now(),r=!1;fr(b).catch(()=>{}),e(),Va().then(s=>{var a;(a=s==null?void 0:s.otaResult)!=null&&a.updated&&U(`Updated silently to v${s.otaResult.otaVersion||""}`),In(!1)}).catch(()=>{}),Kd(()=>{Wt().then(()=>{fr(b).catch(()=>{}),De()?r=!0:tt()}).catch(()=>{});const s=Date.now();s-n<3e4||(n=s,Va().then(()=>{In(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{Tr().catch(()=>{}),Wt().then(()=>{fr(b).catch(()=>{}),De()?r=!0:tt()}).catch(()=>{})}),window.addEventListener("offline",()=>{De()||tt()}),window.addEventListener("rdm-sync-queue-changed",()=>{De()||tt()}),window.addEventListener("rdm-overlay-closed",()=>{r&&!De()&&(r=!1,tt(),In(!1))}),Cu(()=>{fr(b).catch(()=>{});const s=document.activeElement,a=s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT");!De()&&!a?(r=!1,tt(),In(!1)):r=!0}),Nu(({role:s,playerId:a,verified:i})=>{if(i&&s==="player"&&a&&(P.portalPlayerId=a,P.screen==="playerAuth")){P.portalMode="player",$t({screen:"playerPortal"},{replace:!0}),hr();return}P.portalMode==="admin"?i&&s==="admin"?$t({screen:"admin",adminTab:"overview"},{replace:!0}):$t({screen:"portalAuth"},{replace:!0}):P.screen==="portalAuth"&&i&&s==="admin"?$t({screen:"admin",adminTab:"overview"},{replace:!0}):P.screen==="admin"&&!(i&&s==="admin")?$t({screen:"portalAuth"},{replace:!0}):P.screen==="playerPortal"&&!Je(P.portalPlayerId||Me())?$t({screen:"playerAuth",playerAuthSelectedId:P.portalPlayerId||Me()||"RDM001"},{replace:!0}):tt(),hr()}),setTimeout(()=>hr(),1200)}hg();rd();export{Co as W};
