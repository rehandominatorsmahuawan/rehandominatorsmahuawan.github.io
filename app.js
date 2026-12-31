const seed=[
['RDM001','Rehan Akhtar','Captain · All-Rounder','Right-Handed · Right-Arm Fast · Middle Order · Middle Overs','','','08'],
['RDM003','Saif Ali','Vice-Captain · All-Rounder','Both-Handed · Fast · Non-Striker Opener · All Phases','','',''],
['RDM006','Soaib Akhtar','Wicket-Keeper · Batsman','Right-Handed · Left-Arm Fast · Top Order · Finisher','','',''],
['RDM004','Akib Ansari','All-Rounder','Right-Handed · Fast · Striker Opener · Middle + Death','','',''],
['RDM002','Asif Ali','Batsman','Right-Handed · Top Order','','',''],
['RDM007','Wasim','All-Rounder','Right-Handed · Fast · Top Order · All Phases','','',''],
['RDM008','Jubed','Batsman','Right-Handed · Middle Order','','',''],
['RDM010','Gulam','All-Rounder','Right-Handed · Fast · Finisher · Emergency Bowling','','',''],
['RDM011','Sahil Ansari','Batsman','Right-Handed · Middle Order','','','57'],
['RDM005','Sahil Ali','Batsman','Right-Handed · Middle Order · Finisher','','','02'],
['RDM012','Lucky','All-Rounder','Right-Handed · Fast · Middle Order · Middle Overs','','',''],
['RDM016','Kaif Lefty','Batsman','Left-Handed · Middle Order','','',''],
['RDM009','SK. Hanif','Batsman','Right-Handed · Finisher','','',''],
['RDM013','Abushad','All-Rounder','Right-Handed · Fast · Middle Order + Finisher · Middle + Death','','',''],
['RDM014','Sabre Alam','Batsman','Right-Handed · Finisher','','',''],
['RDM015','Zishan','Batsman','Right-Handed · Finisher','','',''],
['RDM017','Javed','Batsman','Right-Handed · Finisher','','','']
];

const PLAYER_CODES={"RDM001":"RA08","RDM003":"SA-V","RDM006":"SO-WK","RDM004":"AKA","RDM002":"ASI","RDM007":"WSM","RDM008":"JBD","RDM010":"GLM","RDM011":"SHA57","RDM005":"SAL02","RDM012":"LKY","RDM016":"KLF","RDM009":"SKH","RDM013":"ABS","RDM014":"SBA","RDM015":"ZSN","RDM017":"JVD"};
const playerCode=id=>PLAYER_CODES[id]||"RDM";
const playerDefaults={
'RDM001':{nick:'The Skipper',bio:'Captain and all-rounder who leads from the front with discipline, confidence, and team-first cricket.'},
'RDM002':{nick:'The Anchor',bio:'A reliable top-order batsman who values a solid start, smart shot selection, and steady runs.'},
'RDM003':{nick:'The Game Changer',bio:'Vice-captain and all-rounder who brings flexibility, energy, and impact through every phase of the game.'},
'RDM004':{nick:'The Attacker',bio:'An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure.'},
'RDM005':{nick:'The Finisher',bio:'A calm middle-order batsman who backs his shots and looks to finish innings with confidence.'},
'RDM006':{nick:'The Gloveman',bio:'The team main wicket-keeper and a versatile batsman who adds energy, awareness, and balance to the squad.'},
'RDM007':{nick:'The Complete Package',bio:'A top-order all-rounder who contributes with bat and ball across every phase of the match.'},
'RDM008':{nick:'The Middle Rock',bio:'A dependable middle-order batsman focused on building partnerships and keeping the innings moving.'},
'RDM009':{nick:'The Closer',bio:'A finisher who enjoys pressure moments and looks to give the team a strong end to the innings.'},
'RDM010':{nick:'The Impact Player',bio:'A useful all-rounder and finisher who changes momentum with quick runs and emergency bowling.'},
'RDM011':{nick:'The Middle Order Maestro',bio:'A right-handed middle-order batsman who adds stability and depth to the batting line-up.'},
'RDM012':{nick:'The All-Rounder',bio:'A versatile all-rounder who contributes with bat or ball whenever the team needs him.'},
'RDM013':{nick:'The Utility Ace',bio:'A flexible all-rounder who finishes with the bat and handles important middle or death overs.'},
'RDM014':{nick:'The Power Finisher',bio:'A batsman with a finisher role who looks to add quick runs and instant impact.'},
'RDM015':{nick:'The Last-Over Hitter',bio:'A finisher who plays with fearless intent in high-pressure batting moments.'},
'RDM016':{nick:'The Lefty',bio:'A left-handed middle-order batsman who adds variety and balance to the batting line-up.'},
'RDM017':{nick:'The Finisher',bio:'A right-handed batsman who specialises in the finisher role and closes innings strongly.'}
};
const K='RDM_V33_DATA',SK='RDM_V33_SESSION';
const fresh=()=>({players:seed.map(x=>({id:x[0],name:x[1],role:x[2],detail:x[3],pass:x[4],image:x[5],jersey:x[6],nick:(playerDefaults[x[0]]?.nick||''),bio:(playerDefaults[x[0]]?.bio||''),socials:[]})),matches:[],news:[],gallery:[],honours:[{year:'2024',title:'Winner',sub:'Mahuawan Premier League 1',image:'assets/trophy-2024.png'},{year:'2025',title:'Winner',sub:'Mahuawan Premier League 2',image:'assets/trophy-2025.png'},{year:'2026',title:'Runner-Up',sub:'Tournament Name · To Be Added',image:'assets/trophy-2026.png'}],socials:[{name:'Instagram',url:'',icon:'IG',image:''},{name:'Facebook',url:'',icon:'f',image:''},{name:'YouTube',url:'https://www.youtube.com/@rehan_dominators_mahuawan',icon:'▶',image:''},{name:'Telegram',url:'',icon:'✈',image:''},{name:'WhatsApp',url:'https://wa.me/918521254605',icon:'◉',image:''}]});
let D;try{D=JSON.parse(localStorage.getItem(K))||fresh()}catch{D=fresh()}
// Repair incomplete/blank saved data automatically
if(!D||!Array.isArray(D.players)||D.players.length===0){D=fresh();saveLater=true}else{var saveLater=false}
if(!Array.isArray(D.honours)||D.honours.length===0)D.honours=fresh().honours;

if(!Array.isArray(D.socials)||D.socials.length===0)D.socials=fresh().socials;
// V6.8.95 — canonical 17-player RDM squad. No permanent PLAYING/SUBSTITUTE labels.
const rdmRoster2026=Object.fromEntries(seed.map((x,i)=>[x[0],{id:x[0],name:x[1],role:x[2],detail:x[3],image:x[5],jersey:x[6],order:i+1}]));
function rdmRepairRoster2026(preserveCustom=true){
 if(!Array.isArray(D.players))D.players=[];
 const byId=new Map();
 D.players.forEach(p=>{if(p&&p.id)byId.set(p.id,p);});
 const normUpper=(cur,canonical)=>{
   const s=String(cur||'').trim();
   if(!s)return canonical;
   const fold=v=>v.toUpperCase().replace(/[•·]/g,'·').replace(/\s+/g,' ').trim();
   if(s===s.toUpperCase()&&fold(s)===fold(canonical))return canonical;
   return cur;
 };
 for(const x of seed){
   const c=rdmRoster2026[x[0]];
   let p=byId.get(x[0]);
   if(!p){
     p={id:x[0],name:x[1],role:x[2],detail:x[3],pass:x[4],image:x[5],jersey:x[6],nick:'',bio:'',socials:[],order:c.order,active:true};
     byId.set(x[0],p);
   }else{
     p.name=!preserveCustom||!String(p.name||'').trim()?c.name:normUpper(p.name,c.name);
     p.role=!preserveCustom||!String(p.role||'').trim()?c.role:normUpper(p.role,c.role);
     p.detail=!preserveCustom||!String(p.detail||'').trim()?c.detail:normUpper(p.detail,c.detail);
     if(typeof p.order!=='number')p.order=c.order;
     if(c.jersey&&!p.jersey)p.jersey=c.jersey;
   }
   if(/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(String(p.image||'')))p.image='';
   const d=playerDefaults[p.id];
   if(d){
     p.nick=!p.nick?d.nick:normUpper(p.nick,d.nick);
     if(!p.bio||(p.bio===p.bio.toUpperCase()&&/[A-Z]{4,}/.test(p.bio)&&p.bio.split(/\s+/).length>=8))p.bio=d.bio;
   }
 }
 D.players=[...byId.values()].filter(p=>p&&p.id&&p.active!==false).sort((a,b)=>(Number(a.order)||rdmRoster2026[a.id]?.order||999)-(Number(b.order)||rdmRoster2026[b.id]?.order||999));
}
rdmRepairRoster2026(true);
const requiredSocials=fresh().socials;
requiredSocials.forEach(def=>{
  const key=def.name.toUpperCase();
  let found=D.socials.find(x=>String((Array.isArray(x)?x[0]:x.name)||'').toUpperCase().includes(key));
  if(!found)D.socials.push({...def});
  else if(!Array.isArray(found)){
    if(found.name&&found.name===found.name.toUpperCase()&&found.name.toUpperCase()===key)found.name=def.name;
    if(found.image===undefined)found.image='';
    if(!found.icon)found.icon=def.icon;
  }
});
D.honours.forEach(h=>{
  if(!h||typeof h!=='object')return;
  if(h.title==='WINNER')h.title='Winner';
  if(h.title==='RUNNER-UP')h.title='Runner-Up';
  if(h.sub==='MAHUAWAN PREMIER LEAGUE 1')h.sub='Mahuawan Premier League 1';
  if(h.sub==='MAHUAWAN PREMIER LEAGUE 2')h.sub='Mahuawan Premier League 2';
  if(h.sub==='TOURNAMENT NAME • TO BE ADDED')h.sub='Tournament Name · To Be Added';
});
D.players.forEach(p=>{const d=playerDefaults[p.id];if(d){if(!p.nick)p.nick=d.nick;if(!p.bio)p.bio=d.bio;}});if(!Array.isArray(D.matches))D.matches=[];if(!Array.isArray(D.news))D.news=[];if(!Array.isArray(D.gallery))D.gallery=[];let session=null;try{session=JSON.parse(localStorage.getItem(SK))}catch{}let loginMode='player',editMode='',editObj=null;
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],save=()=>localStorage.setItem(K,JSON.stringify(D));
function mini(s=''){
  const str=String(s??'').trim();
  if(!str)return '';
  const map={'ᴀ':'A','ʙ':'B','ᴄ':'C','ᴅ':'D','ᴇ':'E','ꜰ':'F','ɢ':'G','ʜ':'H','ɪ':'I','ᴊ':'J','ᴋ':'K','ʟ':'L','ᴍ':'M','ɴ':'N','ᴏ':'O','ᴘ':'P','ǫ':'Q','ʀ':'R','ꜱ':'S','ᴛ':'T','ᴜ':'U','ᴠ':'V','ᴡ':'W','ʏ':'Y','ᴢ':'Z'};
  const ascii=str.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,c=>map[c]||c).replace(/•/g,'·');
  if(/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(ascii))return ascii.toUpperCase();
  if(ascii===ascii.toUpperCase()&&/[A-Z]{2,}/.test(ascii)){
    const words=ascii.split(/\s+/);
    const isSentence=words.length>=7||(words.length>=5&&/[.,!?]/.test(ascii));
    if(isSentence){
      let out=ascii.toLowerCase().replace(/(^|[.!?]\s+)([a-z])/g,(m,pre,ch)=>pre+ch.toUpperCase());
      return out
        .replace(/\b(rdm|xi|h2h|mpl|potm|nr|pwa|apk|t20)\b/gi,m=>m.toUpperCase())
        .replace(/\b(mahuawan|gopalganj|bihar)\b/gi,m=>m[0].toUpperCase()+m.slice(1).toLowerCase())
        .replace(/\bsk\./gi,'SK.');
    }
    let out=ascii.toLowerCase().replace(/\b([a-z])/g,(m,c,idx,full)=>{
      const w=full.slice(idx).match(/^[a-z]+/i)?.[0]||'';
      if(idx>0&&['and','or','of','the','in','on','to','for','at','by','vs','is'].includes(w.toLowerCase()))return w.toLowerCase().charAt(0);
      return c.toUpperCase();
    });
    return out.replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr|Pwa|Apk|T20)\b/gi,m=>m.toUpperCase()).replace(/\bSk\./gi,'SK.');
  }
  return ascii;
}
function miniId(s=''){return String(s??'').toUpperCase()}function toast(t){let x=q('#toast');x.textContent=t;x.classList.add('show');setTimeout(()=>x.classList.remove('show'),1600)}
function rdmSocialSvg(name=''){
  const n=String(name||'').toUpperCase();
  if(n.includes('WHATSAPP'))return '<svg class="socialBrandSvg is-wa" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>';
  if(n.includes('FACEBOOK'))return '<svg class="socialBrandSvg is-fb" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>';
  if(n.includes('YOUTUBE'))return '<svg class="socialBrandSvg is-yt" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4.2" fill="#FF0000"/><polygon points="10,9 16,12 10,15" fill="#fff"/></svg>';
  if(n.includes('TELEGRAM'))return '<svg class="socialBrandSvg is-tg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>';
  if(n.includes('INSTAGRAM'))return '<svg class="socialBrandSvg is-ig" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="rdmIgGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#F58529"/><stop offset="45%" stop-color="#DD2A7B"/><stop offset="78%" stop-color="#8134AF"/><stop offset="100%" stop-color="#515BD4"/></linearGradient></defs><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#rdmIgGrad)"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="17.2" cy="6.8" r="1.15" fill="#fff"/></svg>';
  return '';
}
window.rdmSocialSvg=rdmSocialSvg;
const VALID_PUBLIC_PAGES=new Set(['home','squad','matches','commentary','calendar','posters','records','squadstats','points','bestmatch','mvp','compare','playerrecords','teamrecords','partnerships','tournaments','h2h','lineup','availability','honours','socials','gallery','news','updates','download']);
const MATCH_HUB_OPTIONS=[
  ['matches','Fixtures & Results'],
  ['lineup','Playing XI'],
  ['tournaments','Tournaments'],
  ['points','Points Table'],
  ['h2h','Head-to-Head & Grounds'],
  ['bestmatch','Best Match'],
  ['commentary','Live Commentary'],
  ['calendar','Match Calendar'],
  ['availability','Player Availability']
];
const RECORDS_HUB_OPTIONS=[
  ['records','Season Leaderboards'],
  ['squadstats','Squad Career Stats'],
  ['mvp','All-Time MVP'],
  ['compare','Player Compare'],
  ['playerrecords','Player Records'],
  ['teamrecords','Team Records'],
  ['partnerships','Partnerships']
];
const MATCH_HUB_SET=new Set(MATCH_HUB_OPTIONS.map(x=>x[0]));
const RECORDS_HUB_SET=new Set(RECORDS_HUB_OPTIONS.map(x=>x[0]));

let __rdmDockedSeason=null;
function restoreDockedSeason(){
  if(!__rdmDockedSeason)return;
  const {el,parent,next}=__rdmDockedSeason;
  __rdmDockedSeason=null;
  if(!el||!parent)return;
  el.classList.remove('rdmHubSeasonSlot');
  if(next&&next.parentNode===parent)parent.insertBefore(el,next);
  else parent.appendChild(el);
}

function syncHubSelector(pageId){
  const bar=document.getElementById('rdmHubBar');
  if(!bar)return;
  restoreDockedSeason();
  const sec=document.getElementById(pageId);
  const opts=MATCH_HUB_SET.has(pageId)?MATCH_HUB_OPTIONS:(RECORDS_HUB_SET.has(pageId)?RECORDS_HUB_OPTIONS:null);
  if(!opts||!sec){
    bar.hidden=true;
    bar.classList.remove('rdmDualSelectRow');
    bar.innerHTML='';
    return;
  }
  bar.hidden=false;
  const aria=MATCH_HUB_SET.has(pageId)?'Switch Matches view':'Switch Records view';
  bar.innerHTML=`<div class="rdmHubMainSlot"><select id="rdmHubSelect" class="rdmHubSelect" aria-label="${aria}">${opts.map(([v,lbl])=>`<option value="${v}"${v===pageId?' selected':''}>${lbl}</option>`).join('')}</select></div>`;
  const seasonEl=pageId==='records'?document.getElementById('seasonFilters'):(pageId==='squadstats'?document.getElementById('squadSeasonFilters'):null);
  if(seasonEl&&seasonEl.parentNode){
    __rdmDockedSeason={el:seasonEl,parent:seasonEl.parentNode,next:seasonEl.nextSibling};
    seasonEl.classList.add('rdmHubSeasonSlot');
    bar.appendChild(seasonEl);
    bar.classList.add('rdmDualSelectRow');
  }else{
    bar.classList.remove('rdmDualSelectRow');
  }
  const head=sec.querySelector(':scope > .sectionHead');
  if(head&&head.nextSibling!==bar){
    head.after(bar);
  }else if(!head&&sec.firstChild!==bar){
    sec.prepend(bar);
  }
  bar.querySelector('#rdmHubSelect')?.addEventListener('change',e=>{
    if(e.target.value)go(e.target.value);
  });
  window.rdmEnhanceSelects?.(bar);
}

let __rdmCurrentPublicPage='home';
function go(id,opts={}){
  const role=window.__rdmUrlKeyRole||'public';
  if(id==='leaderboards')id='records';
  if(id==='breakdown')id='h2h';
  if(id==='xi')id='lineup';
  if(role==='admin'){id='admin';}
  else if(role==='player'){id='profile';}
  else if(id==='admin'||id==='profile'||!VALID_PUBLIC_PAGES.has(id)){id='home';}
  const prevPage=__rdmCurrentPublicPage;
  if(role==='public')__rdmCurrentPublicPage=id;
  qa('.page').forEach(x=>x.classList.toggle('active',x.id===id));
  const navHighlight=MATCH_HUB_SET.has(id)?'matches':(RECORDS_HUB_SET.has(id)?'records':id);
  qa('.nav button').forEach(x=>{
    const on=x.dataset.page===id||x.dataset.page===navHighlight;
    x.classList.toggle('active',on);
    if(on){
      x.setAttribute('aria-current','page');
      try{x.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});}catch{}
    }else{
      x.removeAttribute('aria-current');
    }
  });
  syncHubSelector(id);
  if(role==='public'&&opts.updateHash!==false&&!String(location.hash||'').startsWith('#player=')){
    const targetHash=id==='home'?'':'#'+id;
    const nextUrl=location.pathname+location.search+targetHash;
    if((location.hash||'')!==targetHash){
      try{
        // Standard app navigation: keep max 1 tab above Home so Back goes straight to Home instead of replaying every visited tab
        if(prevPage==='home'&&id!=='home'&&!history.state?.rdmSub){
          history.pushState({rdmPage:id,rdmSub:true,rdmPushed:true},'',nextUrl);
        }else if(id==='home'&&history.state?.rdmPushed){
          history.back();
        }else if(id==='home'){
          history.replaceState({rdmPage:'home',rdmSub:false,rdmPushed:false},'',nextUrl);
        }else{
          history.replaceState({rdmPage:id,rdmSub:true,rdmPushed:Boolean(history.state?.rdmPushed)},'',nextUrl);
        }
      }catch{}
    }
  }
  if(id==='profile')renderProfile();
  if(id==='admin')renderAdmin();
  scrollTo({top:0,behavior:'smooth'});
}
window.addEventListener('popstate',e=>{
  if((window.__rdmUrlKeyRole||'public')!=='public')return;
  const openModal=document.querySelector('.modal.show');
  if(openModal){
    const closeBtn=openModal.querySelector('.close');
    if(closeBtn)closeBtn.click();
    else openModal.remove();
    try{history.pushState({rdmPage:__rdmCurrentPublicPage,rdmSub:__rdmCurrentPublicPage!=='home',rdmPushed:__rdmCurrentPublicPage!=='home'},'',location.pathname+location.search+(__rdmCurrentPublicPage==='home'?'':'#'+__rdmCurrentPublicPage));}catch{}
    return;
  }
  if(document.body.classList.contains('rdm-drawer-open')){
    const closeDrawer=document.getElementById('rdmDrawerCloseBtn');
    if(closeDrawer)closeDrawer.click();
    try{history.pushState({rdmPage:__rdmCurrentPublicPage,rdmSub:__rdmCurrentPublicPage!=='home',rdmPushed:__rdmCurrentPublicPage!=='home'},'',location.pathname+location.search+(__rdmCurrentPublicPage==='home'?'':'#'+__rdmCurrentPublicPage));}catch{}
    return;
  }
  const h=String(location.hash||'').replace(/^#/,'').trim().toLowerCase();
  if(h.startsWith('player='))return;
  const target=(h&&VALID_PUBLIC_PAGES.has(h))?h:(e.state?.rdmPage&&VALID_PUBLIC_PAGES.has(e.state.rdmPage)?e.state.rdmPage:'home');
  go(target,{updateHash:false});
});
qa('[data-page]').forEach(b=>b.onclick=()=>go(b.dataset.page));
document.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-go]');
  if(b){e.preventDefault();go(b.dataset.go);}
});
function isAdmin(){return session?.mode==='admin'&&window.__rdmUrlKeyRole==='admin'&&(typeof window.rdmIsAdminUnlocked!=='function'||window.rdmIsAdminUnlocked())}function currentPlayer(){return D.players.find(p=>p.id===session?.playerId)}
function updateAuthUI(){
  const urlRole=window.__rdmUrlKeyRole||'public';
  const admin=isAdmin();
  const player=session?.mode==='player'&&urlRole==='player'&&(!window.__rdmUrlPlayerId||session.playerId===window.__rdmUrlPlayerId);
  document.body.classList.toggle('admin',admin);
  const pNav=q('#profileNav'); if(pNav)pNav.hidden=!player;
  const aNav=q('#adminNav'); if(aNav)aNav.hidden=!(urlRole==='admin');
}
function render(){q('#players').innerHTML=D.players.map(p=>`<article class="player" data-player-id="${p.id}"><div class="photo"><img src="${p.image||'assets/rdm-logo.png?v=38000'}" alt="${p.name}"></div><div class="pbody"><span class="badge">${mini(playerCode(p.id))}${p.jersey?' • #'+p.jersey:''}</span><h3>${mini(p.name)}</h3><b>${mini(p.role)}</b><p>${mini(p.detail)}</p>${p.nick?`<p class="squadNick">Nickname · ${mini(p.nick)}</p>`:''}<div class="squadCardActions"><button type="button" class="tinyBtn squadStatsToggleBtn" data-toggle-stats="${p.id}" aria-expanded="false" aria-controls="squad-stats-${p.id}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg><span>View Stats</span></button><button type="button" class="tinyBtn squadShareBtn" data-share-player="${p.id}" aria-label="Share ${mini(p.name)} profile"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg><span>Share Profile</span></button>${isAdmin()?`<button type="button" class="tinyBtn adminOnly" onclick="editPlayer('${p.id}')">Edit</button>`:''}</div><div class="squadStats squadStatsPanel" id="squad-stats-${p.id}" hidden><div class="squadStatsGroup"><div class="squadStatsGroupTitle">Batting Statistics</div><div class="squadStatsGrid"><b>0<small>Matches</small></b><b>0<small>Runs</small></b><b>0<small>High Score</small></b><b>0<small>Strike Rate</small></b></div></div><div class="squadStatsGroup"><div class="squadStatsGroupTitle">Bowling Statistics</div><div class="squadStatsGrid squadStatsGridBowling"><b>0<small>Wickets</small></b><b>—<small>Best Bowling</small></b><b>0<small>Economy</small></b></div></div></div></div></article>`).join('');
q('#honourList').innerHTML=D.honours.map((h,i)=>{const yr=String(h.year||'').trim();const isWin=/win|champ/i.test(String(h.title||''));const status=(yr==='2024'&&isWin)?'Champion':(yr==='2025'&&isWin)?'2× Champion':(yr==='2026'&&!isWin)?'Finalist':(isWin?'Champion':'Honour');const story=String(h.story||h.detail||h.note||'').trim()||((yr==='2024'&&isWin)?'Inaugural MPL title triumph in Gopalganj that launched Rehan Dominators Mahuawan’s winning legacy.':(yr==='2025'&&isWin)?'Back-to-back championship defence powered by RDM’s united 17-player squad in Mahuawan Premier League Season 2.':(yr==='2026'&&!isWin)?'Reached the championship final and secured Runner-Up honours to extend RDM’s silverware streak.':'Official team silverware earned by Rehan Dominators Mahuawan in competitive tournament play.');const chips=(yr==='2024'&&isWin)?['MPL Season 1','First Title']:(yr==='2025'&&isWin)?['MPL Season 2','Title Defended']:(yr==='2026'&&!isWin)?['2026 Campaign','Silver Medal']:[yr||'Official',isWin?'Title Winner':'Podium Finish'];return `<article class="honour ${isWin?'is-winner':'is-runner'} ${i===1?'is-featured':''}"><div class="trophy" onclick="zoom('${h.image}')"><img src="${h.image}" alt="${mini(yr+' '+h.title)}"></div><div class="honourMeta"><div class="honourBadgeRow"><span class="honourYearPill">${mini(yr)}</span><span class="honourStatusTag">${mini(status)}</span></div><h3>${mini(h.title)}</h3><p class="honourSub">${mini(h.sub)}</p><p class="honourStory">${mini(story)}</p><div class="honourChipRow">${chips.map(c=>`<span class="honourMetaChip">${mini(c)}</span>`).join('')}</div>${isAdmin()?`<div class="honourAdminActions"><button class="tinyBtn deleteBtn" onclick="removeItem('honours',${i})">Delete</button></div>`:''}</div></article>`}).join('');
q('#matchList').innerHTML=D.matches.length?D.matches.map((m,i)=>`<article class="card"><h3>${mini(m.opponent)}</h3><p>${mini(m.date)} • ${mini(m.venue)}</p><p>${mini(m.note)}</p>${isAdmin()?`<button class="tinyBtn deleteBtn" onclick="removeItem('matches',${i})">Delete</button>`:''}</article>`).join(''):'<div class="empty">No match added yet</div>';
q('#newsList').innerHTML=D.news.length?D.news.map((n,i)=>`<article class="card"><h3>${mini(n.title)}</h3><p>${mini(n.text)}</p>${isAdmin()?`<button class="tinyBtn deleteBtn" onclick="removeItem('news',${i})">Delete</button>`:''}</article>`).join(''):'<div class="empty">No announcement yet</div>';
q('#galleryList').innerHTML=D.gallery.length?D.gallery.map((g,i)=>`<figure><img src="${g.image}" onclick="zoom(this.src)"><figcaption>${mini(g.caption||'RDM Memory')}</figcaption>${isAdmin()?`<button class="tinyBtn deleteBtn" onclick="removeItem('gallery',${i})">Delete</button>`:''}</figure>`).join(''):'<div class="empty">No gallery photo added yet</div>';
q('#socialList').innerHTML=D.socials.map((s,i)=>{let o=Array.isArray(s)?{name:s[0],url:s[1],icon:'',image:''}:s;let svg=rdmSocialSvg(o.name);let media=svg||((o.image&&!/CRICKET_YOUR_TAGLINE_HERE|logo\.jpg/i.test(o.image))?`<img src="${o.image}" alt="${o.name}" loading="lazy" decoding="async" referrerPolicy="no-referrer">`:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>');let open=o.url?`<a class="primary socialAction" href="${o.url}" target="_blank" rel="noopener">Open</a>`:`<button class="secondary socialAction" disabled>Pending</button>`;return `<article class="socialCard"><div class="socialIcon">${media}</div><div class="socialCardMeta"><h3>${mini(o.displayName||o.name)}</h3></div><div class="socialActions">${open}${isAdmin()?`<button class="tinyBtn socialAction" onclick="editSocial(${i})">Edit</button>`:''}</div></article>`}).join('');const mp=q('#metricPlayersCount');if(mp&&Array.isArray(D.players))mp.textContent=D.players.length;const mh=q('#metricHonoursCount');if(mh&&Array.isArray(D.honours))mh.textContent=D.honours.length;updateAuthUI()}
window.removeItem=(k,i)=>{if(!isAdmin())return;D[k].splice(i,1);save();render();toast('Deleted')};window.zoom=src=>{q('#lightImg').src=src;q('#lightbox').classList.add('show')};qa('.modal .close').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('show'));
function renderProfile(){let p=currentPlayer();if(!p)return;let socials=p.socials?.length?`<div class="ownSocials">${p.socials.map((x,i)=>`<a href="${x}" target="_blank">Social ${i+1}</a>`).join('')}</div>`:'';q('#profileBody').innerHTML=`<article class="profileCard"><img class="profileAvatar" src="${p.image}"><h2>${mini(p.name)}</h2><div class="profileIdentity"><div class="identityItem"><span>Player Code</span><strong>${mini(playerCode(p.id))}</strong></div><div class="identityDivider"></div><div class="identityItem"><span>Jersey Number</span><strong>${p.jersey?'#'+p.jersey:'—'}</strong></div></div>${p.nick?`<p>${mini(p.nick)}</p>`:''}<div class="profileOfficial"><b>${mini(p.role)}</b><br>${mini(p.detail)}</div>${p.bio?`<p>${mini(p.bio)}</p>`:''}${socials}<div class="profileActions"><button class="secondary" onclick="chooseDP()">Photo</button><button class="secondary" onclick="selfEdit('jersey')">Jersey</button><button class="secondary" onclick="selfEdit('nick')">Nickname</button><button class="secondary" onclick="selfEdit('bio')">Bio</button><button class="secondary" onclick="selfEdit('socials')">Socials</button></div></article>`}
window.selfEdit=k=>{if(window.__rdmUrlKeyRole!=='player'&&!isAdmin())return;let p=currentPlayer();if(!p)return;if(typeof window.rdmUnifiedModal!=='function')return toast('Form loading');const cfg={jersey:['Edit Jersey Number','Jersey Number','text',p.jersey||''],nick:['Edit Nickname','Nickname','text',p.nick||''],bio:['Edit Bio','Bio','textarea',p.bio||''],socials:['Edit Social Links','Max 3 Social Links · Comma Separated','textarea',(p.socials||[]).join(', ')],pass:['Change Password','New Password','password','']}[k];if(!cfg)return;window.rdmUnifiedModal(cfg[0],[{name:'value',label:cfg[1],type:cfg[2],value:cfg[3]}],async d=>{const v=String(d.value||'').trim();if(k==='socials')p.socials=v.split(',').map(x=>x.trim()).filter(Boolean).slice(0,3);else if(k==='pass'){if(v.length<4){toast('Password too short');throw Error('VALIDATION')}p.pass=v}else p[k]=v;save();render();renderProfile();toast('Saved')})};
function renderAdmin(){
  const body=q('#adminBody');
  if(!body)return;
  if(window.__rdmUrlKeyRole!=='admin'||!isAdmin()){
    body.innerHTML='';
    return;
  }
  body.innerHTML=`<div class="adminSessionBar"><div><strong>Admin Session Active</strong><span>RDM Official Team Management</span></div><div class="adminSessionActions"><button type="button" class="primary" id="adminInstallAppBtn" data-rdm-install-btn>Install Admin App</button></div></div><div class="adminGrid"><button class="primary" data-add="match">+ Upcoming Match</button><button class="primary" onclick="addScorecard()">+ Scorecard / Result</button><button class="primary" data-add="news">+ News</button><button class="primary" data-add="player">+ Player</button><button class="primary" data-add="honour">+ Honour</button><button class="primary" data-add="gallery">+ Album Photo</button><button class="primary" data-add="social">+ Social</button><button class="primary" onclick="addAchievement()">+ Award / Achievement</button><button class="primary" onclick="addLineup()">+ Publish Playing XI</button><button class="primary" onclick="v6AddRecord()">+ Team Record</button><button class="primary" onclick="v6AddTournament()">+ Tournament</button><button class="primary" onclick="v6AddOpponent()">+ Opponent / H2H</button><button class="primary" onclick="document.querySelector('.brandAdminBox')?.scrollIntoView({behavior:'smooth',block:'start'})">Manage Logo &amp; Branding</button><button class="primary" onclick="document.getElementById('adminAccessLinksBox')?.scrollIntoView({behavior:'smooth',block:'start'})">Private Access Links</button></div>`;
  bindAdds();
}
function bindAdds(){qa('[data-add]').forEach(b=>b.onclick=()=>{if(!isAdmin())return toast('Admin only');openEdit(b.dataset.add)})}window.editPlayer=id=>{if(isAdmin())openEdit('editPlayer',D.players.find(x=>x.id===id))};window.editSocial=i=>{if(isAdmin())openEdit('editSocial',D.socials[i])};function fileInput(){return '<label>Image<input id="efile" type="file" accept="image/*"></label>'}
function openEdit(mode,obj=null){if(!isAdmin())return toast('Admin only');editMode=mode;editObj=obj;let h='',f='';if(mode==='match'){h='Add Match';f='<label>Opponent<input id="e1"></label><label>Date / Time<input id="e2"></label><label>Venue<input id="e3"></label><label>Detail / Result / POTM<textarea id="e4"></textarea></label>'}if(mode==='news'){h='Add News';f='<label>Title<input id="e1"></label><label>Announcement<textarea id="e2"></textarea></label>'}if(mode==='player'){h='Add Player';f='<label>Name<input id="e1"></label><label>Role<input id="e2"></label><label>Playing Detail<textarea id="e3"></textarea></label>'+fileInput()}if(mode==='honour'){h='Add Honour';f='<label>Year<input id="e1"></label><label>Result<input id="e2"></label><label>Tournament<input id="e3"></label>'+fileInput()}if(mode==='gallery'){h='Add Album Photo';f=fileInput()+'<label>Caption<input id="e1"></label><label>Album<select id="e2"><option value="TEAM PHOTOS">Team Photos</option><option value="MEMORIES" selected>Memories</option><option value="UPDATES">Updates</option></select></label>'}if(mode==='social'){h='Add Social';f='<label>Name<input id="e1"></label><label>Link<input id="e2" placeholder="https://..."></label><label>Icon Label<input id="e3" placeholder="Optional badge"></label>'}if(mode==='editSocial'){h='Edit Social';f=`<label>Name<input id="e1" value="${obj.name||''}"></label><label>Link<input id="e2" value="${obj.url||''}" placeholder="https://..."></label><label>Icon Label<input id="e3" value="${obj.icon||''}"></label>${fileInput()}` }if(mode==='editPlayer'){h='Edit Player';f=`<label>Name<input id="e1" value="${obj.name}"></label><label>Role<input id="e2" value="${obj.role}"></label><label>Detail<textarea id="e3">${obj.detail}</textarea></label>${fileInput()}`}q('#editTitle').textContent=h;q('#editFields').innerHTML=f;q('#editor').classList.add('show')}
const readImage=()=>new Promise(r=>{let f=q('#efile')?.files?.[0];if(!f)return r('');let x=new FileReader;x.onload=()=>r(x.result);x.readAsDataURL(f)});q('#editForm').onsubmit=async e=>{e.preventDefault();if(!isAdmin())return;let img=await readImage(),v=id=>q('#'+id)?.value?.trim()||'';if(editMode==='match')D.matches.unshift({opponent:v('e1'),date:v('e2'),venue:v('e3'),note:v('e4')});if(editMode==='news')D.news.unshift({title:v('e1'),text:v('e2')});if(editMode==='player'){let id='RDM'+String(Math.max(0,...D.players.map(p=>+p.id.replace(/\D/g,'')))+1).padStart(3,'0');D.players.push({id,name:v('e1'),role:v('e2'),detail:v('e3'),pass:'',image:img||'assets/rdm-logo.png?v=38000',jersey:'',nick:'',bio:'',socials:[]})}if(editMode==='honour')D.honours.unshift({year:v('e1'),title:v('e2'),sub:v('e3'),image:img||'assets/rdm-logo.png?v=38000'});if(editMode==='gallery'){if(!img)return toast('Select an image');D.gallery.unshift({image:img,caption:v('e1'),album:v('e2')||'MEMORIES'})}if(editMode==='social')D.socials.push({name:v('e1'),url:v('e2'),icon:v('e3')||''});if(editMode==='editSocial'){editObj.name=v('e1');editObj.url=v('e2');editObj.icon=v('e3')||editObj.icon||'';if(img)editObj.image=img}if(editMode==='editPlayer'){editObj.name=v('e1');editObj.role=v('e2');editObj.detail=v('e3');if(img)editObj.image=img}save();q('#editor').classList.remove('show');render();renderAdmin();toast('Saved')};
// Circular DP cropper
let crop={img:null,scale:1,x:0,y:0,drag:false,lx:0,ly:0};window.rdmOpenCropForImage=im=>{if(!im)return;crop={img:im,scale:1,x:0,y:0,drag:false,lx:0,ly:0};const z=q('#cropZoom');if(z)z.value=1;const cm=q('#cropModal');if(cm){cm.style.zIndex='2400';cm.classList.add('show');}drawCrop()};window.chooseDP=()=>{if(!isAdmin()&&window.__rdmUrlKeyRole!=='player'&&(typeof window.rdmIsAdminUnlocked!=='function'||!window.rdmIsAdminUnlocked()))return;let inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.style.cssText='position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none;';document.body.appendChild(inp);const cleanup=()=>{setTimeout(()=>inp.remove(),1000)};inp.onchange=()=>{let f=inp.files&&inp.files[0];if(!f){cleanup();return;}let r=new FileReader;r.onerror=()=>{toast('Could not read photo');cleanup()};r.onload=()=>{let im=new Image;im.onerror=()=>{toast('Invalid image file');cleanup()};im.onload=()=>{window.rdmOpenCropForImage(im);cleanup()};im.src=r.result};r.readAsDataURL(f)};inp.click()};
function drawCrop(){let c=q('#cropCanvas'),ctx=c.getContext('2d'),im=crop.img;if(!im)return;ctx.clearRect(0,0,320,320);let base=Math.max(320/im.width,320/im.height),sc=base*crop.scale,w=im.width*sc,h=im.height*sc,x=(320-w)/2+crop.x,y=(320-h)/2+crop.y;ctx.save();ctx.beginPath();ctx.arc(160,160,158,0,Math.PI*2);ctx.clip();ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,320,320);ctx.drawImage(im,x,y,w,h);ctx.restore()}
q('#cropZoom').oninput=e=>{crop.scale=+e.target.value;drawCrop()};let cc=q('#cropCanvas');cc.onpointerdown=e=>{crop.drag=true;crop.lx=e.clientX;crop.ly=e.clientY;try{cc.setPointerCapture(e.pointerId)}catch(_){}};cc.onpointermove=e=>{if(!crop.drag)return;const rect=cc.getBoundingClientRect();const ratio=rect.width?(320/rect.width):1;crop.x+=(e.clientX-crop.lx)*ratio;crop.y+=(e.clientY-crop.ly)*ratio;crop.lx=e.clientX;crop.ly=e.clientY;drawCrop()};cc.onpointerup=()=>{crop.drag=false};cc.onpointercancel=()=>{crop.drag=false};q('#cropSave').onclick=()=>{if(!isAdmin()&&window.__rdmUrlKeyRole!=='player')return;let p=currentPlayer();if(!p||!crop.img)return;let c=q('#cropCanvas'),out=document.createElement('canvas');out.width=512;out.height=512;let ctx=out.getContext('2d');ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,512,512);ctx.drawImage(c,0,0,512,512);p.image=out.toDataURL('image/jpeg',.9);save();q('#cropModal').classList.remove('show');render();renderProfile();toast('Photo saved')};
bindAdds();render();if(session){let valid=session.mode==='admin'||D.players.some(p=>p.id===session.playerId);if(!valid){session=null;localStorage.removeItem(SK)}updateAuthUI()}

if(typeof saveLater!=='undefined'&&saveLater)save();

(function rdmSyncFsBackButtons(){
  const POPUP_IDS=new Set(['rdmWebsiteThemeModal','rdmWebsiteAlertsModal','rdmSpotlightModal']);
  const BACK_SVG='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
  function apply(modal){
    if(!modal||!modal.classList?.contains('modal'))return;
    if(POPUP_IDS.has(modal.id))return;
    modal.classList.add('rdmFsModal');
    const btn=modal.querySelector('.close');
    if(btn&&btn.dataset.rdmBackReady!=='1'){
      btn.dataset.rdmBackReady='1';
      btn.classList.add('rdmFsBackBtn');
      btn.setAttribute('aria-label','Back');
      btn.innerHTML=BACK_SVG;
    }
  }
  function scan(){document.querySelectorAll('.modal').forEach(apply);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan,{once:true});
  else scan();
  if(typeof MutationObserver==='function'){
    new MutationObserver(muts=>{
      muts.forEach(mu=>{
        if(mu.type==='childList')mu.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.classList?.contains('modal'))apply(n);n.querySelectorAll?.('.modal').forEach(apply);}});
        else if(mu.type==='attributes'&&mu.target?.classList?.contains('modal')&&!mu.target.classList.contains('rdmFsModal'))apply(mu.target);
      });
    }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }
})();

